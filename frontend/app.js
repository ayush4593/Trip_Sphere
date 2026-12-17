// Seed Data (used automatically if opened directly without backend server)
const DEFAULT_PROPERTIES = [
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

const DEFAULT_USERS = [
  { id: 'usr-1', name: 'Aarav Sharma', email: 'traveler@tripsphere.in', password: 'Travel@123', role: 'traveler' },
  { id: 'usr-2', name: 'Priya Nair', email: 'manager@tripsphere.in', password: 'Manager@123', role: 'property_manager' }
];

// LocalStorage Helpers
function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

// App State
let properties = loadState('ts_properties', DEFAULT_PROPERTIES);
let users = loadState('ts_users', DEFAULT_USERS);
let reservations = loadState('ts_reservations', []);
let currentUser = loadState('ts_currentUser', null);
let activeCategory = 'All';
let authMode = 'login';
let selectedBooking = { propertyId: null, roomId: null };

// Init dates
function initDates() {
  const today = new Date();
  const checkIn = new Date(today);
  checkIn.setDate(today.getDate() + 3);
  const checkOut = new Date(today);
  checkOut.setDate(today.getDate() + 5);
  document.getElementById('searchCheckIn').value = checkIn.toISOString().split('T')[0];
  document.getElementById('searchCheckOut').value = checkOut.toISOString().split('T')[0];
}

// Toast
function showToast(msg, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast' + (isError ? ' error' : '');
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

// Navigation
function navigate(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === view);
  });
  if (view === 'trips') renderTrips();
  if (view === 'manager') renderManager();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Navbar Auth Section
function renderAuthNav() {
  const container = document.getElementById('navAuth');
  if (currentUser) {
    const initials = currentUser.name.split(' ').map(s => s[0]).join('').toUpperCase().slice(0, 2);
    container.innerHTML = `
      <div class="user-pill">
        <span class="avatar">${initials}</span>
        <span>${currentUser.name.split(' ')[0]}</span>
      </div>
      <button class="btn btn-outline btn-sm" onclick="logout()">Log out</button>
    `;
  } else {
    container.innerHTML = `
      <button class="btn btn-outline btn-sm" onclick="openAuthModal('login')">Sign In</button>
      <button class="btn btn-primary btn-sm" onclick="openAuthModal('register')">Create Account</button>
    `;
  }
}

// Auth Modal
function openAuthModal(mode = 'login') {
  switchAuthTab(mode);
  document.getElementById('authError').classList.add('hidden');
  document.getElementById('authModal').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) closeModal(id);
}

function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById('tabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('tabRegister').classList.toggle('active', mode === 'register');
  document.getElementById('registerNameGroup').classList.toggle('hidden', mode === 'login');
  document.getElementById('registerRoleGroup').classList.toggle('hidden', mode === 'login');
  document.getElementById('authTitle').textContent = mode === 'login' ? 'Welcome back to TripSphere' : 'Create your TripSphere account';
  document.getElementById('authSubtitle').textContent = mode === 'login' ? 'Sign in to manage bookings and unlock member rates.' : 'Join free to book hotels and track your trips.';
  document.getElementById('authSubmitBtn').textContent = mode === 'login' ? 'Sign In' : 'Create Account';
  document.getElementById('authError').classList.add('hidden');
}

function fillDemo(type) {
  switchAuthTab('login');
  if (type === 'traveler') {
    document.getElementById('authEmail').value = 'traveler@tripsphere.in';
    document.getElementById('authPassword').value = 'Travel@123';
  } else {
    document.getElementById('authEmail').value = 'manager@tripsphere.in';
    document.getElementById('authPassword').value = 'Manager@123';
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('authEmail').value.trim().toLowerCase();
  const password = document.getElementById('authPassword').value;
  const errEl = document.getElementById('authError');

  if (authMode === 'login') {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      errEl.textContent = 'Invalid email or password. Try the demo accounts below.';
      errEl.classList.remove('hidden');
      return;
    }
    currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    saveState('ts_currentUser', currentUser);
    renderAuthNav();
    closeModal('authModal');
    showToast(`Welcome back, ${currentUser.name.split(' ')[0]}!`);
  } else {
    const name = document.getElementById('authName').value.trim();
    const role = document.getElementById('authRole').value;
    if (name.length < 2) {
      errEl.textContent = 'Please enter your full name.';
      errEl.classList.remove('hidden');
      return;
    }
    if (users.some(u => u.email === email)) {
      errEl.textContent = 'An account with this email already exists.';
      errEl.classList.remove('hidden');
      return;
    }
    const newUser = { id: 'usr-' + Date.now(), name, email, password, role };
    users.push(newUser);
    saveState('ts_users', users);
    currentUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    saveState('ts_currentUser', currentUser);
    renderAuthNav();
    closeModal('authModal');
    showToast(`Account created! Welcome, ${name.split(' ')[0]}.`);
  }
  document.getElementById('authForm').reset();
}

