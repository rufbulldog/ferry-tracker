import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as nodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as events from 'aws-cdk-lib/aws-events';
import * as targets from 'aws-cdk-lib/aws-events-targets';
import * as path from 'path';

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // WSF API Key from environment or parameter
    const wsfApiKey = new cdk.CfnParameter(this, 'WsfApiKey', {
      type: 'String',
      description: 'Washington State Ferries API Key',
      noEcho: true,
    });

    // DynamoDB Table for ferry departures (trends data)
    const departuresTable = new dynamodb.Table(this, 'FerryDepartures', {
      tableName: 'ferry-departures',
      partitionKey: { name: 'route', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'timestamp', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      timeToLiveAttribute: 'ttl',
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    // DynamoDB Table for transit records (timer data)
    const transitTable = new dynamodb.Table(this, 'TransitRecords', {
      tableName: 'transit-records',
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    // Collector Lambda - runs on schedule to fetch WSF data
    const collectorFn = new nodejs.NodejsFunction(this, 'CollectorFunction', {
      functionName: 'ferry-collector',
      entry: path.join(__dirname, '../lambda/collector/index.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_26_X,
      timeout: cdk.Duration.seconds(30),
      memorySize: 256,
      environment: {
        WSF_API_KEY: wsfApiKey.valueAsString,
        TABLE_NAME: departuresTable.tableName,
      },
    });

    departuresTable.grantReadWriteData(collectorFn);

    // Schedule collector to run every 2 minutes
    new events.Rule(this, 'CollectorSchedule', {
      ruleName: 'ferry-collector-schedule',
      schedule: events.Schedule.rate(cdk.Duration.minutes(2)),
      targets: [new targets.LambdaFunction(collectorFn)],
    });

    // API Lambda - handles REST endpoints
    const apiFn = new nodejs.NodejsFunction(this, 'ApiFunction', {
      functionName: 'ferry-api',
      entry: path.join(__dirname, '../lambda/api/index.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_26_X,
      timeout: cdk.Duration.seconds(10),
      memorySize: 256,
      environment: {
        DEPARTURES_TABLE: departuresTable.tableName,
        TRANSIT_TABLE: transitTable.tableName,
      },
    });

    departuresTable.grantReadData(apiFn);
    transitTable.grantReadWriteData(apiFn);

    // WSF Proxy Lambda - forwards requests to WSF API (for web CORS)
    const proxyFn = new nodejs.NodejsFunction(this, 'ProxyFunction', {
      functionName: 'ferry-wsf-proxy',
      entry: path.join(__dirname, '../lambda/proxy/index.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_26_X,
      // WSF's schedule endpoint is slow (large payload); 10s was too tight and
      // timed out. 29s is the API Gateway REST integration ceiling.
      timeout: cdk.Duration.seconds(29),
      memorySize: 256,
      environment: {
        WSF_API_KEY: wsfApiKey.valueAsString,
      },
    });

    // Plan Lambda - GET /plan, the "best sailing from here" brain for other
    // clients (a trip-planning app, a future Watch app). Bundles the app's own
    // src/utils planning modules, so it reads WSF directly plus recorded history.
    const planFn = new nodejs.NodejsFunction(this, 'PlanFunction', {
      functionName: 'ferry-plan',
      entry: path.join(__dirname, '../lambda/plan/index.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_26_X,
      timeout: cdk.Duration.seconds(15),
      memorySize: 256,
      environment: {
        WSF_API_KEY: wsfApiKey.valueAsString,
        DEPARTURES_TABLE: departuresTable.tableName,
      },
    });

    departuresTable.grantReadData(planFn);

    // API Gateway
    const api = new apigateway.RestApi(this, 'FerryApi', {
      restApiName: 'Ferry Tracker API',
      description: 'API for ferry trends and transit records',
      deployOptions: {
        // /plan is public and does real work per call; keep a polling client
        // (or anyone else) from running it hot. Other routes keep the defaults.
        methodOptions: {
          '/plan/GET': { throttlingRateLimit: 5, throttlingBurstLimit: 10 },
        },
      },
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type'],
      },
    });

    const lambdaIntegration = new apigateway.LambdaIntegration(apiFn);

    // /trends
    const trends = api.root.addResource('trends');
    trends.addMethod('GET', lambdaIntegration);

    // /trends/recent
    const trendsRecent = trends.addResource('recent');
    trendsRecent.addMethod('GET', lambdaIntegration);

    // /trends/latest
    const trendsLatest = trends.addResource('latest');
    trendsLatest.addMethod('GET', lambdaIntegration);

    // /transit-records
    const transitRecords = api.root.addResource('transit-records');
    transitRecords.addMethod('GET', lambdaIntegration);
    transitRecords.addMethod('POST', lambdaIntegration);

    // /transit-records/{id}
    const transitRecord = transitRecords.addResource('{id}');
    transitRecord.addMethod('DELETE', lambdaIntegration);

    // WSF Proxy routes
    const proxyIntegration = new apigateway.LambdaIntegration(proxyFn);
    const wsf = api.root.addResource('wsf');

    // /wsf/vessels
    const wsfVessels = wsf.addResource('vessels');
    wsfVessels.addMethod('GET', proxyIntegration);

    // /wsf/terminals
    const wsfTerminals = wsf.addResource('terminals');
    wsfTerminals.addMethod('GET', proxyIntegration);

    // /wsf/bulletins/{terminalId}
    const wsfBulletins = wsf
      .addResource('bulletins')
      .addResource('{terminalId}');
    wsfBulletins.addMethod('GET', proxyIntegration);

    // /wsf/waittimes/{terminalId}
    const wsfWaitTimes = wsf
      .addResource('waittimes')
      .addResource('{terminalId}');
    wsfWaitTimes.addMethod('GET', proxyIntegration);

    // /wsf/schedule/{routeId}/{onlyRemaining}
    const wsfSchedule = wsf
      .addResource('schedule')
      .addResource('{routeId}')
      .addResource('{onlyRemaining}');
    wsfSchedule.addMethod('GET', proxyIntegration);

    // /wsf/schedule-date/{tripDate}/{departingTerminalId}/{arrivingTerminalId}
    const wsfScheduleDate = wsf
      .addResource('schedule-date')
      .addResource('{tripDate}')
      .addResource('{departingTerminalId}')
      .addResource('{arrivingTerminalId}');
    wsfScheduleDate.addMethod('GET', proxyIntegration);

    // /wsf/schedule-validrange
    const wsfScheduleValidRange = wsf.addResource('schedule-validrange');
    wsfScheduleValidRange.addMethod('GET', proxyIntegration);

    // /plan
    const plan = api.root.addResource('plan');
    plan.addMethod('GET', new apigateway.LambdaIntegration(planFn));

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });

    new cdk.CfnOutput(this, 'DeparturesTableName', {
      value: departuresTable.tableName,
      description: 'DynamoDB table for departure trends',
    });

    new cdk.CfnOutput(this, 'TransitTableName', {
      value: transitTable.tableName,
      description: 'DynamoDB table for transit records',
    });
  }
}
