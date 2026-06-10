/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ConcertLog } from '../types';
import { getArtistMockImage, formatDate } from '../utils';
import { Music, Star, Calendar, MapPin, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface ArtistGalleryProps {
  concerts: ConcertLog[];
  onSelectConcert: (concert: ConcertLog) => void;
}

export default function ArtistGallery({ concerts, onSelectConcert }: ArtistGalleryProps) {
  const [selectedArtistName, setSelectedArtistName] = useState<string | null>(null);

  // Group concerts by artist
  const artistMap: {
    [name: string]: {
      logs: ConcertLog[];
      totalRatingSum: number;
      bestExperience: ConcertLog;
      lastDate: string;
    };
  } = {};

  concerts.forEach((c) => {
    const artist = c.artistName.trim();
    if (!artistMap[artist]) {
      artistMap[artist] = {
        logs: [],
        totalRatingSum: 0,
        bestExperience: c,
        lastDate: c.date,
      };
    }

    const current = artistMap[artist];
    current.logs.push(c);
    current.totalRatingSum += c.rating;

    // Check if it's the best experience
    if (c.rating > current.bestExperience.rating) {
      current.bestExperience = c;
    }

    // Check if it's the latest seen
    if (new Date(c.date) > new Date(current.lastDate)) {
      current.lastDate = c.date;
    }
  });

  const uniqueArtists = Object.keys(artistMap);

  // Focus artist calculations
  const focusedArtist = selectedArtistName ? artistMap[selectedArtistName] : null;

  return (
    <div className="space-y-6 pb-10">
      {/* Headings */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase">
          Collectionner
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Organisez votre discographie live par artiste et revivez vos moments en images.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Artists list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl">
            <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider mb-5">
              Mes Artistes Vus ({uniqueArtists.length})
            </h3>

            {uniqueArtists.length === 0 ? (
              <div className="text-center py-12">
                <Music className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                <p className="text-sm text-slate-500 font-medium">Aucun artiste dans votre journal. Ajoutez un souvenir de concert pour commencer.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {uniqueArtists.map((artist) => {
                  const data = artistMap[artist];
                  const avg = (data.totalRatingSum / data.logs.length).toFixed(1);
                  const isSelected = selectedArtistName === artist;

                  return (
                    <motion.div
                      key={artist}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedArtistName(artist)}
                      className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                        isSelected
                          ? 'bg-purple-605/10 border-purple-500/35 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                          : 'bg-slate-900/40 border-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-extrabold text-slate-200 text-sm truncate uppercase tracking-tight">
                          {artist}
                        </div>
                        <div className="text-[10px] text-slate-500 font-semibold font-mono mt-0.5">
                          {data.logs.length} SHOW{data.logs.length > 1 ? 'S' : ''} VUS
                        </div>
                      </div>

                      <div className="flex items-center gap-1 bg-slate-950/65 border border-slate-850 px-2.5 py-1 rounded-lg">
                        <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                        <span className="text-xs font-black text-slate-200 font-mono">{avg}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Artist spotlight summary details */}
        <div>
          <div className="bg-slate-950 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between h-full min-h-[300px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />

            {!selectedArtistName || !focusedArtist ? (
              <div className="text-center py-20 flex flex-col items-center justify-center h-full opacity-60">
                <Award className="w-10 h-10 text-slate-700 mb-3" />
                <p className="text-sm text-slate-400 font-bold uppercase tracking-wider text-center">Spécificités Collection</p>
                <p className="text-xs text-slate-500 text-center mt-1">Cliquer sur un artiste pour inspecter l'analyse de ses concerts.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Visual Artist Banner inside detail card */}
                <div className="border-b border-slate-900 pb-5">
                  <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 font-bold">Pleins feux sur</span>
                  <h3 className="text-2xl font-black text-slate-100 uppercase tracking-tight mt-1 truncate">
                    {selectedArtistName}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                      ★ Note Moyenne : {(focusedArtist.totalRatingSum / focusedArtist.logs.length).toFixed(1)} / 5
                    </span>
                  </div>
                </div>

                {/* Key performance highlights */}
                <div className="space-y-4">
                  {/* Favorite Experience */}
                  <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1.5">
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-purple-400 flex items-center gap-1 font-mono">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>Meilleure expérience live</span>
                    </span>
                    <div className="font-extrabold text-xs text-slate-205 truncate">
                      {focusedArtist.bestExperience.venue} ({focusedArtist.bestExperience.city})
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span>{formatDate(focusedArtist.bestExperience.date)}</span>
                      <span className="text-yellow-400 font-bold flex items-center gap-0.5 font-mono">
                        ★ {focusedArtist.bestExperience.rating}
                      </span>
                    </div>
                  </div>

                  {/* Date Last seen */}
                  <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-pink-400 flex items-center gap-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Dernière fois vu</span>
                    </span>
                    <div className="font-extrabold text-xs text-slate-200">
                      {formatDate(focusedArtist.lastDate)}
                    </div>
                  </div>
                </div>

                {/* Historic timeline checks */}
                <div className="space-y-2 border-t border-slate-900 pt-4">
                  <span className="text-[9px] uppercase tracking-wider font-black text-slate-500 font-mono">Chronologie des shows</span>
                  <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                    {focusedArtist.logs.map((log) => (
                      <div
                        key={log.id}
                        onClick={() => onSelectConcert(log)}
                        className="p-2 hover:bg-slate-900/50 rounded-lg text-xs flex justify-between items-center text-slate-300 font-medium cursor-pointer"
                      >
                        <span className="truncate pr-4">{log.venue}</span>
                        <span className="text-[10px] text-slate-550 shrink-0 font-mono">
                          {new Date(log.date).getFullYear()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
