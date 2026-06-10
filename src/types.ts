/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EventType =
  | 'concert'
  | 'festival'
  | 'theatre'
  | 'spectacle'
  | 'dj_set'
  | 'comedy_show'
  | 'other';

export interface UserStats {
  concertsCount: number;
  artistsCount: number;
  venuesCount: number;
  averageRating: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  bio?: string;
  stats?: UserStats;
  isPublic?: boolean;
  createdAt?: any;
}

export interface ConcertLog {
  id: string;
  userId: string;
  userDisplayName: string;
  userPhotoURL?: string;
  artistName: string;
  eventName?: string;
  date: string; // YYYY-MM-DD
  venue: string;
  city: string;
  country: string;
  type: EventType;
  rating: number; // Global 0.5 to 5 stars
  ratingAmbiance?: number;
  ratingScenography?: number;
  ratingSound?: number;
  ratingPerformance?: number;
  ratingVenue?: number;
  review?: string;
  photos?: string[]; // URLs of images
  videos?: string[]; // URLs of short videos
  ticketUrl?: string; // Billet URL
  isTicketPrivate?: boolean;
  setlist?: string[]; // setlist songs
  companions?: string[]; // names of friends
  tags?: string[]; // incredible, fosse, etc
  createdAt: any;
}

export interface UpcomingEvent {
  id: string;
  userId: string;
  artistName: string;
  date: string; // YYYY-MM-DD
  venue: string;
  city: string;
  ticketUrl?: string;
  reminderEnabled: boolean;
  status: 'prevu' | 'ticket_bought' | 'wishlist'; // predicted, ticket purchased, or just want to go
  createdAt: any;
}

export interface CustomList {
  id: string;
  userId: string;
  userDisplayName: string;
  title: string;
  description?: string;
  concertIds: string[]; // List of historical concert log IDs included
  createdAt: any;
}

export interface Comment {
  id: string;
  userId: string;
  userDisplayName: string;
  userPhotoURL: string;
  concertId: string;
  text: string;
  createdAt: any;
}

export interface Like {
  id: string; // userId_concertId
  userId: string;
  concertId: string;
  createdAt: any;
}

export interface Follow {
  id: string; // followerId_followingId
  followerId: string;
  followingId: string;
  followerName: string;
  followingName: string;
  createdAt: any;
}
