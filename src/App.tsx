/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  ConcertLog,
  UpcomingEvent,
  CustomList,
  UserProfile,
  Comment,
  EventType
} from './types';
import {
  Home,
  Music,
  MapPin,
  Calendar,
  Layers,
  Search,
  Ticket,
  Star,
  Compass,
  Settings as SettingsIcon,
  LogOut,
  User as UserIcon,
  FileSpreadsheet,
  Grid,
  TrendingUp,
  Sliders,
  Menu,
  X
} from 'lucide-react';
import HomeHero from './components/HomeHero';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import MyLives from './components/MyLives';
import AddLive from './components/AddLive';
import ConcertDetail from './components/ConcertDetail';
import TicketsGallery from './components/TicketsGallery';
import MapExplorer from './components/MapExplorer';
import ArtistGallery from './components/ArtistGallery';
import DiscoverySection from './components/DiscoverySection';
import UserLists from './components/UserLists';
import Settings from './components/Settings';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

// Seed initial default demo records so the app is populated nicely out-of-the-box
const initialConcerts: ConcertLog[] = [
  {
    id: 'c1',
    userId: 'demo_user',
    userDisplayName: 'Quentin Mouraud',
    artistName: 'The Weeknd',
    eventName: 'After Hours til Dawn Tour',
    date: '2025-07-30',
    venue: 'Stade de France',
    city: 'Saint-Denis',
    country: 'France',
    type: 'concert',
    rating: 5,
    ratingAmbiance: 5,
    ratingScenography: 5,
    ratingSound: 4.5,
    ratingPerformance: 5,
    ratingVenue: 4,
    review: 'Une scénographie monumentale avec une lune géante gonflable suspendue au milieu du Stade de France ! La voix d’Abel est d’une pureté cristalline absolue en live. Setlist généreuse et ambiance de folie en fosse.',
    photos: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80'
    ],
    ticketUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=500&auto=format&fit=crop&q=80',
    isTicketPrivate: false,
    setlist: ['Take My Breath', 'Sacrifice', 'Can’t Feel My Face', 'Starboy', 'Blinding Lights'],
    companions: ['Sarah', 'Lucas'],
    tags: ['incroyable', 'émotion', 'fosse', 'scène centrale'],
    createdAt: '2025-07-31T12:00:00Z'
  },
  {
    id: 'c2',
    userId: 'demo_user',
    userDisplayName: 'Quentin Mouraud',
    artistName: 'Dua Lipa',
    eventName: 'Radical Optimism Tour',
    date: '2026-06-12',
    venue: 'Accor Arena',
    city: 'Paris',
    country: 'France',
    type: 'concert',
    rating: 4.5,
    ratingAmbiance: 5,
    ratingScenography: 4,
    ratingSound: 4.5,
    ratingPerformance: 5,
    ratingVenue: 4,
    review: 'Un show calibré au millimètre ! Chorégraphies impeccables, Dua Lipa rayonne d’énergie communicative. Les transitions entre les actes étaient sublimes musicalement.',
    photos: [
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80'
    ],
    ticketUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=500&auto=format&fit=crop&q=80',
    isTicketPrivate: true,
    setlist: ['Training Season', 'One Kiss', 'Illusion', 'Levitating', 'Houdini'],
    companions: ['Sarah'],
    tags: ['première fois', 'specatulaire', 'VIP'],
    createdAt: '2026-06-13T10:00:00Z'
  },
  {
    id: 'c3',
    userId: 'guest',
    userDisplayName: 'Quentin Mouraud',
    artistName: 'Redouane Bougheraba',
    eventName: 'On m’appelle Marseille',
    date: '2025-10-18',
    venue: 'Zénith de Nantes',
    city: 'Nantes',
    country: 'France',
    type: 'comedy_show',
    rating: 4,
    ratingAmbiance: 5,
    ratingScenography: 3,
    ratingSound: 4,
    ratingPerformance: 5,
    ratingVenue: 4,
    review: 'Une improvisation hors pair ! Le public nantais réceptif et hilare. L’ambiance était électrique du début à la fin.',
    tags: ['gradins', 'barrière'],
    createdAt: '2025-10-19T08:00:00Z'
  }
];

