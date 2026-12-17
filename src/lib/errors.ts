/**
 * API errors, shaped like Anthropic's: `{ "type": "error", "error": { "type", "message" } }`.
 * Library code throws ApiError; route handlers turn it into a response with `errorResponse`.
 */
export type ApiErrorType =
  | "invalid_request_error"
  | "authentication_error"
  | "permission_error"
  | "not_found_error"
  | "conflict_error"
  | "insufficient_credits_error"
  | "rate_limit_error"
  | "request_too_large"
  | "api_error"
  | "origin_unavailable_error";

const STATUS: Record<ApiErrorType, number> = {
  invalid_request_error: 400,
  authentication_error: 401,
  insufficient_credits_error: 402,
  permission_error: 403,
  not_found_error: 404,
  conflict_error: 409,
  request_too_large: 413,
  rate_limit_error: 429,
  api_error: 500,
  origin_unavailable_error: 503,
};

export class ApiError extends Error {
  readonly type: ApiErrorType;
  readonly status: number;
  constructor(type: ApiErrorType, message: string) {
    super(message);
    this.type = type;
    this.status = STATUS[type];
  }
}

export function errorBody(type: ApiErrorType, message: string) {
  return { type: "error" as const, error: { type, message } };
}

export function errorResponse(error: unknown, requestId?: string): Response {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (requestId) headers["request-id"] = requestId;
  if (error instanceof ApiError) {
    return new Response(JSON.stringify(errorBody(error.type, error.message)), { status: error.status, headers });
  }
  console.error(error);
  return new Response(JSON.stringify(errorBody("api_error", "Internal error. Try again later.")), {
    status: 500,
    headers,
  });
}
