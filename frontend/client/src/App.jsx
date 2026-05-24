import { useState, useEffect, createContext, useContext } from "react";

// ── AUTH CONTEXT ──────────────────────────────────────────────────────────────
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

const API = "http://localhost:8080/api";

async function apiFetch(path, options = {}, token = null) {
  const headers = { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
  try {
    const res = await fetch(`${API}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { message: "Network error — is the backend running?" } };
  }
}

// ── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --soil:    #2d1e0f;
      --bark:    #4a2e14;
      --clay:    #8b5e3c;
      --straw:   #c8a96e;
      --cream:   #f5efe4;
      --leaf:    #3a6b35;
      --sprout:  #5a9e4f;
      --mint:    #a8d8a8;
      --sky:     #e8f4fd;
      --amber:   #e8913a;
      --red:     #c0392b;
      --muted:   #8a7a6a;
      --border:  rgba(139,94,60,0.18);
      --shadow:  0 4px 24px rgba(45,30,15,0.10);
      --shadow-lg: 0 12px 48px rgba(45,30,15,0.16);
    }

    html, body { height: 100%; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--cream);
      color: var(--soil);
      min-height: 100vh;
    }

    h1, h2, h3, h4 { font-family: 'Playfair Display', serif; }

    button { cursor: pointer; font-family: 'DM Sans', sans-serif; }

    input, select, textarea {
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
    }

    /* scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--cream); }
    ::-webkit-scrollbar-thumb { background: var(--straw); border-radius: 3px; }

    /* animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .fade-up { animation: fadeUp 0.4s ease both; }

    /* layout */
    .app-shell { display: flex; min-height: 100vh; flex-direction: column; }
    .main-content { flex: 1; padding: 32px; max-width: 1200px; margin: 0 auto; width: 100%; }

    /* NAV */
    .nav {
      background: var(--soil);
      padding: 0 32px;
      display: flex; align-items: center; justify-content: space-between;
      height: 64px;
      position: sticky; top: 0; z-index: 100;
      box-shadow: 0 2px 12px rgba(0,0,0,0.25);
    }
    .nav-brand {
      font-family: 'Playfair Display', serif;
      font-size: 22px; font-weight: 700;
      color: var(--straw);
      display: flex; align-items: center; gap: 10px;
      letter-spacing: 0.02em;
    }
    .nav-brand span { font-size: 26px; }
    .nav-links { display: flex; align-items: center; gap: 4px; }
    .nav-link {
      background: none; border: none;
      color: rgba(245,239,228,0.7);
      padding: 8px 14px; border-radius: 8px;
      font-size: 14px; font-weight: 500;
      transition: all 0.2s;
    }
    .nav-link:hover, .nav-link.active {
      background: rgba(200,169,110,0.18);
      color: var(--straw);
    }
    .nav-role-badge {
      font-size: 10px; font-weight: 600; letter-spacing: 0.08em;
      text-transform: uppercase;
      background: var(--leaf); color: white;
      padding: 3px 8px; border-radius: 20px;
    }
    .nav-logout {
      background: none; border: 1px solid rgba(200,169,110,0.35);
      color: var(--straw); padding: 7px 14px;
      border-radius: 8px; font-size: 13px;
      transition: all 0.2s;
    }
    .nav-logout:hover { background: rgba(200,169,110,0.15); }

    /* CARDS */
    .card {
      background: white;
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: var(--shadow);
      overflow: hidden;
    }
    .card-header {
      padding: 20px 24px 16px;
      border-bottom: 1px solid var(--border);
    }
    .card-body { padding: 24px; }

    /* PRODUCT CARD */
    .product-card {
      background: white;
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: var(--shadow);
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }
    .product-img {
      width: 100%; height: 180px;
      object-fit: cover;
      background: linear-gradient(135deg, var(--mint) 0%, var(--straw) 100%);
      display: flex; align-items: center; justify-content: center;
      font-size: 56px;
    }
    .product-body { padding: 16px; }
    .product-name { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; margin-bottom: 4px; }
    .product-meta { font-size: 13px; color: var(--muted); margin-bottom: 10px; }
    .product-price { font-size: 20px; font-weight: 700; color: var(--leaf); }
    .product-badges { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
    .badge {
      font-size: 11px; font-weight: 600; padding: 3px 8px;
      border-radius: 20px; letter-spacing: 0.04em;
    }
    .badge-organic { background: #e8f5e9; color: var(--leaf); }
    .badge-category { background: #fff3e0; color: var(--bark); }
    .badge-pending { background: #fff8e1; color: #f57f17; }
    .badge-confirmed { background: #e3f2fd; color: #1565c0; }
    .badge-shipped { background: #f3e5f5; color: #6a1b9a; }
    .badge-delivered { background: #e8f5e9; color: var(--leaf); }
    .badge-approved { background: #e8f5e9; color: var(--leaf); }
    .badge-pending-approval { background: #fff3e0; color: var(--amber); }

    /* BUTTONS */
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px 20px; border-radius: 10px; font-weight: 600;
      font-size: 14px; border: none; transition: all 0.2s;
      text-decoration: none;
    }
    .btn-primary { background: var(--leaf); color: white; }
    .btn-primary:hover { background: #2e5629; transform: translateY(-1px); }
    .btn-secondary { background: var(--straw); color: var(--soil); }
    .btn-secondary:hover { background: #b8996a; }
    .btn-danger { background: var(--red); color: white; }
    .btn-danger:hover { background: #a93226; }
    .btn-outline { background: transparent; border: 1.5px solid var(--leaf); color: var(--leaf); }
    .btn-outline:hover { background: var(--leaf); color: white; }
    .btn-sm { padding: 6px 14px; font-size: 13px; border-radius: 8px; }
    .btn-block { width: 100%; }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none !important; }

    /* FORMS */
    .form-group { margin-bottom: 18px; }
    .form-label { display: block; font-size: 13px; font-weight: 600; color: var(--bark); margin-bottom: 6px; }
    .form-input {
      width: 100%; padding: 11px 14px;
      border: 1.5px solid var(--border); border-radius: 10px;
      background: white; color: var(--soil);
      transition: border-color 0.2s, box-shadow 0.2s;
      outline: none;
    }
    .form-input:focus {
      border-color: var(--sprout);
      box-shadow: 0 0 0 3px rgba(90,158,79,0.12);
    }
    .form-select {
      width: 100%; padding: 11px 14px;
      border: 1.5px solid var(--border); border-radius: 10px;
      background: white; color: var(--soil);
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238a7a6a' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 14px center;
      outline: none;
    }
    .form-select:focus { border-color: var(--sprout); box-shadow: 0 0 0 3px rgba(90,158,79,0.12); }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-error { color: var(--red); font-size: 13px; margin-top: 4px; }

    /* ALERT */
    .alert {
      padding: 12px 16px; border-radius: 10px; font-size: 14px;
      margin-bottom: 16px; display: flex; align-items: center; gap: 8px;
    }
    .alert-error { background: #fdecea; color: var(--red); border: 1px solid #f5c6c6; }
    .alert-success { background: #e8f5e9; color: var(--leaf); border: 1px solid #a5d6a7; }
    .alert-info { background: var(--sky); color: #1565c0; border: 1px solid #b3d7f5; }

    /* GRID */
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }

    /* STAT CARD */
    .stat-card {
      background: white; border: 1px solid var(--border);
      border-radius: 16px; padding: 24px;
      box-shadow: var(--shadow);
      display: flex; flex-direction: column; gap: 8px;
    }
    .stat-icon { font-size: 32px; }
    .stat-value { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; color: var(--soil); }
    .stat-label { font-size: 13px; color: var(--muted); font-weight: 500; text-transform: uppercase; letter-spacing: 0.06em; }

    /* PAGE HEADER */
    .page-header { margin-bottom: 28px; }
    .page-title { font-size: 32px; font-weight: 700; color: var(--soil); margin-bottom: 4px; }
    .page-subtitle { font-size: 15px; color: var(--muted); }

    /* TABLE */
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th { background: var(--cream); color: var(--bark); font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; padding: 12px 16px; text-align: left; border-bottom: 1px solid var(--border); }
    td { padding: 14px 16px; border-bottom: 1px solid var(--border); color: var(--soil); }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: rgba(200,169,110,0.06); }

    /* MODAL */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 1000;
      background: rgba(45,30,15,0.5);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      animation: fadeUp 0.2s ease;
    }
    .modal {
      background: white; border-radius: 20px;
      width: 100%; max-width: 500px;
      box-shadow: var(--shadow-lg);
      max-height: 90vh; overflow-y: auto;
    }
    .modal-header {
      padding: 20px 24px 16px;
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
    }
    .modal-title { font-family: 'Playfair Display', serif; font-size: 20px; }
    .modal-close {
      background: none; border: none; font-size: 22px;
      color: var(--muted); line-height: 1;
    }
    .modal-close:hover { color: var(--red); }
    .modal-body { padding: 24px; }

    /* LOADER */
    .spinner {
      width: 36px; height: 36px;
      border: 3px solid var(--border);
      border-top-color: var(--leaf);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .loader-center { display: flex; justify-content: center; padding: 60px 0; }

    /* EMPTY STATE */
    .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
    .empty-icon { font-size: 56px; margin-bottom: 12px; }
    .empty-text { font-size: 16px; font-family: 'Playfair Display', serif; }

    /* FILTER BAR */
    .filter-bar {
      display: flex; align-items: center; gap: 12px;
      flex-wrap: wrap; margin-bottom: 24px;
    }
    .filter-bar .form-input { max-width: 260px; }
    .filter-bar .form-select { max-width: 180px; }

    /* TABS */
    .tabs { display: flex; gap: 4px; border-bottom: 2px solid var(--border); margin-bottom: 24px; }
    .tab {
      background: none; border: none;
      padding: 10px 18px; font-size: 14px; font-weight: 600;
      color: var(--muted); border-bottom: 2px solid transparent;
      margin-bottom: -2px; transition: all 0.2s;
    }
    .tab.active { color: var(--leaf); border-bottom-color: var(--leaf); }
    .tab:hover { color: var(--leaf); }

    /* STATUS SELECT */
    .status-select {
      padding: 5px 10px; border-radius: 8px; font-size: 13px; font-weight: 600;
      border: 1.5px solid var(--border); background: white; color: var(--soil);
      cursor: pointer;
    }

    /* AUTH PAGE */
    .auth-page {
      min-height: 100vh;
      background: linear-gradient(135deg, var(--soil) 0%, var(--bark) 50%, var(--clay) 100%);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      position: relative;
      overflow: hidden;
    }
    .auth-page::before {
      content: '';
      position: absolute; inset: 0;
      background-image:
        radial-gradient(circle at 20% 80%, rgba(90,158,79,0.15) 0%, transparent 40%),
        radial-gradient(circle at 80% 20%, rgba(200,169,110,0.1) 0%, transparent 40%);
    }
    .auth-card {
      background: white; border-radius: 24px;
      width: 100%; max-width: 420px;
      box-shadow: 0 24px 80px rgba(0,0,0,0.35);
      overflow: hidden;
      position: relative; z-index: 1;
      animation: fadeUp 0.5s ease;
    }
    .auth-card-header {
      background: linear-gradient(135deg, var(--soil) 0%, var(--bark) 100%);
      padding: 32px 32px 28px;
      text-align: center;
    }
    .auth-logo { font-size: 48px; margin-bottom: 8px; }
    .auth-title {
      font-family: 'Playfair Display', serif;
      font-size: 26px; color: var(--straw); font-weight: 700;
    }
    .auth-subtitle { font-size: 13px; color: rgba(245,239,228,0.6); margin-top: 4px; }
    .auth-body { padding: 28px 32px 32px; }
    .auth-toggle {
      text-align: center; margin-top: 20px; font-size: 14px; color: var(--muted);
    }
    .auth-toggle button {
      background: none; border: none; color: var(--leaf);
      font-weight: 600; font-size: 14px; text-decoration: underline;
    }

    /* HERO */
    .hero {
      background: linear-gradient(135deg, #2d1e0f 0%, #5c3415 50%, #7a4a1e 100%);
      border-radius: 20px;
      padding: 48px 40px;
      margin-bottom: 32px;
      position: relative; overflow: hidden;
      color: white;
    }
    .hero::after {
      content: '🌾';
      position: absolute; right: 40px; bottom: 20px;
      font-size: 100px; opacity: 0.15;
    }
    .hero-title {
  font-size: 36px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 8px;
  text-shadow: 0 2px 10px rgba(0,0,0,0.4);
}
    .hero-sub {
  font-size: 16px;
  color: rgba(255,255,255,0.92); max-width: 500px; }

    /* ORDER CARD */
    .order-card {
      background: white; border: 1px solid var(--border);
      border-radius: 16px; padding: 20px;
      box-shadow: var(--shadow);
    }
    .order-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
    .order-id { font-size: 12px; color: var(--muted); font-weight: 600; }
    .order-product { font-family: 'Playfair Display', serif; font-size: 17px; margin-bottom: 6px; }
    .order-detail { font-size: 13px; color: var(--muted); display: flex; gap: 16px; flex-wrap: wrap; }
    .order-price { font-size: 18px; font-weight: 700; color: var(--leaf); }

    @media (max-width: 640px) {
      .main-content { padding: 16px; }
      .form-row { grid-template-columns: 1fr; }
      .filter-bar { flex-direction: column; align-items: stretch; }
      .filter-bar .form-input, .filter-bar .form-select { max-width: 100%; }
    }
  `}</style>
);

// ── HELPERS ───────────────────────────────────────────────────────────────────
const categoryEmoji = (cat) => {
  const map = { Vegetables: "🥦", Fruits: "🍎", Grains: "🌾", Dairy: "🥛", Organic: "🌿", Herbs: "🌿", Pulses: "🫘" };
  return map[cat] || "🌱";
};
const statusBadge = (s) => {
  const classes = { PENDING: "badge-pending", CONFIRMED: "badge-confirmed", SHIPPED: "badge-shipped", DELIVERED: "badge-delivered" };
  return <span className={`badge ${classes[s] || "badge-pending"}`}>{s}</span>;
};
const Spinner = () => <div className="loader-center"><div className="spinner" /></div>;
const Alert = ({ type = "error", msg }) => msg ? <div className={`alert alert-${type}`}><span>{type === "error" ? "⚠️" : type === "success" ? "✅" : "ℹ️"}</span>{msg}</div> : null;

// ── AUTH PAGE ─────────────────────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "CUSTOMER" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setError(""); setLoading(true);
    if (mode === "register") {
      const { ok, data } = await apiFetch("/auth/register", { method: "POST", body: JSON.stringify(form) });
      if (ok) { setMode("login"); setError(""); }
      else setError(data.message || "Registration failed");
    } else {
      const { ok, data } = await apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email: form.email, password: form.password }) });
      if (ok && data.token) onLogin(data.token, data.role, data.name);
      else setError(data.message || "Invalid credentials");
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card fade-up">
        <div className="auth-card-header">
          <div className="auth-logo">🌾</div>
          <div className="auth-title">Krishi Market</div>
          <div className="auth-subtitle">Farm fresh, direct to you</div>
        </div>
        <div className="auth-body">
          <Alert type="error" msg={error} />
          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" placeholder="Your name" value={form.name} onChange={e => set("name", e.target.value)} />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSubmit()} />
          </div>
          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">I am a</label>
              <select className="form-select" value={form.role} onChange={e => set("role", e.target.value)}>
                <option value="CUSTOMER">Customer — I want to buy fresh produce</option>
                <option value="FARMER">Farmer — I want to sell my crops</option>
              </select>
            </div>
          )}
          <button className="btn btn-primary btn-block" style={{ marginTop: 4 }} onClick={handleSubmit} disabled={loading}>
            {loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
          </button>
          <div className="auth-toggle">
            {mode === "login" ? <>New here? <button onClick={() => { setMode("register"); setError(""); }}>Create an account</button></> : <>Already have an account? <button onClick={() => { setMode("login"); setError(""); }}>Sign in</button></>}
          </div>
          {mode === "login" && (
            <div className="alert alert-info" style={{ marginTop: 16, fontSize: 12 }}>
              <span>💡</span> Admin? Use your admin credentials to log in.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── CUSTOMER DASHBOARD ────────────────────────────────────────────────────────
function CustomerDashboard({ token }) {
  const [tab, setTab] = useState("browse");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [organicFilter, setOrganicFilter] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [orderModal, setOrderModal] = useState(null); // product
  const [orderQty, setOrderQty] = useState(1);
  const [farmerModal, setFarmerModal] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    let url = "/public/products";
    if (catFilter) url = `/public/products/category/${catFilter}`;
    else if (organicFilter) url = `/public/products/organic/${organicFilter}`;
    const { ok, data } = await apiFetch(url, {}, token);
    if (ok) setProducts(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  const fetchOrders = async () => {
    setLoading(true);
    const { ok, data } = await apiFetch("/customer/orders/my", {}, token);
    if (ok) setOrders(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => { if (tab === "browse") fetchProducts(); else fetchOrders(); }, [tab, catFilter, organicFilter]);

  const placeOrder = async () => {
    const { ok, data } = await apiFetch("/customer/orders", { method: "POST", body: JSON.stringify({ productId: orderModal.id, quantity: orderQty }) }, token);
    setOrderModal(null);
    if (ok) { setMsg({ type: "success", text: "Order placed successfully! 🎉" }); fetchOrders(); setTab("orders"); }
    else setMsg({ type: "error", text: data.message || "Order failed" });
    setTimeout(() => setMsg({ type: "", text: "" }), 4000);
  };

  const viewFarmer = async (id) => {
    const { ok, data } = await apiFetch(`/public/farmers/${id}`, {}, token);
    if (ok) setFarmerModal(data);
  };

  const filtered = products.filter(p => p.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      {msg.text && <Alert type={msg.type} msg={msg.text} />}

      <div className="tabs">
        <button className={`tab ${tab === "browse" ? "active" : ""}`} onClick={() => setTab("browse")}>🛒 Browse Products</button>
        <button className={`tab ${tab === "orders" ? "active" : ""}`} onClick={() => setTab("orders")}>📦 My Orders</button>
      </div>

      {tab === "browse" && (
        <>
          <div className="filter-bar">
            <input className="form-input" placeholder="🔍 Search products…" value={search} onChange={e => setSearch(e.target.value)} />
            <select className="form-select" value={catFilter} onChange={e => { setCatFilter(e.target.value); setOrganicFilter(""); }}>
              <option value="">All Categories</option>
              {["Vegetables", "Fruits", "Grains", "Dairy", "Herbs", "Pulses"].map(c => <option key={c}>{c}</option>)}
            </select>
            <select className="form-select" value={organicFilter} onChange={e => { setOrganicFilter(e.target.value); setCatFilter(""); }}>
              <option value="">All Types</option>
              <option value="true">🌿 Organic Only</option>
              <option value="false">Regular Only</option>
            </select>
          </div>
          {loading ? <Spinner /> : filtered.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">🌱</div><div className="empty-text">No products found</div></div>
          ) : (
            <div className="grid-3">
              {filtered.map(p => (
                <div key={p.id} className="product-card fade-up">
                  <div className="product-img">{categoryEmoji(p.category)}</div>
                  <div className="product-body">
                    <div className="product-badges">
                      {p.organic && <span className="badge badge-organic">🌿 Organic</span>}
                      <span className="badge badge-category">{p.category}</span>
                    </div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-meta">by {p.farmerName} · Harvest: {p.harvestDate}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                      <div><div className="product-price">₹{p.price}</div><div style={{ fontSize: 12, color: "var(--muted)" }}>{p.quantity} units left</div></div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => viewFarmer(p.farmer?.id || p.farmerId)}>👨‍🌾</button>
                        <button className="btn btn-primary btn-sm" onClick={() => { setOrderModal(p); setOrderQty(1); }}>Order</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "orders" && (
        loading ? <Spinner /> : orders.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">📦</div><div className="empty-text">No orders yet — start shopping!</div></div>
        ) : (
          <div className="grid-2">
            {orders.map(o => (
              <div key={o.id} className="order-card fade-up">
                <div className="order-header">
                  <div><div className="order-id">Order #{o.id}</div><div className="order-product">{o.product?.name || o.productName}</div></div>
                  {statusBadge(o.status)}
                </div>
                <div className="order-detail">
                  <span>Qty: {o.quantity}</span>
                  <span>Date: {o.orderDate?.split("T")[0]}</span>
                </div>
                <div className="order-price" style={{ marginTop: 10 }}>₹{o.totalPrice}</div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Order Modal */}
      {orderModal && (
        <div className="modal-overlay" onClick={() => setOrderModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Place Order — {orderModal.name}</div>
              <button className="modal-close" onClick={() => setOrderModal(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ background: "var(--cream)", borderRadius: 12, padding: 16, marginBottom: 20 }}>
                <div style={{ fontSize: 40, textAlign: "center", marginBottom: 8 }}>{categoryEmoji(orderModal.category)}</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)", fontSize: 14 }}>Price per unit</span>
                  <strong>₹{orderModal.price}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ color: "var(--muted)", fontSize: 14 }}>Available</span>
                  <strong>{orderModal.quantity} units</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, color: "var(--leaf)", fontWeight: 700 }}>
                  <span>Total</span>
                  <span>₹{(orderQty * orderModal.price).toFixed(2)}</span>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Quantity</label>
                <input className="form-input" type="number" min="1" max={orderModal.quantity} value={orderQty} onChange={e => setOrderQty(Math.max(1, Math.min(orderModal.quantity, +e.target.value)))} />
              </div>
              <button className="btn btn-primary btn-block" onClick={placeOrder}>Confirm Order — ₹{(orderQty * orderModal.price).toFixed(2)}</button>
            </div>
          </div>
        </div>
      )}

      {/* Farmer Profile Modal */}
      {farmerModal && (
        <div className="modal-overlay" onClick={() => setFarmerModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Farmer Profile</div>
              <button className="modal-close" onClick={() => setFarmerModal(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ textAlign: "center", padding: "20px 0", background: "var(--cream)", borderRadius: 12, marginBottom: 20 }}>
                <div style={{ fontSize: 48 }}>👨‍🌾</div>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: 20, fontWeight: 700, marginTop: 8 }}>{farmerModal.name}</div>
                <div style={{ color: "var(--muted)", fontSize: 14 }}>{farmerModal.email}</div>
              </div>
              {farmerModal.farmerProfile && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span style={{ fontSize: 20 }}>📍</span>
                    <div><div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>LOCATION</div><div>{farmerModal.farmerProfile.farmLocation}</div></div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span style={{ fontSize: 20 }}>🌱</span>
                    <div><div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>CROPS</div><div>{farmerModal.farmerProfile.cropTypes}</div></div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span style={{ fontSize: 20 }}>🔬</span>
                    <div><div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>FARMING METHOD</div><div>{farmerModal.farmerProfile.farmingMethod}</div></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── FARMER DASHBOARD ──────────────────────────────────────────────────────────
function FarmerDashboard({ token }) {
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [showProductModal, setShowProductModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [productForm, setProductForm] = useState({ name: "", category: "Vegetables", price: "", quantity: "", organic: false, harvestDate: "" });
  const [profileForm, setProfileForm] = useState({ farmLocation: "", cropTypes: "", farmingMethod: "" });
  const [submitting, setSubmitting] = useState(false);

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg({ type: "", text: "" }), 4000); };

  const fetchProducts = async () => {
    setLoading(true);
    const { ok, data } = await apiFetch("/farmer/products/my", {}, token);
    if (ok) setProducts(Array.isArray(data) ? data : []);
    setLoading(false);
  };
  const fetchOrders = async () => {
    setLoading(true);
    const { ok, data } = await apiFetch("/farmer/orders", {}, token);
    if (ok) setOrders(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => { if (tab === "products") fetchProducts(); else if (tab === "orders") fetchOrders(); }, [tab]);

  const openAdd = () => { setEditProduct(null); setProductForm({ name: "", category: "Vegetables", price: "", quantity: "", organic: false, harvestDate: "" }); setShowProductModal(true); };
  const openEdit = (p) => { setEditProduct(p); setProductForm({ name: p.name, category: p.category, price: p.price, quantity: p.quantity, organic: p.organic, harvestDate: p.harvestDate }); setShowProductModal(true); };

  const saveProduct = async () => {
    setSubmitting(true);
    const body = { ...productForm, price: +productForm.price, quantity: +productForm.quantity };
    let res;
    if (editProduct) res = await apiFetch(`/farmer/products/${editProduct.id}`, { method: "PUT", body: JSON.stringify(body) }, token);
    else res = await apiFetch("/farmer/products", { method: "POST", body: JSON.stringify(body) }, token);
    setSubmitting(false);
    setShowProductModal(false);
    if (res.ok) { flash("success", editProduct ? "Product updated!" : "Product added!"); fetchProducts(); }
    else flash("error", res.data.message || "Failed to save product");
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    const { ok, data } = await apiFetch(`/farmer/products/${id}`, { method: "DELETE" }, token);
    if (ok) { flash("success", "Product deleted"); fetchProducts(); }
    else flash("error", data.message || "Delete failed");
  };

const updateOrderStatus = async (id, status) => {

    const { ok, data } = await apiFetch(
        `/farmer/orders/${id}/status?status=${status}`,
        {
            method: "PUT"
        },
        token
    );

    console.log("STATUS UPDATE RESPONSE:", data);

    if (ok) {
        flash("success", "Order status updated!");
        fetchOrders();
    } else {
        flash("error", data.message || "Status update failed");
    }
};
  const saveProfile = async () => {
    setSubmitting(true);
    const { ok, data } = await apiFetch("/farmer/profile", { method: "POST", body: JSON.stringify(profileForm) }, token);
    setSubmitting(false);
    setShowProfileModal(false);
    if (ok) flash("success", "Profile saved!");
    else flash("error", data.message || "Profile save failed");
  };

  const setPF = (k, v) => setProductForm(f => ({ ...f, [k]: v }));
  const setPrF = (k, v) => setProfileForm(f => ({ ...f, [k]: v }));

  return (
    <div>
      {msg.text && <Alert type={msg.type} msg={msg.text} />}
      <div className="tabs">
        <button className={`tab ${tab === "products" ? "active" : ""}`} onClick={() => setTab("products")}>🌾 My Products</button>
        <button className={`tab ${tab === "orders" ? "active" : ""}`} onClick={() => setTab("orders")}>📦 Orders</button>
        <button className="tab" onClick={() => setShowProfileModal(true)}>👤 Farm Profile</button>
      </div>

      {tab === "products" && (
        <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
            <button className="btn btn-primary" onClick={openAdd}>+ Add Product</button>
          </div>
          {loading ? <Spinner /> : products.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">🌾</div><div className="empty-text">No products yet — add your first crop!</div></div>
          ) : (
            <div className="grid-3">
              {products.map(p => (
                <div key={p.id} className="product-card fade-up">
                  <div className="product-img">{categoryEmoji(p.category)}</div>
                  <div className="product-body">
                    <div className="product-badges">
                      {p.organic && <span className="badge badge-organic">🌿 Organic</span>}
                      <span className="badge badge-category">{p.category}</span>
                    </div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-meta">Harvested: {p.harvestDate} · {p.quantity} units</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                      <div className="product-price">₹{p.price}</div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteProduct(p.id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "orders" && (
        loading ? <Spinner /> : orders.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">📦</div><div className="empty-text">No orders received yet</div></div>
        ) : (
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>#</th><th>Product</th><th>Customer</th><th>Qty</th><th>Total</th><th>Date</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600, color: "var(--muted)" }}>#{o.id}</td>
                      <td><strong>{o.product?.name || o.productName}</strong></td>
                      <td>{o.customer?.name || o.customerName}</td>
                      <td>{o.quantity}</td>
                      <td style={{ fontWeight: 700, color: "var(--leaf)" }}>₹{o.totalPrice}</td>
                      <td style={{ color: "var(--muted)", fontSize: 13 }}>{o.orderDate?.split("T")[0]}</td>
                      <td>
                        <select className="status-select" value={o.status} onChange={(e) => {
    console.log("ORDER OBJECT:", o);

    if (!o.id) {
        alert("Order ID missing");
        return;
    }

    updateOrderStatus(o.id, e.target.value);
}}>
                          {["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED"].map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* Product Modal */}
      {showProductModal && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editProduct ? "Edit Product" : "Add New Product"}</div>
              <button className="modal-close" onClick={() => setShowProductModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Product Name</label><input className="form-input" placeholder="e.g. Organic Tomatoes" value={productForm.name} onChange={e => setPF("name", e.target.value)} /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-select" value={productForm.category} onChange={e => setPF("category", e.target.value)}>
                    {["Vegetables", "Fruits", "Grains", "Dairy", "Herbs", "Pulses"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Harvest Date</label><input className="form-input" type="date" value={productForm.harvestDate} onChange={e => setPF("harvestDate", e.target.value)} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Price (₹)</label><input className="form-input" type="number" placeholder="0.00" value={productForm.price} onChange={e => setPF("price", e.target.value)} /></div>
                <div className="form-group"><label className="form-label">Quantity (units)</label><input className="form-input" type="number" placeholder="0" value={productForm.quantity} onChange={e => setPF("quantity", e.target.value)} /></div>
              </div>
              <div className="form-group">
                <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                  <input type="checkbox" checked={productForm.organic} onChange={e => setPF("organic", e.target.checked)} style={{ width: 18, height: 18, accentColor: "var(--leaf)" }} />
                  <span className="form-label" style={{ margin: 0 }}>🌿 Certified Organic Product</span>
                </label>
              </div>
              <button className="btn btn-primary btn-block" onClick={saveProduct} disabled={submitting}>{submitting ? "Saving…" : "Save Product"}</button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Farm Profile</div>
              <button className="modal-close" onClick={() => setShowProfileModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Farm Location</label><input className="form-input" placeholder="e.g. Kurnool, Andhra Pradesh" value={profileForm.farmLocation} onChange={e => setPrF("farmLocation", e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Crop Types</label><input className="form-input" placeholder="e.g. Tomatoes, Onions, Rice" value={profileForm.cropTypes} onChange={e => setPrF("cropTypes", e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Farming Method</label>
                <select className="form-select" value={profileForm.farmingMethod} onChange={e => setPrF("farmingMethod", e.target.value)}>
                  <option value="">Select method</option>
                  {["Organic", "Traditional", "Hydroponics", "Permaculture", "Integrated Farming"].map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <button className="btn btn-primary btn-block" onClick={saveProfile} disabled={submitting}>{submitting ? "Saving…" : "Save Profile"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── ADMIN DASHBOARD ───────────────────────────────────────────────────────────
function AdminDashboard({ token }) {
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [newCat, setNewCat] = useState({ name: "", description: "" });
  const [showCatModal, setShowCatModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg({ type: "", text: "" }), 4000); };

  const fetchStats = async () => { const { ok, data } = await apiFetch("/admin/dashboard", {}, token); if (ok) setStats(data); };
  const fetchUsers = async () => { setLoading(true); const { ok, data } = await apiFetch("/admin/users", {}, token); if (ok) setUsers(Array.isArray(data) ? data : []); setLoading(false); };
  const fetchFarmers = async () => { setLoading(true); const { ok, data } = await apiFetch("/admin/farmers", {}, token); if (ok) setFarmers(Array.isArray(data) ? data : []); setLoading(false); };
  const fetchCategories = async () => { setLoading(true); const { ok, data } = await apiFetch("/admin/categories", {}, token); if (ok) setCategories(Array.isArray(data) ? data : []); setLoading(false); };

  useEffect(() => {
    fetchStats();
    if (tab === "users") fetchUsers();
    else if (tab === "farmers") fetchFarmers();
    else if (tab === "categories") fetchCategories();
  }, [tab]);

  const approveFarmer = async (id) => {
    const { ok, data } = await apiFetch(`/admin/farmers/${id}/approve`, { method: "PUT" }, token);
    if (ok) { flash("success", "Farmer approved! ✅"); fetchFarmers(); fetchStats(); }
    else flash("error", data.message || "Approval failed");
  };

  const addCategory = async () => {
    setSubmitting(true);
    const { ok, data } = await apiFetch("/admin/categories", { method: "POST", body: JSON.stringify(newCat) }, token);
    setSubmitting(false); setShowCatModal(false);
    if (ok) { flash("success", "Category added!"); setNewCat({ name: "", description: "" }); fetchCategories(); }
    else flash("error", data.message || "Failed to add category");
  };

  const deleteCategory = async (id) => {
    if (!confirm("Delete this category?")) return;
    const { ok } = await apiFetch(`/admin/categories/${id}`, { method: "DELETE" }, token);
    if (ok) { flash("success", "Category deleted"); fetchCategories(); }
  };

  const statItems = stats ? [
    { icon: "👥", value: stats.totalUsers, label: "Total Users" },
    { icon: "👨‍🌾", value: stats.totalFarmers, label: "Farmers" },
    { icon: "🛒", value: stats.totalCustomers, label: "Customers" },
    { icon: "🌾", value: stats.totalProducts, label: "Products" },
    { icon: "📦", value: stats.totalOrders, label: "Orders" },
  ] : [];

  return (
    <div>
      {msg.text && <Alert type={msg.type} msg={msg.text} />}
      <div className="tabs">
        <button className={`tab ${tab === "overview" ? "active" : ""}`} onClick={() => setTab("overview")}>📊 Overview</button>
        <button className={`tab ${tab === "farmers" ? "active" : ""}`} onClick={() => setTab("farmers")}>👨‍🌾 Farmers</button>
        <button className={`tab ${tab === "users" ? "active" : ""}`} onClick={() => setTab("users")}>👥 Users</button>
        <button className={`tab ${tab === "categories" ? "active" : ""}`} onClick={() => setTab("categories")}>🏷️ Categories</button>
      </div>

      {tab === "overview" && (
        <>
          {stats ? (
            <div className="grid-4 fade-up">
              {statItems.map((s, i) => (
                <div key={i} className="stat-card">
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-value">{s.value ?? "—"}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          ) : <Spinner />}
          <div style={{ marginTop: 28 }} className="card fade-up">
            <div className="card-header"><h3>Platform Highlights</h3></div>
            <div className="card-body">
              <div style={{ marginTop: 12, color: "var(--muted)", fontSize: 14, lineHeight: 1.8 }}>
                Krishi Market connects farmers directly with consumers, eliminating middlemen and ensuring fair prices.
                Use the tabs above to manage farmers, approve new registrations, and manage product categories.
              </div>
            </div>
          </div>
        </>
      )}

      {tab === "farmers" && (
        loading ? <Spinner /> : farmers.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">👨‍🌾</div><div className="empty-text">No farmers registered yet</div></div>
        ) : (
          <div className="card fade-up">
            <div className="table-wrap">
              <table>
                <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {farmers.map(f => (
                    <tr key={f.id}>
                      <td style={{ color: "var(--muted)", fontWeight: 600 }}>#{f.id}</td>
                      <td><strong>{f.name}</strong></td>
                      <td style={{ color: "var(--muted)" }}>{f.email}</td>
                      <td><span className={`badge ${f.verified ? "badge-approved" : "badge-pending-approval"}`}>{f.verified ? "✅ Approved" : "⏳ Pending"}</span></td>
                      <td>
                        {!f.verified && <button className="btn btn-primary btn-sm" onClick={() => approveFarmer(f.id)}>Approve</button>}
                        {f.verified && <span style={{ color: "var(--muted)", fontSize: 13 }}>Active</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {tab === "users" && (
        loading ? <Spinner /> : users.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">👥</div><div className="empty-text">No users yet</div></div>
        ) : (
          <div className="card fade-up">
            <div className="table-wrap">
              <table>
                <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td style={{ color: "var(--muted)", fontWeight: 600 }}>#{u.id}</td>
                      <td><strong>{u.name}</strong></td>
                      <td style={{ color: "var(--muted)" }}>{u.email}</td>
                      <td><span className={`badge ${u.role === "FARMER" ? "badge-organic" : u.role === "ADMIN" ? "badge-confirmed" : "badge-category"}`}>{u.role}</span></td>
                      <td><span className={`badge ${u.verified ? "badge-approved" : "badge-pending-approval"}`}>{u.verified ? "Verified" : "Pending"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {tab === "categories" && (
        <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
            <button className="btn btn-primary" onClick={() => setShowCatModal(true)}>+ Add Category</button>
          </div>
          {loading ? <Spinner /> : categories.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">🏷️</div><div className="empty-text">No categories yet</div></div>
          ) : (
            <div className="grid-3 fade-up">
              {categories.map(c => (
                <div key={c.id} className="card">
                  <div className="card-body" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 24, marginBottom: 8 }}>{categoryEmoji(c.name)}</div>
                      <div style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 17 }}>{c.name}</div>
                      <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>{c.description}</div>
                    </div>
                    <button className="btn btn-danger btn-sm" onClick={() => deleteCategory(c.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Add Category Modal */}
      {showCatModal && (
        <div className="modal-overlay" onClick={() => setShowCatModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add Category</div>
              <button className="modal-close" onClick={() => setShowCatModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Category Name</label><input className="form-input" placeholder="e.g. Vegetables" value={newCat.name} onChange={e => setNewCat(f => ({ ...f, name: e.target.value }))} /></div>
              <div className="form-group"><label className="form-label">Description</label><input className="form-input" placeholder="Brief description" value={newCat.description} onChange={e => setNewCat(f => ({ ...f, description: e.target.value }))} /></div>
              <button className="btn btn-primary btn-block" onClick={addCategory} disabled={submitting}>{submitting ? "Adding…" : "Add Category"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── PAGE HEADER PER ROLE ──────────────────────────────────────────────────────
function PageHeader({ user }) {
  const greetings = { FARMER: ["🚜", "Farmer Dashboard", "Manage your products and track orders"], CUSTOMER: ["🛒", "Marketplace", "Fresh produce, directly from farmers"], ADMIN: ["👑", "Admin Control Panel", "Monitor and manage the platform"] };
  const [icon, title, sub] = greetings[user.role] || ["🌾", "Dashboard", ""];
  return (
    <div className="hero">
      <div className="page-title">{icon} {title}</div>
      <div className="hero-sub">Welcome back, <strong>{user.name}</strong>. {sub}</div>
    </div>
  );
}

// ── NAVBAR ────────────────────────────────────────────────────────────────────
function Navbar({ user, onLogout }) {
  return (
    <nav className="nav">
      <div className="nav-brand"><span>🌾</span> Krishi Market</div>
      <div className="nav-links">
        <span className="nav-role-badge">{user.role}</span>
        <span style={{ color: "rgba(245,239,228,0.6)", fontSize: 14, marginLeft: 8 }}>{user.name}</span>
        <button className="nav-logout" style={{ marginLeft: 12 }} onClick={onLogout}>Sign Out</button>
      </div>
    </nav>
  );
}

// ── ROOT APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [auth, setAuth] = useState(() => {
    try {
      const saved = sessionStorage.getItem("krishi_auth");
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const login = (token, role, name) => {
    const data = { token, role, name };
    setAuth(data);
    sessionStorage.setItem("krishi_auth", JSON.stringify(data));
  };

  const logout = () => { setAuth(null); sessionStorage.removeItem("krishi_auth"); };

  if (!auth) return <><GlobalStyle /><AuthPage onLogin={login} /></>;

  return (
    <>
      <GlobalStyle />
      <AuthContext.Provider value={auth}>
        <div className="app-shell">
          <Navbar user={auth} onLogout={logout} />
          <div className="main-content">
            <PageHeader user={auth} />
            {auth.role === "CUSTOMER" && <CustomerDashboard token={auth.token} />}
            {auth.role === "FARMER" && <FarmerDashboard token={auth.token} />}
            {auth.role === "ADMIN" && <AdminDashboard token={auth.token} />}
          </div>
        </div>
      </AuthContext.Provider>
    </>
  );
}
