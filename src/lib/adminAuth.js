/**
 * Admin authentication utilities
 * Verifies admin access using ELECTIONS_ADMIN_SECRET
 */

// Simple in-memory session store for demo (use Redis/DB in production)
const adminSessions = new Map();

/**
 * Verify admin credentials and create session
 * @param {string} secret - Admin secret from request header
 * @returns {object|null} - Session object if valid, null if invalid
 */
export function verifyAdmin(secret) {
  if (!secret) return null;
  
  // Check against environment variable
  const adminSecret = process.env.ELECTIONS_ADMIN_SECRET;
  
  if (secret === adminSecret) {
    // Generate session token
    const sessionToken = `admin_${Date.now()}_${Math.random().toString(36).substring(2)}`;
    const session = {
      token: sessionToken,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    };
    
    adminSessions.set(sessionToken, session);
    return session;
  }
  
  return null;
}

/**
 * Validate existing admin session
 * @param {string} token - Session token
 * @returns {boolean} - Whether session is valid
 */
export function validateSession(token) {
  if (!token) return false;
  
  const session = adminSessions.get(token);
  if (!session) return false;
  
  // Check if expired
  if (new Date(session.expiresAt) < new Date()) {
    adminSessions.delete(token);
    return false;
  }
  
  return true;
}

/**
 * Get current session
 * @param {string} token - Session token
 * @returns {object|null} - Session object or null
 */
export function getSession(token) {
  if (!token) return null;
  return adminSessions.get(token) || null;
}

/**
 * Invalidate admin session (logout)
 * @param {string} token - Session token to invalidate
 */
export function invalidateSession(token) {
  if (token) {
    adminSessions.delete(token);
  }
}

/**
 * Extract admin auth from request headers
 * @param {Request} req - Next.js request object
 * @returns {object} - Auth info with session or secret
 */
export function getAdminAuth(req) {
  // Check for session token first
  const sessionToken = req.headers.get('x-admin-session');
  if (sessionToken && validateSession(sessionToken)) {
    return { authenticated: true, session: getSession(sessionToken) };
  }
  
  // Check for secret in Authorization header
  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    const secret = authHeader.substring(7);
    const session = verifyAdmin(secret);
    if (session) {
      return { authenticated: true, session };
    }
  }
  
  // Also check x-admin-secret header
  const secretHeader = req.headers.get('x-admin-secret');
  if (secretHeader) {
    const session = verifyAdmin(secretHeader);
    if (session) {
      return { authenticated: true, session };
    }
  }
  
  return { authenticated: false, session: null };
}