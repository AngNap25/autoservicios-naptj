/// <reference types="google.maps" />
import {useEffect, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {MapPin, Navigation} from 'lucide-react';
import {BUSINESS_CONFIG} from '../config/businessInfo';

interface ResolvedPlace {
  location: {lat: number; lng: number};
  formattedAddress: string;
  displayName: string;
}

interface WorkshopMapControllerProps {
  onResolved: (place: ResolvedPlace) => void;
  onFallbackEmbed: () => void;
}

function WorkshopMapController({
  onResolved,
  onFallbackEmbed,
}: WorkshopMapControllerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  useEffect(() => {
    if (!placesLib || !map) return;

    let cancelled = false;

    const resolveWorkshopLocation = async () => {
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: BUSINESS_CONFIG.direccionMapsQuery,
          fields: ['location', 'displayName', 'formattedAddress', 'viewport'],
          maxResultCount: 1,
          region: 'MX',
          language: 'es',
        });

        if (cancelled) return;

        const first = places?.[0];
        if (first?.location) {
          const lat =
            typeof first.location.lat === 'function'
              ? first.location.lat()
              : Number(first.location.lat);
          const lng =
            typeof first.location.lng === 'function'
              ? first.location.lng()
              : Number(first.location.lng);

          if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
            const loc = {lat, lng};
            map.setCenter(loc);
            map.setZoom(16);
            if (first.viewport) {
              map.fitBounds(first.viewport);
              window.setTimeout(() => {
                const currentZoom = map.getZoom();
                if (typeof currentZoom === 'number' && currentZoom > 17) {
                  map.setZoom(16);
                }
              }, 150);
            }

            onResolved({
              location: loc,
              formattedAddress:
                first.formattedAddress || BUSINESS_CONFIG.direccionCompleta,
              displayName: BUSINESS_CONFIG.nombre,
            });
            return;
          }
        }

        onFallbackEmbed();
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onFallbackEmbed();
      }
    };

    void resolveWorkshopLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, onResolved, onFallbackEmbed]);

  return null;
}

interface InteractiveWorkshopMapProps {
  apiKey: string;
}

function InteractiveWorkshopMap({apiKey}: InteractiveWorkshopMapProps) {
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [useEmbedFallback, setUseEmbedFallback] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  if (useEmbedFallback) {
    const embedParams = new URLSearchParams({
      key: apiKey,
      q: BUSINESS_CONFIG.direccionMapsQuery,
      zoom: '16',
      language: 'es',
      region: 'MX',
      solution_id: 'gmp_mcp_codeassist_v1_aistudio',
    });

    return (
      <div className="relative h-[320px] sm:h-[340px] w-full bg-[#171717]">
        <iframe
          title={`Mapa de ubicación de ${BUSINESS_CONFIG.nombre}`}
          width="100%"
          height="100%"
          style={{border: 0}}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          src={`https://www.google.com/maps/embed/v1/place?${embedParams.toString()}`}
          className="w-full h-full"
        />
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="es"
      region="MX"
      libraries={['places', 'marker']}
    >
      <div className="relative h-[320px] sm:h-[340px] w-full bg-[#171717]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={{lat: 32.5, lng: -117.0}}
          defaultZoom={11}
          gestureHandling="cooperative"
          disableDefaultUI={false}
          streetViewControl={false}
          mapTypeControl={false}
          className="w-full h-full"
        >
          <WorkshopMapController
            onResolved={setResolvedPlace}
            onFallbackEmbed={() => setUseEmbedFallback(true)}
          />

          {resolvedPlace && (
            <>
              <AdvancedMarker
                ref={markerRef}
                position={resolvedPlace.location}
                title={BUSINESS_CONFIG.nombre}
                onClick={() => setInfoOpen((prev) => !prev)}
              >
                <Pin
                  background="#E32636"
                  borderColor="#FFFFFF"
                  glyphColor="#FFFFFF"
                  scale={1.15}
                />
              </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow
                  anchor={marker}
                  maxWidth={260}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="text-[#171717] p-1">
                    <p className="font-semibold text-sm">{BUSINESS_CONFIG.nombre}</p>
                    <p className="text-xs text-[#393939] mt-1">
                      {BUSINESS_CONFIG.direccionCompleta}
                    </p>
                  </div>
                </InfoWindow>
              )}
            </>
          )}
        </GoogleMap>

        {!resolvedPlace && (
          <div className="pointer-events-none absolute bottom-3 left-3 bg-[#171717]/90 border border-[#393939] px-3 py-1.5 rounded-sm text-xs text-[#BFC3C7]">
            Cargando ubicación en Google Maps…
          </div>
        )}
      </div>
    </APIProvider>
  );
}

export function WorkshopMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="bg-[#1F1F1F] border border-[#393939] rounded-sm overflow-hidden flex flex-col">
      {/* Map Header */}
      <div className="px-6 py-4 border-b border-[#393939] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-4 h-4 text-[#E32636] shrink-0" aria-hidden="true" />
          <h3 className="font-display text-base font-semibold text-white">
            Ubicación del taller
          </h3>
        </div>
        <span className="text-xs font-mono text-[#BFC3C7]">Tijuana, B.C.</span>
      </div>

      {/* Google Maps Viewport */}
      {apiKey ? (
        <InteractiveWorkshopMap apiKey={apiKey} />
      ) : (
        <div className="h-[320px] sm:h-[340px] w-full bg-[#171717] flex flex-col items-center justify-center p-6 text-center">
          <MapPin className="w-8 h-8 text-[#E32636] mb-3" aria-hidden="true" />
          <p className="font-display text-base font-medium text-white">
            {BUSINESS_CONFIG.nombre}
          </p>
          <p className="mt-1 text-sm text-[#BFC3C7] max-w-md">
            {BUSINESS_CONFIG.direccionCompleta}
          </p>
        </div>
      )}

      {/* Full Address Below Map + Red "Cómo llegar" Button */}
      <div className="p-6 border-t border-[#393939] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#E32636] mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-mono text-[#BFC3C7]">DIRECCIÓN COMPLETA</p>
            <p className="mt-1 text-sm sm:text-base text-white leading-snug">
              {BUSINESS_CONFIG.direccionCompleta}
            </p>
          </div>
        </div>

        <a
          href={BUSINESS_CONFIG.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Cómo llegar</span>
        </a>
      </div>
    </div>
  );
}
