/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  deleteDoc,
  addDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  ConcertLog,
  UpcomingEvent,
  CustomList,
  Comment,
  Like,
  Follow,
  UserProfile,
} from '../types';

// Mock/Initial Data for fallback (extremely visual and rich for onboarding)
export const INITIAL_CONCERTS: Omit<ConcertLog, 'id' | 'userId' | 'userDisplayName' | 'userPhotoURL' | 'createdAt'>[] = [
  {
    artistName: 'The Weeknd',
    eventName: 'After Hours til Dawn Tour',
    date: '2026-05-15',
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
    review: 'Une scénographie monumentale avec la lune géante au milieu du stade ! La voix de l’artiste est d’une pureté absolue en live. L’intro sur "Alone Again" était frissonnante.',
    photos: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80'
    ],
    videos: [],
    ticketUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&auto=format&fit=crop&q=80',
    isTicketPrivate: false,
    setlist: [
      'Alone Again',
      'Gasoline',
      'Sacrifice',
      'How Do I Make You Love Me?',
      'Can’t Feel My Face',
      'Starboy',
      'Blinding Lights'
    ],
    companions: ['Léa', 'Lucas'],
    tags: ['incroyable', 'fosse', 'spectaculaire']
  },
  {
    artistName: 'Dua Lipa',
    eventName: 'Radical Optimism Tour',
    date: '2025-06-12',
    venue: 'Accor Arena',
    city: 'Paris',
    country: 'France',
    type: 'concert',
    rating: 4.5,
    ratingAmbiance: 5,
    ratingScenography: 4.5,
    ratingSound: 4,
    ratingPerformance: 5,
    ratingVenue: 4.5,
    review: 'Show pop millimétré, chorégraphies explosives du début à la fin ! Dua Lipa dégage une présence scénique incroyable. Mention spéciale pour la version live de "Levitating" sous une pluie de confettis.',
    photos: [
      'https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80'
    ],
    videos: [],
    ticketUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&auto=format&fit=crop&q=80',
    isTicketPrivate: true,
    setlist: [
      'Training Season',
      'One Kiss',
      'Illusion',
      'Break My Heart',
      'Levitating',
      'Houdini',
      'Don’t Start Now'
    ],
    companions: ['Sarah'],
    tags: ['pop', 'gradins', 'premiere fois']
  },
  {
    artistName: 'Coldplay',
    eventName: 'Music of the Spheres World Tour',
    date: '2024-07-22',
    venue: 'Groupama Stadium',
    city: 'Lyon',
    country: 'France',
    type: 'concert',
    rating: 5,
    ratingAmbiance: 5,
    ratingScenography: 5,
    ratingSound: 5,
    ratingPerformance: 5,
    ratingVenue: 4,
    review: 'La communion absolue. Porter les bracelets LED xylobands crée une ambiance féerique. On ne regarde pas juste un concert, on en fait totalement partie. Le feu d\'artifice final sur "Biutyful" était mémorable.',
    photos: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop&q=80'
    ],
    videos: [],
    ticketUrl: 'https://images.unsplash.com/photo-1569930780976-e9293dac98a1?w=400&auto=format&fit=crop&q=80',
    isTicketPrivate: false,
    setlist: [
      'Higher Power',
      'Adventure of a Lifetime',
      'Paradise',
      'The Scientist',
      'Viva la Vida',
      'Yellow',
      'Fix You',
      'Biutyful'
    ],
    companions: ['Famille'],
    tags: ['festival', 'show luminescent', ' VIP']
  },
  {
    artistName: 'Orelsan',
    eventName: 'Civilisation Tour',
    date: '2023-11-05',
    venue: 'Zénith de Nantes',
    city: 'Nantes',
    country: 'France',
    type: 'concert',
    rating: 4,
    ratingAmbiance: 4.5,
    ratingScenography: 4,
    ratingSound: 4,
    ratingPerformance: 4.5,
    ratingVenue: 4,
    review: 'Une ambiance électrique dans la fosse de Nantes ! Les écrans interactifs reprenant le style de jeux rétro étaient superbes. Le public chantait chaque mot de "La Quête". Un souvenir gravé.',
    photos: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80'
    ],
    videos: [],
    ticketUrl: '',
    isTicketPrivate: false,
    setlist: [
      'Du propre',
      'Bébé de singe',
      'La Quête',
      'Défaite de famille',
      'Jour meilleur',
      'L\'odeur de l\'essence'
    ],
    companions: [],
    tags: ['fosse', 'rap', 'ambiance folle']
  }
];

export const INITIAL_UPCOMING: Omit<UpcomingEvent, 'id' | 'userId' | 'createdAt'>[] = [
  {
    artistName: 'Hellfest Open Air',
    date: '2026-06-18',
    venue: 'Clisson Val de Sèvre',
    city: 'Clisson',
    ticketUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&auto=format&fit=crop&q=80',
    reminderEnabled: true,
    status: 'ticket_bought'
  }
];

