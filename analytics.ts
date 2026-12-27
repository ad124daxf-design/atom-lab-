const SESSION_KEY = 'atomlab-anonymous-session';

function getSessionId() {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

function deviceClass() {
  const width = window.innerWidth;
  if (width < 700) return 'هاتف';
  if (width < 1100) return 'لوحي';
  return 'كمبيوتر';
}

async function send(path: string, payload: Record<string, string>) {
  try {
    await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true });
  } catch {
    // التحليلات اختيارية ولا تعطل تجربة المختبر عند انقطاع الشبكة.
  }
}

export function startAnalytics() {
  const sessionId = getSessionId();
  const base = { sessionId, device: deviceClass(), section: 'المختبر' };
  void send('/api/analytics/visit', base);
  const heartbeat = window.setInterval(() => void send('/api/analytics/heartbeat', base), 30000);
  return () => window.clearInterval(heartbeat);
}

export function trackSection(section: string) {
  void send('/api/analytics/event', { sessionId: getSessionId(), device: deviceClass(), section });
}
