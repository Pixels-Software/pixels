export class ApiClientError extends Error {
  public readonly status: number;
  public readonly fieldErrors?: Readonly<Record<string, string[]>>;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Readonly<Record<string, string[]>>
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const REQUEST_TIMEOUT_MS = 15_000;

export async function postJson<TPayload, TResponse>(
  endpoint: string,
  payload: TPayload
): Promise<{
  readonly status: number;
  readonly ok: boolean;
  readonly data: TResponse;
}> {
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      body: JSON.stringify(payload),
    });
  } catch (err) {
    const isTimeout =
      err instanceof DOMException && err.name === "TimeoutError";
    throw new ApiClientError(
      isTimeout
        ? "Request timed out. Please check your connection and try again."
        : "Network connection interrupted. Please try again.",
      0
    );
  }

  let data: TResponse;
  try {
    data = (await response.json()) as TResponse;
  } catch {
    throw new ApiClientError(
      `Unexpected server response (HTTP ${response.status}). Please retry shortly.`,
      response.status
    );
  }

  return {
    status: response.status,
    ok: response.ok,
    data,
  };
}
