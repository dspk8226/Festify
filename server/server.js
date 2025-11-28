const http = require('http');
const url = require('url');
const { getData, saveData } = require('./db');
const {
  signJwt,
  verifyJwt,
  hashPassword,
  verifyPassword,
  json,
  parseBody,
  notFound,
  unauthorized,
  methodNotAllowed,
} = require('./utils');

const PORT = process.env.PORT || 4000;
const API_PREFIX = '/api';

// Listen on all network interfaces (0.0.0.0) to allow access from other devices on the same network
const HOST = process.env.HOST || '0.0.0.0';

function getAuthUser(req) {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7);
  return verifyJwt(token);
}

function matchRoute(pathname, pattern) {
  // Simple matcher for patterns like /events/:id/register
  const pathParts = pathname.split('/').filter(Boolean);
  const patternParts = pattern.split('/').filter(Boolean);
  if (pathParts.length !== patternParts.length) return null;
  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    const p = patternParts[i];
    const v = pathParts[i];
    if (p.startsWith(':')) params[p.slice(1)] = v;
    else if (p !== v) return null;
  }
  return params;
}

const server = http.createServer(async (req, res) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    return res.end();
  }

  const parsed = url.parse(req.url, true);
  const pathname = parsed.pathname || '/';

  // Only handle prefixed API routes
  if (!pathname.startsWith(API_PREFIX)) return notFound(res);
  const route = pathname.slice(API_PREFIX.length) || '/';

  try {
    // Auth Routes
    if (route === '/auth/register') {
      if (req.method !== 'POST') return methodNotAllowed(res);
      const body = await parseBody(req);
      const { email, password, name, role, studentId, department, year } = body;
      if (!email || !password || !name || !role) {
        return json(res, 400, { message: 'Missing required fields' });
      }
      const db = getData();
      if (db.users.find((u) => u.email === email)) {
        return json(res, 409, { message: 'Email already registered' });
      }
      const hashed = hashPassword(password);
      const user = {
        id: `user_${Date.now()}`,
        email,
        name,
        role,
        password: hashed,
        studentId: studentId || null,
        department: department || null,
        year: year || null,
        createdAt: new Date().toISOString(),
      };
      db.users.push(user);
      saveData(db);
      const token = signJwt({ sub: user.id, email: user.email, role: user.role, name: user.name });
      return json(res, 200, { token, user: { ...user, password: undefined } });
    }

    if (route === '/auth/login') {
      if (req.method !== 'POST') return methodNotAllowed(res);
      const body = await parseBody(req);
      const { email, password } = body;
      const db = getData();
      const user = db.users.find((u) => u.email === email);
      if (!user || !verifyPassword(password, user.password)) {
        return json(res, 401, { message: 'Invalid credentials' });
      }
      const token = signJwt({ sub: user.id, email: user.email, role: user.role, name: user.name });
      return json(res, 200, { token, user: { ...user, password: undefined } });
    }

    // Events
    if (route === '/events' && req.method === 'GET') {
      const db = getData();
      return json(res, 200, db.events);
    }

    if (route === '/events' && req.method === 'POST') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      if (!(authUser.role === 'organizer' || authUser.role === 'admin')) {
        return json(res, 403, { message: 'Forbidden' });
      }
      const body = await parseBody(req);
      const { title, description, category, date, time, endTime, venue, address, maxCapacity, price, requirements, speakers } = body;
      if (!title || !description || !category || !date || !time || !venue) {
        return json(res, 400, { message: 'Missing required fields' });
      }
      const db = getData();
      const event = {
        id: `event_${Date.now()}`,
        title,
        description,
        category,
        date,
        time,
        endTime: endTime || null,
        venue,
        address: address || null,
        organizerId: authUser.sub,
        organizerName: authUser.name || 'Organizer',
        organizerContact: null,
        maxCapacity: maxCapacity || 100,
        currentAttendees: 0,
        price: price || 'Free',
        requirements: requirements || [],
        speakers: speakers || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'upcoming',
      };
      db.events.push(event);
      saveData(db);
      return json(res, 201, event);
    }

    const eventDetails = matchRoute(route, '/events/:id');
    if (eventDetails && req.method === 'GET') {
      const db = getData();
      const event = db.events.find((e) => e.id === eventDetails.id);
      if (!event) return json(res, 404, { message: 'Event not found' });
      return json(res, 200, event);
    }

    if (eventDetails && req.method === 'PUT') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      const db = getData();
      const idx = db.events.findIndex((e) => e.id === eventDetails.id);
      if (idx === -1) return json(res, 404, { message: 'Event not found' });
      const event = db.events[idx];
      if (!(authUser.role === 'admin' || authUser.sub === event.organizerId)) return json(res, 403, { message: 'Forbidden' });
      const body = await parseBody(req);
      const updated = { ...event, ...body, updatedAt: new Date().toISOString() };
      db.events[idx] = updated;
      saveData(db);
      return json(res, 200, updated);
    }

    if (eventDetails && req.method === 'DELETE') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      const db = getData();
      const idx = db.events.findIndex((e) => e.id === eventDetails.id);
      if (idx === -1) return json(res, 404, { message: 'Event not found' });
      const event = db.events[idx];
      if (!(authUser.role === 'admin' || authUser.sub === event.organizerId)) return json(res, 403, { message: 'Forbidden' });
      db.events.splice(idx, 1);
      // Remove registrations for this event
      db.registrations = db.registrations.filter((r) => r.eventId !== eventDetails.id);
      saveData(db);
      return json(res, 204, {});
    }

    // Registrations
    const regRoute = matchRoute(route, '/events/:id/register');
    if (regRoute && req.method === 'POST') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      const db = getData();
      const event = db.events.find((e) => e.id === regRoute.id);
      if (!event) return json(res, 404, { message: 'Event not found' });
      if (event.currentAttendees >= event.maxCapacity) return json(res, 400, { message: 'Event is full' });
      const exists = db.registrations.find((r) => r.eventId === event.id && r.userId === authUser.sub);
      if (exists) return json(res, 400, { message: 'Already registered' });
      const registration = {
        id: `reg_${Date.now()}`,
        eventId: event.id,
        userId: authUser.sub,
        registeredAt: new Date().toISOString(),
        checkedIn: false,
        checkedInAt: null,
      };
      db.registrations.push(registration);
      event.currentAttendees += 1;
      saveData(db);
      return json(res, 201, registration);
    }

    if (route === '/registrations/my' && req.method === 'GET') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      const db = getData();
      const my = db.registrations.filter((r) => r.userId === authUser.sub);
      return json(res, 200, my);
    }

    const eventRegs = matchRoute(route, '/events/:id/registrations');
    if (eventRegs && req.method === 'GET') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      const db = getData();
      const event = db.events.find((e) => e.id === eventRegs.id);
      if (!event) return json(res, 404, { message: 'Event not found' });
      if (!(authUser.role === 'organizer' || authUser.role === 'admin')) return json(res, 403, { message: 'Forbidden' });
      const regs = db.registrations.filter((r) => r.eventId === eventRegs.id);
      return json(res, 200, regs);
    }

    const checkInRoute = matchRoute(route, '/registrations/:id/check-in');
    if (checkInRoute && req.method === 'POST') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      if (!(authUser.role === 'organizer' || authUser.role === 'admin')) return json(res, 403, { message: 'Forbidden' });
      const db = getData();
      const idx = db.registrations.findIndex((r) => r.id === checkInRoute.id);
      if (idx === -1) return json(res, 404, { message: 'Registration not found' });
      const reg = db.registrations[idx];
      if (reg.checkedIn) return json(res, 400, { message: 'Already checked in' });
      reg.checkedIn = true;
      reg.checkedInAt = new Date().toISOString();
      db.registrations[idx] = reg;
      saveData(db);
      return json(res, 200, reg);
    }

    // QR Passes
    const qrGenRoute = matchRoute(route, '/events/:id/qr-pass');
    if (qrGenRoute && req.method === 'GET') {
      const authUser = getAuthUser(req);
      if (!authUser) return unauthorized(res);
      const db = getData();
      const event = db.events.find((e) => e.id === qrGenRoute.id);
      if (!event) return json(res, 404, { message: 'Event not found' });
      const reg = db.registrations.find((r) => r.eventId === event.id && r.userId === authUser.sub);
      if (!reg) return json(res, 400, { message: 'Not registered for event' });
      const payload = {
        eventId: event.id,
        userId: authUser.sub,
        issuedAt: Date.now(),
        expiresAt: Date.now() + 1000 * 60 * 60 * 24, // 24h
      };
      const encoded = Buffer.from(JSON.stringify(payload)).toString('base64');
      return json(res, 200, { pass: encoded });
    }

    if (route === '/qr-passes/validate' && req.method === 'POST') {
      const body = await parseBody(req);
      const { data } = body;
      if (!data) return json(res, 400, { message: 'Missing pass data' });
      let parsed;
      try {
        parsed = JSON.parse(Buffer.from(String(data), 'base64').toString('utf-8'));
      } catch {
        return json(res, 400, { message: 'Invalid pass format' });
      }
      const { eventId, userId, expiresAt } = parsed;
      const db = getData();
      const event = db.events.find((e) => e.id === eventId);
      if (!event) return json(res, 404, { message: 'Event not found' });
      if (expiresAt && expiresAt < Date.now()) return json(res, 400, { message: 'Pass expired' });
      const reg = db.registrations.find((r) => r.eventId === eventId && r.userId === userId);
      if (!reg) return json(res, 400, { message: 'User not registered' });
      return json(res, 200, { valid: true, event, registration: reg });
    }

    // Default 404
    return notFound(res);
  } catch (err) {
    console.error('Server error:', err);
    return json(res, 500, { message: 'Internal Server Error' });
  }
});

server.listen(PORT, HOST, () => {
  const os = require('os');
  const networkInterfaces = os.networkInterfaces();
  let localIP = 'localhost';
  
  // Find the first non-internal IPv4 address
  for (const interfaceName in networkInterfaces) {
    const addresses = networkInterfaces[interfaceName];
    for (const addr of addresses) {
      if (addr.family === 'IPv4' && !addr.internal) {
        localIP = addr.address;
        break;
      }
    }
    if (localIP !== 'localhost') break;
  }
  
  console.log(`\n🎉 Festify API Server Running!`);
  console.log(`📍 Local:   http://localhost:${PORT}${API_PREFIX}`);
  console.log(`🌐 Network: http://${localIP}:${PORT}${API_PREFIX}`);
  console.log(`\n💡 To access from other devices on the same network:`);
  console.log(`   Use the Network URL above in your app's API configuration\n`);
});

