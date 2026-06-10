/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ConcertLog, UpcomingEvent, EventType } from '../types';
import {
  Plus,
  Trash2,
  Star,
  Ticket,
  Image as ImageIcon,
  FolderOpen,
  Calendar,
  Save,
  Tag,
  Users,
  Compass,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface AddLiveProps {
  onSaveConcert: (concert: ConcertLog) => void;
  onSaveUpcoming: (event: UpcomingEvent) => void;
  onNavigate: (tab: string) => void;
  currentUserId: string;
}

export default function AddLive({
  onSaveConcert,
  onSaveUpcoming,
  onNavigate,
  currentUserId
}: AddLiveProps) {
  const [activeFormTab, setActiveFormTab] = useState<'past' | 'future'>('past');

  // Shared Common State
  const [artistName, setArtistName] = useState('');
  const [eventName, setEventName] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [city, setCity] = useState('Paris');
  const [country, setCountry] = useState('France');
  const [type, setType] = useState<EventType>('concert');

  // Past Show Specifics
  const [globalRating, setGlobalRating] = useState<number>(5);
  const [ratingAmbiance, setRatingAmbiance] = useState<number>(5);
  const [ratingScenography, setRatingScenography] = useState<number>(5);
  const [ratingSound, setRatingSound] = useState<number>(5);
  const [ratingPerformance, setRatingPerformance] = useState<number>(5);
  const [ratingVenue, setRatingVenue] = useState<number>(5);

  const [review, setReview] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [ticketUrl, setTicketUrl] = useState('');
  const [isTicketPrivate, setIsTicketPrivate] = useState(false);

  // Setlist dynamic array state
  const [songInput, setSongInput] = useState('');
  const [setlist, setSetlist] = useState<string[]>([]);

  // Friends companions dynamic array state
  const [companionInput, setCompanionInput] = useState('');
  const [companions, setCompanions] = useState<string[]>([]);

  // Selected tags array state
  const [selectedTags, setSelectedTags] = useState<string[]>(['fosse']);

  // Future Event Specifics
  const [futureStatus, setFutureStatus] = useState<'prevu' | 'ticket_bought' | 'wishlist'>('ticket_bought');
  const [reminderEnabled, setReminderEnabled] = useState(true);

  // Form Submission handles
  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (songInput.trim()) {
      setSetlist([...setlist, songInput.trim()]);
      setSongInput('');
    }
  };

  const handleAddCompanion = (e: React.FormEvent) => {
    e.preventDefault();
    if (companionInput.trim()) {
      setCompanions([...companions, companionInput.trim()]);
      setCompanionInput('');
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Mock auto photos selector
  const handleAddMockPhoto = () => {
    const mockURLs = [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80'
    ];
    const item = mockURLs[Math.floor(Math.random() * mockURLs.length)];
    if (!photos.includes(item)) {
      setPhotos([...photos, item]);
    }
  };

  const handleAddMockTicket = () => {
    // A standard ticket stub image URL from unsplash
    setTicketUrl(
      'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=500&auto=format&fit=crop&q=80'
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artistName || !date || !venue || !city) {
      alert('Veuillez remplir l’artiste, la date, la salle de concert et la ville.');
      return;
    }

    if (activeFormTab === 'past') {
      const concert: ConcertLog = {
        id: `concert_${Date.now()}`,
        userId: currentUserId || 'guest',
        userDisplayName: 'Moi',
        userPhotoURL: '',
        artistName,
        eventName: eventName || undefined,
        date,
        venue,
        city,
        country,
        type,
        rating: globalRating,
        ratingAmbiance,
        ratingScenography,
        ratingSound,
        ratingPerformance,
        ratingVenue,
        review,
        photos: photos.length > 0 ? photos : undefined,
        ticketUrl: ticketUrl || undefined,
        isTicketPrivate,
        setlist: setlist.length > 0 ? setlist : undefined,
        companions: companions.length > 0 ? companions : undefined,
        tags: selectedTags.length > 0 ? selectedTags : undefined,
        createdAt: new Date().toISOString()
      };
      onSaveConcert(concert);
      onNavigate('mylives');
    } else {
      const event: UpcomingEvent = {
        id: `upcoming_${Date.now()}`,
        userId: currentUserId || 'guest',
        artistName,
        date,
        venue,
        city,
        ticketUrl: ticketUrl || undefined,
        reminderEnabled,
        status: futureStatus,
        createdAt: new Date().toISOString()
      };
      onSaveUpcoming(event);
      onNavigate('upcoming');
    }
  };

  const allAvailableTags = [
    'incroyable',
    'émotion',
    'fosse',
    'gradins',
    'première fois',
    'festival',
    'VIP',
    'spectaculaire',
    'scène centrale',
    'barrière'
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      {/* Title block */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase">
          Enregistrer un événement
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Ajoutez un concert auquel vous avez assisté pour alimenter votre journal ou préparez un événement à venir.
        </p>
      </div>

      {/* Form tab selector */}
      <div className="flex border-b border-slate-900 p-0.5 space-x-1 bg-slate-950 rounded-xl max-w-md">
        <button
          onClick={() => setActiveFormTab('past')}
          className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeFormTab === 'past'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-310'
          }`}
        >
          ★ Concert déjà passé
        </button>
        <button
          onClick={() => setActiveFormTab('future')}
          className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeFormTab === 'future'
              ? 'bg-pink-600 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-310'
          }`}
        >
          ✦ Événement futur
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* SECTION 1: Core details */}
        <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-2">
            <FolderOpen className="text-purple-400 w-5 h-5" />
            <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">
              Informations générales
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                Nom de l'artiste ou groupe *
              </label>
              <input
                type="text"
                required
                placeholder="Ex. Dua Lipa, The Weeknd, Indochine..."
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                Nom du spectacle / de la Tournée
              </label>
              <input
                type="text"
                placeholder="Ex. Radical Optimism Tour (Optionnel)"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                Date de l'événement *
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-650"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                Type de spectacle *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as EventType)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605 capitalize"
              >
                <option value="concert">Concert</option>
                <option value="festival">Festival</option>
                <option value="theatre">Théâtre</option>
                <option value="spectacle">Spectacle</option>
                <option value="dj_set">DJ Set</option>
                <option value="comedy_show">Comedy Show</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                Salle / Lieu de concert *
              </label>
              <input
                type="text"
                required
                placeholder="Ex. Accor Arena, Stade de France..."
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                  Ville *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex. Paris"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                  Pays
                </label>
                <input
                  type="text"
                  placeholder="Ex. France"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2-A: Past Show Ratings & Reviews */}
        {activeFormTab === 'past' && (
          <div className="space-y-8">
            {/* Extended Ratings sliders */}
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-2">
                <Star className="text-yellow-405 w-5 h-5 fill-yellow-500/20" />
                <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">
                  Votre notation & Baromètres
                </h3>
              </div>

              {/* General 5 Stars selector */}
              <div className="p-4 bg-slate-900/30 rounded-xl border border-slate-900 flex flex-col items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Note Globale</span>
                <div className="flex gap-1.5 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setGlobalRating(star)}
                      className="p-1 cursor-pointer transition transform hover:scale-110"
                    >
                      <Star
                        className={`w-10 h-10 ${
                          star <= globalRating
                            ? 'fill-yellow-500 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]'
                            : 'text-slate-800 hover:text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-sm font-mono font-extrabold text-yellow-400">{globalRating} / 5 étoiles</span>
              </div>

              {/* Sub-ratings sliders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Note Ambiance du public', val: ratingAmbiance, set: setRatingAmbiance },
                  { label: 'Note Scénographie / Effets visuels', val: ratingScenography, set: setRatingScenography },
                  { label: 'Qualité du Son de la salle', val: ratingSound, set: setRatingSound },
                  { label: 'Performance de l’artiste / voix / instruments', val: ratingPerformance, set: setRatingPerformance },
                  { label: 'Note Lieu / Aménagements / Organisation', val: ratingVenue, set: setRatingVenue }
                ].map((crit, idx) => (
                  <div key={idx} className="space-y-2 bg-slate-900/20 p-4 border border-slate-900 rounded-xl">
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>{crit.label}</span>
                      <span className="text-purple-400 font-mono font-black">{crit.val} / 5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="0.5"
                      value={crit.val}
                      onChange={(e) => crit.set(Number(e.target.value))}
                      className="w-full accent-purple-500 h-1 bg-slate-800 rounded-lg cursor-pointer appearance-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Avis personnel & memories */}
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-2">
                <ImageIcon className="text-pink-400 w-5 h-5" />
                <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">
                  Souvenirs & Avis personnel
                </h3>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                  Votre Avis / Critique du spectacle
                </label>
                <textarea
                  placeholder="Racontez vos souvenirs, vos musiques préférées, la folie de la fosse, les décors..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  rows={4}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-605"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Photo memories section */}
                <div className="space-y-3">
                  <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Photos souvenir (.png, .jpg)</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleAddMockPhoto}
                      className="flex-1 py-3 text-center text-xs font-bold border border-slate-850 hover:bg-slate-900/50 hover:border-slate-800 transition rounded-xl text-slate-300 cursor-pointer flex justify-center items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4 text-pink-500" />
                      <span>Importer une photo</span>
                    </button>
                  </div>
                  {photos.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto py-1">
                      {photos.map((ph, i) => (
                        <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-800 select-none">
                          <img src={ph} alt="" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setPhotos(photos.filter((_, idx) => idx !== i))}
                            className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Digital ticket section */}
                <div className="space-y-3">
                  <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Billet / Ticket</span>
                  {!ticketUrl ? (
                    <button
                      type="button"
                      onClick={handleAddMockTicket}
                      className="w-full py-3 text-center text-xs font-bold border border-emerald-900/20 hover:bg-emerald-950/20 hover:border-emerald-900/40 transition rounded-xl text-emerald-400 cursor-pointer flex justify-center items-center gap-1.5"
                    >
                      <Ticket className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Importer mon billet</span>
                    </button>
                  ) : (
                    <div className="p-3 bg-slate-900/95 border border-slate-805 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <Ticket className="w-4 h-4 text-emerald-450 shrink-0" />
                        <span className="text-xs text-slate-300 font-mono truncate">ticket_uploaded.jpg</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTicketUrl('')}
                          className="p-1 hover:bg-slate-800 rounded text-red-405 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {ticketUrl && (
                    <label className="flex items-center gap-2.5 mt-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isTicketPrivate}
                        onChange={(e) => setIsTicketPrivate(e.target.checked)}
                        className="rounded border-slate-800 text-purple-600 focus:ring-opacity-0 h-4 w-4 bg-slate-900"
                      />
                      <span className="text-xs text-slate-500 font-medium">Masquer le billet sur le profil public (QR code privé)</span>
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* Setlist & Companions */}
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-2">
                <Users className="text-emerald-400 w-5 h-5" />
                <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">
                  Setlist & Accompagnateurs
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Setlist building form */}
                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Chansons jouées (Setlist)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ex. Blinding Lights, Starboy..."
                      value={songInput}
                      onChange={(e) => setSongInput(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddSong}
                      className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-500 transition cursor-pointer"
                    >
                      Ajouter
                    </button>
                  </div>
                  {setlist.length > 0 && (
                    <div className="p-3 bg-slate-900/30 rounded-xl space-y-1.5 border border-slate-900 max-h-36 overflow-y-auto">
                      {setlist.map((song, i) => (
                        <div key={i} className="flex justify-between items-center text-xs font-medium text-slate-300 pl-1">
                          <span>{i + 1}. {song}</span>
                          <button
                            type="button"
                            onClick={() => setSetlist(setlist.filter((_, idx) => idx !== i))}
                            className="text-slate-500 hover:text-red-405 p-0.5 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Companions friends array builder */}
                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Avec qui y étiez-vous ?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ex. Sarah, Lucas, Famille..."
                      value={companionInput}
                      onChange={(e) => setCompanionInput(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddCompanion}
                      className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-500 transition cursor-pointer"
                    >
                      Ajouter
                    </button>
                  </div>
                  {companions.length > 0 && (
                    <div className="p-3 bg-slate-900/30 rounded-xl flex flex-wrap gap-1 border border-slate-900 max-h-36 overflow-y-auto">
                      {companions.map((comp, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold font-mono">
                          <span>{comp}</span>
                          <button
                            type="button"
                            onClick={() => setCompanions(companions.filter((_, idx) => idx !== i))}
                            className="text-slate-500 hover:text-slate-300 cursor-pointer"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Dynamic system tags */}
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-2">
                <Tag className="text-purple-400 w-5 h-5" />
                <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">
                  Tags & Moments forts des Live
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {allAvailableTags.map((t) => {
                  const check = selectedTags.includes(t);
                  return (
                    <button
                      type="button"
                      key={t}
                      onClick={() => toggleTag(t)}
                      className={`px-4 py-2 text-xs font-bold rounded-full border transition cursor-pointer capitalize ${
                        check
                          ? 'bg-purple-600/15 border-purple-500/40 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.1)]'
                          : 'bg-slate-900/40 border-slate-850 text-slate-5s hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2-B: Future Event Specifics */}
        {activeFormTab === 'future' && (
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-2">
              <Calendar className="text-pink-400 w-5 h-5" />
              <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">
                Immersion Future
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                  Statut du live *
                </label>
                <select
                  value={futureStatus}
                  onChange={(e) => setFutureStatus(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none"
                >
                  <option value="ticket_bought">Billet acheté</option>
                  <option value="prevu">Prévu (en attente d'achat)</option>
                  <option value="wishlist">Simple envie d'y aller</option>
                </select>
              </div>

              {/* Upload billet mock for future countdown */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                  Importer mon billet d'entrée (Optionnel)
                </label>
                {!ticketUrl ? (
                  <button
                    type="button"
                    onClick={handleAddMockTicket}
                    className="w-full py-3.5 text-center text-xs font-bold border border-slate-800 hover:bg-slate-900 transition rounded-xl text-slate-400 cursor-pointer flex justify-center items-center gap-1"
                  >
                    <Plus className="w-4 h-4 text-pink-500" />
                    <span>Sélectionner le PDF ou l'image</span>
                  </button>
                ) : (
                  <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono">ticket_future_show.pdf</span>
                    <button
                      type="button"
                      onClick={() => setTicketUrl('')}
                      className="text-red-400 font-bold text-xs"
                    >
                      Supprimer
                    </button>
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={reminderEnabled}
                    onChange={(e) => setReminderEnabled(e.target.checked)}
                    className="rounded border-slate-800 text-purple-650 focus:ring-opacity-0 h-4 w-4 bg-slate-900"
                  />
                  <span className="text-xs text-slate-400 font-semibold">Activer les rappels de concert de ShowStars 24h avant</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Form action buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] text-white font-extrabold rounded-xl text-sm transition cursor-pointer flex justify-center items-center gap-2"
          >
            <Save className="w-4.5 h-4.5" />
            <span>Enregistrer dans mon journal</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="px-6 py-4 bg-slate-950 border border-slate-900 hover:bg-slate-900 text-slate-400 font-bold rounded-xl text-sm transition cursor-pointer"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
