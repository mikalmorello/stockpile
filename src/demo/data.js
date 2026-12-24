// Sample data for the static demo. Every price here is generated, not market data.

const SYMBOLS = [
  ["AAPL", "Apple Inc. - Common Stock", 178],
  ["ABNB", "Airbnb, Inc. - Class A Common Stock", 168],
  ["ADBE", "Adobe Inc. - Common Stock", 612],
  ["AMD", "Advanced Micro Devices, Inc. - Common Stock", 138],
  ["AMZN", "Amazon.com, Inc. - Common Stock", 171],
  ["AVGO", "Broadcom Inc. - Common Stock", 66],
  ["COST", "Costco Wholesale Corporation - Common Stock", 552],
  ["CSCO", "Cisco Systems, Inc. - Common Stock", 61],
  ["GOOG", "Alphabet Inc. - Class C Capital Stock", 148],
  ["INTC", "Intel Corporation - Common Stock", 51],
  ["META", "Meta Platforms, Inc. - Class A Common Stock", 334],
  ["MSFT", "Microsoft Corporation - Common Stock", 334],
  ["NFLX", "Netflix, Inc. - Common Stock", 61],
  ["NVDA", "NVIDIA Corporation - Common Stock", 29],
  ["PEP", "PepsiCo, Inc. - Common Stock", 169],
  ["PYPL", "PayPal Holdings, Inc. - Common Stock", 188],
  ["QCOM", "QUALCOMM Incorporated - Common Stock", 182],
  ["SBUX", "Starbucks Corporation - Common Stock", 114],
  ["TSLA", "Tesla, Inc. - Common Stock", 312],
  ["ZM", "Zoom Video Communications, Inc. - Class A Common Stock", 187],
];

export const symbols = SYMBOLS.map(([symbol, name], index) => ({ id: index + 1, symbol, name }));

// The last six weekdays, newest first (the backend stored six closes per stock)
function tradingDays() {
  const days = [];
  const date = new Date();
  while (days.length < 6) {
    date.setDate(date.getDate() - 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      days.push(date.toISOString().slice(0, 10));
    }
  }
  return days;
}

// Small seeded generator, so prices stay the same between page loads
function random(seed) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

// Same calculation as the backend's calculate_change
function change(latest, previous) {
  const price = Math.round((latest - previous) * 100) / 100;
  return { price, percent: String(Math.round((price / previous) * 10000) / 100) };
}

const days = tradingDays();

export const stocks = SYMBOLS.map(([symbol, , base], index) => {
  const next = random((index + 1) * 7919);
  next();
  let price = base;
  const daily = days.map((date) => {
    const day = { date, price: price.toFixed(2) };
    price *= 1 + (next() - 0.5) * 0.05;
    return day;
  });
  return {
    id: index + 1,
    symbol,
    last_refreshed: `${days[0]}T21:00:00Z`,
    daily,
    day_change: change(daily[0].price, daily[1].price),
    week_change: change(daily[0].price, daily[5].price),
  };
});

export const users = [
  { id: 1, username: "demo", email: "demo@example.com" },
  { id: 2, username: "avery", email: "avery@example.com" },
  { id: 3, username: "jordan", email: "jordan@example.com" },
  { id: 4, username: "priya", email: "priya@example.com" },
];

export const stockpiles = [
  { id: 1, title: "Big Tech", creator: 1, symbols: ["AAPL", "MSFT", "GOOG", "AMZN", "META"] },
  { id: 2, title: "Chip Makers", creator: 1, symbols: ["NVDA", "AMD", "INTC", "QCOM", "AVGO"] },
  { id: 3, title: "Everyday Brands", creator: 1, symbols: ["COST", "PEP", "SBUX"] },
  { id: 4, title: "Streaming & Stays", creator: 2, symbols: ["NFLX", "ABNB", "ZM"] },
  { id: 5, title: "Moonshots", creator: 3, symbols: ["TSLA", "NVDA", "PYPL", "ZM"] },
  { id: 6, title: "Steady Software", creator: 4, symbols: ["ADBE", "CSCO", "MSFT"] },
];
