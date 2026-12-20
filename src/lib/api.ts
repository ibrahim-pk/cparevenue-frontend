export class ApiError extends Error { constructor(public status: number, message: string) { super(message); } }

async function raw(path: string, method: string, body?: unknown) {
  return fetch(`/api${path}`, {
    method, credentials: "include",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

/** Calls the backend. If the short login has expired it renews it once, then retries. */
export async function api<T = any>(path: string, method = "GET", body?: unknown): Promise<T> {
  let res = await raw(path, method, body);
  if (res.status === 401 && !path.startsWith("/auth/")) {
    if ((await raw("/auth/refresh", "POST")).ok) res = await raw(path, method, body);
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) throw new ApiError(res.status, json?.message || "Something went wrong");
  return json.data as T;
}
