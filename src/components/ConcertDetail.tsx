/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ConcertLog, Comment } from '../types';
import { getArtistMockImage, formatDate } from '../utils';
import {
  Star,
  MapPin,
  Calendar,
  Heart,
  MessageSquare,
  Users,
  Music,
  Trash2,
  Lock,
  Globe,
  Plus,
  Ticket,
  ChevronLeft
} from 'lucide-react';
import { db } from '../lib/firebase';
import { motion } from 'motion/react';

interface ConcertDetailProps {
  concert: ConcertLog;
  currentUserId: string;
  currentUserDisplayName: string;
  onClose: () => void;
  onDelete: (id: string) => void;
  onAddComment: (comment: Comment) => void;
  comments: Comment[];
  likesCount: number;
  hasLiked: boolean;
  onToggleLike: (concertId: string) => void;
}

export default function ConcertDetail({
  concert,
  currentUserId,
  currentUserDisplayName,
  onClose,
  onDelete,
  onAddComment,
  comments,
  likesCount,
  hasLiked,
  onToggleLike
}: ConcertDetailProps) {
  const [newCommentText, setNewCommentText] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);

  const isOwner = concert.userId === currentUserId;

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    try {
      const commentRecord: Comment = {
        id: `comment_${Date.now()}`,
        userId: currentUserId || 'guest',
        userDisplayName: currentUserDisplayName || 'Invité',
        userPhotoURL: '',
        concertId: concert.id,
        text: newCommentText.trim(),
        createdAt: new Date().toISOString()
      };
      onAddComment(commentRecord);
      setNewCommentText('');
      setCommentError(null);
    } catch (err: any) {
      setCommentError('Impossible d’ajouter le commentaire. Veuillez réessayer.');
    }
  };

  const getSubRatingLabel = (score: number) => {
    if (score >= 4.5) return 'Exceptionnel';
    if (score >= 4) return 'Trés bon';
    if (score >= 3) return 'Correct';
    if (score >= 2) return 'Médiocre';
    return 'Mauvais';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Back navigation */}
      <button
        onClick={onClose}
        className="flex items-center gap-1.5 text-xs text-purple-400 font-bold uppercase tracking-wider hover:underline cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Retour au journal</span>
      </button>

      {/* Visual Header Banner */}
      <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden border border-slate-900 bg-slate-900 shadow-lg">
        <img
          src={concert.photos?.[0] || getArtistMockImage(concert.artistName)}
          alt={concert.artistName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35"
        />
        {/* Glowing gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        {/* Headings inside Banner */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-widest bg-purple-500/20 text-purple-305 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                {concert.type === 'comedy_show' ? 'Comedy' : concert.type}
              </span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                {concert.isTicketPrivate ? (
                  <span className="flex items-center gap-1 text-pink-400">
                    <Lock className="w-3 h-3" /> Privé
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-emerald-450">
                    <Globe className="w-3 h-3" /> Public
                  </span>
                )}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase leading-none">
              {concert.artistName}
            </h1>
            {concert.eventName && (
              <p className="text-slate-400 text-sm font-medium">{concert.eventName}</p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-310 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>{concert.venue}, {concert.city} ({concert.country})</span>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>{formatDate(concert.date)}</span>
              </span>
            </div>
          </div>

          {/* Large Floating Star Rating */}
          <div className="flex items-center gap-2 bg-slate-950/80 p-4 border border-slate-900 rounded-2xl shrink-0 backdrop-blur-md">
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black leading-none mb-1">SCORE TOTAL</div>
              <div className="text-xl font-black text-yellow-405 leading-none font-mono">
                {concert.rating.toFixed(1)} <span className="text-xs text-slate-500 font-normal">/ 5</span>
              </div>
            </div>
            <Star className="w-8 h-8 fill-yellow-500 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: review, photos, setlist */}
        <div className="lg:col-span-2 space-y-6">
          {/* Critique description */}
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl">
            <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider mb-4">
              Mon Avis & Critique
            </h3>
            {concert.review ? (
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap italic">
                "{concert.review}"
              </p>
            ) : (
              <p className="text-slate-600 text-sm font-medium">Aucun avis rédigé pour ce souvenir.</p>
            )}

            {/* Tags line */}
            {concert.tags && concert.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-6 mt-6 border-t border-slate-900">
                {concert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] bg-slate-900 border border-slate-800 text-slate-405 px-3 py-1 rounded-full font-bold font-mono uppercase tracking-wider"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Photo gallery */}
          {concert.photos && concert.photos.length > 0 && (
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl">
              <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider mb-4">
                Galerie Photos live
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {concert.photos.map((ph, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.01 }}
                    className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-805"
                  >
                    <img
                      src={ph}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Setlist */}
          {concert.setlist && concert.setlist.length > 0 && (
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl">
              <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider mb-4 flex items-center gap-1.5">
                <Music className="w-4 h-4 text-purple-400" />
                <span>Setlist du spectacle</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {concert.setlist.map((track, i) => (
                  <div
                    key={i}
                    className="p-2 bg-slate-900/30 rounded-lg text-xs flex justify-between items-center text-slate-300 font-medium"
                  >
                    <span>
                      {i + 1}. {track}
                    </span>
                    <span className="text-[10px] text-slate-550 font-mono">TRACK</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Comments system */}
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-4">
            <h3 className="font-extrabold text-sm uppercase text-slate-405 tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4_5 h-4_5" />
              <span>Commentaires ({comments.length})</span>
            </h3>

            {/* Comments list */}
            {comments.length === 0 ? (
              <p className="text-xs text-slate-600 italic py-2">Aucun commentaire sur ce souvenir de concert.</p>
            ) : (
              <div className="divide-y divide-slate-900 space-y-4 max-h-80 overflow-y-auto pr-1">
                {comments.map((comm) => (
                  <div key={comm.id} className="pt-4 flex gap-3 text-xs leading-relaxed">
                    <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-200 flex items-center justify-center font-extrabold select-none uppercase shadow">
                      {comm.userDisplayName ? comm.userDisplayName.charAt(0) : '?'}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-slate-300">{comm.userDisplayName}</span>
                        <span className="text-[10px] font-mono text-slate-550">
                          {formatDate(comm.createdAt)}
                        </span>
                      </div>
                      <p className="text-slate-400 font-medium">{comm.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Comment sub form */}
            <form onSubmit={handlePostComment} className="flex gap-2 pt-4 border-t border-slate-900">
              <input
                type="text"
                placeholder="Ajouter une réaction ou poser une question..."
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-slate-250 text-xs focus:outline-none focus:border-purple-605"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-500 transition cursor-pointer"
              >
                Commenter
              </button>
            </form>
          </div>
        </div>

        {/* Right column: detailed stats, ticket, owner controls */}
        <div className="space-y-6">
          {/* Specific Rating barometers */}
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-4.5">
            <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider">
              Analyse de l'expérience
            </h3>

            {[
              { label: 'Ambiance public', rating: concert.ratingAmbiance || 5 },
              { label: 'Scénographie', rating: concert.ratingScenography || 5 },
              { label: 'Qualité du Son', rating: concert.ratingSound || 5 },
              { label: 'Performance Artiste', rating: concert.ratingPerformance || 5 },
              { label: 'Lieu / Salle', rating: concert.ratingVenue || 5 }
            ].map((sub, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-450 uppercase">
                  <span>{sub.label}</span>
                  <span className="text-slate-300 font-mono">
                    {sub.rating} <span className="text-slate-500">/ 5</span>
                  </span>
                </div>
                {/* Horizontal progress representation */}
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${(sub.rating / 5) * 100}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                  />
                </div>
                <div className="text-[10px] text-purple-400 font-semibold italic text-right leading-none">
                  {getSubRatingLabel(sub.rating)}
                </div>
              </div>
            ))}
          </div>

          {/* Companions list */}
          {concert.companions && concert.companions.length > 0 && (
            <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl">
              <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider mb-4 flex items-center gap-1">
                <Users className="w-4 h-4 text-emerald-400" />
                <span>Accompagnateurs</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {concert.companions.map((comp) => (
                  <span
                    key={comp}
                    className="px-3 py-1 bg-slate-900 border border-slate-800 text-slate-300 rounded-full text-xs font-bold font-mono"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Social likes control box */}
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs text-slate-500 uppercase tracking-widest font-black leading-none">Social</span>
              <div className="text-sm font-bold text-slate-300">{likesCount} réaction{likesCount > 1 ? 's' : ''}</div>
            </div>

            <button
              onClick={() => onToggleLike(concert.id)}
              className={`p-3 rounded-xl border transition cursor-pointer flex items-center gap-1.5 ${
                hasLiked
                  ? 'bg-red-950/20 text-red-500 border-red-500/20 hover:bg-slate-900'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-red-400 hover:bg-slate-800'
              }`}
            >
              <Heart className={`w-5 h-5 ${hasLiked ? 'fill-red-500 text-red-505 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : ''}`} />
              <span className="text-xs font-bold">{hasLiked ? 'Aimé' : 'Liker'}</span>
            </button>
          </div>

          {/* Digital entry wallet barcode check */}
          {concert.ticketUrl && !concert.isTicketPrivate && (
            <div className="bg-slate-950 border border-slate-900 p-6 rounded-2xl space-y-4">
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-emerald-450 flex items-center gap-1.5">
                <Ticket className="w-4 h-4" />
                <span>Ticket Archivė Valide</span>
              </h3>
              <div className="aspect-[4/2] border border-dashed border-slate-800 rounded-xl overflow-hidden bg-slate-900 p-4 relative flex flex-col justify-between font-mono">
                <div className="text-[10px] text-pink-400 font-black">SHOWSTARS DECRYPTER</div>
                <div className="text-sm font-bold text-slate-200 truncate">{concert.artistName}</div>
                {/* Fake Barcode visualization */}
                <div className="h-6 bg-slate-950 border border-slate-800 rounded flex items-center justify-around overflow-hidden px-2 opacity-75">
                  <span className="h-full bg-slate-400 w-1 inline-block" />
                  <span className="h-full bg-slate-300 w-0.5 inline-block" />
                  <span className="h-full bg-slate-400 w-1.5 inline-block" />
                  <span className="h-full bg-slate-300 w-0.5 inline-block" />
                  <span className="h-full bg-slate-400 w-1 inline-block" />
                  <span className="h-full bg-slate-400 w-2 inline-block" />
                  <span className="h-full bg-slate-305 w-0.5 inline-block" />
                </div>
              </div>
            </div>
          )}

          {/* Owner command controls */}
          {isOwner && (
            <div className="bg-slate-910/20 border border-red-500/10 p-5 rounded-2xl space-y-3">
              <span className="text-xs text-red-405 uppercase font-bold tracking-widest block font-mono">Zone de Danger</span>
              <p className="text-[11px] text-slate-500 leading-normal">
                Cette action est réversible uniquement si vous sauvegardez une copie locale de vos souvenirs de live.
              </p>
              <button
                _id="delete_concert_btn"
                onClick={() => {
                  if (confirm('Êtes-vous sûr de vouloir supprimer définitivement ce concert de votre journal ?')) {
                    onDelete(concert.id);
                  }
                }}
                className="w-full py-3 bg-red-950/30 border border-red-500/20 rounded-xl hover:bg-red-950/60 hover:text-white text-xs font-bold text-red-200 transition cursor-pointer flex justify-center items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                <span>Supprimer du journal</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
