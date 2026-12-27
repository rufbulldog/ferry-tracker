/**
 * "Look around with sample data": a made-up day of ferries, for demos and for
 * anyone nowhere near Puget Sound. Memory only, so a relaunch goes back to live
 * data and each opening starts afresh.
 *
 * Nothing leaves the device while it's on: api/client.ts answers every request
 * from here, and storage.ts keeps settings in memory. Anything else that talks to
 * the outside (GPS, texts, cameras, Apple Maps times, CarPlay) checks isSampleMode().
 */
import { makeSampleFerries, type SampleRequest } from './sampleFerries';
import { clearSampleStorage } from './storage';
import { isSampleMode, setSampleFlag } from './flag';

export { isSampleMode, subscribeSampleMode } from './flag';

let answer: ReturnType<typeof makeSampleFerries> | null = null;

export function openSample(): void {
  answer = makeSampleFerries();
  clearSampleStorage();
  setSampleFlag(true);
}

export function closeSample(): void {
  answer = null;
  setSampleFlag(false);
}

/** The body the backend would send. Throws for a call the sample doesn't know. */
export function sampleAnswer(request: SampleRequest): unknown {
  if (!isSampleMode() || !answer) throw new Error('Sample data is closed');
  return answer(request);
}
