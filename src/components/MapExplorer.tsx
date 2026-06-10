/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ConcertLog, UpcomingEvent } from '../types';
import { getCityCoordinates, getArtistMockImage, formatDate } from '../utils';
import { MapPin, Calendar, Star, Compass, Info, Map as MapIcon, Layers, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface MapExplorerProps {
  concerts: ConcertLog[];
  upcoming: UpcomingEvent[];
  onSelectConcert: (concert: ConcertLog) => void;
}

export default function MapExplorer({ concerts, upcoming, onSelectConcert }: MapExplorerProps) {
  const [activeToggleFilter, setActiveToggleFilter] = useState<'all' | 'past' | 'future'>('all');
  const [selectedCityPin, setSelectedCityPin] = useState<string | null>('Paris');

  // Group events by city
  const cityGroups: {
    [city: string]: {
      coords: { lat: number; lng: number };
      past: ConcertLog[];
      future: UpcomingEvent[];
    };
  } = {};

  // Group past concerts
  concerts.forEach((c) => {
    if (!cityGroups[c.city]) {
      cityGroups[c.city] = { coords: getCityCoordinates(c.city), past: [], future: [] };
    }
    cityGroups[c.city].past.push(c);
  });

  // Group upcoming events
  upcoming.forEach((u) => {
    if (!cityGroups[u.city]) {
      cityGroups[u.city] = { coords: getCityCoordinates(u.city), past: [], future: [] };
    }
    cityGroups[u.city].future.push(u);
  });

  const cityList = Object.keys(cityGroups);

  // Filter city List depending on toggle
  const visibleCityPins = cityList.filter((city) => {
    if (activeToggleFilter === 'past') return cityGroups[city].past.length > 0;
    if (activeToggleFilter === 'future') return cityGroups[city].future.length > 0;
    return true;
  });

  // Currently focused city records
  const focusedPastConcerts = selectedCityPin && cityGroups[selectedCityPin] ? cityGroups[selectedCityPin].past : [];
  const focusedFutureEvents = selectedCityPin && cityGroups[selectedCityPin] ? cityGroups[selectedCityPin].future : [];

  return (
    <div className="space-y-6 pb-10">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase">
          Explorer la carte
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Visualisez votre historique et vos prochains spectacles sur une carte mondiale.
        </p>
      </div>

      {/* Grid Layout map + side highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Map Container */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-900 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[400px] md:min-h-[500px]">
          {/* Neon background lines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-70" />
          
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 w-full border-b border-slate-900 pb-4 mb-4">
            <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider flex items-center gap-2">
              <MapIcon className="w-4 h-4 text-emerald-400" />
              <span>Tableau de cartographie live</span>
            </h3>

            {/* Filter buttons */}
            <div className="flex p-0.5 bg-slate-900 rounded-lg border border-slate-800">
              {[
                { value: 'all', label: 'Tout' },
                { value: 'past', label: 'Passés' },
                { value: 'future', label: 'Futurs' }
              ].map((btn) => (
                <button
                  key={btn.value}
                  onClick={() => setActiveToggleFilter(btn.value as any)}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition cursor-pointer ${
                    activeToggleFilter === btn.value
                      ? 'bg-purple-600 text-white font-black'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Coordinate Map with Glowing Pins */}
          <div className="relative flex-1 bg-slate-999 border border-slate-900/50 rounded-xl overflow-hidden min-h-[300px] flex items-center justify-center p-6 bg-gradient-to-tr from-slate-950 to-slate-900">
            {/* Mock Vector Continent lines aesthetic */}
            <div className="absolute left-10 top-12 w-32 h-20 bg-slate-800/10 rounded-full blur-xl" />
            <div className="absolute right-12 bottom-20 w-48 h-32 bg-slate-800/10 rounded-full blur-xl" />
            
            {/* Interactive Grid lines */}
            <div className="absolute inset-x-0 top-1/2 border-t border-slate-900/40 border-dashed" />
            <div className="absolute inset-y-0 left-1/2 border-l border-slate-900/40 border-dashed" />
            
            {/* Render Pins dynamically */}
            {visibleCityPins.map((city) => {
              const info = cityGroups[city];
              const isSelected = selectedCityPin === city;
              const hasPast = info.past.length > 0;
              const hasFuture = info.future.length > 0;

              // Derive absolute positions from custom mock coordinates
              const xPos = 15 + (info.coords.lng + 5) * 8; // scale representation
              const yPos = 85 - (info.coords.lat - 40) * 8;

              return (
                <motion.button
                  key={city}
                  onClick={() => setSelectedCityPin(city)}
                  style={{ left: `${xPos}%`, top: `${yPos}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-25 cursor-pointer outline-none"
                >
                  <div className="relative">
                    {/* Glowing ring animation */}
                    <span className={`absolute -inset-2.5 rounded-full animate-ping opacity-45 ${
                      isSelected ? 'bg-purple-550' : hasFuture ? 'bg-pink-500' : 'bg-emerald-550'
                    }`} />
                    
                    {/* Outer visual dot */}
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shadow-lg border relative transition-transform duration-300 ${
                      isSelected
                        ? 'bg-purple-600 border-white scale-115 text-white'
                        : hasFuture
                        ? 'bg-slate-950 border-pink-500 text-pink-400 hover:scale-105'
                        : 'bg-slate-950 border-emerald-500 text-emerald-400 hover:scale-105'
                    }`}>
                      <MapPin className="w-3.5 h-3.5" />
                    </div>

                    {/* Pop-text on hover */}
                    <span className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-slate-950 border border-slate-850 text-[10px] font-bold text-slate-300 font-mono scale-0 group-hover:scale-100 transition origin-left px-2 py-0.5 rounded-md pointer-events-none capitalize tracking-wider whitespace-nowrap">
                      {city} ({info.past.length + info.future.length} show)
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="text-[10px] text-slate-500 font-mono text-center pt-2.5">
            Survoler pour identifier les villes • Cliquer pour inspecter les souvenirs locaux
          </div>
        </div>

        {/* Selected City Panel (Fiche évènement au clic) */}
        <div className="space-y-6">
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between h-full min-h-[300px]">
            <div>
              <div className="border-b border-slate-900 pb-4 mb-4">
                <span className="text-[9px] uppercase tracking-widest text-slate-500 font-black font-mono">EXPLORATEUR LOCAL</span>
                <h3 className="text-xl font-extrabold text-slate-100 capitalize mt-1 flex items-center gap-1.5">
                  <MapPin className="w-5 h-5 text-emerald-400 animate-bounce" />
                  <span>{selectedCityPin || 'Sélectionner une ville'}</span>
                </h3>
              </div>

              {!selectedCityPin ? (
                <div className="text-center py-10 opacity-60">
                  <Compass className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                  <p className="text-sm text-slate-400 font-medium">Cliquer sur un marqueur de la carte pour afficher ses concert logs.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Past Shows log lists */}
                  {focusedPastConcerts.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Concerts passés vus</h4>
                      <div className="space-y-2.5">
                        {focusedPastConcerts.map((c) => (
                          <div
                            key={c.id}
                            onClick={() => onSelectConcert(c)}
                            className="p-3 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 transition rounded-xl cursor-pointer flex gap-3 items-center"
                          >
                            <img
                              src={c.photos?.[0] || getArtistMockImage(c.artistName)}
                              alt=""
                              className="w-10 h-10 object-cover rounded-lg shrink-0 border border-slate-800"
                            />
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <div className="font-extrabold text-xs text-slate-205 truncate">{c.artistName}</div>
                              <div className="text-[10px] text-slate-500 font-mono">{formatDate(c.date)}</div>
                            </div>
                            <div className="flex items-center gap-0.5 text-yellow-500 shrink-0">
                              <Star className="w-3 h-3 fill-yellow-500" />
                              <span className="text-[10px] font-bold font-mono">{c.rating}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Future Shows log lists */}
                  {focusedFutureEvents.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-900">
                      <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Prochains shows prévus</h4>
                      <div className="space-y-2.5">
                        {focusedFutureEvents.map((u) => (
                          <div
                            key={u.id}
                            className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between"
                          >
                            <div className="min-w-0">
                              <div className="font-extrabold text-xs text-slate-205 truncate">{u.artistName}</div>
                              <div className="text-[10px] text-slate-500 font-mono mt-0.5">{formatDate(u.date)}</div>
                              <div className="text-[9px] text-slate-400 mt-1 truncate">{u.venue}</div>
                            </div>
                            <span className="text-[9px] font-bold tracking-widest bg-emerald-950/40 text-emerald-450 border border-emerald-500/20 px-2 py-0.5 rounded-full shrink-0">
                              RESERVE
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {focusedPastConcerts.length === 0 && focusedFutureEvents.length === 0 && (
                    <p className="text-xs text-slate-600 italic">Aucun événement à afficher.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
