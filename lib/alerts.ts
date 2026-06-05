const WINDOW_MS = 2 * 60 * 60 * 1000;
const THRESHOLD = 3;

type AlertState = {
  occurrences: number[];
  lastAlertAt: number;
};

const alertStateByKey = new Map<string, AlertState>();

async function sendAlert(message: string) {
  const webhookUrl = process.env.ALERT_WEBHOOK_URL;
  if (!webhookUrl) return;

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: message }),
  });
}

export async function recordErrorAlert(key: string, details: string) {
  const now = Date.now();
  const state = alertStateByKey.get(key) ?? { occurrences: [], lastAlertAt: 0 };

  state.occurrences = state.occurrences.filter((ts) => now - ts <= WINDOW_MS);
  state.occurrences.push(now);

  const reachedThreshold = state.occurrences.length >= THRESHOLD;
  const canAlertAgain = now - state.lastAlertAt > WINDOW_MS;

  if (reachedThreshold && canAlertAgain) {
    state.lastAlertAt = now;
    await sendAlert(
      `[portfolio-api] high error rate on ${key}: ${state.occurrences.length} errors in the last 2 hours. Latest: ${details}`
    );
  }

  alertStateByKey.set(key, state);
}
