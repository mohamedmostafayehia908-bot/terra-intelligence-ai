'use client';

import { useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { locationApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import toast from 'react-hot-toast';

export function useGpsLocation() {
  const { language, setSelectedLocation } = useAppStore();
  const [locating, setLocating] = useState(false);

  const detectLocation = () => {
    const t = getTranslation(language);
    if (typeof window === 'undefined' || !navigator.geolocation) {
      toast.error(t.gps.unavailableError);
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        let displayName = `${t.mapExtra.locationPrefix} (${lat.toFixed(4)}, ${lon.toFixed(4)})`;
        let country: string | undefined;

        try {
          const res = await locationApi.reverseGeocode(lat, lon);
          if (res.data?.display_name) displayName = res.data.display_name;
          if (res.data?.country) country = res.data.country;
        } catch {
          // Keep coordinate label if reverse geocode is offline
        }

        setSelectedLocation({
          latitude: lat,
          longitude: lon,
          display_name: displayName,
          country,
        });
        toast.success(t.gps.successToast);
        setLocating(false);
      },
      () => {
        toast.error(t.gps.deniedError);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  return { locating, detectLocation };
}
