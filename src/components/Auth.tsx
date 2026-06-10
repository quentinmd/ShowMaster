/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { createOrUpdateProfile } from '../lib/services';
import { KeyRound, Mail, AlertTriangle, Star, CheckCircle, Info } from 'lucide-react';

interface AuthProps {
  onSuccess: (uid: string) => void;
  onNavigateGuest: () => void;
}

export default function Auth({ onSuccess, onNavigateGuest }: AuthProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        // Create user profile in db on first login
        await createOrUpdateProfile(result.user.uid, {
          displayName: result.user.displayName || 'Spectateur Live',
          email: result.user.email || '',
          photoURL: result.user.photoURL || '',
          bio: 'Nouveau passionné sur ShowStars !'
        });
        onSuccess(result.user.uid);
      }
    } catch (err: any) {
      console.error(err);
      setError(
        err.message || 'La connexion Google a échoué. Assurez-vous que le popup n’est pas bloqué.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Veuillez remplir l’adresse email et le mot de passe.');
      return;
    }
    if (isRegister && !displayName) {
      setError('Veuillez renseigner un nom d’affichage.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      if (isRegister) {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        if (result.user) {
          await createOrUpdateProfile(result.user.uid, {
            displayName: displayName,
            email: email,
            bio: 'Nouveau passionné sur ShowStars !'
          });
          setSuccessMsg('Compte créé avec succès ! Bienvenue.');
          setTimeout(() => {
            onSuccess(result.user.uid);
          }, 1500);
        }
      } else {
        const result = await signInWithEmailAndPassword(auth, email, password);
        if (result.user) {
          onSuccess(result.user.uid);
        }
      }
    } catch (err: any) {
      console.error(err);
      // Give meaningful error and remind them to activate email auth provider in firebase console if they haven't
      if (err.code === 'auth/operation-not-allowed') {
        setError(
          'L’authentification par Email/Mot de passe n’est pas encore activée dans votre console Firebase. Veuillez vous connecter avec Google ou l’activer dans l’onglet Authentication de votre console.'
        );
      } else {
        setError(err.message || 'Une erreur est survenue lors de l’authentification.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 py-12 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-slate-950/80 border border-slate-800 p-8 rounded-2xl shadow-xl backdrop-blur-md relative">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl mx-auto shadow-lg shadow-purple-500/20">
            ★
          </div>
          <h2 className="text-2xl font-black text-slate-100 tracking-tight mt-4">
            ShowStars
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Rejoignez le journal des passionnés de concerts
          </p>
        </div>



        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-200 text-xs mb-6 flex gap-2"
          >
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-emerald-250 text-xs mb-6 flex gap-2 items-center"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </motion.div>
        )}

        <form onSubmit={handleEmailAuth} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
                Nom d'affichage
              </label>
              <input
                type="text"
                placeholder="Ex. Quentin Mouraud"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-600 transition"
              />
            </div>
          )}

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
              Adresse Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-550" />
              <input
                type="email"
                placeholder="nom@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-600 transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5 ml-1">
              Mot de passe
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-550" />
              <input
                type="password"
                placeholder="Minimum 6 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-purple-600 transition"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
          >
            <span>{isRegister ? 'Créer un compte' : 'Se connecter'}</span>
          </button>
        </form>

        <div className="relative my-6 text-center">
          <span className="absolute left-0 right-0 top-3 border-t border-slate-900" />
          <span className="relative bg-slate-950 px-3 text-xs text-slate-500 font-bold">OU</span>
        </div>

        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold py-3 rounded-xl transition flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
        >
          <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.132 4.114-3.541 0-6.425-2.883-6.425-6.425 0-3.541 2.884-6.425 6.425-6.425 1.558 0 2.977.568 4.094 1.493l3.078-3.077C18.17 1.258 15.358 0 12.24 0 5.48 0 0 5.48 0 12.24s5.48 12.24 12.24 12.24c6.485 0 11.238-4.56 11.238-11.238 0-.76-.086-1.343-.223-1.957H12.24z" />
          </svg>
          <span>Se connecter avec Google</span>
        </button>

        <div className="text-center mt-6 text-xs text-slate-400">
          <span>{isRegister ? 'Déjà inscrit ?' : 'Nouveau sur ShowStars ?'} </span>
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-purple-400 font-bold hover:underline cursor-pointer"
          >
            {isRegister ? 'Se connecter' : 'Créer un profil'}
          </button>
        </div>

        {/* Guest Fallback Action */}
        <div className="border-t border-slate-900/80 mt-6 pt-5 text-center">
          <p className="text-[11px] text-slate-500 mb-2">Vous souhaitez simplement tester l'application ?</p>
          <button
            onClick={onNavigateGuest}
            className="text-xs text-emerald-400 font-bold bg-emerald-900/10 px-4 py-2 rounded-xl border border-emerald-500/20 hover:bg-emerald-900/20 transition cursor-pointer"
          >
            Continuer en mode Démo / Invité
          </button>
        </div>
      </div>
    </div>
  );
}
