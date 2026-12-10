/**
 * Python Backend Bridge Service
 * Allows seamless forwarding to a future Python FastAPI / Flask backend
 * by configuring PYTHON_BACKEND_URL in the environment without changing frontend code.
 */

export function getPythonConfig() {
  const baseUrl = (process.env.PYTHON_BACKEND_URL || '').trim().replace(/\/+$/, '');
  const timeoutMs = Number(process.env.PYTHON_BACKEND_TIMEOUT_MS || 5000);
  return {
    enabled: Boolean(baseUrl),
    baseUrl,
    timeoutMs: Number.isFinite(timeoutMs) ? timeoutMs : 5000,
  };
}

export async function forwardToPythonBackend(endpointPath, method = 'POST', payload = null) {
  const { enabled, baseUrl, timeoutMs } = getPythonConfig();
  if (!enabled) {
    return { forwarded: false, reason: 'PYTHON_BACKEND_URL not configured' };
  }

  const targetUrl = `${baseUrl}${endpointPath}`;
  const response = await fetch(targetUrl, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: payload ? JSON.stringify(payload) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`Python backend responded with HTTP ${response.status}`);
  }

  const data = await response.json().catch(() => ({}));
  return { forwarded: true, data };
}
