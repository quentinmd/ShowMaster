/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ConcertLog, UpcomingEvent } from '../types';
import {
  Music,
  MapPin,
  Star,
  Activity,
  Plus,
  Ticket,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Award,
  Calendar
} from 'lucide-react';
import { formatDate } from '../utils';

interface DashboardProps {
  concerts: ConcertLog[];
  upcoming: UpcomingEvent[];
  onNavigate: (tab: string) => void;
  onSelectConcert: (concert: ConcertLog) => void;
  userDisplayName: string;
}

export default function Dashboard({
  concerts,
  upcoming,
  onNavigate,
  onSelectConcert,
  userDisplayName
}: DashboardProps) {
  // Aggregate stats
  const totalConcerts = concerts.length;
  const uniqueArtists = new Set(concerts.map((c) => c.artistName.trim().toLowerCase())).size;
  const uniqueVenues = new Set(concerts.map((c) => c.venue.trim().toLowerCase())).size;

  const totalRatingSum = concerts.reduce((acc, c) => acc + c.rating, 0);
  const averageRating = totalConcerts > 0 ? (totalRatingSum / totalConcerts).toFixed(1) : '0.0';

  // Sort upcoming to show nearest
  const sortedUpcoming = [...upcoming]
    .filter((e) => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  // Recent lives
  const recentLives = [...concerts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  // Type break down counts
  const typeCounts = concerts.reduce((acc, current) => {
    acc[current.type] = (acc[current.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-8 pb-10">
      {/* Header Glow Title */}
      <div className="relative">
        <div className="absolute -top-10 left-10 w-48 h-48 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white uppercase">
              Tableau de bord
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Ravi de vous revoir, <span className="text-purple-400 font-extrabold">{userDisplayName}</span>. Prêt pour un nouveau live ?
            </p>
          </div>
          <button
            onClick={() => onNavigate('addlive')}
            className="self-start md:self-center px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm tracking-tight hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter un souvenir</span>
          </button>
        </div>
      </div>

      {/* Primary Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          {
            title: 'Concerts vus',
            value: totalConcerts,
            sub: 'Événements live',
            icon: Music,
            color: 'text-purple-400 bg-purple-500/10 border-purple-500/15'
          },
          {
            title: 'Artistes vus',
            value: uniqueArtists,
            sub: 'Groupes et solos',
            icon: Sparkles,
            color: 'text-pink-400 bg-pink-500/10 border-pink-500/15'
          },
          {
            title: 'Lieux visités',
            value: uniqueVenues,
            sub: 'Salles & Festivals',
            icon: MapPin,
            color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/15'
          },
          {
            title: 'Note moyenne',
            value: `${averageRating} / 5`,
            sub: 'Avis du journal',
            icon: Star,
            color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/15'
          }
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 shadow-md backdrop-blur-md hover:border-white/20 transition relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-white/40 font-bold">
                  {stat.title}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${stat.color}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <div className="text-2xl md:text-3xl font-black text-white font-mono">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 mt-1 font-medium">{stat.sub}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent & Starred Concerts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-extrabold text-lg text-white uppercase tracking-tight flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400" />
                <span>Récemment vus</span>
              </h3>
              <button
                onClick={() => onNavigate('mylives')}
                className="text-xs text-purple-400 hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>Voir mon journal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentLives.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-white/10 rounded-xl bg-white/5">
                <Music className="w-10 h-10 text-white/20 mx-auto mb-3" />
                <p className="text-white/40 font-medium text-sm">Aucun concert enregistré pour le moment.</p>
                <button
                  onClick={() => onNavigate('addlive')}
                  className="mt-3 text-xs bg-purple-600/20 text-purple-300 font-bold px-4 py-2 rounded-xl border border-purple-500/20 hover:bg-purple-600/30 transition cursor-pointer"
                >
                  Ajouter mon premier show
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recentLives.map((c) => (
                  <motion.div
                    key={c.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => onSelectConcert(c)}
                    className="p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:border-white/20 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="font-extrabold text-white leading-tight truncate">
                          {c.artistName}
                        </div>
                        <span className="text-[10px] bg-purple-500/12 text-purple-300 border border-purple-500/15 px-2 py-0.5 rounded-full capitalize">
                          {c.type === 'comedy_show' ? 'Comedy' : c.type}
                        </span>
                      </div>
                      {c.eventName && (
                        <div className="text-xs text-white/40 truncate mt-0.5">{c.eventName}</div>
                      )}
                      <div className="text-[11px] text-white/50 mt-2 flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        <span>{c.venue}, {c.city}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-4">
                      <span className="text-[10px] text-white/40 font-mono">
                        {formatDate(c.date)}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(c.rating)
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-white/10'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Personal Live distribution metrics */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
            <h3 className="font-extrabold text-lg text-white uppercase tracking-tight mb-5 flex items-center gap-2">
              <Award className="w-5 h-5 text-pink-400" />
              <span>Répartition par Type</span>
            </h3>

            {totalConcerts === 0 ? (
              <p className="text-xs text-white/40">Ajoutez des concerts pour voir la répartition.</p>
            ) : (
              <div className="space-y-4">
                {(['concert', 'festival', 'theatre', 'spectacle', 'dj_set', 'comedy_show'] as const).map(
                  (type) => {
                    const count = typeCounts[type] || 0;
                    const pct = totalConcerts > 0 ? (count / totalConcerts) * 100 : 0;
                    return (
                      <div key={type} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-white/60">
                          <span>{type === 'dj_set' ? 'DJ Set' : type === 'comedy_show' ? 'Comedy Show' : type}</span>
                          <span className="text-white/40">{count} vu{count > 1 ? 's' : ''} ({pct.toFixed(0)}%)</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8 }}
                            className={`h-full rounded-full ${
                              type === 'concert'
                                ? 'bg-purple-500'
                                : type === 'festival'
                                ? 'bg-pink-500'
                                : type === 'dj_set'
                                ? 'bg-emerald-500'
                                : 'bg-blue-500'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Next Shows Countdowns */}
        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-extrabold text-lg text-white uppercase tracking-tight flex items-center gap-2">
                <Ticket className="w-5 h-5 text-pink-400" />
                <span>Mes Billets à venir</span>
              </h3>
              <button
                onClick={() => onNavigate('upcoming')}
                className="text-xs text-purple-400 hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>Voir tout</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {sortedUpcoming.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-white/10 rounded-xl bg-white/5">
                <Calendar className="w-8 h-8 text-white/20 mx-auto mb-2" />
                <p className="text-xs text-white/40 leading-relaxed">
                  Aucun événement futur configuré. Envie d'un nouveau live ?
                </p>
                <button
                  onClick={() => onNavigate('upcoming')}
                  className="mt-3 text-[11px] text-pink-400 font-bold hover:underline"
                >
                  Ajouter un futur billet
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedUpcoming.map((item) => {
                  const daysLeft = Math.ceil(
                    (new Date(item.date).getTime() - new Date().getTime()) /
                      (1000 * 60 * 60 * 24)
                  );
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between relative overflow-hidden backdrop-blur-sm hover:border-white/25 transition duration-300"
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-extrabold text-white">{item.artistName}</div>
                        <div className="text-xs text-white/40">{item.venue}</div>
                        <div className="text-[10px] text-white/30 font-mono">
                          {formatDate(item.date)}
                        </div>
                      </div>

                      <div className="text-right">
                        {daysLeft > 0 ? (
                          <div className="bg-purple-950/40 border border-purple-500/20 rounded-lg px-2.5 py-1 text-center">
                            <span className="text-sm font-black text-purple-400 font-mono">{daysLeft}</span>
                            <div className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Jours</div>
                          </div>
                        ) : (
                          <span className="text-xs text-emerald-400 font-bold bg-emerald-900/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                            Aujourd’hui !
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Social Mini Feed Preview */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
            <h3 className="font-extrabold text-lg text-white uppercase tracking-tight mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span>Activités recommandées</span>
            </h3>

            <div className="space-y-3.5">
              <div className="flex gap-3 text-xs border-b border-white/10 pb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-black shrink-0 shadow-sm shadow-purple-900/30">
                  S
                </div>
                <div>
                  <p className="text-white/80 font-medium leading-tight">
                    <span className="font-bold text-white">Sarah</span> a aimé le concert de{' '}
                    <span className="text-purple-400 font-bold">Coldplay</span> au Groupama Stadium.
                  </p>
                  <span className="text-[10px] text-white/40 block mt-1">Il y a 2 heures</span>
                </div>
              </div>

              <div className="flex gap-3 text-xs">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-blue-500 flex items-center justify-center text-white font-black shrink-0 shadow-sm shadow-emerald-900/30">
                  L
                </div>
                <div>
                  <p className="text-white/80 font-medium leading-tight">
                    <span className="font-bold text-white">Lucas</span> a posté un avis 5★ sur{' '}
                    <span className="text-purple-400 font-bold">The Weeknd</span>.
                  </p>
                  <span className="text-[10px] text-white/40 block mt-1">Il y a 1 jour</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
