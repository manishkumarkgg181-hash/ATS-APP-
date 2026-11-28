import express from "express";
import cors from "cors";
import twilio from "twilio";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);
const TWILIO_FROM = process.env.TWILIO_PHONE_NUMBER;

const otpStore = new Map();

function cleanPhone10(p = "") {
  return String(p).replace(/\D/g, "").slice(-10);
}

// HTML Tester Page (Browser mein '/' kholne par chalega)
app.get("/", (req, res) => {
  res.type("html").send(`<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ATS OTP Backend Tester</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 20px; margin: 0; }
    .box { max-width: 440px; margin: auto; background: #fff; padding: 18px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); }
    h2 { margin-top: 0; color: #1e3a8a; font-size: 18px; }
    label { display: block; font-size: 12px; font-weight: bold; margin-top: 10px; color: #334155; }
    input { width: 100%; padding: 10px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; }
    button { width: 100%; padding: 10px; margin-top: 10px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; color: #fff; background: #2563eb; }
    button.green { background: #16a34a; }
    button.amber { background: #d97706; }
    pre { background: #0f172a; color: #e2e8f0; padding: 12px; border-radius: 8px; font-size: 12px; overflow-x: auto; margin-top: 14px; }
  </style>
</head>
<body>
  <div class="box">
    <h2>🔐 ATS OTP Backend Tester</h2>

    <label>Backend Base URL</label>
    <input type="text" id="apiUrl" value="" placeholder="Same origin (khali chhod sakte hain)" />

    <label>10-Digit Mobile Number</label>
    <input type="tel" id="phone" placeholder="98xxxxxxxx" maxlength="10" />

    <button type="button" onclick="sendOtp()">📲 Send OTP (/api/send-login-otp)</button>

    <label>6-Digit OTP</label>
    <input type="text" id="otp" placeholder="123456" maxlength="6" />

    <button type="button" class="green" onclick="verifyOtp()">✔️ Verify OTP (/api/verify-login-otp)</button>
    <button type="button" class="amber" onclick="sendBookingSms()">📩 Test Booking SMS (/api/send-booking-sms)</button>

    <pre id="output">Response yahan dikhega...</pre>
  </div>

  <script>
    const out = document.getElementById("output");
    const base = () => document.getElementById("apiUrl").value.trim().replace(/\\/+$/, "");
    const phone10 = () => document.getElementById("phone").value.replace(/\\D/g, "").slice(-10);

    async function postJson(path, body) {
      out.textContent = "⏳ Request bheji ja rahi hai...";
      try {
        const res = await fetch(base() + path, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        const data = await res.json();
        out.textContent = JSON.stringify({ status: res.status, data }, null, 2);
      } catch (err) {
        out.textContent = "❌ Error: " + err.message;
      }
    }

    function sendOtp() {
      postJson("/api/send-login-otp", { phone10: phone10() });
    }

    function verifyOtp() {
      postJson("/api/verify-login-otp", {
        phone10: phone10(),
        otp: document.getElementById("otp").value.trim()
      });
    }

    function sendBookingSms() {
      postJson("/api/send-booking-sms", {
        phone10: phone10(),
        bookingId: "ATS123456",
        service: "Bijli ka Kaam",
        date: "2026-11-30"
      });
    }
  </script>
</body>
</html>`);
});

// OTP & SMS APIs
app.post("/api/send-login-otp", async (req, res) => {
  try {
    const phone10 = cleanPhone10(req.body?.phone10);
    if (!/^[6-9]\d{9}$/.test(phone10)) {
      return res.status(400).json({ ok: false, error: "Sahi 10-digit mobile number daalein." });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    otpStore.set(phone10, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });

    await client.messages.create({
      from: TWILIO_FROM,
      to: `+91${phone10}`,
      body: `Apna Technical Services (ATS) login OTP hai: ${otp}. Yeh 5 minute tak valid hai.`
    });

    return res.json({ ok: true, message: "OTP sent" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

app.post("/api/verify-login-otp", (req, res) => {
  const phone10 = cleanPhone10(req.body?.phone10);
  const otp = String(req.body?.otp || "").trim();
  const record = otpStore.get(phone10);

  if (!record || Date.now() > record.expiresAt) {
    otpStore.delete(phone10);
    return res.status(400).json({ ok: false, error: "OTP expire ho gaya ya bheja nahi gaya." });
  }

  if (record.otp !== otp) {
    return res.status(400).json({ ok: false, error: "Galat OTP hai." });
  }

  otpStore.delete(phone10);
  return res.json({ ok: true, verified: true });
});

app.post("/api/send-booking-sms", async (req, res) => {
  try {
    const phone10 = cleanPhone10(req.body?.phone10);
    const { bookingId, service, date } = req.body || {};
    if (!/^[6-9]\d{9}$/.test(phone10)) {
      return res.status(400).json({ ok: false, error: "Invalid phone" });
    }

    await client.messages.create({
      from: TWILIO_FROM,
      to: `+91${phone10}`,
      body: `ATS Booking Confirm! ID: #${bookingId}, Service: ${service}, Date: ${date}. Helpline: 9693654168.`
    });

    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