const initialUpcoming: UpcomingEvent[] = [
  {
    id: 'u1',
    userId: 'demo_user',
    artistName: 'Rock en Seine 2026',
    date: '2026-08-25',
    venue: 'Domaine National de Saint-Cloud',
    city: 'Saint-Cloud',
    ticketUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=500&auto=format&fit=crop&q=80',
    reminderEnabled: true,
    status: 'ticket_bought',
    createdAt: '25-01-2026'
  },
  {
    id: 'u2',
    userId: 'demo_user',
    artistName: 'Soolking',
    date: '2026-06-15',
    venue: 'La Station - Gare des Mines',
    city: 'Paris',
    reminderEnabled: false,
    status: 'prevu',
    createdAt: '01-02-2026'
  }
];

const initialLists: CustomList[] = [
  {
    id: 'l1',
    userId: 'demo_user',
    userDisplayName: 'Moi',
    title: 'Mes meilleurs concerts',
    description: 'Une sélection de mes plus grands moments live d’anthologie.',
    concertIds: ['c1', 'c2'],
    createdAt: '2026-01-10T12:00:00Z'
  },
  {
    id: 'l2',
    userId: 'demo_user',
    userDisplayName: 'Moi',
    title: 'Artistes à voir absolument',
    description: 'Une wishlist des légendes qu’il me tarde de cocher dans mon agenda.',
    concertIds: [],
    createdAt: '2026-02-15T09:00:00Z'
  }
];

