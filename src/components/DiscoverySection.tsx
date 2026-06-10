/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Compass, 
  MapPin, 
  Search, 
  Calendar, 
  Sliders, 
  Navigation, 
  Info, 
  BellRing, 
  Ticket, 
  Plus, 
  Check, 
  Loader2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UpcomingEvent } from '../types';

interface DiscoverySectionProps {
  onNavigate: (tab: string) => void;
  onSaveUpcoming?: (event: UpcomingEvent) => void;
  currentUserId?: string;
  upcoming?: UpcomingEvent[];
}

interface TicketmasterSpectacle {
  id: string;
  artistName: string;
  type: string;
  date: string;
  venue: string;
  city: string;
  distance?: number;
  price: string;
  ticketUrl?: string;
  imageUrl?: string;
}

const FALLBACK_SPECTACLES: TicketmasterSpectacle[] = [
  {
    id: 'spec_1',
    artistName: 'Dua Lipa',
    type: 'concert',
    date: '2026-06-12',
    venue: 'Accor Arena',
    city: 'Paris',
    distance: 2.1,
    price: '65€ - 150€',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    ticketUrl: 'https://www.ticketmaster.fr'
  },
  {
    id: 'spec_2',
    artistName: 'Soolking',
    type: 'dj_set',
    date: '2026-06-15',
    venue: 'La Station - Gare des Mines',
    city: 'Paris',
    distance: 6.8,
    price: '30€ - 45€',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    ticketUrl: 'https://www.ticketmaster.fr'
  },
  {
    id: 'spec_3',
    artistName: 'Festival Rock en Seine',
    type: 'festival',
    date: '2026-08-25',
    venue: 'Domaine National de Saint-Cloud',
    city: 'Saint-Cloud',
    distance: 12.5,
    price: '75€ - 180€',
    imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80',
    ticketUrl: 'https://www.ticketmaster.fr'
  },
  {
    id: 'spec_4',
    artistName: 'The Weeknd',
    type: 'concert',
    date: '2026-05-15',
    venue: 'Stade de France',
    city: 'Saint-Denis',
    distance: 8.5,
    price: '85€ - 190€',
    imageUrl: 'https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=800&auto=format&fit=crop&q=80',
    ticketUrl: 'https://www.ticketmaster.fr'
  }
];

