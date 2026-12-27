import axios, { type AxiosInstance } from 'axios';
import { isSampleMode, sampleAnswer } from '../sample/sampleMode';

// All Washington State Ferries data is fetched through our own backend proxy,
// which holds the WSF API key server-side (see infra/lambda/proxy). No API key
// ships in the app bundle. The base URL is the public API Gateway endpoint.
const PROXY_URL = process.env.EXPO_PUBLIC_API_URL;
const wsfBaseURL = `${PROXY_URL}/wsf`;

/**
 * Answers an instance's requests on the device while sample data is showing.
 * Every axios instance in the app must go through this.
 */
export function withSampleData(api: AxiosInstance): AxiosInstance {
  api.interceptors.request.use((request) => {
    if (isSampleMode()) {
      request.adapter = async (config) => ({
        data: sampleAnswer({
          method: config.method ?? 'get',
          path: config.url ?? '',
          params: config.params,
          body: typeof config.data === 'string' ? JSON.parse(config.data) : config.data,
        }),
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }
    return request;
  });
  return api;
}

export const scheduleApi = withSampleData(axios.create({ baseURL: wsfBaseURL }));
export const vesselsApi = withSampleData(axios.create({ baseURL: wsfBaseURL }));
export const terminalsApi = withSampleData(axios.create({ baseURL: wsfBaseURL }));
