/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Format date into human language (e.g., "15 Mai 2026")
export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Calculate countdown diff in days, hours, minutes
export function calculateCountdown(dateStr: string): {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
} {
  const target = new Date(dateStr).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { days, hours, minutes, isPast: false };
}

// Generate high quality visual mock images representing music scenes
export function getArtistMockImage(artistName: string): string {
  const hash = artistName.split('').reduce((acc, char) => char.charCodeAt(0) + acc, 0);
  const images = [
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1482440308425-276ad0f28b19?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&auto=format&fit=crop&q=80'
  ];
  return images[hash % images.length];
}

// Generate coordinates for city fallback (for maps section without mapping keys)
export function getCityCoordinates(cityName: string): { lat: number; lng: number } {
  const cities: { [key: string]: { lat: number; lng: number } } = {
    'Paris': { lat: 48.8566, lng: 2.3522 },
    'Saint-Denis': { lat: 48.9362, lng: 2.3574 },
    'Lyon': { lat: 45.7640, lng: 4.8357 },
    'Nantes': { lat: 47.2184, lng: -1.5536 },
    'Clisson': { lat: 47.0864, lng: -1.2842 },
    'Marseille': { lat: 43.2965, lng: 5.3698 },
    'Lille': { lat: 50.6292, lng: 3.0573 },
    'Bordeaux': { lat: 44.8378, lng: -0.5792 },
    'Bruxelles': { lat: 50.8503, lng: 4.3517 },
    'Londres': { lat: 51.5074, lng: -0.1278 }
  };
  
  const formatted = cityName.trim();
  if (cities[formatted]) {
    return cities[formatted];
  }
  // Generates randomized coordinates bounded inside europe if not matched
  const charSum = formatted.split('').reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const lat = 44 + (charSum % 100) / 20; // 44 to 49
  const lng = -1 + (charSum % 80) / 10;  // -1 to 7
  return { lat, lng };
}
