/*
 * @Description: 
 * @Date: 2026-12-23 19:37:31
 * @LastEditTime: 2026-12-23 23:29:27
 */
export async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, options);
  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    if (response.ok) throw error;
  }

  if (!response.ok) {
    const detail =
      data && typeof data === "object" && "detail" in data ? data.detail : data;
    const message =
      typeof detail === "string" && detail ? detail : `请求失败 (HTTP ${response.status})`;
    throw new HttpError(message, response.status, detail);
  }

  return data as T;
}

export class HttpError extends Error {
  readonly status: number;
  readonly detail: unknown;

  constructor(
    message: string,
    status: number,
    detail?: unknown,
  ) {
    super(message);

    this.name = "HttpError";
    this.status = status;
    this.detail = detail;
  }
}