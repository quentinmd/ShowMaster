/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Bell,
  Trash2,
  CheckCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsProps {
  profile: UserProfile;
  onUpdateProfile: (p: Partial<UserProfile>) => void;
  onResetDatabase: () => void;
}

export default function Settings({ profile, onUpdateProfile, onResetDatabase }: SettingsProps) {
  const [displayName, setDisplayName] = useState(profile.displayName || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [isPublic, setIsPublic] = useState(profile.isPublic !== false);
  const [notifyConcerteSoon, setNotifyConcerteSoon] = useState(true);
  const [notifySocialComments, setNotifySocialComments] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      displayName: displayName.trim(),
      bio: bio.trim(),
      isPublic
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-10">
      {/* Headings */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase flex items-center gap-2">
          <SettingsIcon className="w-8 h-8 text-indigo-500" />
          <span>Préférences</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Personnalisez votre compte, gérez vos notifications et configurez l'application.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-bold font-mono tracking-wider flex items-center justify-center gap-2">
          <CheckCircle className="w-4.5 h-4.5 animate-bounce text-emerald-450" />
          <span>MODIFICATIONS PROFILE ENREGISTREES AVEC SUCCES</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Profile Card Section */}
        <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-4">
          <div className="border-b border-slate-900 pb-3 mb-2 flex items-center gap-2">
            <User className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">Identité du Festivalier</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
            <div>
              <label className="block text-slate-500 font-bold uppercase tracking-wider mb-2 ml-1">Nom d'affichage</label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Ex. RockFan99, Louise"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-205 focus:outline-none focus:border-purple-650"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold uppercase tracking-wider mb-2 ml-1">Email (Non modifiable)</label>
              <input
                type="email"
                disabled
                value={profile.email || 'guest@showstars.com'}
                className="w-full bg-slate-900/50 border border-slate-805/40 text-slate-550 rounded-xl px-4 py-3 cursor-not-allowed text-xs font-mono font-bold"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-500 font-bold uppercase tracking-wider mb-2 ml-1">Biographie / Tempérament Musical</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Ex. Fan inconditionnel d'électro, de punk-rock et de spectacles intimistes de stand-up."
                rows={3}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-250 focus:outline-none focus:border-purple-655"
              />
            </div>
          </div>
        </div>

        {/* Visibility / Privacy Options */}
        <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-4">
          <div className="border-b border-slate-900 pb-3 mb-2 flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">Sécurité & Visibilité</h3>
          </div>

          <div className="flex items-center justify-between p-3.5 bg-slate-905 rounded-xl border border-slate-900">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5 font-mono">
                {isPublic ? (
                  <>
                    <Eye className="w-4 h-4 text-emerald-400" />
                    <span>Profil Public Activé</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-4 h-4 text-pink-400" />
                    <span>Profil Privé Activé</span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">
                Les profils publics permettent à vos amis de consulter vos critiques de concerts, d'aimer vos listes et de comparer leurs statistiques.
              </p>
            </div>

            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600" />
            </label>
          </div>
        </div>

        {/* Real-time App Notification Options */}
        <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-4">
          <div className="border-b border-slate-900 pb-3 mb-2 flex items-center gap-2">
            <Bell className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-sm uppercase text-slate-305 tracking-wider">Notifications</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer text-xs font-medium">
              <input
                type="checkbox"
                checked={notifyConcerteSoon}
                onChange={(e) => setNotifyConcerteSoon(e.target.checked)}
                className="rounded border-slate-800 text-purple-650 h-4 w-4 bg-slate-900"
              />
              <span className="text-slate-400">Recevoir des rappels par e-mail 24h avant un concert prévu de mon agenda</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-xs font-medium">
              <input
                type="checkbox"
                checked={notifySocialComments}
                onChange={(e) => setNotifySocialComments(e.target.checked)}
                className="rounded border-slate-800 text-purple-650 h-4 w-4 bg-slate-900"
              />
              <span className="text-slate-400">M'informer dès qu'un ami commente ou aime une de mes critiques live</span>
            </label>
          </div>
        </div>

        {/* Global form triggers */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-indigo-650 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
          >
            Enregistrer les préférences
          </button>
        </div>
      </form>

      {/* Danger Zone : Reset Database */}
      <div className="bg-slate-950 border border-red-500/10 p-6 rounded-2xl space-y-4">
        <div className="border-b border-red-500/10 pb-3 mb-2 flex items-center gap-2">
          <Trash2 className="w-5 h-5 text-red-500" />
          <h3 className="font-extrabold text-sm uppercase text-red-400 tracking-widest">Zone de Danger</h3>
        </div>

        <div>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            Si vous rencontrez des problèmes de synchronisation ou souhaitez simplement réinitialiser le journal de concerts ShowStars par défaut avec les données test de démonstration :
          </p>
          <button
            type="button"
            onClick={() => {
              if (confirm('Voulez-vous restaurer les données de démonstration de l’application ? Cette opération effacera tous vos logs temporaires.')) {
                onResetDatabase();
                alert('Données restaurées !');
              }
            }}
            className="px-5 py-3 bg-red-950/20 border border-red-500/20 text-red-400 hover:bg-slate-950 hover:text-white rounded-xl text-xs font-bold transition duration-300 cursor-pointer"
          >
            Réinitialiser le journal
          </button>
        </div>
      </div>
    </div>
  );
}
