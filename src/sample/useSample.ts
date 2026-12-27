import { useCallback, useSyncExternalStore } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { clearCheckIn } from '../store/checkIn';
import { loadPersonalLocations } from '../store/personalLocations';
import { closeSample, isSampleMode, openSample, subscribeSampleMode } from './sampleMode';

export function useSampleMode(): boolean {
  return useSyncExternalStore(subscribeSampleMode, isSampleMode);
}

/** Opens or leaves sample data, dropping everything loaded from the other side. */
export function useSwitchSample(): (on: boolean) => void {
  const queryClient = useQueryClient();
  return useCallback((on: boolean) => {
    if (on) openSample();
    else closeSample();
    clearCheckIn();
    void loadPersonalLocations();
    void queryClient.resetQueries();
  }, [queryClient]);
}
