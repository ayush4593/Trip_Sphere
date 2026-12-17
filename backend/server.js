const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory store (pre-seeded for instant testing without Docker/Postgres)
const users = [
  {
    id: 'usr-1',
    name: 'Aarav Sharma',
    email: 'traveler@tripsphere.in',
    passwordHash: crypto.createHash('sha256').update('Travel@123').digest('hex'),
    role: 'traveler'
  },
  {
    id: 'usr-2',
    name: 'Priya Nair',
    email: 'manager@tripsphere.in',
    passwordHash: crypto.createHash('sha256').update('Manager@123').digest('hex'),
    role: 'property_manager'
  }
];

const sessions = new Map();

const properties = [
  {
    id: 'prop-1',
    name: 'The Azure Bay Resort',
    city: 'Goa',
    area: 'Vagator Beach',
    rating: 4.8,
    reviews: 342,
    category: 'Resort',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    description: 'Sea-facing luxury resort with infinity pool, private beach access, and Goan seafood dining.',
    amenities: ['Infinity Pool', 'Free Wi-Fi', 'Breakfast Included', 'Spa', 'Airport Shuttle'],
    rooms: [
      { id: 'rm-101', name: 'Ocean View Suite', capacity: 2, basePrice: 8500, totalRooms: 4, available: 4 },
      { id: 'rm-102', name: 'Garden Pool Villa', capacity: 4, basePrice: 14500, totalRooms: 2, available: 2 }
    ]
  },
  {
    id: 'prop-2',
    name: 'Himalayan Pine Retreat',
    city: 'Manali',
    area: 'Old Manali',
    rating: 4.7,
    reviews: 218,
    category: 'Boutique Hotel',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
    description: 'Cozy cedarwood stay overlooking snow-capped peaks with fireplace lounges and guided treks.',
    amenities: ['Mountain View', 'Heater', 'Free Wi-Fi', 'Bonfire', 'Cafe'],
    rooms: [
      { id: 'rm-201', name: 'Cedar Balcony Room', capacity: 2, basePrice: 5200, totalRooms: 5, available: 5 },
      { id: 'rm-202', name: 'Family Attic Loft', capacity: 4, basePrice: 9200, totalRooms: 2, available: 2 }
    ]
  },
  {
    id: 'prop-3',
    name: 'Rajwada Heritage Haveli',
    city: 'Jaipur',
    area: 'C-Scheme',
    rating: 4.9,
    reviews: 410,
    category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80',
    description: 'Restored royal courtyard property with rooftop Rajasthani dining and curated city walks.',
    amenities: ['Courtyard Pool', 'Free Wi-Fi', 'Rooftop Dining', 'Parking', 'AC'],
    rooms: [
      { id: 'rm-301', name: 'Royal Courtyard Room', capacity: 2, basePrice: 6800, totalRooms: 6, available: 6 },
      { id: 'rm-302', name: 'Maharaja Suite', capacity: 3, basePrice: 12000, totalRooms: 2, available: 2 }
    ]
  },
  {
    id: 'prop-4',
    name: 'Skyline Grand Business Hotel',
    city: 'Mumbai',
    area: 'Bandra Kurla Complex',
    rating: 4.6,
    reviews: 289,
    category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
    description: 'Modern business hotel in BKC with executive lounges, gym, and high-speed conference spaces.',
    amenities: ['Gym', 'Executive Lounge', 'Free Wi-Fi', '24x7 Check-in', 'Valet Parking'],
    rooms: [
      { id: 'rm-401', name: 'Premier King Room', capacity: 2, basePrice: 7900, totalRooms: 8, available: 8 },
      { id: 'rm-402', name: 'Executive Corner Suite', capacity: 3, basePrice: 13200, totalRooms: 3, available: 3 }
    ]
  },
  {
    id: 'prop-5',
    name: 'Backwater Lagoon Villas',
    city: 'Alleppey',
    area: 'Punnamada Lake',
    rating: 4.8,
    reviews: 176,
    category: 'Resort',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
    description: 'Tranquil waterfront villas with private sunset decks, Ayurveda spa, and houseboat tours.',
    amenities: ['Lake View', 'Ayurveda Spa', 'Breakfast Included', 'Free Wi-Fi', 'Boat Rides'],
    rooms: [
      { id: 'rm-501', name: 'Lagoon View Cottage', capacity: 2, basePrice: 7400, totalRooms: 4, available: 4 },
      { id: 'rm-502', name: 'Private Pool Water Villa', capacity: 4, basePrice: 15800, totalRooms: 2, available: 2 }
    ]
  },
  {
    id: 'prop-6',
    name: 'Lakefront Palace Stay',
    city: 'Udaipur',
    area: 'Lake Pichola',
    rating: 4.9,
    reviews: 504,
    category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
    description: 'Iconic lakeside property offering sunset boat cruises, fine dining, and panoramic lake suites.',
    amenities: ['Lake View', 'Pool', 'Free Wi-Fi', 'Fine Dining', 'Spa'],
    rooms: [
      { id: 'rm-601', name: 'Pichola Deluxe Room', capacity: 2, basePrice: 9500, totalRooms: 5, available: 5 },
      { id: 'rm-602', name: 'Grand Lake Suite', capacity: 4, basePrice: 18500, totalRooms: 2, available: 2 }
    ]
  }
];

const holds = [];
const reservations = [];

function hashPassword(pwd) {
  return crypto.createHash('sha256').update(pwd).digest('hex');
}

function getAuthUser(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7);
  return sessions.get(token) || null;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'tripsphere-api', timestamp: new Date().toISOString() });
});

