/** Whether the app is showing sample data. Its own file so storage and stores can read it. */
let on = false;
const listeners = new Set<() => void>();

export const isSampleMode = (): boolean => on;

export function setSampleFlag(next: boolean): void {
  if (on === next) return;
  on = next;
  listeners.forEach((fn) => fn());
}

export function subscribeSampleMode(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
