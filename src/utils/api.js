// Base URL comes from the .env file (never hard-code it)
const BASE_URL = "https://fakestoreapi.com";
const TIMEOUT_MS = 10000;

// Friendly messages for common HTTP status codes
const STATUS_MESSAGES = {
  400: "The request was not valid.",
  401: "You are not authorized to see this.",
  403: "Access to this resource is forbidden.",
  404: "We could not find what you were looking for.",
  408: "The server took too long to respond.",
  429: "Too many requests. Please wait a moment and try again.",
  500: "The server had a problem. Please try again later.",
  502: "The server is unavailable right now.",
  503: "The service is temporarily down. Please try again later.",
  504: "The server took too long to respond.",
};

// Custom error so the UI knows what kind of problem happened
// type: config | offline | timeout | network | http | notfound | parse | unknown
export class ApiError extends Error {
  constructor(message, type = "unknown", status = null) {
    super(message);
    this.name = "ApiError";
    this.type = type;
    this.status = status;
  }
}

// One function that handles every request and every kind of failure
async function request(path, signal) {
  if (!BASE_URL) {
    throw new ApiError(
      "API address is missing. Check your .env file.",
      "config",
    );
  }
  if (!navigator.onLine) {
    throw new ApiError(
      "You are offline. Check your internet connection.",
      "offline",
    );
  }

  // Our own controller lets us add a timeout and still support outside cancelling
  const controller = new AbortController();
  let timedOut = false;

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);

  const forwardAbort = () => controller.abort();
  signal?.addEventListener("abort", forwardAbort);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      signal: controller.signal,
    });

    // HTTP errors (404, 500, ...)
    if (!response.ok) {
      const type = response.status === 404 ? "notfound" : "http";
      const message =
        STATUS_MESSAGES[response.status] ||
        `Request failed (${response.status}).`;
      throw new ApiError(message, type, response.status);
    }

    // This API returns an empty body for products that do not exist
    const text = await response.text();
    if (!text) return null;

    try {
      return JSON.parse(text);
    } catch {
      throw new ApiError("The server sent data we could not read.", "parse");
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error.name === "AbortError") {
      if (timedOut) {
        throw new ApiError(
          "The request took too long. Please try again.",
          "timeout",
        );
      }
      throw error; // cancelled on purpose, useFetch ignores it
    }

    // fetch only throws a TypeError when the network fails
    throw new ApiError(
      "Network problem. Please check your connection.",
      "network",
    );
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener("abort", forwardAbort);
  }
}

// All products, or only the ones in a category
export async function getProducts(signal, category = "") {
  const path = category
    ? `/products/category/${encodeURIComponent(category)}`
    : "/products";

  const data = await request(path, signal);
  if (!Array.isArray(data)) {
    throw new ApiError("We received unexpected data from the server.", "parse");
  }
  return data;
}

// One product by id
export async function getProduct(signal, id) {
  // Ids must be numbers (blocks links like /products/abc)
  if (!/^\d+$/.test(id)) {
    throw new ApiError("This product link is not valid.", "notfound", 404);
  }

  const data = await request(`/products/${id}`, signal);
  if (!data) {
    throw new ApiError("This product does not exist.", "notfound", 404);
  }
  if (typeof data !== "object" || Array.isArray(data)) {
    throw new ApiError("We received unexpected data from the server.", "parse");
  }
  return data;
}

// List of category names
export async function getCategories(signal) {
  const data = await request("/products/categories", signal);
  if (!Array.isArray(data)) {
    throw new ApiError("We received unexpected data from the server.", "parse");
  }
  return data;
}
