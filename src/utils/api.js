const BASE_URL = "https://fakestoreapi.com";
const TIMEOUT_MS = 15000;
const MAX_RETRIES = 3;

// Custom error so the UI knows what kind of problem happened
export class ApiError extends Error {
  constructor(message, type = "unknown", status = null) {
    super(message);
    this.name = "ApiError";
    this.type = type; // network | timeout | http | notfound | parse | unknown
    this.status = status;
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One single attempt
async function fetchOnce(path, signal) {
  const controller = new AbortController();
  let timedOut = false;

  // Stop waiting after 15 seconds
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);

  signal?.addEventListener("abort", () => controller.abort());

  try {
    const response = await fetch(BASE_URL + path, { signal: controller.signal });

    if (!response.ok) {
      const notFound = response.status === 404;
      throw new ApiError(
        notFound ? "We could not find that." : "The server had a problem.",
        notFound ? "notfound" : "http",
        response.status
      );
    }

    // This API returns an empty body for products that do not exist
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error.name === "AbortError") {
      if (timedOut) throw new ApiError("The request took too long.", "timeout");
      throw error; // cancelled on purpose, useFetch ignores it
    }

    if (error instanceof SyntaxError) {
      throw new ApiError("The server sent data we could not read.", "parse");
    }

    throw new ApiError("Network problem. Please check your connection.", "network");
  } finally {
    clearTimeout(timer);
  }
}

// Tries again (up to 3 times) when the failure is temporary
async function request(path, signal) {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await fetchOnce(path, signal);
    } catch (error) {
      const temporary =
        error instanceof ApiError &&
        (error.type === "network" || (error.type === "http" && error.status >= 500));

      if (!temporary || attempt === MAX_RETRIES) throw error;
      await wait(600 * (attempt + 1));
    }
  }
}

// All products, or only the ones in a category
export async function getProducts(signal, category = "") {
  const path = category
    ? `/products/category/${encodeURIComponent(category)}`
    : "/products";

  const data = await request(path, signal);
  if (!Array.isArray(data)) {
    throw new ApiError("We received unexpected data.", "parse");
  }
  return data;
}

// One product by id
export async function getProduct(signal, id) {
  if (!/^\d+$/.test(id)) {
    throw new ApiError("This product link is not valid.", "notfound", 404);
  }

  const data = await request(`/products/${id}`, signal);
  if (!data) {
    throw new ApiError("This product does not exist.", "notfound", 404);
  }
  return data;
}

// List of category names
export async function getCategories(signal) {
  const data = await request("/products/categories", signal);
  if (!Array.isArray(data)) {
    throw new ApiError("We received unexpected data.", "parse");
  }
  return data;
}