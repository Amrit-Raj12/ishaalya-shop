
export type ApiErrorCode =
  | "HTTP_ERROR"
  | "API_ERROR"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "INVALID_RESPONSE"
  | "CONFIGURATION_ERROR";

interface ApiErrorOptions {
  message: string;
  status?: number;
  code: ApiErrorCode;
  endpoint?: string;
  cause?: unknown;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly endpoint?: string;

  constructor({
    message,
    status = 0,
    code,
    endpoint,
    cause,
  }: ApiErrorOptions) {
    super(message, { cause });

    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.endpoint = endpoint;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  get isForbidden(): boolean {
    return this.status === 403;
  }

  get isServerError(): boolean {
    return this.status >= 500 && this.status < 600;
  }

  get isNetworkError(): boolean {
    return this.code === "NETWORK_ERROR";
  }

  get isTimeout(): boolean {
    return this.code === "TIMEOUT";
  }
}
