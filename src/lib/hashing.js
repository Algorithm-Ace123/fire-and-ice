import crypto from 'crypto';

export function hashIp(ip) {
  return crypto.createHash('sha256').update(ip + (process.env.ELECTIONS_ADMIN_SECRET || 'secret')).digest('hex');
}