const initialComments: Comment[] = [
  {
    id: 'co1',
    userId: 'Sarah L.',
    userDisplayName: 'Sarah L.',
    userPhotoURL: '',
    concertId: 'c1',
    text: 'C’était tellement incroyable ! Je n’oublierai jamais l’intro avec Alone Again.',
    createdAt: '2025-07-31T14:30:00Z'
  },
  {
    id: 'co2',
    userId: 'Lucas G.',
    userDisplayName: 'Lucas G.',
    userPhotoURL: '',
    concertId: 'c1',
    text: 'On était super bien placés en fosse or ! Meilleure soirée de l’année.',
    createdAt: '2025-07-31T15:00:00Z'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<{ uid: string; email: string | null } | null>(null);
  const [loading, setLoading] = useState(true);

  // Core collections State
  const [concerts, setConcerts] = useState<ConcertLog[]>([]);
  const [upcoming, setUpcoming] = useState<UpcomingEvent[]>([]);
  const [lists, setLists] = useState<CustomList[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [likes, setLikes] = useState<{ [concertId: string]: string[] }>({}); // maps concertId with list of uids who liked

  // Selection states
  const [selectedConcert, setSelectedConcert] = useState<ConcertLog | null>(null);

  // User Profile configuration state
  const [profile, setProfile] = useState<UserProfile>({
    uid: 'guest',
    displayName: 'Quentin Mouraud',
    email: 'guest@showstars.com',
    photoURL: '',
    bio: 'Fan inconditionnel d’électro, de punk-rock et de stand-up.',
    isPublic: true
  });

  // Load state and Seed default values if none exist in localStorage
  useEffect(() => {
    // 1. Auth Listener setup
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({ uid: firebaseUser.uid, email: firebaseUser.email });
        setProfile((prev) => ({
          ...prev,
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || prev.displayName,
          email: firebaseUser.email || prev.email,
          photoURL: firebaseUser.photoURL || prev.photoURL
        }));
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    // 2. Fetch data from localStorage
    const storedConcerts = localStorage.getItem('showstars_concerts');
    const storedUpcoming = localStorage.getItem('showstars_upcoming');
    const storedLists = localStorage.getItem('showstars_lists');
    const storedComments = localStorage.getItem('showstars_comments');
    const storedLikes = localStorage.getItem('showstars_likes');
    const storedProfile = localStorage.getItem('showstars_profile');

    if (storedConcerts) setConcerts(JSON.parse(storedConcerts));
    else setConcerts(initialConcerts);

    if (storedUpcoming) setUpcoming(JSON.parse(storedUpcoming));
    else setUpcoming(initialUpcoming);

    if (storedLists) setLists(JSON.parse(storedLists));
    else setLists(initialLists);

    if (storedComments) setComments(JSON.parse(storedComments));
    else setComments(initialComments);

    if (storedLikes) setLikes(JSON.parse(storedLikes));
    else setLikes({ c1: ['Sarah L.', 'Lucas G.'] });

    if (storedProfile) setProfile(JSON.parse(storedProfile));

    return () => unsubscribe();
  }, []);

  // Sync to local storage
  const syncConcerts = (updated: ConcertLog[]) => {
    setConcerts(updated);
    localStorage.setItem('showstars_concerts', JSON.stringify(updated));
  };

  const syncUpcoming = (updated: UpcomingEvent[]) => {
    setUpcoming(updated);
    localStorage.setItem('showstars_upcoming', JSON.stringify(updated));
  };

  const syncLists = (updated: CustomList[]) => {
    setLists(updated);
    localStorage.setItem('showstars_lists', JSON.stringify(updated));
  };

  const syncComments = (updated: Comment[]) => {
    setComments(updated);
    localStorage.setItem('showstars_comments', JSON.stringify(updated));
  };

  const syncLikes = (updated: { [concertId: string]: string[] }) => {
    setLikes(updated);
    localStorage.setItem('showstars_likes', JSON.stringify(updated));
  };

  const syncProfile = (updated: UserProfile) => {
    setProfile(updated);
    localStorage.setItem('showstars_profile', JSON.stringify(updated));
  };

  // Actions callbacks
  const handleSaveConcert = (newConcert: ConcertLog) => {
    const updated = [newConcert, ...concerts];
    syncConcerts(updated);
  };

  const handleDeleteConcert = (id: string) => {
    const updated = concerts.filter((c) => c.id !== id);
    syncConcerts(updated);
    // Remove from custom lists
    const updatedLists = lists.map((list) => ({
      ...list,
      concertIds: list.concertIds.filter((cid) => cid !== id)
    }));
    syncLists(updatedLists);
    setSelectedConcert(null);
  };

  const handleSaveUpcoming = (newEvent: UpcomingEvent) => {
    const exists = upcoming.some((e) => e.id === newEvent.id);
    let updated;
    if (exists) {
      updated = upcoming.map((e) => (e.id === newEvent.id ? { ...e, status: newEvent.status } : e));
    } else {
      updated = [newEvent, ...upcoming];
    }
    syncUpcoming(updated);
  };

  const handleDeleteUpcoming = (id: string) => {
    const updated = upcoming.filter((e) => e.id !== id);
    syncUpcoming(updated);
  };

  const handleToggleReminder = (id: string) => {
    const updated = upcoming.map((e) => (e.id === id ? { ...e, reminderEnabled: !e.reminderEnabled } : e));
    syncUpcoming(updated);
  };

  const handleSaveList = (newList: CustomList) => {
    const updated = [newList, ...lists];
    syncLists(updated);
  };

  const handleDeleteList = (id: string) => {
    const updated = lists.filter((l) => l.id !== id);
    syncLists(updated);
  };

  const handleAddComment = (comment: Comment) => {
    const updated = [comment, ...comments];
    syncComments(updated);
  };

  const handleToggleLike = (concertId: string) => {
    const whoLiked = likes[concertId] || [];
    const uid = profile.uid || 'guest';
    let updatedWhoLiked: string[];

    if (whoLiked.includes(uid)) {
      updatedWhoLiked = whoLiked.filter((id) => id !== uid);
    } else {
      updatedWhoLiked = [...whoLiked, uid];
    }

    const updatedLikesObj = { ...likes, [concertId]: updatedWhoLiked };
    syncLikes(updatedLikesObj);
  };

  const handleUpdateProfile = (preferences: Partial<UserProfile>) => {
    const updated = { ...profile, ...preferences };
    syncProfile(updated);
  };

  const handleResetDatabase = () => {
    setConcerts(initialConcerts);
    setUpcoming(initialUpcoming);
    setLists(initialLists);
    setComments(initialComments);
    setLikes({ c1: ['Sarah L.', 'Lucas G.'] });
    setProfile({
      uid: 'guest',
      displayName: 'Quentin Mouraud',
      email: 'guest@showstars.com',
      photoURL: '',
      bio: 'Fan inconditionnel d’électro, de punk-rock et de stand-up.',
      isPublic: true
    });
    localStorage.removeItem('showstars_concerts');
    localStorage.removeItem('showstars_upcoming');
    localStorage.removeItem('showstars_lists');
    localStorage.removeItem('showstars_comments');
    localStorage.removeItem('showstars_likes');
    localStorage.removeItem('showstars_profile');
    setSelectedConcert(null);
    setActiveTab('dashboard');
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setActiveTab('hero');
  };

  const menuItems = [
    { id: 'hero', label: 'Explorer', icon: Compass, visibility: 'always' },
    { id: 'dashboard', label: 'Feed & Stats', icon: TrendingUp, visibility: 'auth' },
    { id: 'mylives', label: 'Mes Lives', icon: Music, visibility: 'auth' },
    { id: 'addlive', label: 'Ajouter un Live', icon: Grid, visibility: 'auth' },
    { id: 'tickets', label: 'Wallet Billets', icon: Ticket, visibility: 'auth' },
    { id: 'map', label: 'Carte Live', icon: MapPin, visibility: 'auth' },
    { id: 'artists', label: 'Artistes', icon: Star, visibility: 'auth' },
    { id: 'discovery', label: 'Découvrir', icon: Search, visibility: 'always' },
    { id: 'lists', label: 'Collections', icon: Layers, visibility: 'auth' },
    { id: 'settings', label: 'Préférences', icon: SettingsIcon, visibility: 'auth' }
  ];

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans flex flex-col md:flex-row antialiased relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-900/20 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* MOBILE TOP BAR (Hidden on Desktop) */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-[#050507]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-4 z-40 md:hidden">
        <div 
          onClick={() => {
            setSelectedConcert(null);
            setActiveTab('hero');
            setIsMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center text-white font-extrabold text-xs select-none shadow-[0_0_10px_rgba(168,85,247,0.3)]">
            ★
          </div>
          <div>
            <span className="font-sans font-black tracking-widest text-white text-[15px] uppercase block leading-none">
              ShowStars
            </span>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-1.5">
          {user ? (
            <button
              onClick={() => {
                setSelectedConcert(null);
                setActiveTab('settings');
                setIsMobileMenuOpen(false);
              }}
              className="w-7 h-7 rounded-full bg-white/10 border border-white/10 text-white font-bold text-xs flex items-center justify-center select-none active:scale-95 transition"
            >
              {profile.displayName ? profile.displayName.charAt(0).toUpperCase() : 'U'}
            </button>
          ) : (
            <button
              onClick={() => {
                setSelectedConcert(null);
                setActiveTab('auth');
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-600 text-[10px] font-extrabold text-white uppercase rounded-full transition"
            >
              Connexion
            </button>
          )}

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white/60 hover:text-white active:scale-90 transition rounded-lg"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* MOBILE FULL DRAWER (Shows when toggled on mobile) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#050507]/95 backdrop-blur-xl z-30 flex flex-col justify-between pt-20 pb-24 px-6 md:hidden">
          <div className="space-y-6 overflow-y-auto max-h-[65vh] pr-1">
            <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-pink-500 border-b border-white/5 pb-2">
              Navigation complète
            </div>

            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                if (item.visibility === 'auth' && !user) return null;
                const IconComp = item.icon;
                const active = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedConcert(null);
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-left text-xs font-bold uppercase tracking-wider transition duration-200 cursor-pointer select-none ${
                      active
                        ? 'bg-gradient-to-r from-purple-600/25 to-blue-600/10 border border-white/15 text-white'
                        : 'border border-transparent text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <IconComp className={`w-5 h-5 ${active ? 'text-purple-400' : 'text-white/40'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User actions inside drawer footer */}
          <div className="border-t border-white/10 pt-4">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 text-white font-extrabold text-sm flex items-center justify-center select-none shadow">
                    {profile.displayName ? profile.displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block capitalize truncate">
                      {profile.displayName || 'Spectateur'}
                    </span>
                    <span className="text-[10px] text-white/40 font-mono block truncate">
                      {user.email || 'Email non fourni'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="p-3 bg-red-950/20 border border-red-500/20 hover:border-red-500/40 text-red-400 rounded-xl transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setSelectedConcert(null);
                  setActiveTab('auth');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-xs tracking-wider uppercase rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-900/30"
              >
                <UserIcon className="w-4 h-4" />
                <span>Se Connecter / Démo</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR (Hidden on Desktop) */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#050507]/90 backdrop-blur-xl border-t border-white/10 flex items-center justify-around px-2 pb-1 z-40 md:hidden">
        {/* Tab 1: Explorer */}
        <button
          onClick={() => {
            setSelectedConcert(null);
            setActiveTab('hero');
            setIsMobileMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[9px] font-bold tracking-tight transition select-none ${
            activeTab === 'hero' && !isMobileMenuOpen ? 'text-purple-400 font-extrabold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span>Explorer</span>
        </button>

        {/* Tab 2: Découvrir */}
        <button
          onClick={() => {
            setSelectedConcert(null);
            setActiveTab('discovery');
            setIsMobileMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[9px] font-bold tracking-tight transition select-none ${
            activeTab === 'discovery' && !isMobileMenuOpen ? 'text-purple-400 font-extrabold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>Découvrir</span>
        </button>

        {/* Tab 3: Ajouter un live center floating action */}
        <button
          onClick={() => {
            setSelectedConcert(null);
            setActiveTab(user || profile.uid === 'guest' ? 'addlive' : 'auth');
            setIsMobileMenuOpen(false);
          }}
          className="relative flex flex-col items-center justify-center flex-1 h-full py-1 transition select-none -mt-4"
        >
          <div className={`w-11 h-11 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-pink-500 flex items-center justify-center text-white shadow-[0_4px_15px_rgba(236,72,153,0.35)] hover:scale-105 active:scale-95 transition-all duration-200 ${
            activeTab === 'addlive' && !isMobileMenuOpen ? 'ring-2 ring-white scale-105' : ''
          }`}>
            <Grid className="w-5 h-5 text-white" />
          </div>
          <span className="text-[9px] text-white/40 mt-1 font-bold">Ajouter</span>
        </button>

        {/* Tab 4: Mes Lives */}
        <button
          onClick={() => {
            setSelectedConcert(null);
            setActiveTab(user || profile.uid === 'guest' ? 'mylives' : 'auth');
            setIsMobileMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[9px] font-bold tracking-tight transition select-none ${
            activeTab === 'mylives' && !isMobileMenuOpen ? 'text-purple-400 font-extrabold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <Music className="w-5 h-5 mb-0.5" />
          <span>Mes Lives</span>
        </button>

        {/* Tab 5: Plus (Menu Toggle) */}
        <button
          onClick={() => {
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[9px] font-bold tracking-tight transition select-none ${
            isMobileMenuOpen ? 'text-pink-500 font-extrabold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <Menu className="w-5 h-5 mb-0.5" />
          <span>Plus</span>
        </button>
      </nav>

      {/* DESKTOP SIDEBAR: persistent left rail for desktop only (Hidden on Mobile) */}
      <aside className="hidden md:flex md:w-64 bg-[#050507]/80 backdrop-blur-md border-r border-white/10 shrink-0 flex-col justify-between py-5 px-4 md:sticky md:top-0 md:h-screen relative z-30">
        <div className="space-y-6">
          {/* Brand header */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center text-white font-extrabold text-sm select-none shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              ★
            </div>
            <div>
              <span className="font-sans font-black tracking-widest text-white text-lg uppercase block leading-none">
                ShowStars
              </span>
              <span className="text-[9px] font-mono font-bold tracking-wider text-pink-500 uppercase leading-none block mt-1">
                LIVE JOURNAL
              </span>
            </div>
          </div>

          {/* Links navigation list */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              if (item.visibility === 'auth' && !user) return null;
              const IconComp = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedConcert(null);
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold uppercase tracking-wider transition duration-350 cursor-pointer select-none ${
                    active
                      ? 'bg-gradient-to-r from-purple-600/30 to-blue-600/10 border border-white/15 text-white shadow-lg shadow-purple-900/10 font-bold'
                      : 'border border-transparent text-white/40 hover:text-white/80 hover:bg-white/5'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${active ? 'text-purple-400' : 'text-white/40'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer User Info block */}
        <div className="border-t border-white/10 pt-4 mt-6">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 px-2">
                <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 text-white font-extrabold text-xs flex items-center justify-center select-none shadow">
                  {profile.displayName ? profile.displayName.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold text-white block truncate capitalize">
                    {profile.displayName || 'Spectateur'}
                  </span>
                  <span className="text-[10px] text-white/40 font-mono block truncate">
                    {user.email || 'Email non fourni'}
                  </span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full py-2 bg-white/5 border border-white/10 hover:bg-neutral-900 rounded-xl text-left text-[10px] font-bold text-white/50 hover:text-red-400 px-3 tracking-widest uppercase transition flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Déconnexion</span>
              </button>
            </div>
          ) : (
            <div className="p-2 space-y-2">
              <p className="text-[10px] text-white/40 font-semibold italic leading-normal px-1">
                Identifiez-vous pour déverrouiller l'accès complet à votre journal personnel de spectacles.
              </p>
              <button
                onClick={() => {
                  setSelectedConcert(null);
                  setActiveTab('auth');
                }}
                className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-550 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition shadow shadow-purple-950/50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Se Connecter / Journal</span>
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main container page area */}
      <main className="flex-1 px-4 md:px-8 lg:px-12 pt-20 md:pt-8 pb-28 md:pb-8 relative overflow-x-hidden">
        {/* Render Concert Detail view if a concert log is selected */}
        {selectedConcert ? (
          <ConcertDetail
            concert={selectedConcert}
            currentUserId={profile.uid}
            currentUserDisplayName={profile.displayName || 'Moi'}
            onClose={() => setSelectedConcert(null)}
            onDelete={handleDeleteConcert}
            onAddComment={handleAddComment}
            comments={comments.filter((co) => co.concertId === selectedConcert.id)}
            likesCount={(likes[selectedConcert.id] || []).length}
            hasLiked={(likes[selectedConcert.id] || []).includes(profile.uid || 'guest')}
            onToggleLike={handleToggleLike}
          />
        ) : (
          /* Render Active View Tab */
          (() => {
            switch (activeTab) {
              case 'hero':
                return <HomeHero onNavigate={setActiveTab} isAuthenticated={!!user} />;
              case 'auth':
                return (
                  <Auth
                    onSuccess={(uid) => {
                      setUser({ uid, email: auth.currentUser?.email || '' });
                      setActiveTab('dashboard');
                    }}
                    onNavigateGuest={() => {
                      setUser(null);
                      // Set default Invite ID so we get robust features
                      setProfile({
                        uid: 'guest',
                        displayName: 'Visiteur Démo',
                        email: 'guest@showstars.com',
                        photoURL: '',
                        bio: 'Compte invité ShowStars pour explorer l’application.',
                        isPublic: true
                      });
                      setActiveTab('dashboard');
                    }}
                  />
                );
              case 'dashboard':
                return (
                  <Dashboard
                    concerts={concerts}
                    upcoming={upcoming}
                    onSelectConcert={setSelectedConcert}
                    onNavigate={setActiveTab}
                    userDisplayName={profile.displayName || 'Spectateur'}
                  />
                );
              case 'mylives':
                return (
                  <MyLives
                    concerts={concerts}
                    onSelectConcert={setSelectedConcert}
                    onNavigate={setActiveTab}
                  />
                );
              case 'addlive':
                return (
                  <AddLive
                    onSaveConcert={handleSaveConcert}
                    onSaveUpcoming={handleSaveUpcoming}
                    onNavigate={setActiveTab}
                    currentUserId={profile.uid}
                  />
                );
              case 'tickets':
                return (
                  <TicketsGallery
                    concerts={concerts}
                    upcoming={upcoming}
                    onSelectConcert={setSelectedConcert}
                    onNavigate={setActiveTab}
                  />
                );
              case 'map':
                return (
                  <MapExplorer
                    concerts={concerts}
                    upcoming={upcoming}
                    onSelectConcert={setSelectedConcert}
                  />
                );
              case 'artists':
                return <ArtistGallery concerts={concerts} onSelectConcert={setSelectedConcert} />;
              case 'discovery':
                return (
                  <DiscoverySection
                    onNavigate={setActiveTab}
                    onSaveUpcoming={handleSaveUpcoming}
                    currentUserId={profile.uid}
                    upcoming={upcoming}
                  />
                );
              case 'lists':
                return (
                  <UserLists
                    lists={lists}
                    concerts={concerts}
                    onSaveList={handleSaveList}
                    onDeleteList={handleDeleteList}
                    onSelectConcert={setSelectedConcert}
                    onNavigate={setActiveTab}
                    currentUserId={profile.uid}
                  />
                );
              case 'settings':
                return (
                  <Settings
                    profile={profile}
                    onUpdateProfile={handleUpdateProfile}
                    onResetDatabase={handleResetDatabase}
                  />
                );
              default:
                return <HomeHero onNavigate={setActiveTab} isAuthenticated={!!user} />;
            }
          })()
        )}
      </main>
    </div>
  );
}
