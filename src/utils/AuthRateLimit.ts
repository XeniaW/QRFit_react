type AttemptState = { attempts: number[] };

const keyFor = (action: 'login' | 'register') => `pl_auth_attempts_${action}`;

export const getAuthRetryAfter = (action: 'login' | 'register', maxAttempts: number, windowMs: number) => {
  const now = Date.now();
  let state: AttemptState = { attempts: [] };
  try { state = JSON.parse(localStorage.getItem(keyFor(action)) || '{"attempts":[]}'); } catch { /* ignore invalid local state */ }
  const attempts = (state.attempts || []).filter(value => now - value < windowMs);
  localStorage.setItem(keyFor(action), JSON.stringify({ attempts }));
  if (attempts.length < maxAttempts) return 0;
  return Math.max(1, Math.ceil((windowMs - (now - attempts[0])) / 1000));
};

export const recordAuthAttempt = (action: 'login' | 'register', windowMs: number) => {
  const now = Date.now();
  let state: AttemptState = { attempts: [] };
  try { state = JSON.parse(localStorage.getItem(keyFor(action)) || '{"attempts":[]}'); } catch { /* ignore invalid local state */ }
  const attempts = (state.attempts || []).filter(value => now - value < windowMs);
  localStorage.setItem(keyFor(action), JSON.stringify({ attempts: [...attempts, now] }));
};

export const clearAuthAttempts = (action: 'login' | 'register') => localStorage.removeItem(keyFor(action));