// Auth: Register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ error: 'Name, valid email, and password (min 6 chars) are required.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some(u => u.email === normalizedEmail)) {
    return res.status(409).json({ error: 'Account with this email already exists.' });
  }
  const newUser = {
    id: 'usr-' + Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    role: role === 'property_manager' ? 'property_manager' : 'traveler'
  };
  users.push(newUser);
  const token = crypto.randomBytes(24).toString('hex');
  const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
  sessions.set(token, safeUser);
  res.status(201).json({ token, user: safeUser });
});

// Auth: Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const user = users.find(u => u.email === email.trim().toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  sessions.set(token, safeUser);
  res.json({ token, user: safeUser });
});

// Auth: Logout
app.post('/api/auth/logout', (req, res) => {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    sessions.delete(auth.slice(7));
  }
  res.json({ message: 'Logged out successfully.' });
});

// Search properties
app.get('/api/properties', (req, res) => {
  const { q, category, maxPrice } = req.query;
  let result = [...properties];
  if (q) {
    const query = String(q).toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.city.toLowerCase().includes(query) ||
      p.area.toLowerCase().includes(query)
    );
  }
  if (category && category !== 'All') {
    result = result.filter(p => p.category === category);
  }
  if (maxPrice) {
    const limit = Number(maxPrice);
    result = result.filter(p => Math.min(...p.rooms.map(r => r.basePrice)) <= limit);
  }
  res.json({ properties: result });
});

// Pricing calculation (Decimal-safe integer paise/INR rounding)
app.post('/api/pricing/calculate', (req, res) => {
  const { propertyId, roomId, nights, guests } = req.body || {};
  const prop = properties.find(p => p.id === propertyId);
  if (!prop) return res.status(404).json({ error: 'Property not found.' });
  const room = prop.rooms.find(r => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room type not found.' });
  const n = Math.max(1, Number(nights) || 1);
  const g = Math.max(1, Number(guests) || 1);
  const extraGuestFee = g > 2 ? (g - 2) * 1200 * n : 0;
  const roomTotal = room.basePrice * n;
  const subtotal = roomTotal + extraGuestFee;
  const gst = Math.round(subtotal * (subtotal / n > 7500 ? 0.18 : 0.12));
  const total = subtotal + gst;
  res.json({
    nights: n,
    guests: g,
    basePrice: room.basePrice,
    roomTotal,
    extraGuestFee,
    gstRate: subtotal / n > 7500 ? 18 : 12,
    gst,
    total
  });
});

// Create Inventory Hold & Reserve
app.post('/api/reservations', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Please login to complete your booking.' });

  const { propertyId, roomId, checkIn, checkOut, guests, guestName, guestEmail } = req.body || {};
  const prop = properties.find(p => p.id === propertyId);
  if (!prop) return res.status(404).json({ error: 'Property not found.' });
  const room = prop.rooms.find(r => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room type not found.' });
  if (room.available <= 0) {
    return res.status(409).json({ error: 'Selected room is sold out.' });
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  const extraGuestFee = guests > 2 ? (guests - 2) * 1200 * nights : 0;
  const subtotal = room.basePrice * nights + extraGuestFee;
  const gst = Math.round(subtotal * (subtotal / nights > 7500 ? 0.18 : 0.12));
  const total = subtotal + gst;

  room.available -= 1;

  const booking = {
    id: 'TS-' + Math.floor(100000 + Math.random() * 900000),
    userId: user.id,
    propertyId: prop.id,
    propertyName: prop.name,
    city: prop.city,
    roomId: room.id,
    roomName: room.name,
    checkIn,
    checkOut,
    nights,
    guests: Number(guests) || 2,
    guestName: guestName || user.name,
    guestEmail: guestEmail || user.email,
    total,
    gst,
    status: 'CONFIRMED',
    paymentStatus: 'PAID (SANDBOX)',
    createdAt: new Date().toISOString()
  };
  reservations.unshift(booking);
  res.status(201).json({ reservation: booking });
});

// Get user reservations
app.get('/api/reservations', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  const list = user.role === 'property_manager'
    ? reservations
    : reservations.filter(r => r.userId === user.id);
  res.json({ reservations: list });
});

// Cancel reservation
app.post('/api/reservations/:id/cancel', (req, res) => {
  const user = getAuthUser(req);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  const booking = reservations.find(r => r.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Reservation not found.' });
  if (booking.userId !== user.id && user.role !== 'property_manager') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  if (booking.status === 'CANCELLED') {
    return res.status(400).json({ error: 'Booking is already cancelled.' });
  }
  booking.status = 'CANCELLED';
  booking.paymentStatus = 'REFUNDED (SANDBOX)';
  const prop = properties.find(p => p.id === booking.propertyId);
  const room = prop?.rooms.find(r => r.id === booking.roomId);
  if (room && room.available < room.totalRooms) {
    room.available += 1;
  }
  res.json({ reservation: booking });
});

// Manager: Update inventory
app.patch('/api/manager/inventory', (req, res) => {
  const user = getAuthUser(req);
  if (!user || user.role !== 'property_manager') {
    return res.status(403).json({ error: 'Property manager access required.' });
  }
  const { propertyId, roomId, available, basePrice } = req.body || {};
  const prop = properties.find(p => p.id === propertyId);
  const room = prop?.rooms.find(r => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room not found.' });
  if (typeof available === 'number' && available >= 0) room.available = available;
  if (typeof basePrice === 'number' && basePrice > 0) room.basePrice = basePrice;
  res.json({ room });
});

app.listen(PORT, () => {
  console.log(`TripSphere API running on http://localhost:${PORT}`);
});
