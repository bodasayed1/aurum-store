const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// 109.95 -> "$109.95" (shows N/A if the price is missing or broken)
export function formatPrice(value) {
  const number = Number(value);
  return Number.isFinite(number) ? priceFormatter.format(number) : "N/A";
}

// "electronics" -> "Electronics"
export function capitalize(text = "") {
  return text.charAt(0).toUpperCase() + text.slice(1);
}