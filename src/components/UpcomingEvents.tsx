/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { UpcomingEvent } from '../types';
import { calculateCountdown, formatDate } from '../utils';
import {
  Calendar,
  Clock,
  Ticket,
  Bell,
  BellOff,
  Trash2,
  AlertCircle,
  Plus,
  Compass,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface UpcomingEventsProps {
  events: UpcomingEvent[];
  onDeleteEvent: (id: string) => void;
  onToggleReminder: (id: string) => void;
  onNavigate: (tab: string) => void;
}

export default function UpcomingEvents({
  events,
  onDeleteEvent,
  onToggleReminder,
  onNavigate
}: UpcomingEventsProps) {
  // Force rerender every minute to update countdown metrics
  const [time, setTime] = useState(Date.now());
  useEffect(() => {
    const interval = setInterval(() => setTime(Date.now()), 60500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 pb-10">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white uppercase">
            Mon Agenda Live
          </h1>
          <p className="text-white/50 text-sm mt-1">
            Gérez vos futurs concerts, suivez les comptes à rebours et préparez vos billets d'accès.
          </p>
        </div>

        <button
          onClick={() => onNavigate('addlive')}
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 font-bold text-sm text-white tracking-tight flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-purple-900/35 hover:shadow-purple-900/60 transition duration-300 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Prévoir un concert +</span>
        </button>
      </div>

      {/* Grid count list */}
      {events.length === 0 ? (
        <div className="text-center py-20 bg-white/5 border border-dashed border-white/10 rounded-2xl">
          <Calendar className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <h3 className="text-white/80 font-bold text-lg">Aucun concert prévu</h3>
          <p className="text-white/40 text-sm mt-1 max-w-md mx-auto">
            Vous n'avez planifié aucune sortie musicale ou spectacle à venir. Explorez notre catalogue ou ajoutez-en manuellement.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button
              onClick={() => onNavigate('discovery')}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 font-bold text-xs text-white uppercase cursor-pointer"
            >
              Découvrir à proximité
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e) => {
            const count = calculateCountdown(e.date);
            const isCritical = count.days < 7 && !count.isPast;

            return (
              <motion.div
                layout
                key={e.id}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl overflow-hidden p-5 flex flex-col justify-between hover:border-white/20 transition relative group"
              >
                {/* Left accent color based on urgency */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  count.isPast
                    ? 'bg-white/10'
                    : isCritical
                    ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                    : 'bg-purple-600'
                }`} />

                <div className="space-y-4">
                  {/* Status header badge */}
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-mono text-white/40 font-extrabold uppercase">
                      {formatDate(e.date)}
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full font-bold font-mono text-[9px] uppercase tracking-wider ${
                      e.status === 'ticket_bought'
                        ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/15'
                        : e.status === 'wishlist'
                        ? 'bg-amber-955/40 text-amber-500 border border-amber-500/10'
                        : 'bg-indigo-955/40 text-indigo-400 border border-indigo-500/15'
                    }`}>
                      {e.status === 'ticket_bought' ? 'Billet Acheté ✓' : e.status === 'wishlist' ? 'Wishlist' : 'Prévu'}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-white leading-tight uppercase group-hover:text-purple-400 transition truncate">
                      {e.artistName}
                    </h3>
                    <div className="text-xs text-white/40 truncate font-semibold">
                      {e.venue}, {e.city}
                    </div>
                  </div>

                  {/* Realtime dynamic countdown component */}
                  {!count.isPast ? (
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-white/40 uppercase tracking-wide">
                        <Clock className={`w-4 h-4 shrink-0 col ${isCritical ? 'text-red-500 animate-pulse' : 'text-purple-450'}`} />
                        <span>Commence dans :</span>
                      </div>
                      <div className="font-mono font-extrabold text-[13px] text-purple-400 flex gap-1">
                        {count.days > 30 && (
                          <span>
                            {Math.floor(count.days / 30)}m <span className="text-[10px] text-white/10 font-normal">・</span>
                          </span>
                        )}
                        <span>
                          {count.days % 30}j <span className="text-[10px] text-white/10 font-normal">:</span>
                        </span>
                        <span>
                          {count.hours}h
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-xs font-bold text-white/30 flex items-center gap-2 font-mono justify-center">
                      <AlertCircle className="w-4 h-4 shrink-0 text-white/20" />
                      <span>EVENEMENT TERMINE</span>
                    </div>
                  )}
                </div>

                {/* Actions utility line */}
                <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {/* Toggle notification rule */}
                    <button
                      onClick={() => onToggleReminder(e.id)}
                      className={`p-2 rounded-xl border transition cursor-pointer ${
                        e.reminderEnabled
                          ? 'bg-purple-605/10 border-purple-500/20 text-purple-400'
                          : 'bg-white/5 border-white/5 text-white/30 hover:text-white/60'
                      }`}
                    >
                      {e.reminderEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                    </button>

                    {/* Delete entry */}
                    <button
                      onClick={() => {
                        if (confirm('Voulez-vous retirer cet événement à venir de ShowStars ?')) {
                          onDeleteEvent(e.id);
                        }
                      }}
                      className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-red-950/20 hover:border-red-500/20 text-white/30 hover:text-red-400 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Simulate wallet download if ticketUrl is present! */}
                  {e.ticketUrl ? (
                    <span className="text-[9px] font-bold tracking-widest text-emerald-405 bg-emerald-950/40 border border-emerald-500/10 px-3 py-1.5 rounded-lg flex items-center gap-1 leading-none uppercase font-mono">
                      <Ticket className="w-3.5 h-3.5" />
                      <span>Ticket pret</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => {
                        alert('Redirection simulée vers le guichet de vente (Fnac, Ticketmaster, Dice, Shotgun...).');
                      }}
                      className="text-[10px] font-bold text-purple-400 hover:underline cursor-pointer flex items-center gap-1 font-mono tracking-wider uppercase leading-none"
                    >
                      <span>Acheter un billet</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
