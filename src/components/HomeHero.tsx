/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  Music,
  MapPin,
  Calendar,
  Layers,
  Search,
  Ticket,
  Star,
  Compass,
  ArrowRight,
  TrendingUp,
  User,
  Heart
} from 'lucide-react';

interface HomeHeroProps {
  onNavigate: (tab: string) => void;
  isAuthenticated: boolean;
}

export default function HomeHero({ onNavigate, isAuthenticated }: HomeHeroProps) {
  const features = [
    {
      icon: Music,
      title: 'Revivre vos lives',
      desc: 'Retrouvez vos photos, vos notes personnelles et vos avis sur chaque spectacle.',
      tab: 'mylives'
    },
    {
      icon: Layers,
      title: 'Capturer l’instant',
      desc: 'Enregistrez vos souvenirs, importez vos billets et gérez votre agenda.',
      tab: 'addlive'
    },
    {
      icon: Heart,
      title: 'Immersion totale',
      desc: 'Anticipez vos lives avec les setlists et vos comptes de streaming favoris.',
      tab: 'artists'
    },
    {
      icon: Calendar,
      title: 'Anticiper le futur',
      desc: 'Gardez un œil sur vos futurs billets avec un compte à rebours personnalisé.',
      tab: 'upcoming'
    },
    {
      icon: MapPin,
      title: 'Explorer la carte',
      desc: 'Visualisez votre historique et vos prochains spectacles sur une carte mondiale.',
      tab: 'map'
    },
    {
      icon: User,
      title: 'Collectionner',
      desc: 'Organisez votre discographie live par artiste et revivez vos moments en images.',
      tab: 'artists'
    },
    {
      icon: Ticket,
      title: 'Archiver vos billets',
      desc: 'Conservez tous vos tickets d’entrée dans une galerie dédiée et sécurisée.',
      tab: 'tickets'
    },
    {
      icon: Search,
      title: 'Recherche spectacle',
      desc: 'Grâce à la géolocalisation, découvrez instantanément tous les spectacles autour de chez vous.',
      tab: 'discovery'
    }
  ];

  return (
    <div className="min-h-screen text-slate-100 flex flex-col justify-start">
      {/* Background radial highlight glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Header */}
      <section className="relative px-6 py-20 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/25 text-purple-300 text-sm font-medium mb-6 backdrop-blur-md"
        >
          <Music className="w-4 h-4 text-pink-500 animate-pulse" />
          <span>L’expérience live complète</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 select-none pb-2"
        >
          ShowStars
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-white/50 mt-6 max-w-2xl leading-relaxed italic font-sans"
        >
          "L'expérience live complète : de vos plus beaux souvenirs de spectacles à vos futures explorations."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 w-full justify-center sm:w-auto"
        >
          <button
            onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'auth')}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 font-bold hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] text-white flex items-center justify-center gap-2 transition duration-300 shadow-lg shadow-purple-900/40 cursor-pointer"
          >
            <span>Commencer mon journal</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => onNavigate('discovery')}
            className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 font-bold hover:bg-white/10 transition duration-300 flex items-center justify-center gap-2 cursor-pointer text-white"
          >
            <Compass className="w-5 h-5 text-purple-400" />
            <span>Explorer</span>
          </button>
        </motion.div>
      </section>

      {/* Visual Live Previews (Profiles, Map & Tickets) */}
      <section className="px-6 py-6 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl font-bold tracking-tight text-white text-center mb-8">
          Aperçu de la plateforme
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Preview User Profile */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md relative overflow-hidden flex flex-col justify-between shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
            <div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-extrabold text-xl shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                  QD
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white flex items-center gap-1.5">
                    Quentin Mouraud <span className="text-xs bg-purple-500/20 text-purple-300 px-2.5 py-0.5 rounded-full border border-purple-500/20 font-medium">Pro</span>
                  </h3>
                  <p className="text-white/40 text-xs font-mono">@q.mouraud</p>
                </div>
              </div>
              <p className="text-white/75 text-sm mt-4 italic">
                "Collectionneur d’émotions live principalement Rock, Pop et Électro. Toujours devant pour prendre les meilleures photos !"
              </p>

              <div className="grid grid-cols-3 gap-3 my-6 text-center">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="text-xl font-black text-purple-400">42</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40 font-bold">Concerts</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="text-xl font-black text-pink-400">31</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40 font-bold">Artistes</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="text-xl font-black text-emerald-400">12</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40 font-bold">Lieux</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
              <span className="text-xs text-white/50 font-medium">Note moyenne donnée :</span>
              <span className="text-pink-400 font-extrabold text-base flex items-center gap-1 font-mono">
                <Star className="w-4 h-4 fill-pink-400 text-pink-400" /> 4.8 / 5
              </span>
            </div>
          </motion.div>

          {/* Preview Interactive Map Pin */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md relative overflow-hidden flex flex-col justify-between shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-purple-400" />
                  <span>Mes Salles Visitées</span>
                </h3>
                <span className="text-xs text-white/40 font-mono">FRANCE</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Visualisez vos aventures musicales sur une carte mondiale. Retrouvez des repères précis par ville ou par salle.
              </p>

              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="font-medium text-white/80">Stade de France</span>
                  </div>
                  <span className="text-white/40">2 Concerts</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-pink-500" />
                    <span className="font-medium text-white/80">Accor Arena</span>
                  </div>
                  <span className="text-white/40">6 Concerts</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="font-medium text-white/80">Zénith de Nantes</span>
                  </div>
                  <span className="text-white/40">1 Concert</span>
                </div>
              </div>
            </div>

            <div className="text-xs text-purple-400 font-bold flex items-center gap-1.5 mt-4 self-end group cursor-pointer hover:underline" onClick={() => onNavigate('map')}>
              <span>Afficher la carte</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>

          {/* Preview Concert Ticket */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md relative overflow-hidden flex flex-col justify-between shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-pink-400" />
                  <span>Billet Digital Wallet</span>
                </h3>
                <span className="px-2 py-0.5 rounded bg-pink-950/40 border border-pink-500/20 text-[10px] text-pink-400 font-mono">ARCHIVÉ</span>
              </div>

              <div className="border border-dashed border-white/15 rounded-xl p-4 bg-white/5 font-mono space-y-2 relative">
                <div className="text-xs text-pink-400 font-bold uppercase tracking-wider">TICKET D’ENTRÉE</div>
                <div className="text-lg font-bold text-white truncate">THE WEEKND</div>
                <div className="flex justify-between text-white/40 text-[10px]">
                  <div>Date : 15/05/2026</div>
                  <div>PORTE : Y | RANGE 12</div>
                </div>
                {/* Fake Barcode SVG code */}
                <div className="h-6 bg-white/5 mt-4 border border-white/10 rounded flex items-center justify-around overflow-hidden px-2 opacity-80">
                  <span className="h-full bg-white/20 w-1 inline-block" />
                  <span className="h-full bg-white/20 w-0.5 inline-block" />
                  <span className="h-full bg-white/25 w-2 inline-block" />
                  <span className="h-full bg-white/20 w-0.5 inline-block" />
                  <span className="h-full bg-white/20 w-1 inline-block" />
                  <span className="h-full bg-white/25 w-1.5 inline-block" />
                  <span className="h-full bg-white/20 w-0.5 inline-block" />
                  <span className="h-full bg-white/25 w-1 inline-block" />
                  <span className="h-full bg-white/20 w-2 inline-block" />
                </div>
              </div>
            </div>

            <div className="text-xs text-pink-400 font-bold flex items-center gap-1.5 mt-4 self-end group cursor-pointer hover:underline" onClick={() => onNavigate('tickets')}>
              <span>Accéder à ma galerie</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Concept Key Sections Grid */}
      <section className="px-6 py-12 max-w-7xl mx-auto w-full">
        <div className="border-t border-white/10 pt-16 mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Pourquoi collectionner ses souvenirs avec ShowStars ?
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm mt-3 font-medium">
            Toutes les fonctionnalités pensées pour les passionnés d’expériences de spectacle vivant en un seul endroit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                onClick={() => onNavigate(feat.tab)}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 p-6 rounded-2xl transition duration-305 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-4 shadow-[0_0_10px_rgba(168,85,247,0.15)]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-white text-base">{feat.title}</h4>
                  <p className="text-xs text-white/40 mt-2 leading-relaxed">{feat.desc}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-white/50 font-semibold mt-4 hover:text-white transition">
                  Exploiter <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="border-t border-white/10 p-6 text-center text-xs text-white/35 mt-auto flex flex-col gap-2">
        <p>© 2026 ShowStars. Tous droits réservés.</p>
        <p className="font-mono text-[10px] text-white/20">L'expérience live complète : de vos plus beaux souvenirs de spectacles à vos futures explorations.</p>
      </footer>
    </div>
  );
}
