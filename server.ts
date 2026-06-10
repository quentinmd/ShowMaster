import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// API route for Ticketmaster Discovery proxy
app.get("/api/ticketmaster/debug", async (req, res) => {
  try {
    const { city, lat, lng, radius, keyword, classificationName } = req.query;

    const apiKey = process.env.TICKETMASTER_API_KEY || "RjjGLJ3gh0x1GUVFbDFA5AAsX6V21C1c";
    let url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&size=10`;

    let finalKeyword = keyword ? String(keyword).trim() : "";
    let segmentId = "KZFzniwnSyZfZ7v7nJ"; // Default: Music

    if (classificationName === "theatre") {
      segmentId = "KZFzniwnSyZfZ7v7na";
    } else if (classificationName === "festival") {
      finalKeyword = finalKeyword ? `${finalKeyword} festival` : "festival";
    } else if (classificationName === "dj_set") {
      finalKeyword = finalKeyword ? `${finalKeyword} dj` : "dj";
    }

    url += `&segmentId=${segmentId}`;

    if (finalKeyword) {
      url += `&keyword=${encodeURIComponent(finalKeyword)}`;
    }

    if (lat && lng) {
      const roundedLat = parseFloat(String(lat)).toFixed(4);
      const roundedLng = parseFloat(String(lng)).toFixed(4);
      url += `&latlong=${roundedLat},${roundedLng}`;
      if (radius) {
        url += `&radius=${radius}&unit=km`;
      }
    } else if (city && city !== "Ma position (GPS)") {
      url += `&city=${encodeURIComponent(String(city))}`;
      const lowerCity = String(city).toLowerCase().trim();
      if (lowerCity === "paris" || lowerCity === "nantes" || lowerCity === "lyon") {
        url += `&countryCode=FR`;
      } else if (lowerCity === "london") {
        url += `&countryCode=GB`;
      } else if (lowerCity === "new york") {
        url += `&countryCode=US`;
      }
    } else {
      url += `&countryCode=FR`;
    }

    url += `&sort=date,asc`;

    console.log(`[Ticketmaster Debug Proxy] Fetching raw URL: ${url.replace(apiKey, "HIDDEN_KEY")}`);

    const response = await fetch(url);
    const contentType = response.headers.get("content-type") || "";
    
    if (contentType.includes("json")) {
      const data = await response.json();
      return res.json({
        debugUrl: url.replace(apiKey, "HIDDEN_KEY"),
        status: response.status,
        ok: response.ok,
        data,
      });
    } else {
      const text = await response.text();
      return res.json({
        debugUrl: url.replace(apiKey, "HIDDEN_KEY"),
        status: response.status,
        ok: response.ok,
        textResponse: text,
      });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// API route for Ticketmaster Discovery proxy
const PRESET_CITIES = [
  { name: "Paris", lat: 48.8566, lng: 2.3522, countryCode: "FR", searchCities: ["paris", "saint denis", "saint-denis", "nanterre", "saint-cloud", "saint cloud", "vincennes", "boulogne"] },
  { name: "Nantes", lat: 47.2184, lng: -1.5536, countryCode: "FR", searchCities: ["nantes", "saint-herblain", "saint herblain", "rezé", "reze", "carquefou"] },
  { name: "Lyon", lat: 45.7640, lng: 4.8357, countryCode: "FR", searchCities: ["lyon", "villeurbanne", "venissieux"] },
  { name: "London", lat: 51.5074, lng: -0.1278, countryCode: "GB", searchCities: ["london", "wembley"] },
  { name: "New York", lat: 40.7128, lng: -74.0060, countryCode: "US", searchCities: ["new york", "brooklyn", "queens", "bronx", "staten island", "manhattan"] }
];

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

app.get("/api/ticketmaster/search", async (req, res) => {
  try {
    const { city, lat, lng, radius, keyword, classificationName } = req.query;

    let activeCity = city ? String(city) : "Paris";
    let activeCountryCode = "FR";

    // Handle coordinates and match with closest city configuration
    if (lat && lng) {
      const inputLat = parseFloat(String(lat));
      const inputLng = parseFloat(String(lng));
      
      let closestCity = PRESET_CITIES[0];
      let minDistance = Infinity;
      for (const c of PRESET_CITIES) {
        const d = getDistance(inputLat, inputLng, c.lat, c.lng);
        if (d < minDistance) {
          minDistance = d;
          closestCity = c;
        }
      }
      activeCity = closestCity.name;
      activeCountryCode = closestCity.countryCode;
    } else {
      const lowerCity = activeCity.toLowerCase().trim();
      const matched = PRESET_CITIES.find(c => c.name.toLowerCase() === lowerCity);
      if (matched) {
        activeCountryCode = matched.countryCode;
        activeCity = matched.name;
      }
    }

    const apiKey = process.env.TICKETMASTER_API_KEY || "RjjGLJ3gh0x1GUVFbDFA5AAsX6V21C1c";
    let url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&size=100`;

    // Parse segment and keywords based on search category
    let finalKeyword = keyword ? String(keyword).trim() : "";
    let segmentId = "KZFzniwnSyZfZ7v7nJ"; // Default: Music

    if (classificationName === "theatre") {
      segmentId = "KZFzniwnSyZfZ7v7na"; // Arts & Theatre segment
    } else if (classificationName === "festival") {
      finalKeyword = finalKeyword ? `${finalKeyword} festival` : "festival";
    } else if (classificationName === "dj_set") {
      finalKeyword = finalKeyword ? `${finalKeyword} dj` : "dj";
    }

    if (classificationName !== "all" && classificationName !== "all_spectacles") {
      url += `&segmentId=${segmentId}`;
    }

    if (finalKeyword) {
      url += `&keyword=${encodeURIComponent(finalKeyword)}`;
    }

    // For France, we fetch countryCode list, and filter in-memory because Ticketmaster venue coordinates are 0,0
    if (activeCountryCode === "FR") {
      url += `&countryCode=FR`;
    } else {
      // For UK/US, Ticketmaster has correct geographic indices
      if (lat && lng) {
        const roundedLat = parseFloat(String(lat)).toFixed(4);
        const roundedLng = parseFloat(String(lng)).toFixed(4);
        url += `&latlong=${roundedLat},${roundedLng}`;
        if (radius) {
          url += `&radius=${radius}&unit=km`;
        }
      } else {
        url += `&city=${encodeURIComponent(activeCity)}`;
        url += `&countryCode=${activeCountryCode}`;
      }
    }

    // Always sort by date ascending for upcoming shows
    url += `&sort=date,asc`;

    console.log(`[Ticketmaster Proxy] Fetching URL: ${url.replace(apiKey, "HIDDEN_KEY")}`);

    const response = await fetch(url);
    if (!response.ok) {
      const errText = await response.text();
      console.error(`[Ticketmaster Proxy Error] Status ${response.status}:`, errText);
      return res.status(response.status).json({
        error: "Ticketmaster API Error",
        details: errText,
      });
    }

    const data = await response.json();
    let rawEvents = data._embedded?.events || [];

    // Filter events if countryCode is FR to correspond accurately to metropolitan Paris/Nantes/Lyon circles
    if (activeCountryCode === "FR") {
      const matchedCityConfig = PRESET_CITIES.find(c => c.name === activeCity);
      const searchCities = matchedCityConfig?.searchCities || [activeCity.toLowerCase()];
      
      const filtered = rawEvents.filter((event: any) => {
        const venueInfo = event._embedded?.venues?.[0] || {};
        const eventCity = (venueInfo.city?.name || "").toLowerCase().trim();
        const eventVenue = (venueInfo.name || "").toLowerCase().trim();
        
        return searchCities.some(sc => eventCity.includes(sc) || eventVenue.includes(sc));
      });

      // Guard: if we filtered out everything, keep rawEvents so they don't see an empty page
      if (filtered.length > 0) {
        rawEvents = filtered;
      }
    }

    // Map raw Ticketmaster events to ShowStars NearbySpectacle structure
    const spectacles = rawEvents.map((event: any) => {
      // Find venue details
      const venueInfo = event._embedded?.venues?.[0] || {};
      const venueName = venueInfo.name || "Salle inconnue";
      const cityName = venueInfo.city?.name || "Ville non spécifiée";
      
      // Calculate distance if lat/lng are provided
      let distanceVal: number | undefined = undefined;
      const vLat = parseFloat(venueInfo.location?.latitude || "0");
      const vLng = parseFloat(venueInfo.location?.longitude || "0");
      if (lat && lng && vLat !== 0 && vLng !== 0) {
        distanceVal = getDistance(parseFloat(String(lat)), parseFloat(String(lng)), vLat, vLng);
      } else if (lat && lng) {
        // Approximate distance to city center for 0,0 coordinate venues (France)
        const lCity = cityName.toLowerCase();
        if (lCity.includes("denis") || lCity.includes("nanterre") || lCity.includes("saint-cloud")) {
          distanceVal = 10.5;
        } else if (lCity.includes("paris")) {
          distanceVal = 3.2;
        } else {
          distanceVal = 15.0;
        }
      }

      // Extract best image
      const imageUrl = event.images?.length 
        ? (event.images.find((img: any) => img.width > 600)?.url || event.images[0].url) 
        : undefined;

      // Extract price string
      let priceStr = "Sur place";
      if (event.priceRanges?.length) {
        const pr = event.priceRanges[0];
        if (pr.min !== undefined && pr.max !== undefined) {
          if (pr.min === pr.max) {
            priceStr = `${pr.min} ${pr.currency === "USD" ? "$" : "€"}`;
          } else {
            priceStr = `${pr.min} - ${pr.max} ${pr.currency === "USD" ? "$" : "€"}`;
          }
        } else if (pr.min !== undefined) {
          priceStr = `Dès ${pr.min} ${pr.currency === "USD" ? "$" : "€"}`;
        }
      }

      // Map segments to tag
      let typeStr = "concert";
      const subGenre = event.classifications?.[0]?.subGenre?.name;
      const genre = event.classifications?.[0]?.genre?.name;
      if (subGenre && subGenre.toLowerCase().includes("festival")) {
        typeStr = "festival";
      } else if (genre && genre.toLowerCase().includes("electronic")) {
        typeStr = "dj_set";
      } else if (genre && genre.toLowerCase().includes("theatre")) {
        typeStr = "theatre";
      }

      return {
        id: event.id,
        artistName: event.name || "Artiste Inconnu",
        type: typeStr,
        date: event.dates?.start?.localDate || "Date TBD",
        venue: venueName,
        city: cityName,
        distance: distanceVal,
        price: priceStr,
        ticketUrl: event.url,
        imageUrl,
      };
    });

    res.json({ spectacles });
  } catch (error: any) {
    console.error("[Ticketmaster Proxy Catch Error]:", error);
    res.status(500).json({ error: error.message });
  }
});

// Start function handling dev/prod server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ShowStars Server] Server runs on http://localhost:${PORT}`);
  });
}

startServer();
