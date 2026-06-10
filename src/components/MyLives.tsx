/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ConcertLog } from '../types';
import { getArtistMockImage, formatDate } from '../utils';
import {
  Search,
  Filter,
  Star,
  Ticket,
  Calendar,
  MapPin,
  Music,
  Grid,
  List,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { motion } from 'motion/react';

interface MyLivesProps {
  concerts: ConcertLog[];
  onSelectConcert: (concert: ConcertLog) => void;
  onNavigate: (tab: string) => void;
}

export default function MyLives({ concerts, onSelectConcert, onNavigate }: MyLivesProps) {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRating, setSelectedRating] = useState<number | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [isGrid, setIsGrid] = useState(true);

  // Derive filter categories
  const years = Array.from(
    new Set(
      concerts.map((c) => {
        const d = new Date(c.date);
        return isNaN(d.getTime()) ? '' : d.getFullYear().toString();
      }).filter(Boolean)
    )
  ).sort((a, b) => b.localeCompare(a));

  const cities = Array.from(new Set(concerts.map((c) => c.city).filter(Boolean))).sort();

  // Apply filters
  const filteredConcerts = concerts.filter((c) => {
    const matchSearch =
      c.artistName.toLowerCase().includes(search.toLowerCase()) ||
      (c.eventName || '').toLowerCase().includes(search.toLowerCase()) ||
      c.venue.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase());

    const matchType = selectedType === 'all' || c.type === selectedType;

    const matchRating =
      selectedRating === 'all' || Math.floor(c.rating) === Number(selectedRating);

    const concertYear = new Date(c.date).getFullYear().toString();
    const matchYear = selectedYear === 'all' || concertYear === selectedYear;

    const matchCity = selectedCity === 'all' || c.city === selectedCity;

    return matchSearch && matchType && matchRating && matchYear && matchCity;
  });

  const clearFilters = () => {
    setSearch('');
    setSelectedType('all');
    setSelectedRating('all');
    setSelectedYear('all');
    setSelectedCity('all');
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header Title with Subtitle and Add button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase">
            Mes Lives
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Recherchez et filtrez tous vos souvenirs de concerts et d'événements live.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Toggle Grid/List buttons */}
          <button
            onClick={() => setIsGrid(true)}
            className={`p-2.5 rounded-lg border transition cursor-pointer ${
              isGrid
                ? 'bg-purple-600/10 border-purple-500/35 text-purple-400 font-bold'
                : 'bg-slate-950/40 border-slate-900 text-slate-500'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsGrid(false)}
            className={`p-2.5 rounded-lg border transition cursor-pointer ${
              !isGrid
                ? 'bg-purple-600/10 border-purple-500/35 text-purple-400 font-bold'
                : 'bg-slate-950/40 border-slate-900 text-slate-500'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter and Search controls bar */}
      <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search text field */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Rechercher par artiste, salle, festival, ville..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-600 transition"
            />
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
            {/* Year selector */}
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-305 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-600 transition"
            >
              <option value="all">Toutes les années</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            {/* City selector */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-305 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-600 transition"
            >
              <option value="all">Toutes les villes</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Detailed Categories criteria */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Catégorie :
            </span>
            {[
              { value: 'all', label: 'Tous' },
              { value: 'concert', label: 'Concert' },
              { value: 'festival', label: 'Festival' },
              { value: 'theatre', label: 'Théâtre' },
              { value: 'spectacle', label: 'Spectacle' },
              { value: 'dj_set', label: 'DJ Set' },
              { value: 'comedy_show', label: 'Comedy' }
            ].map((t) => (
              <button
                key={t.value}
                onClick={() => setSelectedType(t.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  selectedType === t.value
                    ? 'bg-purple-600/15 border-purple-500/30 text-purple-300'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-205'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Stars score ratings selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Note :</span>
              <select
                value={selectedRating}
                onChange={(e) =>
                  setSelectedRating(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="bg-slate-900 border border-slate-800 text-slate-305 text-xs rounded-lg px-2 py-1.5 focus:outline-none"
              >
                <option value="all">Toutes</option>
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} ★ et plus
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters helper */}
            {(search ||
              selectedType !== 'all' ||
              selectedRating !== 'all' ||
              selectedYear !== 'all' ||
              selectedCity !== 'all') && (
              <button
                onClick={clearFilters}
                className="text-xs text-pink-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid vs List result layouts */}
      {filteredConcerts.length === 0 ? (
        <div className="text-center py-20 bg-slate-950/40 border border-dashed border-slate-900 rounded-2xl">
          <Music className="w-12 h-12 text-slate-700 mx-auto mb-4" />
          <h3 className="text-slate-300 font-bold text-lg">Aucun résultat trouvé</h3>
          <p className="text-slate-500 text-sm mt-1">
            Modifiez vos critères de recherche ou ajoutez un nouveau concert à votre journal.
          </p>
          <button
            onClick={() => onNavigate('addlive')}
            className="mt-6 px-5 py-2 rounded-xl bg-purple-600 text-white font-bold text-sm tracking-tight transition hover:bg-purple-500"
          >
            Ajouter un live +
          </button>
        </div>
      ) : isGrid ? (
        /* GRID LAYOUT (Letterboxd Style) */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
          {filteredConcerts.map((c) => {
            const featuredImage =
              c.photos && c.photos.length > 0 ? c.photos[0] : getArtistMockImage(c.artistName);

            return (
              <motion.div
                key={c.id}
                layout
                whileHover={{ y: -6, scale: 1.015 }}
                onClick={() => onSelectConcert(c)}
                className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between group shadow-lg hover:shadow-[0_8px_25px_rgba(168,85,247,0.15)] transition-all duration-300"
              >
                {/* Poster / Aspect area */}
                <div className="aspect-[4/5] relative overflow-hidden bg-slate-900">
                  <img
                    src={featuredImage}
                    alt={c.artistName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {/* Subtle fade overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Rating / badge upper overlays */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-yellow-500/30 text-yellow-405 text-[10px] font-extrabold font-mono">
                      ★ {c.rating.toFixed(1)}
                    </span>
                  </div>

                  {c.ticketUrl && (
                    <div className="absolute top-2.5 right-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/90 backdrop-blur-md border border-emerald-500/20 text-emerald-400 text-[9px] font-bold tracking-widest flex items-center gap-1">
                        <Ticket className="w-3 h-3 shrink-0" />
                        <span>TICKET</span>
                      </span>
                    </div>
                  )}

                  {/* Floating Date Info */}
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-[10px] text-slate-300 font-semibold font-mono bg-slate-950/60 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    <Calendar className="w-3 h-3 text-purple-400" />
                    <span>{new Date(c.date).getFullYear()}</span>
                  </div>
                </div>

                {/* Info summary */}
                <div className="p-3.5 space-y-1 bg-slate-950">
                  <h3 className="font-extrabold text-slate-200 text-sm truncate leading-tight group-hover:text-purple-400 transition">
                    {c.artistName}
                  </h3>
                  {c.eventName && (
                    <p className="text-[11px] text-slate-500 truncate leading-none">
                      {c.eventName}
                    </p>
                  )}
                  <div className="text-[10px] text-slate-500 flex items-center gap-0.5 pt-1 truncate font-medium">
                    <MapPin className="w-3 h-3 text-emerald-500" />
                    <span className="truncate">
                      {c.venue}, {c.city}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* COMPACT LIST LAYOUT */
        <div className="bg-slate-950/60 border border-slate-900 rounded-2xl overflow-hidden divide-y divide-slate-900">
          {filteredConcerts.map((c) => (
            <div
              key={c.id}
              onClick={() => onSelectConcert(c)}
              className="p-4 flex items-center justify-between hover:bg-slate-900/40 cursor-pointer transition"
            >
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={c.photos?.[0] || getArtistMockImage(c.artistName)}
                  alt={c.artistName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-800"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-200 text-sm tracking-tight truncate">
                      {c.artistName}
                    </span>
                    <span className="text-[10px] text-purple-400 bg-purple-500/10 border border-purple-500/15 px-2 py-0.5 rounded-full capitalize">
                      {c.type === 'comedy_show' ? 'Comedy' : c.type}
                    </span>
                  </div>
                  {c.eventName && <span className="text-xs text-slate-400 truncate block">{c.eventName}</span>}
                  <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-medium">
                    <MapPin className="w-3 h-3 text-emerald-500" />
                    <span>
                      {c.venue}, {c.city} ({c.country})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 shrink-0">
                <span className="text-xs font-mono text-slate-500 font-bold shrink-0">
                  {formatDate(c.date)}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs font-bold text-yellow-505 font-mono">{c.rating.toFixed(1)}</span>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(c.rating)
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {c.ticketUrl && (
                  <span className="p-1 px-2 rounded bg-emerald-950 border border-emerald-500/15 text-[10px] text-emerald-400 font-mono tracking-widest uppercase">
                    WALLET
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
