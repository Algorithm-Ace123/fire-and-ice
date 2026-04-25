const requestCounts = new Map();

export function checkRateLimit(ip, limit = 5, windowMs = 60000) {
  const now = Date.now();
  if (!requestCounts.has(ip)) {
    requestCounts.set(ip, []);
  }

  const timestamps = requestCounts.get(ip);
  const recentTimestamps = timestamps.filter(timestamp => now - timestamp < windowMs);
  recentTimestamps.push(now);
  requestCounts.set(ip, recentTimestamps);

  return recentTimestamps.length <= limit;
}