export default function DiscoverySection({ 
  onNavigate, 
  onSaveUpcoming, 
  currentUserId = 'guest',
  upcoming = []
}: DiscoverySectionProps) {
  const [city, setCity] = useState('Paris');
  const [radius, setRadius] = useState<number>(25);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchArtist, setSearchArtist] = useState('');
  const [hasGeolocation, setHasGeolocation] = useState<boolean | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [loadingGeo, setLoadingGeo] = useState(false);

  // API State
  const [spectacles, setSpectacles] = useState<TicketmasterSpectacle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addedIds, setAddedIds] = useState<Record<string, 'prevu' | 'wishlist'>>({});
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Trigger real browser Geolocation API
  const requestGeolocation = () => {
    if (!navigator.geolocation) {
      alert('La géolocalisation n’est pas gérée par votre navigateur.');
      return;
    }
    setLoadingGeo(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setHasGeolocation(true);
        setCity('Ma position (GPS)');
        setLoadingGeo(false);
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setHasGeolocation(false);
        setLoadingGeo(false);
      }
    );
  };

  // Fetch from the server-side API Proxy
  const fetchSpectacles = async (isInitial = false) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      
      if (city === 'Ma position (GPS)' && coords) {
        params.append('lat', coords.lat.toString());
        params.append('lng', coords.lng.toString());
      } else {
        params.append('city', city);
      }
      
      params.append('radius', radius.toString());
      params.append('classificationName', selectedType);
      
      if (searchArtist.trim()) {
        params.append('keyword', searchArtist.trim());
      }

      // Resolve to an absolute URL to avoid relative fetch issues inside sandboxed WebKit/Safari iframes
      const url = new URL(`/api/ticketmaster/search?${params.toString()}`, window.location.href).toString();
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error('Erreur de communication avec le serveur de découverte.');
      }
      const data = await res.json();
      
      if (data.spectacles && data.spectacles.length > 0) {
        setSpectacles(data.spectacles);
      } else {
        // If query returned nothing, we use fallback results for display quality
        if (isInitial) {
          setSpectacles(FALLBACK_SPECTACLES);
        } else {
          setSpectacles([]);
        }
      }
    } catch (err: any) {
      console.error('Fetch spectacles error details:', err, err?.stack, err?.name, err?.message);
      setError(`Erreur: ${err?.message || err} | Stack: ${err?.stack || 'no stack'}`);
      // Keep old or default to fallbacks so user isn't stuck on empty screen
      setSpectacles(FALLBACK_SPECTACLES);
    } finally {
      setLoading(false);
    }
  };

  // Trigger loading when search attributes change
  useEffect(() => {
    fetchSpectacles(true);
  }, [city, radius, selectedType, coords]);

  // Handle addition of Ticketmaster event to user's personalized "upcoming" tracker
  const handleAddEvent = (spec: TicketmasterSpectacle, statusType: 'prevu' | 'wishlist') => {
    if (!onSaveUpcoming) return;

    // Build standard UpcomingEvent record structure with a deterministic id
    const newUpcoming: UpcomingEvent = {
      id: `tm-${spec.id}`,
      userId: currentUserId,
      artistName: spec.artistName,
      date: spec.date,
      venue: spec.venue,
      city: spec.city,
      ticketUrl: spec.ticketUrl,
      reminderEnabled: true,
      status: statusType,
      createdAt: new Date().toISOString()
    };

    onSaveUpcoming(newUpcoming);
    
    // UI feedback with customized statusType
    setAddedIds(prev => ({ ...prev, [spec.id]: statusType }));
    
    const message = statusType === 'wishlist'
      ? `"${spec.artistName}" a été ajouté à votre Wishlist !`
      : `"${spec.artistName}" a été planifié dans votre agenda !`;
    setShowNotification(message);
    
    setTimeout(() => {
      setShowNotification(null);
    }, 4000);
  };

  const getEventStatus = (specId: string): 'prevu' | 'wishlist' | 'ticket_bought' | null => {
    if (upcoming && upcoming.length > 0) {
      const found = upcoming.find(e => e.id === `tm-${specId}` || e.id.startsWith(`tm-${specId}-`));
      if (found) {
        return found.status as 'prevu' | 'wishlist' | 'ticket_bought';
      }
    }
    return addedIds[specId] || null;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Alert Feedback */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-4 right-4 md:left-auto md:right-10 md:w-96 bg-gradient-to-r from-emerald-950 to-teal-950 border border-emerald-500/30 text-emerald-200 px-4 py-3.5 rounded-2xl shadow-2xl shadow-emerald-950/50 z-50 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/20 shrink-0">
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-400 leading-none">Succès d'agenda</p>
              <p className="text-xs font-medium text-slate-300 mt-1 truncate">{showNotification}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main header block - Sleeker and more compact */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase flex items-center gap-2">
            <Compass className="w-6 h-6 text-emerald-500 shrink-0" />
            <span>Ticketmaster Discovery</span>
          </h1>
          <p className="text-slate-400 text-xs mt-0.5">
            Trouvez les meilleurs concerts et événements à proximité en temps réel.
          </p>
        </div>
      </div>

      {/* Unified Responsive Search & Filters Bar */}
      <div className="bg-slate-950/90 border border-slate-900 p-4 rounded-2xl shadow-xl space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          
          {/* Artist search input */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Artiste, salle ou mot-clé
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Ex: Dua Lipa, Soolking..."
                value={searchArtist}
                onChange={(e) => setSearchArtist(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchSpectacles()}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-emerald-500 transition font-medium"
              />
            </div>
          </div>

          {/* City Selector with GPS trigger button */}
          <div className="md:col-span-4 space-y-1.5">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Localisation
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <select
                  value={city}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCity(val);
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-white text-xs focus:outline-none focus:border-purple-500 transition cursor-pointer font-semibold"
                >
                  <option value="Paris">Paris (Ile-de-France)</option>
                  <option value="Nantes">Nantes (Loire-Atlantique)</option>
                  <option value="Lyon">Lyon (Rhône-Alpes)</option>
                  <option value="London">London (UK)</option>
                  <option value="New York">New York (USA)</option>
                  {coords && <option value="Ma position (GPS)">Ma position (GPS)</option>}
                </select>
              </div>
              
              {/* GPS locator button */}
              <button
                type="button"
                onClick={requestGeolocation}
                disabled={loadingGeo}
                className={`p-2.5 rounded-xl border transition flex items-center justify-center shrink-0 cursor-pointer active:scale-95 ${
                  city === 'Ma position (GPS)' || coords
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
                title={hasGeolocation ? "GPS connecté" : "Me localiser via mon navigateur"}
              >
                <Navigation className={`w-4 h-4 ${loadingGeo ? 'animate-spin text-emerald-400' : ''}`} />
              </button>
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-3 space-y-1.5">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Style de spectacle
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:outline-none focus:border-purple-500 transition cursor-pointer font-semibold"
            >
              <option value="all">Tous les spectacles</option>
              <option value="concert">Musique / Concert</option>
              <option value="festival">Festivals</option>
              <option value="theatre">Théâtre</option>
              <option value="dj_set">Clubbing / DJ sets</option>
            </select>
          </div>
        </div>

        {/* Advanced quick-row with Distance tags and GPS precise readouts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2.5 border-t border-white/5 text-[11px] font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            {coords ? (
              <span className="text-emerald-400 flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                GPS Connecté : {coords.lat.toFixed(3)}, {coords.lng.toFixed(3)}
              </span>
            ) : (
              <span>Région active : <strong className="text-slate-300">{city}</strong></span>
            )}
          </div>

          {/* Compact visual segment tabs for Search distance (Radius) selection */}
          <div className="flex items-center gap-2">
            <span className="uppercase tracking-wider text-[9px] font-bold text-slate-400">Périmètre :</span>
            <div className="flex bg-slate-900/80 border border-slate-800/60 rounded-lg p-0.5">
              {[10, 25, 50, 150].map((rVal) => (
                <button
                  key={rVal}
                  type="button"
                  onClick={() => setRadius(rVal)}
                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono transition cursor-pointer ${
                    radius === rVal 
                      ? 'bg-purple-600 text-white font-extrabold' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {rVal}km
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Title results header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <h3 className="font-black text-slate-300 text-xs uppercase tracking-wider flex items-center gap-2">
          <span>Résultats Ticketmaster ({spectacles.length})</span>
          {loading && <Loader2 className="w-3.5 h-3.5 text-purple-400 animate-spin" />}
        </h3>
        
        {error && (
          <span className="text-[10px] text-pink-400 font-medium max-w-xs md:max-w-md text-right truncate">
            {error}
          </span>
        )}
      </div>

      {/* Grid container with card cards rendering */}
      {loading && spectacles.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-slate-950 border border-slate-900 p-5 rounded-2xl animate-pulse space-y-4">
              <div className="h-40 bg-white/5 rounded-xl"></div>
              <div className="space-y-2">
                <div className="h-4 bg-white/10 rounded w-1/3"></div>
                <div className="h-6 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/5 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : spectacles.length === 0 ? (
        <div className="p-8 bg-slate-950 border border-slate-900 rounded-2xl text-center space-y-3">
          <Info className="w-10 h-10 text-slate-600 mx-auto" />
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            Aucun spectacle n'a été détecté avec ces critères de recherche sur l'API Discovery. Essayez d'élargir le rayon géographique ou d'ajuster le filtre d'artiste.
          </p>
          <button 
            onClick={() => {
              setSearchArtist('');
              setRadius(50);
              setSelectedType('all');
              setCity('Paris');
            }}
            className="text-[10px] uppercase font-bold text-purple-400 underline cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {spectacles.map((spec) => {
            const addedStatus = getEventStatus(spec.id);

            return (
              <div
                key={spec.id}
                className="bg-slate-950/90 border border-white/5 hover:border-white/10 rounded-2xl relative flex flex-col justify-between overflow-hidden group transition duration-300"
              >
                {/* Event Photo / Art Banner */}
                {spec.imageUrl ? (
                  <div className="h-40 w-full relative overflow-hidden bg-slate-900 shrink-0">
                    <img 
                      src={spec.imageUrl} 
                      alt={spec.artistName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    
                    {/* Event Tag */}
                    <span className="absolute top-3 left-3 text-[9px] uppercase font-bold tracking-widest text-emerald-400 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded border border-emerald-500/20 shadow">
                      {spec.type.toUpperCase()}
                    </span>

                    {/* Price Range */}
                    <span className="absolute bottom-3 right-3 text-[10px] font-bold font-mono text-white bg-purple-950/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-purple-500/20 shadow">
                      {spec.price}
                    </span>
                  </div>
                ) : (
                  <div className="h-10 border-b border-white/5 flex items-center justify-between px-4">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                      {spec.type}
                    </span>
                    <span className="text-xs font-bold text-slate-300 font-mono">{spec.price}</span>
                  </div>
                )}

                {/* Event content info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-black text-white uppercase tracking-tight leading-snug group-hover:text-purple-400 transition-colors duration-200">
                      {spec.artistName}
                    </h4>
                    <div className="text-xs text-slate-400 mt-2 flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{spec.venue}, <span className="opacity-75">{spec.city}</span></span>
                    </div>

                    {spec.distance !== undefined && (
                      <div className="text-[10px] font-mono text-slate-500 mt-1 flex items-center gap-1">
                        <span>✦ Situé à {spec.distance.toFixed(1)} km de votre rayon</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-white/5 pt-4 mt-5 flex items-center justify-between text-xs shrink-0 self-stretch">
                    <span className="font-bold text-slate-400 flex items-center gap-1.5 leading-none font-mono">
                      <Calendar className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{spec.date}</span>
                    </span>

                    <div className="flex items-center gap-2 transition">
                      {/* Buy Ticket external click */}
                      {spec.ticketUrl && (
                        <a
                          href={spec.ticketUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition cursor-pointer flex items-center gap-1 text-[10px] font-semibold"
                          title="Réserver des places"
                        >
                          <Ticket className="w-4 h-4 shrink-0 text-amber-500" />
                          <span className="hidden sm:inline">Billetterie</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      )}

                      {/* Add directly based on precise planning status */}
                      {addedStatus === 'ticket_bought' ? (
                        <span className="px-3 py-2 bg-emerald-950/20 border border-emerald-500/40 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 select-none">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Billet acheté</span>
                        </span>
                      ) : addedStatus === 'prevu' ? (
                        <div className="flex items-center gap-1">
                          <span className="px-2 py-1.5 bg-indigo-950/30 border border-indigo-500/30 text-indigo-400 rounded-lg text-[10px] font-extrabold uppercase tracking-wide select-none flex items-center gap-1">
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span>Planifié</span>
                          </span>
                          <button
                            onClick={() => handleAddEvent(spec, 'wishlist')}
                            className="px-2 py-1.5 bg-neutral-900 hover:bg-neutral-850 border border-white/10 hover:border-white/20 text-slate-455 hover:text-white rounded-lg text-[10px] font-bold uppercase cursor-pointer transition flex items-center gap-1"
                            title="Plutôt ajouter à ma Wishlist"
                          >
                            <Plus className="w-3 h-3 text-purple-400" />
                            <span>Wishlist</span>
                          </button>
                        </div>
                      ) : addedStatus === 'wishlist' ? (
                        <div className="flex items-center gap-1">
                          <span className="px-2 py-1.5 bg-amber-955/35 border border-amber-500/20 text-amber-500 rounded-lg text-[10px] font-extrabold uppercase tracking-wide select-none flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-amber-550 animate-pulse" />
                            <span>Wishlist</span>
                          </span>
                          <button
                            onClick={() => handleAddEvent(spec, 'prevu')}
                            className="px-2 py-1.5 bg-purple-600/30 hover:bg-purple-650/45 border border-purple-500/35 hover:border-purple-400 text-white rounded-lg text-[10px] font-bold uppercase cursor-pointer transition flex items-center gap-1"
                            title="Planifier l'événement"
                          >
                            <Calendar className="w-3 h-3 text-pink-400" />
                            <span>Planifier</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleAddEvent(spec, 'wishlist')}
                            className="px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-white hover:text-purple-300 rounded-lg text-[10px] font-bold uppercase cursor-pointer transition flex items-center gap-1"
                            title="Ajouter à ma Wishlist"
                          >
                            <Plus className="w-3 h-3 text-purple-400" />
                            <span>Wishlist</span>
                          </button>
                          
                          <button
                            onClick={() => handleAddEvent(spec, 'prevu')}
                            className="px-2.5 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 hover:text-white border border-purple-500/30 rounded-lg text-[10px] font-bold uppercase cursor-pointer transition flex items-center gap-1"
                            title="Planifier dans mon agenda"
                          >
                            <Calendar className="w-3 h-3 text-pink-400" />
                            <span>Planifier</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
