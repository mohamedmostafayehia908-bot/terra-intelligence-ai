'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useAppStore } from '@/stores/appStore';
import { locationApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { getLocalizedLocationName } from '@/localization/helpers';
import { Search, MapPin, Layers, Crosshair, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const TerraMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const polygonLayerRef = useRef<any>(null);

  const { selectedLocation, setSelectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const mp = t.mapPage;
  const [mapLayer, setMapLayer] = useState<'osm' | 'satellite' | 'terrain'>('satellite');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [manualLat, setManualLat] = useState(selectedLocation?.latitude?.toString() || '30.0444');
  const [manualLon, setManualLon] = useState(selectedLocation?.longitude?.toString() || '31.2357');

  // Load Leaflet dynamically on client
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (typeof window === 'undefined' || !mapRef.current || leafletMap.current) return;

      const L = (await import('leaflet')).default;
      if (!isMounted || !mapRef.current || leafletMap.current) return;

      // Inject CSS if missing
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      const container = mapRef.current as HTMLDivElement & { _leaflet_id?: number };
      if (container._leaflet_id) {
        delete container._leaflet_id;
      }

      const initialLat = selectedLocation?.latitude || 30.0444;
      const initialLon = selectedLocation?.longitude || 31.2357;

      const map = L.map(container, {
        center: [initialLat, initialLon],
        zoom: 7,
        zoomControl: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Base layers
      const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      });

      const satelliteLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { attribution: 'Tiles &copy; Esri, Earthstar Geographics' }
      );

      const terrainLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenTopoMap contributors',
      });

      satelliteLayer.addTo(map);
      leafletMap.current = map;

      // Fix Leaflet marker icon issue in Next.js
      const customIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });

      const marker = L.marker([initialLat, initialLon], { icon: customIcon }).addTo(map);
      marker.bindPopup(`<b>${mp.selectedSite}</b><br>${getLocalizedLocationName(selectedLocation?.display_name, language)}`).openPopup();
      markerRef.current = marker;

      // Click to select location anywhere
      map.on('click', async (e: any) => {
        const { lat, lng } = e.latlng;
        setManualLat(lat.toFixed(4));
        setManualLon(lng.toFixed(4));
        marker.setLatLng([lat, lng]);

        try {
          const res = await locationApi.reverseGeocode(lat, lng);
          const name = res.data.display_name || `${t.mapExtra.locationPrefix} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
          marker.setPopupContent(`<b>${mp.selectedSite}</b><br>${name}`).openPopup();
          setSelectedLocation({
            latitude: lat,
            longitude: lng,
            display_name: name,
            country: res.data.country,
          });
          toast.success(`${mp.locationUpdated}: ${res.data.country || t.mapExtra.targetSite}`);
        } catch {
          setSelectedLocation({
            latitude: lat,
            longitude: lng,
            display_name: `${t.mapExtra.locationPrefix} (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
          });
        }
      });
    }

    initMap();

    return () => {
      isMounted = false;
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  // Fly map to updated selectedLocation (e.g. from GPS Auto-Detect)
  useEffect(() => {
    if (!leafletMap.current || !selectedLocation) return;
    const { latitude, longitude } = selectedLocation;
    setManualLat(latitude.toFixed(4));
    setManualLon(longitude.toFixed(4));
    leafletMap.current.flyTo([latitude, longitude], 11);
    if (markerRef.current) {
      markerRef.current.setLatLng([latitude, longitude]);
      markerRef.current
        .setPopupContent(
          `<b>${mp.selectedSite}</b><br>${getLocalizedLocationName(selectedLocation.display_name, language)}`
        )
        .openPopup();
    }
  }, [selectedLocation?.latitude, selectedLocation?.longitude]);

  // Handle Layer change
  const handleLayerSwitch = async (type: 'osm' | 'satellite' | 'terrain') => {
    if (!leafletMap.current) return;
    const L = (await import('leaflet')).default;
    leafletMap.current.eachLayer((layer: any) => {
      if (layer instanceof L.TileLayer) {
        leafletMap.current.removeLayer(layer);
      }
    });

    if (type === 'osm') {
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(leafletMap.current);
    } else if (type === 'satellite') {
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { attribution: 'Tiles &copy; Esri' }
      ).addTo(leafletMap.current);
    } else if (type === 'terrain') {
      L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenTopoMap'
      }).addTo(leafletMap.current);
    }
    setMapLayer(type);
  };

  // Handle Search Geocoding
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      const res = await locationApi.geocode(searchQuery);
      setSearchResults(res.data.results || []);
    } catch {
      toast.error(t.mapExtra.searchFailed);
    } finally {
      setIsSearching(false);
    }
  };

  const selectSearchResult = (item: any) => {
    if (!leafletMap.current) return;
    const { latitude, longitude, display_name, country } = item;
    setManualLat(latitude.toFixed(4));
    setManualLon(longitude.toFixed(4));
    leafletMap.current.flyTo([latitude, longitude], 11);
    if (markerRef.current) {
      markerRef.current.setLatLng([latitude, longitude]);
      markerRef.current.setPopupContent(`<b>${mp.selectedSite}</b><br>${display_name}`).openPopup();
    }
    setSelectedLocation({ latitude, longitude, display_name, country });
    setSearchResults([]);
    setSearchQuery('');
    toast.success(`${t.mapExtra.centeredOn} ${display_name.split(',')[0]}`);
  };

  // Handle Manual Coordinates
  const handleManualCoords = () => {
    const lat = parseFloat(manualLat);
    const lon = parseFloat(manualLon);
    if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      toast.error(t.mapExtra.invalidCoords);
      return;
    }
    if (leafletMap.current && markerRef.current) {
      leafletMap.current.flyTo([lat, lon], 10);
      markerRef.current.setLatLng([lat, lon]);
      const name = `${t.mapExtra.coordsPrefix} (${lat.toFixed(4)}, ${lon.toFixed(4)})`;
      markerRef.current.setPopupContent(`<b>${mp.selectedSite}</b><br>${name}`).openPopup();
      setSelectedLocation({ latitude: lat, longitude: lon, display_name: name });
      toast.success(mp.locationUpdated);
    }
  };

  return (
    <div className="relative w-full h-[620px] rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-dark-border">
      {/* Floating Search Bar */}
      <div className="absolute top-4 left-4 z-20 w-80 max-w-[calc(100vw-32px)]">
        <form onSubmit={handleSearch} className="relative flex items-center shadow-lg">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={mp.searchPlaceholder}
            className="w-full pl-9 pr-10 py-2.5 bg-white/90 dark:bg-dark-card/90 backdrop-blur-md text-xs rounded-xl border border-slate-300 dark:border-dark-border shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <button
            type="submit"
            disabled={isSearching}
            className="absolute right-2 p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
          >
            {isSearching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <MapPin className="w-3.5 h-3.5" />}
          </button>
        </form>

        {/* Search Results Dropdown */}
        {searchResults.length > 0 && (
          <div className="mt-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl shadow-xl max-h-56 overflow-y-auto">
            {searchResults.map((item, idx) => (
              <button
                key={idx}
                onClick={() => selectSearchResult(item)}
                className="w-full text-left p-2.5 text-xs hover:bg-emerald-50 dark:hover:bg-dark-surface border-b border-slate-100 dark:border-slate-800 last:border-0 truncate block"
              >
                <span className="font-semibold text-slate-900 dark:text-white block truncate">
                  {item.display_name.split(',')[0]}
                </span>
                <span className="text-[11px] text-slate-500 truncate block">
                  {item.display_name}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Floating Layer Switcher */}
      <div className="absolute top-4 right-4 z-20 flex bg-white/90 dark:bg-dark-card/90 backdrop-blur-md border border-slate-200 dark:border-dark-border rounded-xl p-1 shadow-md gap-1">
        <button
          onClick={() => handleLayerSwitch('satellite')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            mapLayer === 'satellite'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
          }`}
        >
          {mp.satelliteView}
        </button>
        <button
          onClick={() => handleLayerSwitch('osm')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            mapLayer === 'osm'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
          }`}
        >
          {mp.osmView}
        </button>
        <button
          onClick={() => handleLayerSwitch('terrain')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            mapLayer === 'terrain'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
          }`}
        >
          {mp.terrainView}
        </button>
      </div>

      {/* Floating Manual Coordinates Entry */}
      <div className="absolute bottom-4 left-4 z-20 bg-white/90 dark:bg-dark-card/90 backdrop-blur-md border border-slate-200 dark:border-dark-border rounded-xl p-3 shadow-lg flex items-center gap-2">
        <Crosshair className="w-4 h-4 text-emerald-600" />
        <div className="flex items-center gap-1.5 text-xs">
          <input
            type="number"
            step="0.0001"
            value={manualLat}
            onChange={(e) => setManualLat(e.target.value)}
            placeholder={mp.latitudeLabel}
            className="w-20 px-2 py-1 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-md text-xs font-mono"
          />
          <input
            type="number"
            step="0.0001"
            value={manualLon}
            onChange={(e) => setManualLon(e.target.value)}
            placeholder={mp.longitudeLabel}
            className="w-20 px-2 py-1 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-md text-xs font-mono"
          />
          <button
            onClick={handleManualCoords}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-medium rounded-md text-xs"
          >
            {mp.applyCoords}
          </button>
        </div>
      </div>

      {/* Map Container Element */}
      <div ref={mapRef} className="w-full h-full bg-slate-900" />
    </div>
  );
};