// USER SERVICES
export async function createOrUpdateProfile(userId: string, profile: Partial<UserProfile>): Promise<void> {
  const path = `users/${userId}`;
  try {
    const userDocRef = doc(db, 'users', userId);
    await setDoc(userDocRef, {
      ...profile,
      uid: userId,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getProfile(userId: string): Promise<UserProfile | null> {
  const path = `users/${userId}`;
  try {
    const userDocRef = doc(db, 'users', userId);
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// CONCERT LOG SERVICES
export async function saveConcert(concert: ConcertLog): Promise<void> {
  const path = `concerts/${concert.id}`;
  try {
    await setDoc(doc(db, 'concerts', concert.id), {
      ...concert,
      createdAt: concert.createdAt || new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteConcert(concertId: string): Promise<void> {
  const path = `concerts/${concertId}`;
  try {
    await deleteDoc(doc(db, 'concerts', concertId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function getConcertsByUserId(userId: string): Promise<ConcertLog[]> {
  const path = 'concerts';
  try {
    const q = query(
      collection(db, 'concerts'),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    const snap = await getDocs(q);
    const res: ConcertLog[] = [];
    snap.forEach((d) => {
      res.push(d.data() as ConcertLog);
    });
    return res;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function getAllPublicConcerts(): Promise<ConcertLog[]> {
  const path = 'concerts';
  try {
    const q = query(
      collection(db, 'concerts'),
      where('isPrivate', '==', false),
      orderBy('date', 'desc')
    );
    const snap = await getDocs(q);
    const res: ConcertLog[] = [];
    snap.forEach((d) => {
      res.push(d.data() as ConcertLog);
    });
    return res;
  } catch (error) {
    // If not matching, get all directly and filter manually
    try {
      const snap = await getDocs(collection(db, 'concerts'));
      const res: ConcertLog[] = [];
      snap.forEach((d) => {
        const item = d.data() as ConcertLog;
        if (!item.isTicketPrivate) {
          res.push(item);
        }
      });
      return res;
    } catch (innerError) {
      handleFirestoreError(innerError, OperationType.GET, path);
    }
  }
}

// UPCOMING EVENTS SERVICES
export async function saveUpcomingEvent(event: UpcomingEvent): Promise<void> {
  const path = `upcoming_events/${event.id}`;
  try {
    await setDoc(doc(db, 'upcoming_events', event.id), event);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteUpcomingEvent(id: string): Promise<void> {
  const path = `upcoming_events/${id}`;
  try {
    await deleteDoc(doc(db, 'upcoming_events', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function getUpcomingEventsByUserId(userId: string): Promise<UpcomingEvent[]> {
  const path = 'upcoming_events';
  try {
    const q = query(
      collection(db, 'upcoming_events'),
      where('userId', '==', userId),
      orderBy('date', 'asc')
    );
    const snap = await getDocs(q);
    const res: UpcomingEvent[] = [];
    snap.forEach((d) => {
      res.push(d.data() as UpcomingEvent);
    });
    return res;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// CUSTOM LISTS SERVICES
export async function saveCustomList(list: CustomList): Promise<void> {
  const path = `lists/${list.id}`;
  try {
    await setDoc(doc(db, 'lists', list.id), list);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getCustomListsByUserId(userId: string): Promise<CustomList[]> {
  const path = 'lists';
  try {
    const q = query(
      collection(db, 'lists'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    const res: CustomList[] = [];
    snap.forEach((d) => {
      res.push(d.data() as CustomList);
    });
    return res;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function deleteCustomList(listId: string): Promise<void> {
  const path = `lists/${listId}`;
  try {
    await deleteDoc(doc(db, 'lists', listId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// COMMENTS SERVICES
export async function addComment(comment: Comment): Promise<void> {
  const path = `comments/${comment.id}`;
  try {
    await setDoc(doc(db, 'comments', comment.id), comment);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getCommentsByConcertId(concertId: string): Promise<Comment[]> {
  const path = 'comments';
  try {
    const q = query(
      collection(db, 'comments'),
      where('concertId', '==', concertId),
      orderBy('createdAt', 'asc')
    );
    const snap = await getDocs(q);
    const res: Comment[] = [];
    snap.forEach((d) => {
      res.push(d.data() as Comment);
    });
    return res;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function deleteComment(commentId: string): Promise<void> {
  const path = `comments/${commentId}`;
  try {
    await deleteDoc(doc(db, 'comments', commentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// LIKES SERVICES
export async function toggleLike(userId: string, concertId: string, isCurrentlyLiked: boolean): Promise<void> {
  const likeId = `${userId}_${concertId}`;
  const path = `likes/${likeId}`;
  try {
    if (isCurrentlyLiked) {
      await deleteDoc(doc(db, 'likes', likeId));
    } else {
      const likeRecord: Like = {
        id: likeId,
        userId,
        concertId,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, 'likes', likeId), likeRecord);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getConcertLikes(concertId: string): Promise<Like[]> {
  const path = 'likes';
  try {
    const q = query(
      collection(db, 'likes'),
      where('concertId', '==', concertId)
    );
    const snap = await getDocs(q);
    const res: Like[] = [];
    snap.forEach((d) => {
      res.push(d.data() as Like);
    });
    return res;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// SOCIAL FOLLOW SERVICES
export async function toggleFollow(followerId: string, followingId: string, followerName: string, followingName: string, isFollowing: boolean): Promise<void> {
  const followId = `${followerId}_${followingId}`;
  const path = `follows/${followId}`;
  try {
    if (isFollowing) {
      await deleteDoc(doc(db, 'follows', followId));
    } else {
      const f: Follow = {
        id: followId,
        followerId,
        followingId,
        followerName,
        followingName,
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'follows', followId), f);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getFollows(userId: string): Promise<{ followers: Follow[]; following: Follow[] }> {
  try {
    const followersQ = query(collection(db, 'follows'), where('followingId', '==', userId));
    const followingQ = query(collection(db, 'follows'), where('followerId', '==', userId));

    const [followersSnap, followingSnap] = await Promise.all([
      getDocs(followersQ),
      getDocs(followingQ)
    ]);

    const followers: Follow[] = [];
    const following: Follow[] = [];

    followersSnap.forEach((d) => followers.push(d.data() as Follow));
    followingSnap.forEach((d) => following.push(d.data() as Follow));

    return { followers, following };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'follows');
  }
}
