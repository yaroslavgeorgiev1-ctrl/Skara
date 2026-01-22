import "dotenv/config";
import express from "express";
import cors from "cors";

// ===============================
// Skara Bar Merci — API server.js
// ===============================

// ====== config ======
const PORT = Number(process.env.PORT || 3001);
const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN;
const GROUP_CHAT_ID = process.env.GROUP_CHAT_ID;

// Optional: set your Netlify domains here (comma-separated)
// Example: FRONTEND_ORIGINS="https://skarabarmersi.bg,https://www.skarabarmersi.bg"
const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const app = express();
app.set("trust proxy", 1);

// ====== middleware ======
app.use(
  cors({
    origin: (origin, cb) => {
      // allow server-to-server / curl / no-origin requests
      if (!origin) return cb(null, true);
      if (FRONTEND_ORIGINS.length === 0) return cb(null, true); // if not set — allow all
      if (FRONTEND_ORIGINS.includes(origin)) return cb(null, true);
      return cb(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "200kb" }));

// ====== helpers ======
function toMoney(n) {
  const x = Number(n);
  return Number.isFinite(x) ? x : 0;
}

function safeText(s) {
  return String(s ?? "").trim();
}

// Telegram HTML escaping
function escHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function tgSendMessage(html) {
  if (!TELEGRAM_TOKEN || !GROUP_CHAT_ID) {
    throw new Error("Missing TELEGRAM_TOKEN or GROUP_CHAT_ID");
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: GROUP_CHAT_ID,
      text: html,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Telegram error: ${res.status} ${errText}`);
  }
}

// ====== health ======
app.get("/", (_req, res) => res.send("OK"));
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    hasTelegramToken: Boolean(TELEGRAM_TOKEN),
    hasGroupChatId: Boolean(GROUP_CHAT_ID),
  });
});

// ====== API: order ======
app.post("/api/order", async (req, res) => {
  try {
    const order = req.body || {};

    // Basic validation
    const phone = safeText(order.phone);
    const address = safeText(order.address);
    const comment = safeText(order.comment);

    const receive = order.receive === "pickup" ? "pickup" : "delivery";
    const payment = order.payment === "card" ? "card" : "cash";

    if (receive === "delivery" && !address) {
      return res.status(400).json({ ok: false, error: "address required" });
    }

    const items = Array.isArray(order.items) ? order.items : [];
    if (!phone) return res.status(400).json({ ok: false, error: "phone required" });
    if (items.length === 0) return res.status(400).json({ ok: false, error: "items required" });

    // Totals (accept client totals but also re-calc safely)
    const clientSubtotal = toMoney(order.subtotal);
    const clientDeliveryFee = toMoney(order.deliveryFee);
    const clientTotal = toMoney(order.total);

    let calcSubtotal = 0;
    const lines = items
      .map((it) => {
        const name = escHtml(safeText(it?.name || "")) || "—";
        const qty = Math.max(1, Math.floor(toMoney(it?.qty) || 1));
        const price = Math.max(0, toMoney(it?.price));
        const sum = price * qty;
        calcSubtotal += sum;
        return `• ${name} × ${qty} = <b>${sum.toFixed(2)} €</b>`;
      })
      .slice(0, 60); // safety

    const now = new Date();
    const date = now.toLocaleDateString("ru-RU");
    const time = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

    const receiveRU = receive === "pickup" ? "Самовывоз" : "Доставка";
    const paymentRU = payment === "card" ? "Картой (терминал)" : "Наличные";

    const city = safeText(order.city);

    // Prefer client numbers if present, else compute from calcSubtotal
    const subtotal = clientSubtotal > 0 ? clientSubtotal : calcSubtotal;
    const deliveryFee = clientDeliveryFee >= 0 ? clientDeliveryFee : 0;
    const total = clientTotal > 0 ? clientTotal : subtotal + (receive === "delivery" ? deliveryFee : 0);

    const html =
      `<b>🔔 НОВЫЙ ЗАКАЗ</b>\n` +
      `📅 ${escHtml(date)} ⏰ ${escHtml(time)}\n\n` +
      `<b>🍽 Позиции:</b>\n${lines.join("\n")}\n\n` +
      `<b>📦 Получение:</b> ${escHtml(receiveRU)}\n` +
      (receive === "delivery" ? `<b>🏙 Город доставки:</b> ${escHtml(city || "-")}\n` : "") +
      (receive === "delivery" ? `<b>🚗 Доставка:</b> ${(Number(deliveryFee) || 0).toFixed(2)} €\n` : "") +
      `<b>💳 Оплата:</b> ${escHtml(paymentRU)}\n` +
      `<b>📞 Телефон:</b> ${escHtml(phone)}\n` +
      (receive === "delivery" && address ? `<b>📍 Адрес:</b> ${escHtml(address)}\n` : "") +
      (comment ? `<b>💬 Комментарий:</b> ${escHtml(comment)}\n` : "") +
      `\n<b>🧾 Товары:</b> ${subtotal.toFixed(2)} €\n` +
      `<b>💰 ИТОГО:</b> ${total.toFixed(2)} €`;

    await tgSendMessage(html);

    return res.json({ ok: true });
  } catch (e) {
    console.error("ORDER ERROR:", e);
    return res
      .status(500)
      .json({ ok: false, error: e?.message || "Failed to send order" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ API server running on port ${PORT}`);
  if (!TELEGRAM_TOKEN || !GROUP_CHAT_ID) {
    console.log("⚠️ Env missing: TELEGRAM_TOKEN and/or GROUP_CHAT_ID");
  }
  if (FRONTEND_ORIGINS.length) {
    console.log("✅ CORS allowlist:", FRONTEND_ORIGINS);
  } else {
    console.log("✅ CORS: allow all (FRONTEND_ORIGINS not set)");
  }
});