function logout() {
  currentUser = null;
  localStorage.removeItem('ts_currentUser');
  renderAuthNav();
  navigate('home');
  showToast('You have been logged out.');
}

// Search & Filter
function handleSearch(e) {
  e.preventDefault();
  renderProperties();
  document.getElementById('propertiesGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filterCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('#categoryChips .chip').forEach(c => {
    c.classList.toggle('active', c.textContent === cat);
  });
  renderProperties();
}

function renderProperties() {
  const q = document.getElementById('searchCity').value.trim().toLowerCase();
  const sort = document.getElementById('sortSelect').value;

  let list = [...properties];
  if (q) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.area.toLowerCase().includes(q)
    );
  }
  if (activeCategory !== 'All') {
    list = list.filter(p => p.category === activeCategory);
  }

  const minPrice = p => Math.min(...p.rooms.map(r => r.basePrice));
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  if (sort === 'priceLow') list.sort((a, b) => minPrice(a) - minPrice(b));
  if (sort === 'priceHigh') list.sort((a, b) => minPrice(b) - minPrice(a));

  document.getElementById('resultsCount').textContent = `Showing ${list.length} ${list.length === 1 ? 'property' : 'properties'}`;

  const grid = document.getElementById('propertiesGrid');
  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;"><h3>No properties found</h3><p>Try clearing your search or selecting "All" categories.</p><button class="btn btn-outline" onclick="resetSearch()">Reset Filters</button></div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const startPrice = minPrice(p);
    return `
      <article class="property-card">
        <div class="card-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="card-badge">${p.category}</span>
          <span class="card-rating">★ ${p.rating} (${p.reviews})</span>
        </div>
        <div class="card-body">
          <div class="card-location">${p.area}, ${p.city}</div>
          <h3 class="card-title">${p.name}</h3>
          <p class="card-desc">${p.description}</p>
          <div class="amenity-pills">
            ${p.amenities.slice(0, 4).map(a => `<span class="amenity-pill">${a}</span>`).join('')}
          </div>
          <div class="card-footer">
            <div>
              <div class="price-label">Starting from</div>
              <div class="price-value">₹${startPrice.toLocaleString('en-IN')} <span>/ night</span></div>
            </div>
            <button class="btn btn-primary" onclick="openBookingModal('${p.id}')">View Rooms</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function resetSearch() {
  document.getElementById('searchCity').value = '';
  filterCategory('All');
}

// Booking Modal & Pricing Engine
function getNights() {
  const inDate = new Date(document.getElementById('searchCheckIn').value);
  const outDate = new Date(document.getElementById('searchCheckOut').value);
  const diff = Math.round((outDate - inDate) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function openBookingModal(propertyId) {
  const prop = properties.find(p => p.id === propertyId);
  if (!prop) return;
  selectedBooking = { propertyId, roomId: prop.rooms[0].id };
  renderBookingModal(prop);
  document.getElementById('bookingModal').classList.remove('hidden');
}

function selectRoom(propertyId, roomId) {
  selectedBooking.roomId = roomId;
  const prop = properties.find(p => p.id === propertyId);
  renderBookingModal(prop);
}

function renderBookingModal(prop) {
  const room = prop.rooms.find(r => r.id === selectedBooking.roomId) || prop.rooms[0];
  const nights = getNights();
  const guests = Number(document.getElementById('searchGuests').value) || 2;
  const extraGuestFee = guests > 2 ? (guests - 2) * 1200 * nights : 0;
  const roomTotal = room.basePrice * nights;
  const subtotal = roomTotal + extraGuestFee;
  const gstRate = subtotal / nights > 7500 ? 18 : 12;
  const gst = Math.round(subtotal * (gstRate / 100));
  const total = subtotal + gst;

  const content = document.getElementById('bookingModalContent');
  content.innerHTML = `
    <img src="${prop.image}" alt="${prop.name}" class="modal-hero-img" />
    <div class="card-location">${prop.area}, ${prop.city} • ★ ${prop.rating}</div>
    <h2 style="margin-bottom: 6px;">${prop.name}</h2>
    <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 18px;">${prop.description}</p>

    <h4 style="margin-bottom: 10px;">Select Room Type</h4>
    ${prop.rooms.map(r => `
      <div class="room-option ${r.id === room.id ? 'selected' : ''}" onclick="selectRoom('${prop.id}', '${r.id}')">
        <div>
          <strong>${r.name}</strong>
          <div style="font-size: 12px; color: var(--text-muted);">Up to ${r.capacity} guests • ${r.available > 0 ? r.available + ' rooms left' : 'Sold out'}</div>
        </div>
        <div style="text-align: right;">
          <strong>₹${r.basePrice.toLocaleString('en-IN')}</strong>
          <div style="font-size: 11px; color: var(--text-muted);">per night</div>
        </div>
      </div>
    `).join('')}

    <div class="price-summary">
      <div class="summary-row">
        <span>₹${room.basePrice.toLocaleString('en-IN')} × ${nights} ${nights === 1 ? 'night' : 'nights'}</span>
        <span>₹${roomTotal.toLocaleString('en-IN')}</span>
      </div>
      ${extraGuestFee > 0 ? `
      <div class="summary-row">
        <span>Extra guest charges (${guests - 2} extra)</span>
        <span>₹${extraGuestFee.toLocaleString('en-IN')}</span>
      </div>` : ''}
      <div class="summary-row">
        <span>GST (${gstRate}%)</span>
        <span>₹${gst.toLocaleString('en-IN')}</span>
      </div>
      <div class="summary-row summary-total">
        <span>Total Payable</span>
        <span>₹${total.toLocaleString('en-IN')}</span>
      </div>
    </div>

    <button class="btn btn-primary btn-block" ${room.available <= 0 ? 'disabled' : ''} onclick="confirmBooking('${prop.id}', '${room.id}', ${total}, ${gst}, ${nights}, ${guests})">
      ${room.available <= 0 ? 'Room Sold Out' : (currentUser ? 'Pay in Sandbox & Confirm Booking' : 'Sign In to Book')}
    </button>
  `;
}

function confirmBooking(propertyId, roomId, total, gst, nights, guests) {
  if (!currentUser) {
    closeModal('bookingModal');
    openAuthModal('login');
    showToast('Please sign in or create an account to book.', true);
    return;
  }
  const prop = properties.find(p => p.id === propertyId);
  const room = prop.rooms.find(r => r.id === roomId);
  if (!room || room.available <= 0) {
    showToast('Sorry, this room is sold out.', true);
    return;
  }
  room.available -= 1;
  saveState('ts_properties', properties);

  const booking = {
    id: 'TS-' + Math.floor(100000 + Math.random() * 900000),
    userId: currentUser.id,
    propertyId: prop.id,
    propertyName: prop.name,
    city: prop.city,
    roomId: room.id,
    roomName: room.name,
    checkIn: document.getElementById('searchCheckIn').value,
    checkOut: document.getElementById('searchCheckOut').value,
    nights,
    guests,
    guestName: currentUser.name,
    total,
    gst,
    status: 'CONFIRMED',
    paymentStatus: 'PAID (SANDBOX)',
    createdAt: new Date().toISOString()
  };
  reservations.unshift(booking);
  saveState('ts_reservations', reservations);

  closeModal('bookingModal');
  renderProperties();
  showToast(`Booking ${booking.id} confirmed!`);
  navigate('trips');
}

// My Trips View
function renderTrips() {
  const container = document.getElementById('tripsContainer');
  if (!currentUser) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Sign in to view your trips</h3>
        <p>Track confirmed reservations, invoices, and cancellations in one place.</p>
        <button class="btn btn-primary" onclick="openAuthModal('login')">Sign In / Create Account</button>
      </div>
    `;
    return;
  }
  const myTrips = currentUser.role === 'property_manager'
    ? reservations
    : reservations.filter(r => r.userId === currentUser.id);

  if (myTrips.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No reservations yet</h3>
        <p>Explore our verified hotels and book your next getaway.</p>
        <button class="btn btn-primary" onclick="navigate('home')">Explore Stays</button>
      </div>
    `;
    return;
  }

  container.innerHTML = myTrips.map(b => `
    <div class="trip-card">
      <div>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:6px;">
          <strong style="font-size:15px;">${b.id}</strong>
          <span class="status-badge ${b.status === 'CONFIRMED' ? 'status-confirmed' : 'status-cancelled'}">${b.status}</span>
          <span style="font-size:12px; color:var(--text-muted);">${b.paymentStatus}</span>
        </div>
        <h3 style="font-size:18px;">${b.propertyName} — ${b.roomName}</h3>
        <div style="font-size:13px; color:var(--text-muted); margin-top:4px;">
          ${b.city} • ${b.checkIn} to ${b.checkOut} (${b.nights} nights, ${b.guests} guests) • Guest: ${b.guestName}
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:20px; font-weight:800; margin-bottom:8px;">₹${b.total.toLocaleString('en-IN')}</div>
        ${b.status === 'CONFIRMED' ? `<button class="btn btn-danger btn-sm" onclick="cancelBooking('${b.id}')">Cancel & Refund</button>` : ''}
      </div>
    </div>
  `).join('');
}

function cancelBooking(id) {
  const b = reservations.find(r => r.id === id);
  if (!b || b.status === 'CANCELLED') return;
  b.status = 'CANCELLED';
  b.paymentStatus = 'REFUNDED (SANDBOX)';
  const prop = properties.find(p => p.id === b.propertyId);
  const room = prop?.rooms.find(r => r.id === b.roomId);
  if (room && room.available < room.totalRooms) room.available += 1;
  saveState('ts_reservations', reservations);
  saveState('ts_properties', properties);
  renderTrips();
  renderProperties();
  showToast(`Booking ${id} cancelled. Refund initiated in sandbox.`);
}

// Manager Portal
function renderManager() {
  const container = document.getElementById('managerContainer');
  if (!currentUser || currentUser.role !== 'property_manager') {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Property Manager Access Required</h3>
        <p>Sign in with a Property Manager account (Demo: <strong>manager@tripsphere.in</strong> / <strong>Manager@123</strong>) to update room inventory and pricing.</p>
        <button class="btn btn-primary" onclick="openAuthModal('login'); fillDemo('manager');">Sign In as Manager</button>
      </div>
    `;
    return;
  }

  let rows = '';
  properties.forEach(p => {
    p.rooms.forEach(r => {
      rows += `
        <tr>
          <td><strong>${p.name}</strong><div style="font-size:12px;color:var(--text-muted);">${p.city}</div></td>
          <td>${r.name}</td>
          <td><input type="number" class="inline-input" id="price-${r.id}" value="${r.basePrice}" min="500" /></td>
          <td><input type="number" class="inline-input" id="avail-${r.id}" value="${r.available}" min="0" max="50" /></td>
          <td><button class="btn btn-primary btn-sm" onclick="updateRoom('${p.id}', '${r.id}')">Save</button></td>
        </tr>
      `;
    });
  });

  container.innerHTML = `
    <h3 style="margin-bottom:12px;">Live Room Inventory & Rates</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Property</th>
            <th>Room Type</th>
            <th>Nightly Rate (₹)</th>
            <th>Available Rooms</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function updateRoom(propertyId, roomId) {
  const prop = properties.find(p => p.id === propertyId);
  const room = prop?.rooms.find(r => r.id === roomId);
  if (!room) return;
  const newPrice = Number(document.getElementById('price-' + roomId).value);
  const newAvail = Number(document.getElementById('avail-' + roomId).value);
  if (newPrice >= 500) room.basePrice = newPrice;
  if (newAvail >= 0) room.available = newAvail;
  saveState('ts_properties', properties);
  renderProperties();
  showToast(`Updated ${room.name} inventory & pricing.`);
}

// Boot
initDates();
renderAuthNav();
renderProperties();
