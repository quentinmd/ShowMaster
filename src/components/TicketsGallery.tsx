/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ConcertLog, UpcomingEvent } from '../types';
import { getArtistMockImage, formatDate } from '../utils';
import {
  Ticket,
  Search,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Filter,
  Calendar,
  Sparkles,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

interface TicketsGalleryProps {
  concerts: ConcertLog[];
  upcoming: UpcomingEvent[];
  onSelectConcert: (concert: ConcertLog) => void;
  onNavigate: (tab: string) => void;
}

export default function TicketsGallery({
  concerts,
  upcoming,
  onSelectConcert,
  onNavigate
}: TicketsGalleryProps) {
  const [search, setSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [maskSensitiveInfo, setMaskSensitiveInfo] = useState(true);

  // Extract all items having tickets
  const pastTicketsList = concerts.filter((c) => !!c.ticketUrl);
  const futureTicketsList = upcoming.filter((u) => !!u.ticketUrl);

  const combinedTickets = [
    ...pastTicketsList.map((c) => ({
      id: c.id,
      artistName: c.artistName,
      date: c.date,
      venue: c.venue,
      city: c.city,
      isPrivate: c.isTicketPrivate || false,
      isUpcoming: false,
      ticketUrl: c.ticketUrl || '',
      original: c
    })),
    ...futureTicketsList.map((u) => ({
      id: u.id,
      artistName: u.artistName,
      date: u.date,
      venue: u.venue,
      city: u.city,
      isPrivate: false,
      isUpcoming: true,
      ticketUrl: u.ticketUrl || '',
      original: u
    }))
  ];

  // Filters years
  const ticketYears = Array.from(
    new Set(combinedTickets.map((t) => new Date(t.date).getFullYear().toString()))
  ).sort((a, b) => b.localeCompare(a));

  // Apply filters
  const filteredTickets = combinedTickets.filter((t) => {
    const matchSearch = t.artistName.toLowerCase().includes(search.toLowerCase()) || t.venue.toLowerCase().includes(search.toLowerCase());
    const ticketYear = new Date(t.date).getFullYear().toString();
    const matchYear = selectedYear === 'all' || ticketYear === selectedYear;
    return matchSearch && matchYear;
  });

  return (
    <div className="space-y-6 pb-10">
      {/* Title section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase flex items-center gap-2">
            <Ticket className="w-8 h-8 text-pink-500 animate-pulse" />
            <span>Digital Ticket Wallet</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Conservez tous vos tickets d’entrée dans une galerie dédiée et sécurisée.
          </p>
        </div>

        {/* Global Mask Controls */}
        <button
          onClick={() => setMaskSensitiveInfo(!maskSensitiveInfo)}
          className={`px-4 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            maskSensitiveInfo
              ? 'bg-purple-605/10 border-purple-500/20 text-purple-400 font-bold'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          {maskSensitiveInfo ? (
            <>
              <EyeOff className="w-4 h-4 text-pink-500" />
              <span>Masquer les Code-barres</span>
            </>
          ) : (
            <>
              <Eye className="w-4 h-4 text-emerald-400" />
              <span>Révéler les Code-barres</span>
            </>
          )}
        </button>
      </div>

      {/* Info notice about QR/Barcode protection */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl text-xs text-slate-400 flex gap-3">
        <Info className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-slate-205">Protection des informations sensibles :</span>
          <p>
            ShowStars protège vos QR codes, références et codes d'accès uniques de concerts contre les regards indiscrets en y appliquant un filtre flouté. Vous pouvez désactiver ce filtre à tout moment en cliquant sur le bouton de bascule ou en survolant un billet.
          </p>
        </div>
      </div>

      {/* Filter and Search Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher un billet par artiste ou par salle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:outline-none"
          />
        </div>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="bg-slate-900 border border-slate-800 text-slate-305 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-605 capitalize"
        >
          <option value="all">Toutes les années</option>
          {ticketYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Tickets Display Grid */}
      {filteredTickets.length === 0 ? (
        <div className="text-center py-20 bg-slate-950/40 border border-dashed border-slate-900 rounded-2xl">
          <Ticket className="w-12 h-12 text-slate-700 mx-auto mb-4" />
          <h3 className="text-slate-300 font-bold text-lg">Aucun billet archivé</h3>
          <p className="text-slate-500 text-sm mt-1">
            Ajoutez un souvenir ou planifiez un concert en y insérant une preuve ou image de billet pour la conserver ici.
          </p>
          <button
            onClick={() => onNavigate('addlive')}
            className="mt-6 px-5 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs"
          >
            Importer mon premier billet !
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTickets.map((t) => (
            <motion.div
              layout
              key={t.id}
              whileHover={{ scale: 1.01 }}
              className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-[0_4px_25px_rgba(236,72,153,0.1)] transition relative flex flex-col justify-between"
            >
              {/* Card visual elements */}
              <div className="p-5 font-mono space-y-3 relative">
                {/* Header indicators */}
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-pink-500 font-extrabold tracking-widest uppercase">
                    {t.isUpcoming ? '✦ FUTUR BILLET' : '★ PASSE ARCHIVÉ'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {t.isPrivate ? (
                      <span className="flex items-center gap-1 text-pink-400 font-bold bg-pink-955/20 px-2 py-0.5 rounded border border-pink-500/20">
                        <Lock className="w-3 h-3" /> PRIVÉ
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-955/20 px-2 py-0.5 rounded border border-emerald-500/15">
                        <Unlock className="w-3 h-3" /> PUBLIC
                      </span>
                    )}
                  </div>
                </div>

                {/* Event Name */}
                <div className="space-y-0.5 pt-1">
                  <h3 className="text-xl font-bold tracking-tight text-slate-100 truncate uppercase">
                    {t.artistName}
                  </h3>
                  <div className="text-xs text-slate-400 truncate">{t.venue}</div>
                </div>

                {/* Meta layout */}
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 border-t border-b border-slate-900 py-3 mt-4">
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-550">VILLE</span>
                    <span className="font-bold text-slate-300">{t.city}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-550">DATE</span>
                    <span className="font-bold text-slate-300">{formatDate(t.date)}</span>
                  </div>
                </div>

                {/* QR barcode cover simulation */}
                <div className="mt-4 relative">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-550 mb-1.5">CODE DE SÉCURITÉ</span>
                  <div className="h-10 bg-slate-900 border border-slate-805 rounded-xl flex items-center justify-around overflow-hidden px-3 relative">
                    {/* Fake barcode bars */}
                    <div className={`w-full h-full flex items-center justify-around px-1 ${maskSensitiveInfo ? 'blur-[5px]' : ''} transition-all duration-300 opacity-80`}>
                      <span className="h-full bg-slate-300 w-1 inline-block" />
                      <span className="h-full bg-slate-300 w-0.5 inline-block" />
                      <span className="h-full bg-slate-300 w-2 inline-block" />
                      <span className="h-full bg-slate-300 w-0.5 inline-block" />
                      <span className="h-full bg-slate-300 w-1.5 inline-block" />
                      <span className="h-full bg-slate-300 w-0.5 inline-block" />
                      <span className="h-full bg-slate-300 w-1 inline-block" />
                      <span className="h-full bg-slate-300 w-0.5 inline-block" />
                      <span className="h-full bg-slate-300 w-2.5 inline-block" />
                      <span className="h-full bg-slate-300 w-1 inline-block" />
                    </div>

                    {/* Sensitive Info Privacy locks block */}
                    {maskSensitiveInfo && (
                      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center gap-1.5 text-[10px] text-pink-305 font-bold uppercase tracking-widest select-none select-none">
                        <Lock className="w-3.5 h-3.5 text-pink-400" />
                        <span>INFORMATIONS SÉCURISÉES</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom detail action bar redirect */}
              <div
                onClick={() => {
                  if (!t.isUpcoming) {
                    onSelectConcert(t.original as any);
                  } else {
                    onNavigate('upcoming');
                  }
                }}
                className="bg-slate-900/50 hover:bg-slate-900 p-3.5 text-center text-[10px] tracking-wider uppercase font-bold text-slate-400 hover:text-white transition cursor-pointer border-t border-slate-900"
              >
                {t.isUpcoming ? 'Consulter mon agenda' : 'Examiner la fiche live'}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
