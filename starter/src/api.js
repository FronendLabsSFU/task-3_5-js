export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function readErrorMessage(response) {
  try {
    const payload = await response.json();
    return payload.message ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
}

export async function requestJson(url, { signal } = {}) {
  // TODO: выполните fetch(), передайте signal, проверьте response.ok
  // и верните результат response.json().
  console.log("URL запроса:", url.href);
  console.log("AbortSignal запроса:", signal);

  // Временное значение позволяет starter запуститься без ошибки.
  return [];
}

export function getEvents({ scenario = "normal", signal } = {}) {
  const url = new URL("/api/events", window.location.origin);

  // TODO: добавьте query-параметр scenario и вызовите requestJson().
  console.log("Сценарий списка:", scenario);

  return requestJson(url, { signal });
}

export function getEventDetails(
  eventId,
  { scenario = "normal", signal } = {},
) {
  const url = new URL(`/api/events/${eventId}`, window.location.origin);

  // TODO: добавьте query-параметр scenario и вызовите requestJson().
  console.log("ID события:", eventId);
  console.log("Сценарий подробностей:", scenario);

  return requestJson(url, { signal });
}

export { readErrorMessage };
