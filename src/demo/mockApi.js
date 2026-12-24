// Stands in for the Django backend (mikalmorello/stockpile-api) by answering
// every "/api/..." fetch in the browser. Changes are kept in localStorage.
import { symbols, stocks, users, stockpiles } from "./data";

const STORE_KEY = "stockpileDemo";

function load() {
  const saved = localStorage.getItem(STORE_KEY);
  return saved ? JSON.parse(saved) : { users, stockpiles };
}

function save(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

const base64 = (value) => btoa(unescape(encodeURIComponent(JSON.stringify(value))));

// Unsigned stand-in tokens: the app only decodes them to read the user
function tokens(user) {
  const payload = { user_id: user.id, id: user.id, username: user.username, email: user.email };
  const token = `${base64({ alg: "none" })}.${base64(payload)}.demo`;
  return { access: token, refresh: token };
}

function tokenUser(token) {
  return JSON.parse(decodeURIComponent(escape(atob(token.split(".")[1]))));
}

const publicUser = ({ id, username, email }) => ({ id, username, email });

function average(list, key) {
  const total = list.reduce((sum, stock) => sum + Number(stock[key].percent), 0);
  return list.length ? Math.round((total / list.length) * 100) / 100 : 0;
}

function serialize(store, stockpile) {
  const list = stockpile.symbols.map((symbol) => stocks.find((stock) => stock.symbol === symbol)).filter(Boolean);
  return {
    id: stockpile.id,
    title: stockpile.title,
    creator: publicUser(store.users.find((user) => user.id === stockpile.creator)),
    stocks: list,
    day_change: average(list, "day_change"),
    week_change: average(list, "week_change"),
  };
}

// There is one visitor account. Logging in or registering renames it, so there
// are always stockpiles to look at.
function signIn(store, username, email) {
  const other = store.users.slice(1).find((item) => item.username === username);
  if (other) return other;

  const user = store.users[0];
  if (user.username !== username || (email && user.email !== email)) {
    user.username = username;
    user.email = email || `${username}@example.com`;
    save(store);
  }
  return user;
}

function handle(method, path, body, headers) {
  const store = load();
  const [resource, id] = path.split("/").filter(Boolean);
  const currentUser = () => tokenUser(headers.Authorization.replace("Bearer ", ""));
  const all = (list) => list.map((item) => serialize(store, item));

  if (resource === "token" && id === "refresh") {
    return [200, { access: body.refresh, refresh: body.refresh }];
  }
  if (resource === "token") {
    return [200, tokens(signIn(store, body.username))];
  }
  if (resource === "register") {
    signIn(store, body.username, body.email);
    return [201, { message: "User created." }];
  }
  if (resource === "users") {
    const user = store.users.find((item) => String(item.id) === id);
    return id ? [200, publicUser(user || {})] : [200, store.users.map(publicUser)];
  }
  if (resource === "symbols") {
    return [200, symbols];
  }
  if (resource === "stocks") {
    return [200, stocks.find((stock) => stock.symbol === String(id).toUpperCase()) || { symbol: id, daily: [] }];
  }
  if (resource === "stockpiles" && id === "create") {
    const nextId = Math.max(0, ...store.stockpiles.map((item) => item.id)) + 1;
    store.stockpiles.push({ id: nextId, title: body.title, creator: currentUser().id, symbols: body.stocks.slice(0, 5).map((option) => option.value) });
    save(store);
    return [201, { message: "Stockpile created." }];
  }
  if (resource === "stockpiles" && id === "user") {
    const { id: userId } = currentUser();
    return [200, all(store.stockpiles.filter((item) => item.creator === userId))];
  }
  if (resource === "stockpiles" && id) {
    if (method === "DELETE") {
      store.stockpiles = store.stockpiles.filter((item) => String(item.id) !== id);
      save(store);
      return [204, null];
    }
    const stockpile = store.stockpiles.find((item) => String(item.id) === id);
    return stockpile ? [200, serialize(store, stockpile)] : [404, { detail: "Not found." }];
  }
  if (resource === "stockpiles") {
    return [200, all(store.stockpiles)];
  }
  return [404, { detail: "Not found." }];
}

function parseBody(body) {
  if (!body) return {};
  return body instanceof FormData ? Object.fromEntries(body) : JSON.parse(body);
}

export default function installMockApi() {
  const realFetch = window.fetch.bind(window);

  window.fetch = (url, options = {}) => {
    const match = String(url).match(/\/api\/(.*)$/);
    if (!match) return realFetch(url, options);

    const [status, data] = handle(options.method || "GET", match[1], parseBody(options.body), options.headers || {});
    return Promise.resolve(new Response(data && JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } }));
  };
}
