
import "server-only";

import { ApiError } from "./api-error";
import type { ApiResponse } from "./api.types";

const DEFAULT_TIMEOUT = 15_000;

interface ServerRequestOptions {
  timeout?: number;
  headers?: HeadersInit;
}

function createApiUrl(endpoint: string): string {
  const baseUrl = process.env.API_URL?.trim();

  if (!baseUrl) {
    throw new ApiError({
      message: "Server API URL is not configured.",
      code: "CONFIGURATION_ERROR",
      endpoint,
    });
  }

  if (
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//") ||
    endpoint.includes("\\")
  ) {
    throw new ApiError({
      message: "Invalid API endpoint.",
      code: "CONFIGURATION_ERROR",
      endpoint,
    });
  }

  try {
    const base = new URL(baseUrl);

    if (
      !["http:", "https:"].includes(base.protocol) ||
      base.username ||
      base.password ||
      base.search ||
      base.hash
    ) {
      throw new Error("Invalid API base URL.");
    }

    const url = new URL(
      `${baseUrl.replace(/\/+$/, "")}${endpoint}`
    );

    const basePath = base.pathname.replace(/\/+$/, "");

    if (
      url.origin !== base.origin ||
      !url.pathname.startsWith(`${basePath}/`)
    ) {
      throw new Error("Endpoint is outside the API base URL.");
    }

    return url.toString();
  } catch (error) {
    throw new ApiError({
      message: "Invalid server API URL.",
      code: "CONFIGURATION_ERROR",
      endpoint,
      cause: error,
    });
  }
}

function isApiResponse(
  value: unknown
): value is ApiResponse<unknown> {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "success" in value &&
    typeof value.success === "boolean" &&
    "message" in value &&
    typeof value.message === "string" &&
    "data" in value
  );
}

function getResponseMessage(value: unknown): string | undefined {
  if (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  ) {
    return value.message;
  }

  return undefined;
}

async function serverRequest<T>(
  endpoint: string,
  options: ServerRequestOptions = {}
): Promise<T> {
  const url = createApiUrl(endpoint);

  const {
    timeout = DEFAULT_TIMEOUT,
    headers: customHeaders,
  } = options;

  const headers = new Headers(customHeaders);

  headers.set("Accept", "application/json");

  const signal = AbortSignal.timeout(timeout);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers,
      signal,

      // Phase 4.2: always fetch fresh data.
      cache: "no-store",

      // Public requests must not forward browser credentials.
      credentials: "omit",

      // Do not follow unexpected backend redirects.
      redirect: "error",
    });

    let payload: unknown;

    try {
      payload = await response.json();
    } catch (error) {
      if (signal.aborted) {
        throw error;
      }

      if (!response.ok) {
        throw new ApiError({
          message: `API request failed with status ${response.status}.`,
          status: response.status,
          code: "HTTP_ERROR",
          endpoint,
          cause: error,
        });
      }

      throw new ApiError({
        message: "The API returned an invalid JSON response.",
        status: response.status,
        code: "INVALID_RESPONSE",
        endpoint,
        cause: error,
      });
    }

    if (!response.ok) {
      throw new ApiError({
        message:
          getResponseMessage(payload) ??
          `API request failed with status ${response.status}.`,
        status: response.status,
        code: "HTTP_ERROR",
        endpoint,
      });
    }

    if (!isApiResponse(payload)) {
      throw new ApiError({
        message: "The API returned an unexpected response structure.",
        status: response.status,
        code: "INVALID_RESPONSE",
        endpoint,
      });
    }

    if (!payload.success) {
      throw new ApiError({
        message: payload.message,
        status: response.status,
        code: "API_ERROR",
        endpoint,
      });
    }

    return payload.data as T;
  } catch (error) {
  // Preserve errors already classified by the API client.
  if (error instanceof ApiError) {
    throw error;
  }

  // Handle request timeout.
  if (signal.aborted) {
    throw new ApiError({
      message: "The API request timed out.",
      code: "TIMEOUT",
      endpoint,
      cause: error,
    });
  }

  // Handle native fetch network failures.
  if (error instanceof TypeError) {
    throw new ApiError({
      message: "Unable to connect to the backend API.",
      code: "NETWORK_ERROR",
      endpoint,
      cause: error,
    });
  }

  // Allow unexpected exceptions to propagate.
  throw error;
}
}

export const serverApi = {
  get<T>(
    endpoint: string,
    options?: ServerRequestOptions
  ): Promise<T> {
    return serverRequest<T>(endpoint, options);
  },
};
