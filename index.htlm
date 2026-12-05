<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Apna Technical Services - ATS</title>
<style>
:root {
  --primary: #0f172a;
  --accent: #2563eb;
  --secondary: #f59e0b;
  --bg: #f1f5f9;
  --success: #16a34a;
  --danger: #dc2626;
}
* { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, sans-serif; }
body { background: #cbd5e1; display: flex; justify-content: center; min-height: 100vh; }
.app-container {
  width: 100%;
  max-width: 480px;
  background: var(--bg);
  min-height: 100vh;
  box-shadow: 0 0 25px rgba(0,0,0,0.15);
  padding-bottom: 82px;
  position: relative;
}

.top-appbar {
  background: #1d4ed8;
  color: #fff;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  position: sticky;
  top: 0;
  z-index: 120;
}
.top-appbar-left { display: flex; align-items: center; gap: 10px; }
.menu-btn {
  background: transparent;
  border: none;
  color: #fff;
  font-size: 20px;
  cursor: pointer;
  line-height: 1;
}
.top-appbar-title { font-size: 18px; font-weight: 800; color: #facc15; letter-spacing: 0.4px; }
.logout-top-btn {
  background: rgba(255,255,255,0.16);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 7px;
  padding: 5px 10px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}

.brand-banner {
  background: linear-gradient(135deg, #0f172a, #1e3a8a);
  color: #fff;
  padding: 12px 14px 10px;
}
.banner-top { display: flex; justify-content: space-between; align-items: center; }
.banner-top h1 { font-size: 15.5px; font-weight: 700; }
.badge-pill {
  background: var(--secondary);
  color: #000;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 800;
}
.banner-sub { font-size: 11px; opacity: 0.92; margin-top: 4px; line-height: 1.35; }

.login-role-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}
.role-pick-btn {
  padding: 10px 8px;
  border: 1.5px solid #cbd5e1;
  background: #f8fafc;
  color: #0f172a;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.role-pick-btn.active {
  background: #1e3a8a;
  color: #fff;
  border-color: #1e3a8a;
}

.google-btn {
  width: 100%;
  padding: 12px;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  margin-bottom: 10px;
}
.google-btn:hover { background: #f8fafc; border-color: #2563eb; }

.pin-step-box {
  background: #f8fafc;
  border: 1.5px solid #bfdbfe;
  border-radius: 10px;
  padding: 12px;
  margin-top: 10px;
}

.chip-bar {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 10px 12px 6px;
  background: #e2e8f0;
  scrollbar-width: none;
}
.chip-bar::-webkit-scrollbar { display: none; }
.chip-btn {
  border: none;
  background: #fff;
  color: #1e293b;
  padding: 6px 13px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.chip-btn.active {
  background: #1e3a8a;
  color: #fff;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  padding: 10px 12px 14px;
}
.service-tile {
  background: #ffffff;
  border-radius: 14px;
  padding: 12px 8px;
  text-align: center;
  box-shadow: 0 2px 7px rgba(15, 23, 42, 0.08);
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: transform 0.12s ease, border-color 0.12s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 122px;
}
.service-tile:hover, .service-tile:active {
  transform: translateY(-1px);
  border-color: #2563eb;
}
.service-icon {
  font-size: 28px;
  line-height: 1.1;
  margin-bottom: 7px;
}
.service-name {
  font-size: 12px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.25;
}
.service-price {
  font-size: 11.5px;
  font-weight: 800;
  color: #16a34a;
  margin-top: 4px;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  background: #ffffff;
  border-top: 1px solid #cbd5e1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  z-index: 130;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.08);
}
.bnav-btn {
  border: none;
  background: transparent;
  padding: 7px 2px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 10.5px;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
}
.bnav-btn.active {
  background: #eff6ff;
  color: #1d4ed8;
}
.bnav-ico { font-size: 18px; line-height: 1; }

.container { padding: 14px; }
.card { background: white; border-radius: 12px; padding: 14px; margin-bottom: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
.card h3 { font-size: 15.5px; margin-bottom: 10px; color: #1e3a8a; }
label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: #475569; }
input, select, textarea { width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; margin-bottom: 11px; font-size: 14px; background: #fff; }
.btn { width: 100%; padding: 11px; border: none; border-radius: 8px; font-size: 14px; font-weight: bold; cursor: pointer; background: var(--accent); color: white; text-decoration: none; display: inline-block; text-align: center; }
.btn:disabled { opacity: 0.65; cursor: not-allowed; }
.btn-success { background: var(--success); }
.btn-warning { background: var(--secondary); color: #000; }
.btn-danger { background: var(--danger); }
.btn-loc { background: #0284c7; color: #fff; }
.btn-dark { background: #334155; color: #fff; }
.btn-sm { padding: 6px 10px; font-size: 12px; width: auto; margin-right: 5px; margin-top: 6px; }
.row-inline { display: flex; gap: 8px; align-items: center; margin-bottom: 10px; }
.row-inline input { margin-bottom: 0; }
.filter-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.info-box { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; padding: 10px; border-radius: 8px; font-size: 12px; margin-bottom: 11px; line-height: 1.45; }
.wa-alert-box { background: #dcfce7; border: 1px solid #86efac; color: #14532d; padding: 10px; border-radius: 8px; font-size: 12px; margin-bottom: 11px; line-height: 1.45; }
.stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 12px; }
.stat-box { background: white; padding: 12px; border-radius: 10px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.05); border-top: 3px solid var(--accent); }
.stat-box.green { border-top-color: var(--success); }
.stat-box.amber { border-top-color: var(--secondary); }
.stat-num { font-size: 20px; font-weight: bold; color: #1e3a8a; }
.stat-box.green .stat-num { color: #15803d; }
.stat-box.amber .stat-num { color: #b45309; }
.stat-label { font-size: 11px; color: #64748b; margin-top: 2px; }
.order-item { border-left: 4px solid var(--accent); background: #f8fafc; padding: 10px; border-radius: 8px; margin-bottom: 10px; font-size: 12.5px; line-height: 1.45; }
.order-item.online-worker { border-left-color: var(--success); background: #f0fdf4; }
.badge { display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: bold; background: #e2e8f0; color: #1e293b; }
.badge-paid { background: #dcfce7; color: #166534; }
.badge-pending { background: #fef3c7; color: #92400e; }
.badge-jobs { background: #dbeafe; color: #1e40af; }
.owner-tools { background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 8px; padding: 8px; margin-top: 8px; }
.proof-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 8px; }
.proof-card { background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 6px; text-align: center; font-size: 11px; }
.proof-card img { width: 100%; height: 85px; object-fit: cover; border-radius: 6px; margin-top: 4px; }
.sig-box { border: 1.5px dashed #64748b; border-radius: 8px; background: #ffffff; padding: 4px; margin-bottom: 10px; }
.sig-canvas { width: 100%; height: 130px; display: block; touch-action: none; cursor: crosshair; }
.sig-preview-img { max-height: 85px; max-width: 100%; border: 1px solid #cbd5e1; border-radius: 6px; background: #fff; padding: 3px; margin-top: 4px; }
.modal-backdrop { display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65); z-index: 200; justify-content: center; align-items: center; padding: 14px; overflow-y: auto; }
.modal-backdrop.open { display: flex; }
.bill-sheet { background: white; width: 100%; max-width: 440px; border-radius: 12px; padding: 16px; max-height: 90vh; overflow-y: auto; }
.bill-header { border-bottom: 2px solid #1e3a8a; padding-bottom: 8px; margin-bottom: 10px; text-align: center; }
.bill-row { display: flex; justify-content: space-between; font-size: 12.5px; padding: 5px 0; border-bottom: 1px dashed #e2e8f0; }

@media print {
  body { background: #fff; }
  .app-container { box-shadow: none; max-width: 100%; }
  .modal-backdrop { position: static; background: none; display: block !important; padding: 0; }
  .bill-sheet { max-width: 100%; box-shadow: none; }
  .bill-sheet button, .bottom-nav, .logout-top-btn { display: none; }
}
</style>
</head>
<body>
<div class="app-container">
  <div class="top-appbar">
    <div class="top-appbar-left">
      <button type="button" class="menu-btn" onclick="handleAppbarHome()">☰</button>
      <div class="top-appbar-title">ATS</div>
    </div>
    <button type="button" class="logout-top-btn" id="topLogoutBtn" style="display:none;" onclick="logoutToLoginPage()">🚪 Login Page</button>
  </div>

  <div class="brand-banner">
    <div class="banner-top">
      <h1>🛠️ Apna Technical Services</h1>
      <span class="badge-pill" id="headerModeBadge">Gmail Login</span>
    </div>
    <div class="banner-sub">WhatsApp Alert: 9693654168 | UPI: manishkumarkgg181@ybl | Visiting: ₹400 | 20–25 KM Range</div>
  </div>

  <!-- ==================== 0. GMAIL LOGIN PAGE ==================== -->
  <div id="portal-login" class="container">
    <div class="card">
      <h3>🔐 Gmail Se Login Karein</h3>
      <div class="info-box">
        Sirf <strong>Gmail / Google</strong> se login hoga. Owner, Technician, Mistri/Lever aur BM ke liye <strong>Gmail login ke baad PIN</strong> aayega.
      </div>

      <label>Kaun Login Kar Raha Hai?</label>
      <div class="login-role-grid">
        <button type="button" class="role-pick-btn active" id="pick-customer" onclick="selectLoginRole('customer')">🙋 Customer</button>
        <button type="button" class="role-pick-btn" id="pick-technician" onclick="selectLoginRole('technician')">👷 Tech / Mistri / Lever</button>
        <button type="button" class="role-pick-btn" id="pick-bm" onclick="selectLoginRole('bm')">👔 BM</button>
        <button type="button" class="role-pick-btn" id="pick-owner" onclick="selectLoginRole('owner')">👑 Owner</button>
      </div>

      <!-- 1. Customer: Sirf Gmail Login -->
      <div id="loginForm-customer">
        <button type="button" class="google-btn" id="custGoogleLoginBtn" onclick="loginWithGoogleForRole('customer')">
          <span style="font-size:18px;">🔵</span>
          <span>Continue with Gmail</span>
        </button>
      </div>

      <!-- 2. Staff (Technician / Mistri / Lever): Pehle Gmail Login -> Phir PIN -->
      <div id="loginForm-technician" style="display:none;">
        <button type="button" class="google-btn" id="workerGoogleLoginBtn" onclick="loginWithGoogleForRole('technician')">
          <span style="font-size:18px;">🔵</span>
          <span>Step 1: Gmail Se Login Karein</span>
        </button>

        <form id="workerPostGmailPinBox" class="pin-step-box" style="display:none;" onsubmit="unlockWorkerWithPin(event)">
          <div id="workerGmailSignedInfo" style="font-size:12px; color:#15803d; font-weight:700; margin-bottom:8px;"></div>

          <label>Staff Type Chunein</label>
          <select id="wPinRole">
            <option value="technician">Technician</option>
            <option value="mistri_lever">Mistri &amp; Lever</option>
          </select>

          <label>Branch Chunein</label>
          <select id="wPinBranch">
            <option value="Khagaria Main Branch">1. Khagaria (Main Branch) - KGG</option>
            <option value="Maheshkhunt Branch">2. Maheshkhunt Branch - MHT</option>
            <option value="Beldaur Branch">3. Beldaur Branch - BDR</option>
            <option value="Alamnagar - Khurhan Branch">4. Alamnagar - Khurhan Branch - ALM</option>
          </select>

          <label>Step 2: Access PIN Daalein (e.g. KGG-ATS@7788)</label>
          <input type="password" id="wAccessPinInput" placeholder="Gmail login ke baad PIN daalein" required />

          <button type="submit" class="btn btn-success">🔓 PIN Verify &amp; Aage Badhein</button>
        </form>
      </div>

      <!-- 3. BM: Pehle Gmail Login -> Phir PIN -->
      <div id="loginForm-bm" style="display:none;">
        <button type="button" class="google-btn" id="bmGoogleLoginBtn" onclick="loginWithGoogleForRole('bm')">
          <span style="font-size:18px;">🔵</span>
          <span>Step 1: BM Gmail Se Login Karein</span>
        </button>

        <form id="bmPostGmailPinBox" class="pin-step-box" style="display:none;" onsubmit="unlockBmWithPin(event)">
          <div id="bmGmailSignedInfo" style="font-size:12px; color:#15803d; font-weight:700; margin-bottom:8px;"></div>

          <label>Apni Branch Chunein</label>
          <select id="bmPinBranch">
            <option value="Khagaria Main Branch">1. Khagaria (Main Branch) - KGG</option>
            <option value="Maheshkhunt Branch">2. Maheshkhunt Branch - MHT</option>
            <option value="Beldaur Branch">3. Beldaur Branch - BDR</option>
            <option value="Alamnagar - Khurhan Branch">4. Alamnagar - Khurhan Branch - ALM</option>
          </select>

          <label>Step 2: BM PIN Daalein</label>
          <input type="password" id="bmAccessPinInput" placeholder="Gmail login ke baad BM PIN daalein" required />

          <button type="submit" class="btn btn-success">🔓 BM PIN Verify Karein</button>
        </form>
      </div>

      <!-- 4. Owner: Pehle Gmail Login -> Phir PIN -->
      <div id="loginForm-owner" style="display:none;">
        <div class="info-box">
          <strong>Owner WhatsApp Alert:</strong> <code>9693654168</code>
        </div>
        <button type="button" class="google-btn" id="ownerGoogleLoginBtn" onclick="loginWithGoogleForRole('owner')">
          <span style="font-size:18px;">🔵</span>
          <span>Step 1: Owner Gmail Se Login Karein</span>
        </button>

        <form id="ownerPostGmailPinBox" class="pin-step-box" style="display:none;" onsubmit="unlockOwnerWithPin(event)">
          <div id="ownerGmailSignedInfo" style="font-size:12px; color:#15803d; font-weight:700; margin-bottom:8px;"></div>

          <label>Owner Name</label>
          <input type="text" id="ownerPinName" value="Manish Kumar" required />

          <label>Step 2: Owner PIN Daalein</label>
          <input type="password" id="ownerAccessPinInput" placeholder="Gmail login ke baad Owner PIN daalein" required />

          <button type="submit" class="btn">🔓 Owner PIN Verify &amp; Panel Kholein</button>
        </form>
      </div>
    </div>
  </div>

  <!-- ==================== 1. CUSTOMER PORTAL ==================== -->
  <div id="portal-customer" style="display:none;">
    <div class="container" style="padding-bottom:0;">
      <div class="card" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <div>
          <strong id="custWelcomeTitle">Namaste, Customer!</strong>
          <div id="custWelcomeMeta" style="font-size:11.5px; color:#64748b;">Customer Service Booking</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" style="margin-top:0;" onclick="logoutToLoginPage()">Logout</button>
      </div>
    </div>

    <div id="cust-sub-services">
      <div class="chip-bar" id="serviceChipBar">
        <button type="button" class="chip-btn active" data-cat="All" onclick="filterServiceCategory('All', this)">All</button>
        <button type="button" class="chip-btn" data-cat="Appliances & TV" onclick="filterServiceCategory('Appliances & TV', this)">Appliances & TV</button>
        <button type="button" class="chip-btn" data-cat="Bijli & Motor" onclick="filterServiceCategory('Bijli & Motor', this)">Bijli & Motor</button>
        <button type="button" class="chip-btn" data-cat="Mistri" onclick="filterServiceCategory('Mistri', this)">Mistri</button>
      </div>
      <div class="services-grid" id="servicesGrid"></div>
    </div>

    <div id="cust-sub-book" style="display:none;" class="container">
      <div class="card">
        <h3>📝 Service Book Karein</h3>
        <div class="info-box">
          <strong>Branches:</strong> Khagaria (Main), Maheshkhunt, Beldaur, Alamnagar - Khurhan<br/>
          <strong>Visiting Charge:</strong> ₹400 | <strong>WhatsApp Alert:</strong> 9693654168
        </div>
        <div id="lastBookingWaBanner" style="display:none;" class="wa-alert-box"></div>
        <form id="bookingForm" onsubmit="submitBooking(event)">
          <label>Aapka Naam</label>
          <input type="text" id="custName" placeholder="Apna naam likhein" required />

          <label>Mobile Number (10-digit)</label>
          <input type="tel" id="custPhone" placeholder="10-digit mobile number" maxlength="15" required />

          <label>Branch Chunein</label>
          <select id="custBranch" onchange="updateDistancePreview()">
            <option value="Khagaria Main Branch">1. Khagaria (Main Branch)</option>
            <option value="Maheshkhunt Branch">2. Maheshkhunt Branch</option>
            <option value="Beldaur Branch">3. Beldaur Branch</option>
            <option value="Alamnagar - Khurhan Branch">4. Alamnagar - Khurhan Branch</option>
          </select>

          <label>Service Chunein</label>
          <select id="custService">
            <option value="Fridge & Freezer Repair">Fridge & Freezer Repair</option>
            <option value="AC Repair & Service">AC Repair & Service</option>
            <option value="Cooler Repair">Cooler Repair</option>
            <option value="LED TV Repair & Installation">LED TV Repair & Installation</option>
            <option value="Washing Machine Repair">Washing Machine Repair</option>
            <option value="Inverter & Battery Repair">Inverter & Battery Repair</option>
            <option value="Printer Repair">Printer Repair</option>
            <option value="Bijli ka Kaam">Bijli ka Kaam</option>
            <option value="Bijli Wiring">Bijli Wiring</option>
            <option value="Motor & Pump Repair">Motor & Pump Repair</option>
            <option value="Plumber ka Kaam">Plumber ka Kaam</option>
            <option value="Raj Mistri">Raj Mistri</option>
            <option value="Putty & Painting Work">Putty & Painting Work</option>
            <option value="Dish TV Repair & Installation">Dish TV Repair & Installation</option>
            <option value="Tiles Mistri">Tiles Mistri</option>
          </select>

          <label>Pura Address</label>
          <input type="text" id="custAddress" placeholder="Gaon / Mohalla, Post, Thana" required />

          <label>GPS Location & Distance (Max 25 KM)</label>
          <div class="row-inline">
            <input type="text" id="custCoords" placeholder="GPS capture karein" readonly />
            <button type="button" class="btn btn-loc btn-sm" style="margin-top:0; white-space:nowrap;" onclick="captureCustomerLocation()">📍 GPS Lein</button>
          </div>
          <div id="distInfoText" style="font-size:12px; color:#475569; margin-bottom:10px;">Approximate Distance: — KM</div>

          <label>Preferred Date</label>
          <input type="date" id="custDate" required />

          <label>Payment Mode</label>
          <select id="custPaymentMode" onchange="toggleTxnField()">
            <option value="UPI">UPI (manishkumarkgg181@ybl)</option>
            <option value="Cash After Visit">Cash After Visit (₹400)</option>
          </select>

          <div id="txnBox">
            <label>UPI Transaction / UTR ID</label>
            <input type="text" id="custTxnId" placeholder="12-digit UTR / Txn ID daalein" />
          </div>

          <button type="submit" class="btn btn-success" id="bookBtn">✅ Booking Confirm Karein (₹400)</button>
        </form>
      </div>
    </div>

    <div id="cust-sub-bookings" style="display:none;" class="container">
      <div class="card">
        <h3>📦 Meri Bookings Track Karein</h3>
        <label>Apna Mobile Number Daalein:</label>
        <div class="row-inline">
          <input type="tel" id="trackPhoneInput" placeholder="10-digit mobile number" />
          <button type="button" class="btn btn-sm" style="margin-top:0; white-space:nowrap;" onclick="renderCustomerBookings()">🔍 Dekhein</button>
        </div>
        <div id="customerBookingsList"></div>
      </div>
    </div>

    <div id="cust-sub-review" style="display:none;" class="container">
      <div class="card">
        <h3>⭐ Review / Feedback Dein</h3>
        <form onsubmit="submitFeedback(event)">
          <label>Aapka Naam</label>
          <input type="text" id="fbName" placeholder="Naam likhein" required />
          <label>Rating</label>
          <select id="fbRating">
            <option value="5">⭐⭐⭐⭐⭐ (5 - Bahut Accha)</option>
            <option value="4">⭐⭐⭐⭐ (4 - Accha)</option>
            <option value="3">⭐⭐⭐ (3 - Theek)</option>
          </select>
          <label>Aapka Anubhav</label>
          <textarea id="fbComment" rows="2" placeholder="Service kaisi lagi?" required></textarea>
          <button type="submit" class="btn btn-warning">⭐ Feedback Bhejein</button>
        </form>
      </div>
    </div>

    <nav class="bottom-nav" aria-label="Customer Navigation">
      <button type="button" class="bnav-btn active" id="bnav-services" onclick="openCustomerSubTab('services')">
        <span class="bnav-ico">🏠</span>
        <span>Services</span>
      </button>
      <button type="button" class="bnav-btn" id="bnav-book" onclick="openCustomerSubTab('book')">
        <span class="bnav-ico">📅</span>
        <span>Book</span>
      </button>
      <button type="button" class="bnav-btn" id="bnav-bookings" onclick="openCustomerSubTab('bookings')">
        <span class="bnav-ico">📦</span>
        <span>My Booking</span>
      </button>
      <button type="button" class="bnav-btn" id="bnav-review" onclick="openCustomerSubTab('review')">
        <span class="bnav-ico">⭐</span>
        <span>Review</span>
      </button>
    </nav>
  </div>

  <!-- ==================== 2. TECHNICIAN / MISTRI / LEVER PORTAL ==================== -->
  <div id="portal-technician" style="display:none;">
    <div class="container">
      <div id="workerPanel" style="display:none;">
        <!-- Header Card -->
        <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong id="wWelcomeText">Namaste!</strong>
            <div id="wMetaText" style="font-size:11.5px; color:#64748b;"></div>
            <div id="wDocSummaryText" style="font-size:11px; color:#15803d; margin-top:2px;"></div>
            <div style="margin-top:4px;">
              <span class="badge badge-paid" id="wAccessBadge">Gmail + PIN Verified</span>
              <button type="button" class="btn btn-dark btn-sm" id="wEditProfileBtn" style="display:none; margin-top:0; margin-left:4px; padding:2px 8px; font-size:11px;" onclick="toggleWorkerRegistrationForm(true)">✏️ Profile Update</button>
            </div>
          </div>
          <button type="button" class="btn btn-danger btn-sm" style="margin-top:0;" onclick="logoutToLoginPage()">Logout</button>
        </div>

        <!-- STEP 2 AFTER GMAIL + PIN: STAFF REGISTRATION FORM -->
        <div id="workerRegistrationSection" class="card" style="display:none;">
          <h3>📝 Staff Registration Complete Karein</h3>
          <div class="info-box">
            Gmail aur PIN verify ho chuka hai! Apna kaam dekhne ke liye apna <strong>Naam, Mobile, Kaam/Service, Aadhaar, PAN, Bank/UPI aur Photos</strong> bharkar register karein.
          </div>
          <form onsubmit="submitWorkerRegistration(event)">
            <label>Aapka Pura Naam</label>
            <input type="text" id="wRegName" placeholder="Apna naam likhein" required />

            <label>Contact Mobile Number (10-digit)</label>
            <input type="tel" id="wRegPhone" placeholder="10-digit mobile number" maxlength="15" required />

            <label>Aapka Kaam / Service (Sirf Yahi Kaam Dikhega)</label>
            <select id="wRegSubRole">
              <option value="LED TV & Dish TV Technician">LED TV &amp; Dish TV Technician</option>
              <option value="AC & Fridge Technician">AC &amp; Fridge Technician</option>
              <option value="Fan & Appliance Technician">Fan &amp; Appliance Technician</option>
              <option value="Bijli Mistri / Wiring">Bijli Mistri / Wiring</option>
              <option value="Plumber Mistri">Plumber Mistri</option>
              <option value="Tiles Mistri">Tiles Mistri</option>
              <option value="Raj Mistri">Raj Mistri</option>
              <option value="Putty & Painting Mistri">Putty &amp; Painting Mistri</option>
              <option value="Labour (Lever)">Labour (Lever)</option>
            </select>

            <label>Aadhaar Card Number (12-digit)</label>
            <input type="text" id="wRegAadhaar" placeholder="12-digit Aadhaar number" maxlength="16" required />

            <label>PAN Card Number (10-character)</label>
            <input type="text" id="wRegPan" placeholder="ABCDE1234F" maxlength="10" style="text-transform:uppercase;" required />

            <label>Payout Mode (Bank Passbook ya UPI)</label>
            <select id="wRegPayoutMode" onchange="toggleWorkerRegPayoutFields()">
              <option value="Passbook">Bank Passbook (Account No. + IFSC)</option>
              <option value="UPI">UPI ID</option>
            </select>

            <div id="wRegPassbookBox">
              <label>Bank Account Number</label>
              <input type="text" id="wRegBankAcc" placeholder="Bank account number daalein" maxlength="25" />

              <label>IFSC Code</label>
              <input type="text" id="wRegBankIfsc" placeholder="IFSC code daalein" maxlength="15" style="text-transform:uppercase;" />

              <label>Account Holder Ka Naam</label>
              <input type="text" id="wRegBankHolder" placeholder="Passbook ke mutabik naam" />

              <label>Passbook Photo (Optional)</label>
              <input type="file" id="wRegPassbookFile" accept="image/*" capture="environment" onchange="handleStaffRegPhoto('worker', 'passbookPhotoUrl', this)" style="font-size:12px; padding:6px;" />
            </div>

            <div id="wRegUpiBox" style="display:none;">
              <label>UPI ID</label>
              <input type="text" id="wRegUpiId" placeholder="UPI ID daalein" />
            </div>

            <label>Aadhaar Card Photo</label>
            <input type="file" id="wRegAadhaarFile" accept="image/*" capture="environment" onchange="handleStaffRegPhoto('worker', 'aadhaarPhotoUrl', this)" style="font-size:12px; padding:6px;" />

            <label>PAN Card Photo</label>
            <input type="file" id="wRegPanFile" accept="image/*" capture="environment" onchange="handleStaffRegPhoto('worker', 'panPhotoUrl', this)" style="font-size:12px; padding:6px;" />

            <label>Selfie Photo</label>
            <input type="file" id="wRegSelfieFile" accept="image/*" capture="user" onchange="handleStaffRegPhoto('worker', 'selfiePhotoUrl', this)" style="font-size:12px; padding:6px;" />

            <div id="wRegDocsPreview" class="proof-grid"></div>

            <button type="submit" class="btn btn-success" id="wRegSubmitBtn" style="margin-top:10px;">✅ Register Karein &amp; Mera Kaam Dekhein</button>
            <button type="button" class="btn btn-dark" id="wRegCancelBtn" style="display:none; margin-top:6px;" onclick="toggleWorkerRegistrationForm(false)">❌ Cancel</button>
          </form>
        </div>

        <!-- STAFF WORK AREA -->
        <div id="workerActiveWorkArea" style="display:none;">
          <div class="card">
            <h3>🟢 Online Duty Status & Live GPS</h3>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
              <span id="wOnlineStatusBadge" class="badge">Offline</span>
              <button type="button" class="btn btn-success btn-sm" id="toggleOnlineDutyBtn" style="margin-top:0;" onclick="toggleWorkerOnlineDuty()">🟢 Online Aayein</button>
            </div>
            <button type="button" class="btn btn-loc btn-sm" onclick="shareWorkerLocation()">📡 Abhi GPS Update Karein</button>
            <button type="button" class="btn btn-dark btn-sm" id="notifPermBtn" onclick="requestStaffNotificationPermission()">🔔 Alert On Karein</button>
            <div style="margin-top:6px;">
              <span id="gpsStatusLabel" style="font-size:12px; color:#475569;">Not shared yet</span>
              <span id="notifStatusLabel" style="font-size:12px; color:#475569; margin-left:8px;">Alert: Default</span>
            </div>
          </div>

          <div class="card">
            <h3>🆕 Meri Service Ki Nayi Bookings (Live Alert)</h3>
            <div id="branchOpenJobsList"></div>
          </div>

          <div class="card">
            <h3>🛠️ Meri Assign / Accept Ki Gayi Bookings</h3>
            <div id="assignedJobsList"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== 3. BM (BRANCH MANAGER) PORTAL ==================== -->
  <div id="portal-bm" style="display:none;">
    <div class="container">
      <div id="bmPanel" style="display:none;">
        <!-- BM Header Card -->
        <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong id="bmWelcomeText">Namaste BM!</strong>
            <div id="bmMetaText" style="font-size:11.5px; color:#64748b;"></div>
            <div id="bmDocSummaryText" style="font-size:11px; color:#15803d; margin-top:2px;"></div>
            <div style="margin-top:4px;">
              <span class="badge badge-paid">BM Gmail + PIN Active</span>
              <button type="button" class="btn btn-dark btn-sm" id="bmEditProfileBtn" style="display:none; margin-top:0; margin-left:4px; padding:2px 8px; font-size:11px;" onclick="toggleBmRegistrationForm(true)">✏️ Profile Update</button>
            </div>
          </div>
          <button type="button" class="btn btn-danger btn-sm" style="margin-top:0;" onclick="logoutToLoginPage()">Logout</button>
        </div>

        <!-- BM REGISTRATION FORM -->
        <div id="bmRegistrationSection" class="card" style="display:none;">
          <h3>📝 BM Registration Complete Karein</h3>
          <div class="info-box">
            BM Gmail aur PIN verify ho chuka hai! Apni branch ka kaam dekhne ke liye apna <strong>Naam, Mobile, Aadhaar, PAN, Bank/UPI aur Photos</strong> bharkar register karein.
          </div>
          <form onsubmit="submitBmRegistration(event)">
            <label>BM Ka Pura Naam</label>
            <input type="text" id="bmRegName" placeholder="Branch Manager ka naam" required />

            <label>Contact Mobile Number (10-digit)</label>
            <input type="tel" id="bmRegPhone" placeholder="10-digit mobile number" maxlength="15" required />

            <label>Aadhaar Card Number (12-digit)</label>
            <input type="text" id="bmRegAadhaar" placeholder="12-digit Aadhaar number" maxlength="16" required />

            <label>PAN Card Number (10-character)</label>
            <input type="text" id="bmRegPan" placeholder="ABCDE1234F" maxlength="10" style="text-transform:uppercase;" required />

            <label>Payout Mode (Bank Passbook ya UPI)</label>
            <select id="bmRegPayoutMode" onchange="toggleBmRegPayoutFields()">
              <option value="Passbook">Bank Passbook (Account No. + IFSC)</option>
              <option value="UPI">UPI ID</option>
            </select>

            <div id="bmRegPassbookBox">
              <label>Bank Account Number</label>
              <input type="text" id="bmRegBankAcc" placeholder="Bank account number daalein" maxlength="25" />

              <label>IFSC Code</label>
              <input type="text" id="bmRegBankIfsc" placeholder="IFSC code daalein" maxlength="15" style="text-transform:uppercase;" />

              <label>Account Holder Ka Naam</label>
              <input type="text" id="bmRegBankHolder" placeholder="Passbook ke mutabik naam" />

              <label>Passbook Photo (Optional)</label>
              <input type="file" id="bmRegPassbookFile" accept="image/*" capture="environment" onchange="handleStaffRegPhoto('bm', 'passbookPhotoUrl', this)" style="font-size:12px; padding:6px;" />
            </div>

            <div id="bmRegUpiBox" style="display:none;">
              <label>UPI ID</label>
              <input type="text" id="bmRegUpiId" placeholder="UPI ID daalein" />
            </div>

            <label>Aadhaar Card Photo</label>
            <input type="file" id="bmRegAadhaarFile" accept="image/*" capture="environment" onchange="handleStaffRegPhoto('bm', 'aadhaarPhotoUrl', this)" style="font-size:12px; padding:6px;" />

            <label>PAN Card Photo</label>
            <input type="file" id="bmRegPanFile" accept="image/*" capture="environment" onchange="handleStaffRegPhoto('bm', 'panPhotoUrl', this)" style="font-size:12px; padding:6px;" />

            <label>Selfie Photo</label>
            <input type="file" id="bmRegSelfieFile" accept="image/*" capture="user" onchange="handleStaffRegPhoto('bm', 'selfiePhotoUrl', this)" style="font-size:12px; padding:6px;" />

            <div id="bmRegDocsPreview" class="proof-grid"></div>

            <button type="submit" class="btn btn-success" id="bmRegSubmitBtn" style="margin-top:10px;">✅ Register Karein &amp; Branch Kaam Dekhein</button>
            <button type="button" class="btn btn-dark" id="bmRegCancelBtn" style="display:none; margin-top:6px;" onclick="toggleBmRegistrationForm(false)">❌ Cancel</button>
          </form>
        </div>

        <!-- BM ACTIVE WORKSPACE -->
        <div id="bmActiveWorkspace" style="display:none;">
          <div class="card" id="bmBranchStaffPinCard">
            <h3>🔐 Meri Branch Staff PINs</h3>
            <div id="bmBranchStaffPinBox" class="info-box" style="margin-bottom:0;"></div>
          </div>

          <div class="card">
            <h3>📋 Meri Branch Ki Bookings — Order Confirm &amp; Staff Update Karein</h3>
            <div class="filter-row">
              <div>
                <label>Status Filter:</label>
                <select id="bmStatusFilter" onchange="renderBmBookings()">
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Assigned">Assigned</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label>Search Booking:</label>
                <input type="text" id="bmSearchInput" placeholder="ID, Naam, Phone..." oninput="renderBmBookings()" style="margin-bottom:0;" />
              </div>
            </div>

            <div id="bmBookingsList" style="margin-top:10px;"></div>
          </div>

          <div class="card">
            <h3>👷 Meri Branch Ka Staff (Technician / Mistri / Lever)</h3>
            <div id="bmWorkersList"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== 4. OWNER PORTAL ==================== -->
  <div id="portal-owner" style="display:none;">
    <div class="container">
      <div id="dashboardArea" style="display:none;">
        <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong id="dashWelcome">Welcome, Owner!</strong>
            <div id="dashOwnerEmail" style="font-size:11.5px; color:#15803d;"></div>
            <div style="font-size:12px; color:#64748b;">All 4 Branches Live Control • WhatsApp: 9693654168</div>
          </div>
          <button type="button" class="btn btn-danger btn-sm" style="margin-top:0;" onclick="logoutToLoginPage()">Logout</button>
        </div>

        <div id="ownerSyncStatusBox" class="info-box">⏳ Live bookings sync ho rahi hain...</div>

        <div class="stats-grid">
          <div class="stat-box"><div class="stat-num" id="statTotalOrders">0</div><div class="stat-label">Total Bookings</div></div>
          <div class="stat-box"><div class="stat-num" id="statPaidOrders">0</div><div class="stat-label">Verified UPI</div></div>
          <div class="stat-box"><div class="stat-num" id="statCompleted">0</div><div class="stat-label">Completed</div></div>
          <div class="stat-box"><div class="stat-num" id="statOnlineWorkers">0</div><div class="stat-label">Online Staff</div></div>
        </div>

        <div class="card">
          <h3>💰 Revenue & UPI Collection</h3>
          <div class="stats-grid" style="margin-bottom:0;">
            <div class="stat-box green"><div class="stat-num" id="statVerifiedRevenue">₹0</div><div class="stat-label">Verified Collection</div></div>
            <div class="stat-box amber"><div class="stat-num" id="statPendingRevenue">₹0</div><div class="stat-label">Pending / Unverified</div></div>
          </div>
        </div>

        <div class="card">
          <h3>👔 Registered BM List &amp; Documents</h3>
          <div id="ownerBmList"></div>
        </div>

        <div class="card">
          <h3>🟢 Online Technician / Mistri / Lever (Seedha Order / Book Karein)</h3>
          <div id="onlineWorkersList"></div>
        </div>

        <div class="card">
          <h3>👷 Staff Directory, Documents (Aadhaar/PAN/Selfie/Passbook/UPI) &amp; Live GPS</h3>
          <div id="workersDirectoryList"></div>
        </div>

        <div class="card">
          <h3>📋 All Bookings & UPI Verification</h3>
          <div class="filter-row">
            <div>
              <label>Branch Filter:</label>
              <select id="dashBranchFilter" onchange="renderBookings()">
                <option value="All">All 4 Branches</option>
                <option value="Khagaria Main Branch">1. Khagaria (Main Branch)</option>
                <option value="Maheshkhunt Branch">2. Maheshkhunt Branch</option>
                <option value="Beldaur Branch">3. Beldaur Branch</option>
                <option value="Alamnagar - Khurhan Branch">4. Alamnagar - Khurhan Branch</option>
              </select>
            </div>
            <div>
              <label>Status Filter:</label>
              <select id="dashStatusFilter" onchange="renderBookings()">
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Assigned">Assigned</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <label>Search (ID, Customer, Phone, Service):</label>
          <input type="text" id="bookingSearchInput" placeholder="Jaise: #101, 9693..., Plumber" oninput="renderBookings()" />

          <div id="ordersList"></div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- JOB COMPLETION MODAL -->
<div id="jobReportModal" class="modal-backdrop">
  <div class="bill-sheet" onclick="event.stopPropagation()">
    <div class="bill-header">
      <h3 style="color:#1e3a8a;">🧾 Kaam Photo, Samaan Photo, Bill &amp; Signature</h3>
      <div id="jobReportMeta" style="font-size:11.5px; color:#475569;"></div>
    </div>
    <form onsubmit="submitJobCompletionReport(event)">
      <label>1. Kaam Ki Photo (Completed Work — Zaroori)</label>
      <input type="file" id="jrWorkPhotoInput" accept="image/*" capture="environment" onchange="handleJobReportPhoto('afterPhoto', this)" style="font-size:12px; padding:6px;" />
      <div id="jrWorkPhotoPreview" style="margin-bottom:10px;"></div>

      <label>2. Naye Samaan Ki Photo (Agar Koi Naya Samaan Laga Ho)</label>
      <input type="file" id="jrPartPhotoInput" accept="image/*" capture="environment" onchange="handleJobReportPhoto('partPhoto', this)" style="font-size:12px; padding:6px;" />
      <div id="jrPartPhotoPreview" style="margin-bottom:10px;"></div>

      <label>Naye Samaan Ka Naam / Details (Optional)</label>
      <input type="text" id="jrPartDetails" placeholder="Jaise: Tap, Pipe, Valve, Capacitor" />

      <label>Visiting / Service Charge (₹)</label>
      <input type="number" id="jrVisitingFee" value="400" min="0" oninput="recalcJobReportTotal()" required />

      <label>Naye Samaan Ka Charge (₹) — Agar saman na laga ho to 0 rakhein</label>
      <input type="number" id="jrPartAmount" value="0" min="0" oninput="recalcJobReportTotal()" required />

      <div class="info-box" style="margin-bottom:10px;">
        <strong>Total Bill Amount:</strong> <span id="jrTotalBillText" style="font-size:15px; font-weight:700; color:#15803d;">₹400</span>
      </div>

      <label>3. Bill Pad Par Customer Ka Signature (Zaroori)</label>
      <div class="sig-box">
        <canvas id="customerSigCanvas" class="sig-canvas"></canvas>
      </div>
      <div style="margin-bottom:10px;">
        <button type="button" class="btn btn-dark btn-sm" style="margin-top:0;" onclick="clearCustomerSignaturePad()">🧹 Signature Saaf Karein</button>
      </div>

      <div style="margin-top:8px; display:flex; gap:8px;">
        <button type="submit" class="btn btn-success btn-sm" id="jrSubmitBtn" style="flex:1;">📲 Save &amp; WhatsApp Par Bhejein</button>
        <button type="button" class="btn btn-danger btn-sm" style="flex:1;" onclick="closeJobReportModal()">❌ Cancel</button>
      </div>
    </form>
  </div>
</div>

<!-- DIRECT ORDER / BOOK ONLINE STAFF MODAL -->
<div id="directOrderModal" class="modal-backdrop">
  <div class="bill-sheet" onclick="event.stopPropagation()">
    <div class="bill-header">
      <h3 style="color:#1e3a8a;">📦 Staff Ko Direct Order / Book Karein</h3>
      <div id="directOrderWorkerMeta" style="font-size:11.5px; color:#15803d; font-weight:600;"></div>
    </div>
    <form onsubmit="submitOwnerDirectOrder(event)">
      <label>Customer Ka Naam</label>
      <input type="text" id="doCustName" placeholder="Customer naam likhein" required />

      <label>Customer Mobile (10-digit)</label>
      <input type="tel" id="doCustPhone" placeholder="10-digit mobile number" maxlength="15" required />

      <label>Branch</label>
      <select id="doBranch">
        <option value="Khagaria Main Branch">1. Khagaria (Main Branch)</option>
        <option value="Maheshkhunt Branch">2. Maheshkhunt Branch</option>
        <option value="Beldaur Branch">3. Beldaur Branch</option>
        <option value="Alamnagar - Khurhan Branch">4. Alamnagar - Khurhan Branch</option>
      </select>

      <label>Service / Kaam</label>
      <select id="doService">
        <option value="Fridge & Freezer Repair">Fridge & Freezer Repair</option>
        <option value="AC Repair & Service">AC Repair & Service</option>
        <option value="Cooler Repair">Cooler Repair</option>
        <option value="LED TV Repair & Installation">LED TV Repair & Installation</option>
        <option value="Washing Machine Repair">Washing Machine Repair</option>
        <option value="Inverter & Battery Repair">Inverter & Battery Repair</option>
        <option value="Printer Repair">Printer Repair</option>
        <option value="Bijli ka Kaam">Bijli ka Kaam</option>
        <option value="Bijli Wiring">Bijli Wiring</option>
        <option value="Motor & Pump Repair">Motor & Pump Repair</option>
        <option value="Plumber ka Kaam">Plumber ka Kaam</option>
        <option value="Raj Mistri">Raj Mistri</option>
        <option value="Putty & Painting Work">Putty & Painting Work</option>
        <option value="Dish TV Repair & Installation">Dish TV Repair & Installation</option>
        <option value="Tiles Mistri">Tiles Mistri</option>
      </select>

      <label>Pura Address</label>
      <input type="text" id="doAddress" placeholder="Gaon / Mohalla, Post, Thana" required />

      <label>Date</label>
      <input type="date" id="doDate" required />

      <label>Charge / Fee (₹)</label>
      <input type="number" id="doAmount" value="400" min="50" required />

      <div style="margin-top:8px; display:flex; gap:8px;">
        <button type="submit" class="btn btn-success btn-sm" style="flex:1;">✅ Book &amp; Order Bhejein</button>
        <button type="button" class="btn btn-danger btn-sm" style="flex:1;" onclick="closeDirectOrderModal()">❌ Cancel</button>
      </div>
    </form>
  </div>
</div>

<!-- DIGITAL BILL MODAL -->
<div id="billModal" class="modal-backdrop">
  <div class="bill-sheet" onclick="event.stopPropagation()">
    <div class="bill-header">
      <h3 style="color:#1e3a8a;">🧾 Apna Technical Services</h3>
      <div style="font-size:11px; color:#475569;">Official Service Receipt | WhatsApp: 9693654168</div>
    </div>
    <div id="billContent"></div>
    <div id="billWhatsappBtnWrap" style="margin-top:10px;"></div>
    <div style="margin-top:10px; display:flex; gap:8px;">
      <button type="button" class="btn btn-success btn-sm" style="flex:1;" onclick="window.print()">🖨️ Print / Save PDF</button>
      <button type="button" class="btn btn-danger btn-sm" style="flex:1;" onclick="closeBillModal()">❌ Band Karein</button>
    </div>
  </div>
</div>

<!-- ASSIGN MODAL -->
<div id="assignModal" class="modal-backdrop">
  <div class="bill-sheet" onclick="event.stopPropagation()">
    <div class="bill-header">
      <h3 style="color:#1e3a8a;">👷 Technician / Mistri / Lever Assign & Update</h3>
      <div id="assignBookingMeta" style="font-size:11.5px; color:#475569;"></div>
    </div>
    <label>Technician / Mistri / Lever Select Karein:</label>
    <select id="assignWorkerSelect"></select>
    <div style="margin-top:8px; display:flex; gap:8px;">
      <button type="button" class="btn btn-success btn-sm" style="flex:1;" onclick="confirmAssignWorker()">✅ Assign / Update Karein</button>
      <button type="button" class="btn btn-danger btn-sm" style="flex:1;" onclick="closeAssignModal()">❌ Cancel</button>
    </div>
  </div>
</div>

<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, onSnapshot, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getStorage, ref, uploadString, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJYk1Erwez8NqNz3CzHXHZRHkQtZ-iOG8",
  authDomain: "ats-1-5bf41.firebaseapp.com",
  projectId: "ats-1-5bf41",
  storageBucket: "ats-1-5bf41.firebasestorage.app",
  messagingSenderId: "799588192664",
  appId: "1:799588192664:android:85fa9b30bbab6095d5dbed"
};

const BRANCH_CODES = {
  "Khagaria Main Branch": "KGG",
  "Maheshkhunt Branch": "MHT",
  "Beldaur Branch": "BDR",
  "Alamnagar - Khurhan Branch": "ALM"
};

const PINS = {
  owner: "manishRM@3344",
  bm: "ATS@3344",
  technicianBase: "ATS@7788",
  mistriLeverBase: "ATS@8899"
};

function getBranchStaffPins(branchName) {
  const code = BRANCH_CODES[branchName] || "KGG";
  return {
    code,
    technicianPin: `${code}-${PINS.technicianBase}`,
    mistriLeverPin: `${code}-${PINS.mistriLeverBase}`
  };
}

const WHATSAPP_BUSINESS_LINK = "https://wa.me/message/6ZACIQSTRIXWK1";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// ---------------- GMAIL / GOOGLE SIGN-IN + POST-LOGIN PIN ----------------
let gmailPendingAuth = null;

function explainGoogleAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/operation-not-allowed") return "Firebase Console > Authentication > Sign-in method me Google enable karein.";
  if (code === "auth/unauthorized-domain") return "Is website domain ko Firebase Console > Authorized domains me add karein.";
  if (code === "auth/popup-blocked") return "Popup block ho gaya hai, redirect se Gmail login khul raha hai...";
  return err?.message || "Gmail login error";
}

function resetPostGmailPinSteps() {
  gmailPendingAuth = null;
  const wBox = document.getElementById("workerPostGmailPinBox");
  const bmBox = document.getElementById("bmPostGmailPinBox");
  const ownBox = document.getElementById("ownerPostGmailPinBox");
  if (wBox) wBox.style.display = "none";
  if (bmBox) bmBox.style.display = "none";
  if (ownBox) ownBox.style.display = "none";
  if (document.getElementById("wAccessPinInput")) document.getElementById("wAccessPinInput").value = "";
  if (document.getElementById("bmAccessPinInput")) document.getElementById("bmAccessPinInput").value = "";
  if (document.getElementById("ownerAccessPinInput")) document.getElementById("ownerAccessPinInput").value = "";
}

async function handleGmailLoginSuccess(user, role) {
  if (!user) return;
  sessionStorage.removeItem("ats_gmail_role");
  const email = user.email || "";
  const displayName = user.displayName || (email ? email.split("@")[0] : "");

  if (role === "customer") {
    const custName = displayName || "Customer";
    currentCustomer = {
      name: custName,
      phone: "",
      email,
      uid: user.uid,
      authProvider: "Gmail"
    };
    document.getElementById("custName").value = custName;
    document.getElementById("fbName").value = custName;
    await switchPortal("customer");
    openCustomerSubTab("book");
    return;
  }

  gmailPendingAuth = { role, email, displayName, uid: user.uid };
  selectLoginRole(role);

  if (role === "technician") {
    document.getElementById("workerGmailSignedInfo").innerText = `✅ Gmail Verified: ${email} — Ab apna PIN daalein`;
    document.getElementById("workerPostGmailPinBox").style.display = "block";
    document.getElementById("wAccessPinInput").focus();
  } else if (role === "bm") {
    document.getElementById("bmGmailSignedInfo").innerText = `✅ Gmail Verified: ${email} — Ab BM PIN daalein`;
    document.getElementById("bmPostGmailPinBox").style.display = "block";
    document.getElementById("bmAccessPinInput").focus();
  } else if (role === "owner") {
    document.getElementById("ownerGmailSignedInfo").innerText = `✅ Gmail Verified: ${email} — Ab Owner PIN daalein`;
    if (displayName) document.getElementById("ownerPinName").value = displayName;
    document.getElementById("ownerPostGmailPinBox").style.display = "block";
    document.getElementById("ownerAccessPinInput").focus();
  }
}

window.loginWithGoogleForRole = async function(role) {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  const btnMap = {
    customer: "custGoogleLoginBtn",
    technician: "workerGoogleLoginBtn",
    bm: "bmGoogleLoginBtn",
    owner: "ownerGoogleLoginBtn"
  };
  const btn = document.getElementById(btnMap[role]);
  if (btn) btn.disabled = true;

  try {
    sessionStorage.setItem("ats_gmail_role", role);
    const result = await signInWithPopup(auth, provider);
    await handleGmailLoginSuccess(result.user, role);
  } catch (err) {
    if (err?.code === "auth/popup-blocked" || err?.code === "auth/cancelled-popup-request") {
      try {
        await signInWithRedirect(auth, provider);
        return;
      } catch (redirErr) {
        alert("❌ Gmail Login Error: " + explainGoogleAuthError(redirErr));
      }
    } else if (err?.code !== "auth/popup-closed-by-user") {
      alert("❌ Gmail Login Error: " + explainGoogleAuthError(err));
    }
  } finally {
    if (btn) btn.disabled = false;
  }
};

getRedirectResult(auth)
  .then(async (result) => {
    if (result && result.user) {
      const role = sessionStorage.getItem("ats_gmail_role") || "customer";
      await handleGmailLoginSuccess(result.user, role);
    }
  })
  .catch(() => {});

const DEFAULT_VISITING_FEE = 400;
const MAX_RADIUS_KM = 25;
const ONLINE_STALE_MS = 30 * 60 * 1000;
const AUTO_GPS_INTERVAL_MS = 60 * 1000;

const SERVICE_CATALOG = [
  { name: "Fridge & Freezer Repair", priceText: "₹400+", icon: "❄️", category: "Appliances & TV" },
  { name: "AC Repair & Service", priceText: "₹400+", icon: "🌬️", category: "Appliances & TV" },
  { name: "Cooler Repair", priceText: "₹400+", icon: "🌀", category: "Appliances & TV" },
  { name: "LED TV Repair & Installation", label: "LED TV Repair", priceText: "₹400+", icon: "📺", category: "Appliances & TV" },
  { name: "Washing Machine Repair", priceText: "₹400+", icon: "🧺", category: "Appliances & TV" },
  { name: "Inverter & Battery Repair", priceText: "₹400+", icon: "🔋", category: "Bijli & Motor" },
  { name: "Printer Repair", priceText: "₹400+", icon: "🖨️", category: "Appliances & TV" },
  { name: "Bijli ka Kaam", priceText: "₹400+", icon: "⚡", category: "Bijli & Motor" },
  { name: "Bijli Wiring", priceText: "₹400+", icon: "🔌", category: "Bijli & Motor" },
  { name: "Motor & Pump Repair", priceText: "₹400+", icon: "⚙️", category: "Bijli & Motor" },
  { name: "Plumber ka Kaam", priceText: "", icon: "🚰", category: "Mistri" },
  { name: "Raj Mistri", priceText: "₹600/day", icon: "🧱", category: "Mistri" },
  { name: "Putty & Painting Work", priceText: "₹400+", icon: "🖌️", category: "Mistri" },
  { name: "Dish TV Repair & Installation", priceText: "₹400+", icon: "📡", category: "Appliances & TV" },
  { name: "Tiles Mistri", priceText: "₹600/day", icon: "⬜", category: "Mistri" }
];

const BRANCH_COORDS = {
  "Khagaria Main Branch": { lat: 25.5026, lng: 86.4767 },
  "Maheshkhunt Branch": { lat: 25.4320, lng: 86.4040 },
  "Beldaur Branch": { lat: 25.4950, lng: 86.7250 },
  "Alamnagar - Khurhan Branch": { lat: 25.5550, lng: 86.9350 }
};

const SUBROLE_TO_SERVICES = {
  "LED TV & Dish TV Technician": ["LED TV Repair & Installation", "Dish TV Repair & Installation"],
  "AC & Fridge Technician": ["AC Repair & Service", "Fridge & Freezer Repair"],
  "Fan & Appliance Technician": ["Cooler Repair", "Washing Machine Repair", "Inverter & Battery Repair", "Printer Repair"],
  "Bijli Mistri / Wiring": ["Bijli ka Kaam", "Bijli Wiring", "Motor & Pump Repair"],
  "Plumber Mistri": ["Plumber ka Kaam"],
  "Tiles Mistri": ["Tiles Mistri"],
  "Raj Mistri": ["Raj Mistri"],
  "Putty & Painting Mistri": ["Putty & Painting Work"],
  "Labour (Lever)": ["Raj Mistri", "Tiles Mistri", "Putty & Painting Work", "Plumber ka Kaam", "Bijli ka Kaam"]
};

function doesBookingMatchWorkerService(booking, worker) {
  if (!worker) return false;
  const isMine = worker.phone && normalizePhone10(booking.assignedWorkerPhone) === normalizePhone10(worker.phone);
  if (isMine) return true;
  const allowedServices = SUBROLE_TO_SERVICES[worker.subRole];
  if (!allowedServices || !allowedServices.length) return true;
  return allowedServices.includes(booking.service);
}

let currentPortal = "login";
let selectedLoginRole = "customer";
let currentCustomer = null;
let currentCustomerSubTab = "book";
let selectedServiceCategory = "All";

let currentOwner = null;
let activeWorker = null;
let activeBm = null;
let isEditingWorkerRegistration = false;
let isEditingBmRegistration = false;

let bookings = [];
let customerTrackedBookings = [];
let workerLocations = {};
let workerProfiles = {};
let bmProfiles = {};
let unsubListeners = [];
let bookingsUnsub = null;
let autoGpsTimer = null;
let seenAssignedKeys = new Set();
let assignedListenerReady = false;

let workerRegDocs = { aadhaarPhotoUrl: "", panPhotoUrl: "", selfiePhotoUrl: "", passbookPhotoUrl: "" };
let bmRegDocs = { aadhaarPhotoUrl: "", panPhotoUrl: "", selfiePhotoUrl: "", passbookPhotoUrl: "" };
let jobReportDraft = { docId: null, afterPhoto: "", partPhoto: "", hasSignature: false };
let coordsObj = null;
let calculatedDistKm = null;
let activeAssignBookingId = null;
let activeDirectOrderWorkerPhone = null;

function getLocalTodayString() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function normalizePhone10(p) {
  return (p || "").replace(/\D/g, "").slice(-10);
}
function normalizeAadhaar12(val) {
  return (val || "").replace(/\D/g, "").slice(0, 12);
}
function normalizePan10(val) {
  return (val || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 10);
}
function makeProfileDocKey(email, phone10) {
  const cleanEmail = (email || "").trim().toLowerCase().replace(/[^a-z0-9._-]/g, "_");
  if (cleanEmail) return cleanEmail;
  return normalizePhone10(phone10) || ("user_" + Date.now());
}
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function getBookingAmount(b) {
  const amt = Number(b.finalAmount);
  return Number.isFinite(amt) && amt > 0 ? amt : DEFAULT_VISITING_FEE;
}
function getCreatedAtMs(b) {
  if (typeof b.createdAt === "number") return b.createdAt;
  if (b.createdAt && typeof b.createdAt.toMillis === "function") return b.createdAt.toMillis();
  return 0;
}
function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = d => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
}

function isWorkerRegistered(worker) {
  return Boolean(
    worker &&
    worker.isRegistered === true &&
    worker.name &&
    worker.subRole &&
    worker.aadhaarNumber &&
    worker.panNumber
  );
}

function isBmRegistered(bm) {
  return Boolean(
    bm &&
    bm.isRegistered === true &&
    bm.name &&
    bm.aadhaarNumber &&
    bm.panNumber
  );
}

function buildWhatsappAlertLink() {
  return WHATSAPP_BUSINESS_LINK;
}

function buildOwnerWhatsappUrl(booking) {
  return WHATSAPP_BUSINESS_LINK;
}

function buildStaffAssignWhatsappUrl(booking, workerPhone) {
  const cleanPhone = normalizePhone10(workerPhone || booking.assignedWorkerPhone || "");
  if (!cleanPhone) return WHATSAPP_BUSINESS_LINK;
  const lines = [
    `*ATS Nayi Booking Alert*`,
    `Booking ID: #${booking.id || booking.docId || ""}`,
    `Service: ${booking.service || "N/A"}`,
    `Branch: ${booking.branch || "N/A"}`,
    `Date: ${booking.date || "N/A"}`,
    `Customer: ${booking.customerName || "N/A"} (${booking.customerPhone || ""})`,
    `Address: ${booking.address || "N/A"}`,
    `Bill: ₹${getBookingAmount(booking)}`
  ];
  return `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function updateOwnerSyncStatus(text, isError = false) {
  const box = document.getElementById("ownerSyncStatusBox");
  if (!box) return;
  box.style.background = isError ? "#fef2f2" : "#eff6ff";
  box.style.borderColor = isError ? "#fca5a5" : "#bfdbfe";
  box.style.color = isError ? "#991b1b" : "#1e3a8a";
  box.innerText = text;
}

function updateNotifStatusLabel() {
  const el = document.getElementById("notifStatusLabel");
  if (!el || !("Notification" in window)) return;
  if (Notification.permission === "granted") {
    el.style.color = "#15803d";
    el.innerText = "Alert: 🔔 On";
  } else if (Notification.permission === "denied") {
    el.style.color = "#dc2626";
    el.innerText = "Alert: Blocked";
  } else {
    el.style.color = "#475569";
    el.innerText = "Alert: Off";
  }
}

window.requestStaffNotificationPermission = async function() {
  if (!("Notification" in window)) {
    return alert("⚠️ Is browser mein notification support nahi hai.");
  }
  try {
    const perm = await Notification.requestPermission();
    updateNotifStatusLabel();
    if (perm === "granted") {
      new Notification("ATS Booking Alert On", {
        body: "Ab aapko nayi booking assign hote hi alert milega."
      });
    } else {
      alert("⚠️ Notification permission allow karein taaki naye job ka alert mile.");
    }
  } catch (_) {}
};

function notifyStaffNewBooking(booking) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    new Notification(`Nayi Booking #${booking.id || ""}`, {
      body: `${booking.service || "Service"} • ${booking.customerName || ""} • ${booking.address || ""}`
    });
  } catch (_) {}
}

function compressImageFile(file, maxWidth = 800, quality = 0.65) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) return reject(new Error("Kripya valid image file chunein."));
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedBase64 = canvas.toDataURL("image/jpeg", quality);
        if (compressedBase64.length > 1400000) return reject(new Error("Photo size bahut bada hai."));
        resolve(compressedBase64);
      };
      img.onerror = () => reject(new Error("Image load nahi ho saki."));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error("File read error."));
    reader.readAsDataURL(file);
  });
}

async function uploadImageToStorage(folder, key, fieldName, dataUrl) {
  if (!dataUrl || !dataUrl.startsWith("data:")) return dataUrl || "";
  const path = `${folder}/${key}/${fieldName}_${Date.now()}.jpg`;
  const storageRef = ref(storage, path);
  await uploadString(storageRef, dataUrl, "data_url");
  return await getDownloadURL(storageRef);
}

async function ensureAnonAuth() {
  if (auth.currentUser) return auth.currentUser;
  try {
    const cred = await signInAnonymously(auth);
    return cred.user;
  } catch (_) {
    return null;
  }
}

// ---------------- LOGIN PAGE & ROLE ISOLATION ----------------
window.selectLoginRole = function(role) {
  selectedLoginRole = role;
  ["customer", "technician", "bm", "owner"].forEach(r => {
    const btn = document.getElementById("pick-" + r);
    const form = document.getElementById("loginForm-" + r);
    if (btn) btn.classList.toggle("active", r === role);
    if (form) form.style.display = r === role ? "block" : "none";
  });
};

window.logoutToLoginPage = async function() {
  stopAutoGpsLoop();
  currentCustomer = null;
  activeWorker = null;
  activeBm = null;
  currentOwner = null;
  isEditingWorkerRegistration = false;
  isEditingBmRegistration = false;
  currentCustomerSubTab = "book";
  resetPostGmailPinSteps();
  seenAssignedKeys = new Set();
  assignedListenerReady = false;
  detachBookingsListener();
  try { await signOut(auth); } catch (_) {}
  await switchPortal("login");
};

window.handleAppbarHome = async function() {
  if (currentPortal === "customer" && currentCustomer) {
    openCustomerSubTab("book");
  } else {
    await switchPortal(currentPortal);
  }
};

function hideAllPortalsCompletely() {
  ["login", "customer", "technician", "bm", "owner"].forEach(p => {
    const el = document.getElementById("portal-" + p);
    if (el) el.style.display = "none";
  });
  const workerPanel = document.getElementById("workerPanel");
  if (workerPanel) workerPanel.style.display = "none";
  const bmPanel = document.getElementById("bmPanel");
  if (bmPanel) bmPanel.style.display = "none";
  const dashArea = document.getElementById("dashboardArea");
  if (dashArea) dashArea.style.display = "none";
}

window.switchPortal = async function(portalName) {
  const allowed =
    portalName === "login" ||
    (portalName === "customer" && Boolean(currentCustomer)) ||
    (portalName === "technician" && Boolean(activeWorker)) ||
    (portalName === "bm" && Boolean(activeBm)) ||
    (portalName === "owner" && Boolean(currentOwner));

  const target = allowed ? portalName : "login";
  currentPortal = target;

  hideAllPortalsCompletely();
  const activeEl = document.getElementById("portal-" + target);
  if (activeEl) activeEl.style.display = "block";

  const logoutBtn = document.getElementById("topLogoutBtn");
  if (logoutBtn) logoutBtn.style.display = target === "login" ? "none" : "inline-block";

  const labelMap = {
    login: "Gmail Login",
    customer: "Customer Booking",
    technician: "Tech / Mistri / Lever",
    bm: "BM",
    owner: "Owner"
  };
  document.getElementById("headerModeBadge").innerText = labelMap[target] || "ATS";

  if (target !== "login") {
    await ensureAnonAuth();
  }

  syncBookingsListenerScope();
  if (target === "customer") {
    document.getElementById("custWelcomeTitle").innerText = `Namaste, ${currentCustomer.name}!`;
    document.getElementById("custWelcomeMeta").innerText = `${currentCustomer.email ? `✉️ ${currentCustomer.email}` : "Gmail Account"} • Sirf Booking Option`;
    openCustomerSubTab(currentCustomerSubTab || "book");
  }
  if (target === "technician") syncWorkerUI();
  if (target === "bm") syncBmUI();
  if (target === "owner") syncOwnerUI();
};

window.openCustomerSubTab = function(subTab) {
  if (!currentCustomer) return switchPortal("login");
  currentCustomerSubTab = subTab;
  const map = {
    services: "cust-sub-services",
    book: "cust-sub-book",
    bookings: "cust-sub-bookings",
    review: "cust-sub-review"
  };
  Object.entries(map).forEach(([key, id]) => {
    document.getElementById(id).style.display = key === subTab ? "block" : "none";
    const navBtn = document.getElementById("bnav-" + key);
    if (navBtn) navBtn.classList.toggle("active", key === subTab);
  });
  if (subTab === "services") renderServiceTiles();
  if (subTab === "bookings") renderCustomerBookings();
};

window.filterServiceCategory = function(cat, btnEl) {
  selectedServiceCategory = cat;
  document.querySelectorAll("#serviceChipBar .chip-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderServiceTiles();
};

function renderServiceTiles() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;
  const items = selectedServiceCategory === "All"
    ? SERVICE_CATALOG
    : SERVICE_CATALOG.filter(s => s.category === selectedServiceCategory);

  grid.innerHTML = items.map(item => {
    const title = item.label || item.name;
    const safeService = escapeHtml(item.name);
    const priceHtml = item.priceText ? `<div class="service-price">${escapeHtml(item.priceText)}</div>` : "";
    return `
      <div class="service-tile" onclick="selectServiceAndBook('${safeService}')">
        <div class="service-icon">${item.icon}</div>
        <div class="service-name">${escapeHtml(title)}</div>
        ${priceHtml}
      </div>
    `;
  }).join("");
}

window.selectServiceAndBook = function(serviceName) {
  const sel = document.getElementById("custService");
  if (sel) {
    if (![...sel.options].some(o => o.value === serviceName)) {
      const opt = document.createElement("option");
      opt.value = serviceName;
      opt.textContent = serviceName;
      sel.appendChild(opt);
    }
    sel.value = serviceName;
  }
  openCustomerSubTab("book");
};

// ---------------- CUSTOMER ACTIONS ----------------
window.toggleTxnField = function() {
  const mode = document.getElementById("custPaymentMode").value;
  document.getElementById("txnBox").style.display = mode === "UPI" ? "block" : "none";
};

window.updateDistancePreview = function() {
  const el = document.getElementById("distInfoText");
  if (!coordsObj) {
    calculatedDistKm = null;
    el.innerText = "Approximate Distance: — KM";
    return;
  }
  const branch = document.getElementById("custBranch").value;
  const bCoord = BRANCH_COORDS[branch];
  if (!bCoord) return;
  calculatedDistKm = haversineKm(coordsObj.lat, coordsObj.lng, bCoord.lat, bCoord.lng);
  const within = calculatedDistKm <= MAX_RADIUS_KM;
  el.style.color = within ? "#15803d" : "#dc2626";
  el.innerText = `Distance from ${branch}: ${calculatedDistKm} KM (${within ? "Service Available" : "25 KM limit se bahar"})`;
};

window.captureCustomerLocation = function() {
  if (!navigator.geolocation) return alert("⚠️ Aapka browser GPS support nahi karta.");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      coordsObj = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      document.getElementById("custCoords").value = `${coordsObj.lat.toFixed(5)}, ${coordsObj.lng.toFixed(5)}`;
      updateDistancePreview();
    },
    () => alert("⚠️ GPS location allow karein ya address sahi likhein.")
  );
};

window.submitBooking = async function(e) {
  e.preventDefault();
  if (!currentCustomer) return switchPortal("login");
  const name = document.getElementById("custName").value.trim();
  const phone10 = normalizePhone10(document.getElementById("custPhone").value);
  const branch = document.getElementById("custBranch").value;
  const service = document.getElementById("custService").value;
  const address = document.getElementById("custAddress").value.trim();
  const date = document.getElementById("custDate").value;
  const paymentMode = document.getElementById("custPaymentMode").value;
  const txnId = paymentMode === "UPI"
    ? (document.getElementById("custTxnId").value.trim() || "UPI-PENDING")
    : "CASH-ON-VISIT";

  if (phone10.length !== 10) return alert("⚠️ Sahi 10-digit mobile number daalein.");
  if (calculatedDistKm !== null && calculatedDistKm > MAX_RADIUS_KM) {
    return alert(`⚠️ Yeh location ${branch} se ${calculatedDistKm} KM door hai. Hamari service ${MAX_RADIUS_KM} KM tak hai.`);
  }

  const btn = document.getElementById("bookBtn");
  btn.disabled = true;
  btn.innerText = "⏳ Booking save ho rahi hai...";

  try {
    const sessionUser = await ensureAnonAuth();
    const bookingId = "ATS" + Date.now().toString().slice(-6);
    const newBooking = {
      id: bookingId,
      docId: bookingId,
      customerUid: sessionUser?.uid || "",
      customerEmail: currentCustomer?.email || "",
      customerName: name,
      customerPhone: phone10,
      branch,
      service,
      address,
      date,
      distKm: calculatedDistKm ?? 5,
      lat: coordsObj?.lat ?? null,
      lng: coordsObj?.lng ?? null,
      paymentMode,
      txnId,
      upiVerified: false,
      status: "Pending",
      visitingFee: DEFAULT_VISITING_FEE,
      partAmount: 0,
      partDetails: "",
      finalAmount: DEFAULT_VISITING_FEE,
      assignedWorkerName: "",
      assignedWorkerPhone: "",
      createdAt: Date.now()
    };
    await setDoc(doc(db, "bookings", bookingId), newBooking);
    customerTrackedBookings = [newBooking, ...customerTrackedBookings.filter(x => x.id !== bookingId)];
    document.getElementById("trackPhoneInput").value = phone10;
    document.getElementById("bookingForm").reset();
    if (currentCustomer) {
      document.getElementById("custName").value = currentCustomer.name;
    }
    document.getElementById("custDate").value = getLocalTodayString();
    coordsObj = null;
    calculatedDistKm = null;
    updateDistancePreview();

    const waBanner = document.getElementById("lastBookingWaBanner");
    if (waBanner) {
      waBanner.style.display = "block";
      waBanner.innerHTML = `
        <strong>✅ Booking #${escapeHtml(bookingId)} Confirm!</strong><br/>
        WhatsApp Alert ke liye niche button dabayein:<br/>
        <a href="${escapeHtml(buildWhatsappAlertLink())}" target="_blank" rel="noopener" class="btn btn-success btn-sm" style="margin-top:8px;">📲 WhatsApp Alert Kholein</a>
      `;
    }
    alert(`✅ Booking Confirm! ID: #${bookingId}\nWhatsApp Alert Link: ${WHATSAPP_BUSINESS_LINK}`);
  } catch (err) {
    alert("❌ Booking Error: " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "✅ Booking Confirm Karein (₹400)";
  }
};

async function fetchCustomerBookingsByPhone(phone10) {
  try {
    await ensureAnonAuth();
    const snap = await getDocs(query(collection(db, "bookings"), where("customerPhone", "==", phone10)));
    customerTrackedBookings = snap.docs
      .map(d => ({ docId: d.id, ...d.data() }))
      .sort((a, b) => getCreatedAtMs(b) - getCreatedAtMs(a));
  } catch (_) {}
}

window.renderCustomerBookings = async function() {
  if (!currentCustomer) return;
  const phone10 = normalizePhone10(document.getElementById("trackPhoneInput").value);
  const listEl = document.getElementById("customerBookingsList");
  if (!listEl) return;
  if (phone10.length !== 10) {
    listEl.innerHTML = `<p style="font-size:12px; color:#64748b;">10-digit mobile number daalkar apni bookings dekhein.</p>`;
    return;
  }

  await fetchCustomerBookingsByPhone(phone10);
  const sourceList = customerTrackedBookings.filter(b => normalizePhone10(b.customerPhone) === phone10);

  if (!sourceList.length) {
    listEl.innerHTML = `<p style="font-size:12px; color:#64748b;">Is number par koi booking nahi mili.</p>`;
    return;
  }

  listEl.innerHTML = sourceList.map(b => {
    const payBadge = b.upiVerified
      ? `<span class="badge badge-paid">UPI Verified</span>`
      : `<span class="badge badge-pending">${escapeHtml(b.paymentMode || "Pending")}</span>`;
    return `
      <div class="order-item">
        <div style="display:flex; justify-content:space-between;">
          <strong>#${escapeHtml(b.id)} - ${escapeHtml(b.service)}</strong>
          <span class="badge">${escapeHtml(b.status || "Pending")}</span>
        </div>
        <div><strong>Branch:</strong> ${escapeHtml(b.branch)} | <strong>Total Bill:</strong> ₹${getBookingAmount(b)}</div>
        <div><strong>Date:</strong> ${escapeHtml(b.date)} | ${payBadge}</div>
        ${b.assignedWorkerName ? `<div><strong>Staff:</strong> ${escapeHtml(b.assignedWorkerName)} (${escapeHtml(b.assignedWorkerPhone || "")})</div>` : `<div><strong>Staff:</strong> Jaldi assign kiya jayega</div>`}
        <a href="${escapeHtml(buildWhatsappAlertLink())}" target="_blank" rel="noopener" class="btn btn-success btn-sm">📲 WhatsApp Alert</a>
      </div>
    `;
  }).join("");
};

window.submitFeedback = async function(e) {
  e.preventDefault();
  if (!currentCustomer) return switchPortal("login");
  await ensureAnonAuth();
  await addDoc(collection(db, "feedbacks"), {
    name: document.getElementById("fbName").value.trim(),
    rating: Number(document.getElementById("fbRating").value),
    comment: document.getElementById("fbComment").value.trim(),
    createdAt: Date.now()
  });
  e.target.reset();
  if (currentCustomer) document.getElementById("fbName").value = currentCustomer.name;
  alert("⭐ Dhanyawad! Aapka feedback save ho gaya hai.");
};

// ---------------- STAFF REGISTRATION & PHOTO HELPERS ----------------
window.toggleWorkerRegPayoutFields = function() {
  const mode = document.getElementById("wRegPayoutMode").value;
  document.getElementById("wRegPassbookBox").style.display = mode === "Passbook" ? "block" : "none";
  document.getElementById("wRegUpiBox").style.display = mode === "UPI" ? "block" : "none";
};

window.toggleBmRegPayoutFields = function() {
  const mode = document.getElementById("bmRegPayoutMode").value;
  document.getElementById("bmRegPassbookBox").style.display = mode === "Passbook" ? "block" : "none";
  document.getElementById("bmRegUpiBox").style.display = mode === "UPI" ? "block" : "none";
};

function renderDocsPreview(containerId, docsObj) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  const items = [
    { label: "Aadhaar", url: docsObj.aadhaarPhotoUrl },
    { label: "PAN Card", url: docsObj.panPhotoUrl },
    { label: "Selfie", url: docsObj.selfiePhotoUrl }
  ];
  grid.innerHTML = items.map(it => it.url
    ? `<div class="proof-card"><strong>${it.label}</strong><img src="${escapeHtml(it.url)}" alt="${it.label}" /></div>`
    : `<div class="proof-card"><strong>${it.label}</strong><div style="height:85px; display:flex; align-items:center; justify-content:center; color:#94a3b8;">Pending</div></div>`
  ).join("");
}

window.handleStaffRegPhoto = async function(targetType, fieldName, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const docKey = targetType === "bm"
    ? (activeBm?.docKey || makeProfileDocKey(activeBm?.email, document.getElementById("bmRegPhone")?.value))
    : (activeWorker?.docKey || makeProfileDocKey(activeWorker?.email, document.getElementById("wRegPhone")?.value));
  try {
    inputEl.disabled = true;
    const compressed = await compressImageFile(file, 800, 0.65);
    let finalUrl = compressed;
    try {
      finalUrl = await uploadImageToStorage(`${targetType}-docs`, docKey, fieldName, compressed);
    } catch (_) {}
    if (targetType === "bm") {
      bmRegDocs[fieldName] = finalUrl;
      renderDocsPreview("bmRegDocsPreview", bmRegDocs);
    } else {
      workerRegDocs[fieldName] = finalUrl;
      renderDocsPreview("wRegDocsPreview", workerRegDocs);
    }
  } catch (err) {
    alert("❌ Photo Error: " + err.message);
  } finally {
    inputEl.disabled = false;
  }
};

function formatPayoutAndDocsText(record) {
  const parts = [];
  if (record.email) parts.push(`Gmail: ${record.email}`);
  if (record.panNumber) parts.push(`PAN: ${record.panNumber}`);
  if (record.aadhaarNumber) parts.push(`Aadhaar: [Aadhaar Redacted]`);
  if (record.payoutMode === "UPI" && record.upiId) {
    parts.push(`UPI: ${record.upiId}`);
  } else if (record.bankAccountNumber) {
    parts.push(`Passbook A/c: ${record.bankAccountNumber} (${record.bankIfsc || "IFSC"})`);
  }
  const docCount = ["aadhaarPhotoUrl", "panPhotoUrl", "selfiePhotoUrl", "passbookPhotoUrl"].filter(k => Boolean(record[k])).length;
  if (docCount) parts.push(`${docCount} Photos Uploaded`);
  return parts.join(" • ");
}

function renderDocGalleryHtml(record) {
  const cards = [
    { label: "Aadhaar", url: record.aadhaarPhotoUrl },
    { label: "PAN", url: record.panPhotoUrl },
    { label: "Selfie", url: record.selfiePhotoUrl },
    { label: "Passbook", url: record.passbookPhotoUrl }
  ].filter(c => Boolean(c.url));
  if (!cards.length) return "";
  return `<div class="proof-grid">${cards.map(c => `<div class="proof-card"><strong>${c.label}</strong><img src="${escapeHtml(c.url)}" alt="${c.label}"/></div>`).join("")}</div>`;
}

// ---------------- TECHNICIAN / MISTRI & LEVER POST-GMAIL PIN ----------------
window.unlockWorkerWithPin = async function(e) {
  e.preventDefault();
  if (!gmailPendingAuth || gmailPendingAuth.role !== "technician") {
    return alert("⚠️ Pehle Gmail se login karein, uske baad PIN daalein.");
  }
  const roleKey = document.getElementById("wPinRole").value;
  const enteredPin = document.getElementById("wAccessPinInput").value.trim();
  const branch = document.getElementById("wPinBranch").value;
  const branchPins = getBranchStaffPins(branch);
  const expectedPin = roleKey === "mistri_lever" ? branchPins.mistriLeverPin : branchPins.technicianPin;

  if (enteredPin !== expectedPin) {
    return alert(`❌ Galat PIN! ${branch} (${branchPins.code}) ke liye sahi PIN daalein.`);
  }

  await ensureAnonAuth();
  const docKey = makeProfileDocKey(gmailPendingAuth.email, "");
  let existing = workerProfiles[docKey] || Object.values(workerProfiles).find(w => w.email && w.email.toLowerCase() === gmailPendingAuth.email.toLowerCase()) || null;
  if (!existing) {
    try {
      const snap = await getDoc(doc(db, "workerProfiles", docKey));
      if (snap.exists()) existing = snap.data();
    } catch (_) {}
  }

  const baseSession = {
    ...(existing || {}),
    docKey,
    email: gmailPendingAuth.email,
    name: (existing && existing.name) || gmailPendingAuth.displayName || "",
    branch,
    accessGroup: roleKey,
    gmailVerified: true,
    pinVerified: true,
    lastLoginAt: Date.now()
  };

  if (!baseSession.subRole) {
    baseSession.subRole = roleKey === "mistri_lever" ? "Plumber Mistri" : "LED TV & Dish TV Technician";
  }

  await setDoc(doc(db, "workerProfiles", docKey), baseSession, { merge: true });
  activeWorker = baseSession;
  isEditingWorkerRegistration = !isWorkerRegistered(activeWorker);
  resetPostGmailPinSteps();
  seenAssignedKeys = new Set();
  assignedListenerReady = false;
  await switchPortal("technician");
  updateNotifStatusLabel();
};

function prefillWorkerRegistrationForm(worker) {
  if (!worker) return;
  document.getElementById("wRegName").value = worker.name || "";
  document.getElementById("wRegPhone").value = worker.phone || "";
  if (worker.subRole) {
    document.getElementById("wRegSubRole").value = worker.subRole;
  } else {
    document.getElementById("wRegSubRole").value = worker.accessGroup === "mistri_lever"
      ? "Plumber Mistri"
      : "LED TV & Dish TV Technician";
  }
  document.getElementById("wRegAadhaar").value = worker.aadhaarNumber || "";
  document.getElementById("wRegPan").value = worker.panNumber || "";
  document.getElementById("wRegPayoutMode").value = worker.payoutMode || "Passbook";
  toggleWorkerRegPayoutFields();
  document.getElementById("wRegBankAcc").value = worker.bankAccountNumber || "";
  document.getElementById("wRegBankIfsc").value = worker.bankIfsc || "";
  document.getElementById("wRegBankHolder").value = worker.bankHolderName || "";
  document.getElementById("wRegUpiId").value = worker.upiId || "";

  workerRegDocs = {
    aadhaarPhotoUrl: worker.aadhaarPhotoUrl || "",
    panPhotoUrl: worker.panPhotoUrl || "",
    selfiePhotoUrl: worker.selfiePhotoUrl || "",
    passbookPhotoUrl: worker.passbookPhotoUrl || ""
  };
  renderDocsPreview("wRegDocsPreview", workerRegDocs);
}

window.toggleWorkerRegistrationForm = function(showForm) {
  if (!activeWorker) return;
  if (!showForm && !isWorkerRegistered(activeWorker)) {
    return alert("⚠️ Kaam dekhne ke liye pehle registration complete karna zaroori hai.");
  }
  isEditingWorkerRegistration = Boolean(showForm);
  if (isEditingWorkerRegistration) prefillWorkerRegistrationForm(activeWorker);
  syncWorkerUI();
};

window.submitWorkerRegistration = async function(e) {
  e.preventDefault();
  if (!activeWorker) return;

  const name = document.getElementById("wRegName").value.trim();
  const phone10 = normalizePhone10(document.getElementById("wRegPhone").value);
  const subRole = document.getElementById("wRegSubRole").value;
  const aadhaarNumber = normalizeAadhaar12(document.getElementById("wRegAadhaar").value);
  const panNumber = normalizePan10(document.getElementById("wRegPan").value);
  const payoutMode = document.getElementById("wRegPayoutMode").value;
  const bankAccountNumber = document.getElementById("wRegBankAcc").value.trim().replace(/\s+/g, "");
  const bankIfsc = document.getElementById("wRegBankIfsc").value.trim().toUpperCase().replace(/\s+/g, "");
  const bankHolderName = document.getElementById("wRegBankHolder").value.trim();
  const upiId = document.getElementById("wRegUpiId").value.trim().toLowerCase();

  if (!name) return alert("⚠️ Apna naam likhein.");
  if (phone10.length !== 10) return alert("⚠️ Sahi 10-digit contact mobile number daalein.");
  if (aadhaarNumber.length !== 12) return alert("⚠️ Sahi 12-digit Aadhaar Card Number daalein.");
  if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panNumber)) return alert("⚠️ Sahi 10-character PAN Card Number daalein.");
  if (payoutMode === "Passbook") {
    if (bankAccountNumber.length < 8) return alert("⚠️ Sahi Bank Account Number daalein.");
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bankIfsc)) return alert("⚠️ Sahi IFSC Code daalein.");
  } else {
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(upiId)) return alert("⚠️ Sahi UPI ID daalein.");
  }
  if (!workerRegDocs.aadhaarPhotoUrl || !workerRegDocs.panPhotoUrl || !workerRegDocs.selfiePhotoUrl) {
    return alert("⚠️ Kripya Aadhaar Card, PAN Card aur Selfie teeno photo upload karein.");
  }

  const btn = document.getElementById("wRegSubmitBtn");
  btn.disabled = true;
  btn.innerText = "⏳ Registration save ho rahi hai...";

  try {
    await ensureAnonAuth();
    const docKey = activeWorker.docKey || makeProfileDocKey(activeWorker.email, phone10);
    const updatedProfile = {
      ...activeWorker,
      docKey,
      name,
      phone: phone10,
      subRole,
      aadhaarNumber,
      panNumber,
      payoutMode,
      bankAccountNumber: payoutMode === "Passbook" ? bankAccountNumber : "",
      bankIfsc: payoutMode === "Passbook" ? bankIfsc : "",
      bankHolderName: payoutMode === "Passbook" ? bankHolderName : "",
      upiId: payoutMode === "UPI" ? upiId : "",
      aadhaarPhotoUrl: workerRegDocs.aadhaarPhotoUrl,
      panPhotoUrl: workerRegDocs.panPhotoUrl,
      selfiePhotoUrl: workerRegDocs.selfiePhotoUrl,
      passbookPhotoUrl: payoutMode === "Passbook" ? (workerRegDocs.passbookPhotoUrl || "") : "",
      isRegistered: true,
      registeredAt: activeWorker.registeredAt || Date.now(),
      updatedAt: Date.now()
    };

    await setDoc(doc(db, "workerProfiles", docKey), updatedProfile, { merge: true });
    activeWorker = updatedProfile;
    isEditingWorkerRegistration = false;
    seenAssignedKeys = new Set();
    assignedListenerReady = false;
    syncBookingsListenerScope();
    syncWorkerUI();
    alert("✅ Registration Complete! Ab aapko aapka kaam dikh raha hai.");
  } catch (err) {
    alert("❌ Registration Error: " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "✅ Register Karein & Mera Kaam Dekhein";
  }
};

function stopAutoGpsLoop() {
  if (autoGpsTimer) {
    clearInterval(autoGpsTimer);
    autoGpsTimer = null;
  }
}

function startAutoGpsLoop() {
  stopAutoGpsLoop();
  if (!activeWorker || !isWorkerRegistered(activeWorker)) return;
  autoGpsTimer = setInterval(() => {
    if (activeWorker && isWorkerCurrentlyOnline(activeWorker.docKey || activeWorker.phone)) {
      shareWorkerLocation(true);
    }
  }, AUTO_GPS_INTERVAL_MS);
}

function getWorkerKey(wOrKey) {
  if (!wOrKey) return "";
  if (typeof wOrKey === "string") return wOrKey;
  return wOrKey.docKey || makeProfileDocKey(wOrKey.email, wOrKey.phone);
}

function isWorkerCurrentlyOnline(wOrKey) {
  const key = getWorkerKey(wOrKey);
  const prof = workerProfiles[key] || Object.values(workerProfiles).find(w => getWorkerKey(w) === key || normalizePhone10(w.phone) === normalizePhone10(key)) || {};
  const loc = workerLocations[key] || workerLocations[prof.phone];
  const recentLoc = loc && typeof loc.updatedAt === "number" && (Date.now() - loc.updatedAt) <= ONLINE_STALE_MS;
  return Boolean(prof.isOnline === true && recentLoc);
}

function syncWorkerOnlineDutyBadge() {
  if (!activeWorker) return;
  const online = isWorkerCurrentlyOnline(activeWorker);
  const badge = document.getElementById("wOnlineStatusBadge");
  const btn = document.getElementById("toggleOnlineDutyBtn");
  if (!badge || !btn) return;
  if (online) {
    badge.className = "badge badge-paid";
    badge.innerText = "🟢 Online (Auto GPS Active)";
    btn.className = "btn btn-danger btn-sm";
    btn.innerText = "🔴 Offline Karein";
    startAutoGpsLoop();
  } else {
    badge.className = "badge";
    badge.innerText = "⚫ Offline";
    btn.className = "btn btn-success btn-sm";
    btn.innerText = "🟢 Online Aayein";
    stopAutoGpsLoop();
  }
}

window.toggleWorkerOnlineDuty = async function() {
  if (!activeWorker || !isWorkerRegistered(activeWorker)) return;
  const key = getWorkerKey(activeWorker);
  const nextOnline = !isWorkerCurrentlyOnline(activeWorker);
  try {
    await setDoc(doc(db, "workerProfiles", key), { isOnline: nextOnline, onlineUpdatedAt: Date.now() }, { merge: true });
    activeWorker.isOnline = nextOnline;
    if (nextOnline) {
      shareWorkerLocation(false);
      startAutoGpsLoop();
    } else {
      stopAutoGpsLoop();
      syncWorkerOnlineDutyBadge();
    }
  } catch (err) {
    alert("❌ Status Update Error: " + err.message);
  }
};

function syncWorkerUI() {
  if (!activeWorker || currentPortal !== "technician") {
    stopAutoGpsLoop();
    document.getElementById("workerPanel").style.display = "none";
    return;
  }
  document.getElementById("workerPanel").style.display = "block";
  const registered = isWorkerRegistered(activeWorker);
  const showRegForm = !registered || isEditingWorkerRegistration;

  document.getElementById("wWelcomeText").innerText = registered
    ? `Namaste, ${activeWorker.name}!`
    : `Namaste! (Registration Pending)`;
  document.getElementById("wMetaText").innerText = registered
    ? `${activeWorker.subRole} • ${activeWorker.branch}${activeWorker.phone ? ` • 📞 ${activeWorker.phone}` : ""}`
    : `${activeWorker.branch} • ${activeWorker.email || ""} • Pehle Register Karein`;
  document.getElementById("wDocSummaryText").innerText = registered ? formatPayoutAndDocsText(activeWorker) : "";
  document.getElementById("wAccessBadge").innerText = registered
    ? (activeWorker.accessGroup === "mistri_lever" ? "Mistri & Lever Registered" : "Technician Registered")
    : "Gmail + PIN Done • Register Karein";

  document.getElementById("wEditProfileBtn").style.display = registered && !showRegForm ? "inline-block" : "none";
  document.getElementById("wRegCancelBtn").style.display = registered && showRegForm ? "block" : "none";

  const regSec = document.getElementById("workerRegistrationSection");
  const workArea = document.getElementById("workerActiveWorkArea");

  if (showRegForm) {
    prefillWorkerRegistrationForm(activeWorker);
    regSec.style.display = "block";
    workArea.style.display = "none";
    stopAutoGpsLoop();
  } else {
    regSec.style.display = "none";
    workArea.style.display = "block";
    updateNotifStatusLabel();
    syncWorkerOnlineDutyBadge();
    renderAssignedJobs();
  }
}

window.shareWorkerLocation = function(silent = false) {
  if (!activeWorker || !isWorkerRegistered(activeWorker) || !navigator.geolocation) return;
  const key = getWorkerKey(activeWorker);
  const label = document.getElementById("gpsStatusLabel");
  if (!silent && label) label.innerText = "⏳ GPS fetch ho raha hai...";
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    const nowTs = Date.now();
    await setDoc(doc(db, "workerLocations", key), { lat, lng, updatedAt: nowTs }, { merge: true });
    await setDoc(doc(db, "workerProfiles", key), { isOnline: true, onlineUpdatedAt: nowTs }, { merge: true });
    activeWorker.isOnline = true;
    syncWorkerOnlineDutyBadge();
    if (label) label.innerText = `✅ Live (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  }, () => {
    if (label) label.innerText = "❌ GPS permission denied";
  });
};

// ---------------- BM POST-GMAIL PIN + REGISTRATION ----------------
window.unlockBmWithPin = async function(e) {
  e.preventDefault();
  if (!gmailPendingAuth || gmailPendingAuth.role !== "bm") {
    return alert("⚠️ Pehle Gmail se login karein, uske baad BM PIN daalein.");
  }
  const pin = document.getElementById("bmAccessPinInput").value.trim();
  if (pin !== PINS.bm) return alert("❌ Galat BM PIN! Sahi PIN daalein.");

  const branch = document.getElementById("bmPinBranch").value;
  await ensureAnonAuth();
  const docKey = makeProfileDocKey(gmailPendingAuth.email, "");
  let existing = bmProfiles[docKey] || Object.values(bmProfiles).find(b => b.email && b.email.toLowerCase() === gmailPendingAuth.email.toLowerCase()) || null;
  if (!existing) {
    try {
      const snap = await getDoc(doc(db, "bmProfiles", docKey));
      if (snap.exists()) existing = snap.data();
    } catch (_) {}
  }

  const baseBmSession = {
    ...(existing || {}),
    docKey,
    email: gmailPendingAuth.email,
    name: (existing && existing.name) || gmailPendingAuth.displayName || "",
    branch,
    role: "BM",
    gmailVerified: true,
    pinVerified: true,
    lastLoginAt: Date.now()
  };

  await setDoc(doc(db, "bmProfiles", docKey), baseBmSession, { merge: true });
  activeBm = baseBmSession;
  isEditingBmRegistration = !isBmRegistered(activeBm);
  resetPostGmailPinSteps();
  await switchPortal("bm");
};

function prefillBmRegistrationForm(bm) {
  if (!bm) return;
  document.getElementById("bmRegName").value = bm.name || "";
  document.getElementById("bmRegPhone").value = bm.phone || "";
  document.getElementById("bmRegAadhaar").value = bm.aadhaarNumber || "";
  document.getElementById("bmRegPan").value = bm.panNumber || "";
  document.getElementById("bmRegPayoutMode").value = bm.payoutMode || "Passbook";
  toggleBmRegPayoutFields();
  document.getElementById("bmRegBankAcc").value = bm.bankAccountNumber || "";
  document.getElementById("bmRegBankIfsc").value = bm.bankIfsc || "";
  document.getElementById("bmRegBankHolder").value = bm.bankHolderName || "";
  document.getElementById("bmRegUpiId").value = bm.upiId || "";

  bmRegDocs = {
    aadhaarPhotoUrl: bm.aadhaarPhotoUrl || "",
    panPhotoUrl: bm.panPhotoUrl || "",
    selfiePhotoUrl: bm.selfiePhotoUrl || "",
    passbookPhotoUrl: bm.passbookPhotoUrl || ""
  };
  renderDocsPreview("bmRegDocsPreview", bmRegDocs);
}

window.toggleBmRegistrationForm = function(showForm) {
  if (!activeBm) return;
  if (!showForm && !isBmRegistered(activeBm)) {
    return alert("⚠️ Branch kaam dekhne ke liye pehle BM registration complete karna zaroori hai.");
  }
  isEditingBmRegistration = Boolean(showForm);
  if (isEditingBmRegistration) prefillBmRegistrationForm(activeBm);
  syncBmUI();
};

window.submitBmRegistration = async function(e) {
  e.preventDefault();
  if (!activeBm) return;

  const name = document.getElementById("bmRegName").value.trim();
  const phone10 = normalizePhone10(document.getElementById("bmRegPhone").value);
  const aadhaarNumber = normalizeAadhaar12(document.getElementById("bmRegAadhaar").value);
  const panNumber = normalizePan10(document.getElementById("bmRegPan").value);
  const payoutMode = document.getElementById("bmRegPayoutMode").value;
  const bankAccountNumber = document.getElementById("bmRegBankAcc").value.trim().replace(/\s+/g, "");
  const bankIfsc = document.getElementById("bmRegBankIfsc").value.trim().toUpperCase().replace(/\s+/g, "");
  const bankHolderName = document.getElementById("bmRegBankHolder").value.trim();
  const upiId = document.getElementById("bmRegUpiId").value.trim().toLowerCase();

  if (!name) return alert("⚠️ BM ka pura naam likhein.");
  if (phone10.length !== 10) return alert("⚠️ Sahi 10-digit contact mobile number daalein.");
  if (aadhaarNumber.length !== 12) return alert("⚠️ Sahi 12-digit Aadhaar Card Number daalein.");
  if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panNumber)) return alert("⚠️ Sahi 10-character PAN Card Number daalein.");
  if (payoutMode === "Passbook") {
    if (bankAccountNumber.length < 8) return alert("⚠️ Sahi Bank Account Number daalein.");
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bankIfsc)) return alert("⚠️ Sahi IFSC Code daalein.");
  } else {
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(upiId)) return alert("⚠️ Sahi UPI ID daalein.");
  }
  if (!bmRegDocs.aadhaarPhotoUrl || !bmRegDocs.panPhotoUrl || !bmRegDocs.selfiePhotoUrl) {
    return alert("⚠️ Kripya Aadhaar Card, PAN Card aur Selfie teeno photo upload karein.");
  }

  const btn = document.getElementById("bmRegSubmitBtn");
  btn.disabled = true;
  btn.innerText = "⏳ Registration save ho rahi hai...";

  try {
    await ensureAnonAuth();
    const docKey = activeBm.docKey || makeProfileDocKey(activeBm.email, phone10);
    const updatedBm = {
      ...activeBm,
      docKey,
      name,
      phone: phone10,
      aadhaarNumber,
      panNumber,
      payoutMode,
      bankAccountNumber: payoutMode === "Passbook" ? bankAccountNumber : "",
      bankIfsc: payoutMode === "Passbook" ? bankIfsc : "",
      bankHolderName: payoutMode === "Passbook" ? bankHolderName : "",
      upiId: payoutMode === "UPI" ? upiId : "",
      aadhaarPhotoUrl: bmRegDocs.aadhaarPhotoUrl,
      panPhotoUrl: bmRegDocs.panPhotoUrl,
      selfiePhotoUrl: bmRegDocs.selfiePhotoUrl,
      passbookPhotoUrl: payoutMode === "Passbook" ? (bmRegDocs.passbookPhotoUrl || "") : "",
      isRegistered: true,
      registeredAt: activeBm.registeredAt || Date.now(),
      updatedAt: Date.now()
    };

    await setDoc(doc(db, "bmProfiles", docKey), updatedBm, { merge: true });
    activeBm = updatedBm;
    isEditingBmRegistration = false;
    syncBookingsListenerScope();
    syncBmUI();
    alert("✅ BM Registration Complete! Ab aapko aapki branch ka kaam dikh raha hai.");
  } catch (err) {
    alert("❌ BM Registration Error: " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "✅ Register Karein & Branch Kaam Dekhein";
  }
};

function renderBmBranchStaffPins() {
  const box = document.getElementById("bmBranchStaffPinBox");
  if (!box || !activeBm) return;
  const info = getBranchStaffPins(activeBm.branch);
  box.innerHTML = `
    <strong>Branch:</strong> ${escapeHtml(activeBm.branch)} (${escapeHtml(info.code)})<br/>
    <strong>Technician PIN:</strong> <code>${escapeHtml(info.technicianPin)}</code><br/>
    <strong>Mistri &amp; Lever PIN:</strong> <code>${escapeHtml(info.mistriLeverPin)}</code>
  `;
}

function syncBmUI() {
  if (!activeBm || currentPortal !== "bm") {
    document.getElementById("bmPanel").style.display = "none";
    return;
  }
  document.getElementById("bmPanel").style.display = "block";
  const registered = isBmRegistered(activeBm);
  const showRegForm = !registered || isEditingBmRegistration;

  document.getElementById("bmWelcomeText").innerText = registered
    ? `Namaste, ${activeBm.name}!`
    : `Namaste BM! (Registration Pending)`;
  document.getElementById("bmMetaText").innerText = registered
    ? `Branch Manager • ${activeBm.branch}${activeBm.phone ? ` • 📞 ${activeBm.phone}` : ""}`
    : `${activeBm.branch} • ${activeBm.email || ""} • Pehle Register Karein`;
  document.getElementById("bmDocSummaryText").innerText = registered ? formatPayoutAndDocsText(activeBm) : "";

  document.getElementById("bmEditProfileBtn").style.display = registered && !showRegForm ? "inline-block" : "none";
  document.getElementById("bmRegCancelBtn").style.display = registered && showRegForm ? "block" : "none";

  const regSec = document.getElementById("bmRegistrationSection");
  const workSec = document.getElementById("bmActiveWorkspace");

  if (showRegForm) {
    prefillBmRegistrationForm(activeBm);
    regSec.style.display = "block";
    workSec.style.display = "none";
  } else {
    regSec.style.display = "none";
    workSec.style.display = "block";
    renderBmBranchStaffPins();
    renderBmBookings();
    renderBmWorkersList();
  }
}

window.confirmOrderByBm = async function(docId) {
  if (!activeBm || currentPortal !== "bm" || !isBmRegistered(activeBm)) return;
  const updateData = {
    status: "Confirmed",
    confirmedByBm: `${activeBm.name} (${activeBm.email || activeBm.phone || "BM"})`,
    confirmedAt: Date.now()
  };
  await updateDoc(doc(db, "bookings", docId), updateData);
  alert("✅ Order Confirm ho gaya hai! Ab aap Staff Assign kar sakte hain.");
};

window.renderBmBookings = function() {
  if (!activeBm || currentPortal !== "bm" || !isBmRegistered(activeBm)) return;
  const listEl = document.getElementById("bmBookingsList");
  if (!listEl) return;
  const statusFilter = document.getElementById("bmStatusFilter").value;
  const searchTerm = (document.getElementById("bmSearchInput").value || "").trim().toLowerCase();

  const filtered = bookings.filter(b => {
    const matchBranch = b.branch === activeBm.branch;
    const matchStatus = statusFilter === "All" || (b.status || "Pending") === statusFilter;
    const matchSearch = !searchTerm || [
      b.id, b.service, b.customerName, b.customerPhone, b.address, b.assignedWorkerName, b.assignedWorkerPhone
    ].some(v => String(v || "").toLowerCase().includes(searchTerm));
    return matchBranch && matchStatus && matchSearch;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<p style="font-size:12px; color:#64748b;">Aapki branch (${escapeHtml(activeBm.branch)}) mein abhi koi booking nahi hai.</p>`;
    return;
  }

  listEl.innerHTML = filtered.map(b => {
    const docKey = escapeHtml(b.docId || b.id);
    const amount = getBookingAmount(b);
    const curStatus = b.status || "Pending";
    const mapBtn = (b.lat != null && b.lng != null)
      ? `<a href="https://maps.google.com/?q=${encodeURIComponent(b.lat)},${encodeURIComponent(b.lng)}" target="_blank" rel="noopener" class="btn btn-loc btn-sm">📍 Customer Map</a>`
      : "";
    const confirmBtn = curStatus === "Pending"
      ? `<button type="button" class="btn btn-success btn-sm" onclick="confirmOrderByBm('${docKey}')">✅ Confirm Order</button>`
      : "";
    const waStaffBtn = b.assignedWorkerPhone
      ? `<a href="${escapeHtml(buildStaffAssignWhatsappUrl(b, b.assignedWorkerPhone))}" target="_blank" rel="noopener" class="btn btn-success btn-sm">📲 Staff Alert</a>`
      : `<a href="${escapeHtml(buildWhatsappAlertLink())}" target="_blank" rel="noopener" class="btn btn-success btn-sm">📲 WhatsApp</a>`;
    return `
      <div class="order-item">
        <div style="display:flex; justify-content:space-between; gap:6px;">
          <strong>#${escapeHtml(b.id)} - ${escapeHtml(b.service || "Service")}</strong>
          <span class="badge ${curStatus === "Confirmed" ? "badge-paid" : ""}">${escapeHtml(curStatus)}</span>
        </div>
        <div><strong>Branch:</strong> ${escapeHtml(b.branch || "N/A")} | <strong>Total:</strong> ₹${amount}</div>
        <div><strong>Customer:</strong> ${escapeHtml(b.customerName || "N/A")} | 📞 <a href="tel:${escapeHtml(b.customerPhone || "")}">${escapeHtml(b.customerPhone || "N/A")}</a></div>
        <div><strong>Address:</strong> ${escapeHtml(b.address || "N/A")} | <strong>Date:</strong> ${escapeHtml(b.date || "N/A")}</div>
        <div><strong>Assigned Staff:</strong> ${b.assignedWorkerName ? `<span style="color:#15803d; font-weight:700;">${escapeHtml(b.assignedWorkerName)} (${escapeHtml(b.assignedWorkerPhone || "")})</span>` : `<span style="color:#b45309;">Abhi Assign Nahi Hai</span>`}</div>
        ${b.confirmedByBm ? `<div style="font-size:11.5px; color:#15803d;"><strong>Confirmed By:</strong> ${escapeHtml(b.confirmedByBm)}</div>` : ""}
        ${mapBtn}
        <div class="owner-tools">
          ${confirmBtn}
          <button type="button" class="btn btn-warning btn-sm" onclick="openAssignModal('${docKey}')">👷 Staff Assign & Update</button>
          ${waStaffBtn}
          <button type="button" class="btn btn-dark btn-sm" onclick="updateStatus('${docKey}', 'Completed')">✅ Complete</button>
          <button type="button" class="btn btn-sm" onclick="openBillModal('${docKey}')">🧾 Bill</button>
        </div>
      </div>
    `;
  }).join("");
};

function renderBmWorkersList() {
  if (!activeBm || currentPortal !== "bm" || !isBmRegistered(activeBm)) return;
  const el = document.getElementById("bmWorkersList");
  if (!el) return;
  const workers = getStaffList().filter(w => w.branch === activeBm.branch);
  if (!workers.length) {
    el.innerHTML = `<p style="font-size:12px; color:#64748b;">Aapki branch mein abhi koi staff registered nahi hai.</p>`;
    return;
  }
  el.innerHTML = workers.map(w => {
    const key = getWorkerKey(w);
    const phone10 = normalizePhone10(w.phone);
    const online = isWorkerCurrentlyOnline(w);
    const loc = workerLocations[key] || workerLocations[phone10];
    const gpsLink = (online && loc && typeof loc.lat === "number" && typeof loc.lng === "number")
      ? ` • <a href="https://maps.google.com/?q=${encodeURIComponent(loc.lat)},${encodeURIComponent(loc.lng)}" target="_blank" rel="noopener">📍 Live GPS</a>`
      : "";
    return `
      <div class="order-item ${online ? "online-worker" : ""}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>${escapeHtml(w.name)} (${escapeHtml(w.subRole || "Staff")})</strong>
          <span class="badge ${online ? "badge-paid" : ""}">${online ? "🟢 Online" : "⚫ Offline"}</span>
        </div>
        <div>${escapeHtml(w.branch || "N/A")}${phone10 ? ` • 📞 <a href="tel:${escapeHtml(phone10)}">${escapeHtml(phone10)}</a>` : ""}${gpsLink}</div>
      </div>
    `;
  }).join("");
}

// ---------------- OWNER POST-GMAIL PIN ----------------
window.unlockOwnerWithPin = async function(e) {
  e.preventDefault();
  if (!gmailPendingAuth || gmailPendingAuth.role !== "owner") {
    return alert("⚠️ Pehle Gmail se login karein, uske baad PIN daalein.");
  }
  const pin = document.getElementById("ownerAccessPinInput").value.trim();
  if (pin !== PINS.owner) return alert("❌ Galat Owner PIN! Sahi PIN daalein.");

  const name = document.getElementById("ownerPinName").value.trim() || gmailPendingAuth.displayName || "Manish Kumar";
  const email = gmailPendingAuth.email || "";
  await ensureAnonAuth();
  currentOwner = { name, email, unlockedAt: Date.now() };
  resetPostGmailPinSteps();
  await switchPortal("owner");
};

function syncOwnerUI() {
  if (!currentOwner || currentPortal !== "owner") {
    document.getElementById("dashboardArea").style.display = "none";
    return;
  }
  document.getElementById("dashboardArea").style.display = "block";
  document.getElementById("dashWelcome").innerText = `Namaste, ${currentOwner.name}!`;
  const emailEl = document.getElementById("dashOwnerEmail");
  if (emailEl) emailEl.innerText = currentOwner.email ? `✉️ ${currentOwner.email}` : "";
  renderOwnerAll();
}

function getStaffList() {
  return Object.values(workerProfiles).filter(w => w && w.name && isWorkerRegistered(w));
}

function getCompletedJobsByWorker() {
  const counts = {};
  bookings.forEach(b => {
    if (b.status === "Completed" && b.assignedWorkerPhone) {
      const key = normalizePhone10(b.assignedWorkerPhone) || b.assignedWorkerPhone;
      counts[key] = (counts[key] || 0) + 1;
    }
  });
  return counts;
}

function renderRevenueSummary() {
  let verifiedTotal = 0, pendingTotal = 0;
  bookings.forEach(b => {
    const amt = getBookingAmount(b);
    if (b.upiVerified) verifiedTotal += amt;
    else if (b.status !== "Cancelled") pendingTotal += amt;
  });
  document.getElementById("statVerifiedRevenue").innerText = `₹${verifiedTotal.toLocaleString("en-IN")}`;
  document.getElementById("statPendingRevenue").innerText = `₹${pendingTotal.toLocaleString("en-IN")}`;
}

function renderOwnerBmSection() {
  const el = document.getElementById("ownerBmList");
  if (!el) return;
  const list = Object.values(bmProfiles).filter(b => b && b.name && isBmRegistered(b));
  if (!list.length) {
    el.innerHTML = `<p style="font-size:12px; color:#64748b;">Abhi koi BM registered nahi hai.</p>`;
    return;
  }
  el.innerHTML = list.map(bm => {
    const phone10 = normalizePhone10(bm.phone);
    return `
      <div class="order-item">
        <strong>👔 ${escapeHtml(bm.name)}</strong> • ${escapeHtml(bm.branch || "N/A")}<br/>
        ${phone10 ? `📞 <a href="tel:${escapeHtml(phone10)}">${escapeHtml(phone10)}</a><br/>` : ""}
        <span style="font-size:11.5px; color:#475569;">${escapeHtml(formatPayoutAndDocsText(bm))}</span>
        ${renderDocGalleryHtml(bm)}
      </div>
    `;
  }).join("");
}

function renderOnlineWorkersForOwner() {
  const el = document.getElementById("onlineWorkersList");
  const countEl = document.getElementById("statOnlineWorkers");
  if (!el) return;
  const onlineList = getStaffList().filter(w => isWorkerCurrentlyOnline(w));
  if (countEl) countEl.innerText = onlineList.length;
  if (!onlineList.length) {
    el.innerHTML = `<p style="font-size:12px; color:#64748b;">Abhi koi Staff Online nahi hai.</p>`;
    return;
  }
  el.innerHTML = onlineList.map(w => {
    const key = getWorkerKey(w);
    const phone10 = normalizePhone10(w.phone);
    const safeKey = escapeHtml(key);
    const loc = workerLocations[key] || workerLocations[phone10];
    const gpsLink = (loc && typeof loc.lat === "number" && typeof loc.lng === "number")
      ? `<a href="https://maps.google.com/?q=${encodeURIComponent(loc.lat)},${encodeURIComponent(loc.lng)}" target="_blank" rel="noopener">📍 Live GPS</a>`
      : "Online";
    return `
      <div class="order-item online-worker">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>🟢 ${escapeHtml(w.name)}</strong>
          <span class="badge badge-paid">ONLINE</span>
        </div>
        <div>(${escapeHtml(w.subRole || "Staff")}) • ${escapeHtml(w.branch || "N/A")}</div>
        <div>${phone10 ? `📞 <a href="tel:${escapeHtml(phone10)}">${escapeHtml(phone10)}</a> • ` : ""}${gpsLink}</div>
        <button type="button" class="btn btn-success btn-sm" onclick="openDirectOrderModal('${safeKey}')">📦 Direct Book / Order Dein</button>
      </div>
    `;
  }).join("");
}

window.openDirectOrderModal = function(workerKey) {
  if (!currentOwner || currentPortal !== "owner") return;
  const worker = getStaffList().find(w => getWorkerKey(w) === workerKey || normalizePhone10(w.phone) === workerKey);
  if (!worker) return alert("⚠️ Staff profile nahi mila.");
  activeDirectOrderWorkerPhone = normalizePhone10(worker.phone) || getWorkerKey(worker);
  document.getElementById("directOrderWorkerMeta").innerText = `Online Staff: ${worker.name} (${worker.subRole || "Staff"}) • ${worker.phone || worker.email || ""}`;
  document.getElementById("doDate").value = getLocalTodayString();
  document.getElementById("doAmount").value = DEFAULT_VISITING_FEE;
  document.getElementById("directOrderModal").classList.add("open");
};

window.closeDirectOrderModal = function() {
  activeDirectOrderWorkerPhone = null;
  document.getElementById("directOrderModal").classList.remove("open");
};

window.submitOwnerDirectOrder = async function(e) {
  e.preventDefault();
  if (!currentOwner || currentPortal !== "owner" || !activeDirectOrderWorkerPhone) return;
  const worker = getStaffList().find(w => (normalizePhone10(w.phone) || getWorkerKey(w)) === activeDirectOrderWorkerPhone);
  if (!worker) return alert("⚠️ Staff nahi mila.");
  const custPhone = normalizePhone10(document.getElementById("doCustPhone").value);
  if (custPhone.length !== 10) return alert("⚠️ Sahi 10-digit customer mobile number daalein.");

  const bookingId = "ATS" + Date.now().toString().slice(-6);
  const amount = Number(document.getElementById("doAmount").value) || DEFAULT_VISITING_FEE;
  const newOrder = {
    id: bookingId, docId: bookingId, customerUid: "",
    customerName: document.getElementById("doCustName").value.trim(),
    customerPhone: custPhone,
    branch: document.getElementById("doBranch").value,
    service: document.getElementById("doService").value,
    address: document.getElementById("doAddress").value.trim(),
    date: document.getElementById("doDate").value,
    distKm: 5, lat: null, lng: null, paymentMode: "Owner Direct Order", txnId: "DIRECT-ASSIGN",
    upiVerified: false, status: "Assigned", visitingFee: amount, partAmount: 0, partDetails: "",
    finalAmount: amount, assignedWorkerName: worker.name, assignedWorkerPhone: normalizePhone10(worker.phone) || "",
    createdByOwner: true, createdAt: Date.now()
  };
  await setDoc(doc(db, "bookings", bookingId), newOrder);
  const waUrl = buildStaffAssignWhatsappUrl(newOrder, worker.phone);
  e.target.reset();
  closeDirectOrderModal();
  if (confirm(`✅ Booking #${bookingId} ${worker.name} ko assign ho gayi! Kya aap staff ko WhatsApp alert bhejna chahte hain?`)) {
    window.open(waUrl, "_blank", "noopener");
  }
};

function renderOwnerAll() {
  if (!currentOwner || currentPortal !== "owner") return;
  document.getElementById("statTotalOrders").innerText = bookings.length;
  document.getElementById("statPaidOrders").innerText = bookings.filter(b => b.upiVerified).length;
  document.getElementById("statCompleted").innerText = bookings.filter(b => b.status === "Completed").length;
  renderOwnerBmSection();
  renderOnlineWorkersForOwner();
  renderRevenueSummary();
  renderWorkersDirectory();
  renderBookings();
}

function renderWorkersDirectory() {
  const el = document.getElementById("workersDirectoryList");
  const list = getStaffList();
  const completedMap = getCompletedJobsByWorker();
  el.innerHTML = list.length ? list.map(w => {
    const key = getWorkerKey(w);
    const phone10 = normalizePhone10(w.phone);
    const online = isWorkerCurrentlyOnline(w);
    const loc = workerLocations[key] || workerLocations[phone10];
    const gpsLink = (online && loc && typeof loc.lat === "number" && typeof loc.lng === "number")
      ? ` • <a href="https://maps.google.com/?q=${encodeURIComponent(loc.lat)},${encodeURIComponent(loc.lng)}" target="_blank" rel="noopener">📍 Live GPS</a>`
      : "";
    return `
      <div class="order-item ${online ? "online-worker" : ""}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>👷 ${escapeHtml(w.name)}</strong>
          <div>
            <span class="badge ${online ? "badge-paid" : ""}">${online ? "🟢 Online" : "⚫ Offline"}</span>
            <span class="badge badge-jobs">Jobs: ${completedMap[phone10] || 0}</span>
          </div>
        </div>
        <div>(${escapeHtml(w.subRole || "Staff")}) — ${escapeHtml(w.branch || "N/A")}</div>
        ${phone10 ? `📞 <a href="tel:${escapeHtml(phone10)}">${escapeHtml(phone10)}</a>` : ""}${gpsLink}<br/>
        <span style="font-size:11.5px; color:#475569;">${escapeHtml(formatPayoutAndDocsText(w))}</span>
        ${renderDocGalleryHtml(w)}
      </div>
    `;
  }).join("") : `<p style="font-size:12px; color:#64748b;">Abhi koi staff registered nahi hai.</p>`;
}

window.renderBookings = function() {
  if (!currentOwner || currentPortal !== "owner") return;
  const branchFilter = document.getElementById("dashBranchFilter").value;
  const statusFilter = document.getElementById("dashStatusFilter").value;
  const searchTerm = (document.getElementById("bookingSearchInput").value || "").trim().toLowerCase();
  const listEl = document.getElementById("ordersList");

  const filtered = bookings.filter(b => {
    const matchBranch = branchFilter === "All" || b.branch === branchFilter;
    const matchStatus = statusFilter === "All" || (b.status || "Pending") === statusFilter;
    const matchSearch = !searchTerm || [
      b.id, b.service, b.customerName, b.customerPhone, b.address, b.assignedWorkerName
    ].some(val => String(val || "").toLowerCase().includes(searchTerm));
    return matchBranch && matchStatus && matchSearch;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<p style="font-size:12.5px; color:#64748b;">Is filter ke hisaab se koi booking nahi hai.</p>`;
    return;
  }

  listEl.innerHTML = filtered.map(b => {
    const docKey = escapeHtml(b.docId || b.id);
    const amount = getBookingAmount(b);
    const waUrl = escapeHtml(buildOwnerWhatsappUrl(b));
    const waStaffUrl = b.assignedWorkerPhone
      ? `<a href="${escapeHtml(buildStaffAssignWhatsappUrl(b, b.assignedWorkerPhone))}" target="_blank" rel="noopener" class="btn btn-loc btn-sm">📲 Staff Alert</a>`
      : "";
    return `
      <div class="order-item">
        <div style="display:flex; justify-content:space-between;">
          <strong>#${escapeHtml(b.id || b.docId)} - ${escapeHtml(b.service || "Service")}</strong>
          <span class="badge">${escapeHtml(b.status || "Pending")}</span>
        </div>
        <div><strong>Total Bill:</strong> ₹${amount} | <strong>Branch:</strong> ${escapeHtml(b.branch || "N/A")}</div>
        <div><strong>Customer:</strong> ${escapeHtml(b.customerName || "N/A")} | 📞 ${escapeHtml(b.customerPhone || "N/A")}</div>
        <div><strong>Address:</strong> ${escapeHtml(b.address || "N/A")}</div>
        ${b.assignedWorkerName ? `<div><strong>Assigned Staff:</strong> ${escapeHtml(b.assignedWorkerName)} (${escapeHtml(b.assignedWorkerPhone || "")})</div>` : ""}
        ${b.partDetails ? `<div><strong>Samaan:</strong> ${escapeHtml(b.partDetails)} (₹${Number(b.partAmount) || 0})</div>` : ""}
        ${(b.afterPhoto || b.partPhoto || b.customerSignature) ? `
          <div class="proof-grid">
            ${b.afterPhoto ? `<div class="proof-card"><strong>Kaam Photo</strong><img src="${escapeHtml(b.afterPhoto)}" alt="Kaam"/></div>` : ""}
            ${b.partPhoto ? `<div class="proof-card"><strong>Samaan Photo</strong><img src="${escapeHtml(b.partPhoto)}" alt="Samaan"/></div>` : ""}
            ${b.customerSignature ? `<div class="proof-card"><strong>Signature</strong><img src="${escapeHtml(b.customerSignature)}" alt="Signature"/></div>` : ""}
          </div>
        ` : ""}
        <div class="owner-tools">
          <button class="btn btn-success btn-sm" onclick="verifyUpi('${docKey}')">✔️ Verify UPI</button>
          <button class="btn btn-warning btn-sm" onclick="openAssignModal('${docKey}')">👷 Assign</button>
          ${waStaffUrl}
          <button class="btn btn-dark btn-sm" onclick="updateStatus('${docKey}', 'Completed')">✅ Complete</button>
          <button class="btn btn-sm" onclick="openBillModal('${docKey}')">🧾 Bill</button>
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-success btn-sm">📲 WhatsApp</a>
        </div>
      </div>
    `;
  }).join("");
};

window.verifyUpi = async function(docId) {
  if (!currentOwner && !activeBm) return;
  await updateDoc(doc(db, "bookings", docId), { upiVerified: true });
  alert("✅ UPI Payment Verified!");
};
window.updateStatus = async function(docId, status) {
  if (!currentOwner && !activeBm) return;
  await updateDoc(doc(db, "bookings", docId), { status });
  alert(`✅ Status updated: ${status}`);
};

window.openAssignModal = function(docId) {
  if (!currentOwner && !activeBm) return;
  const b = bookings.find(item => (item.docId || item.id) === docId);
  if (!b) return;
  activeAssignBookingId = docId;
  document.getElementById("assignBookingMeta").innerText = `Booking #${b.id || docId} — ${b.service || ""}`;
  const selectEl = document.getElementById("assignWorkerSelect");
  const workers = getStaffList();
  selectEl.innerHTML = workers.length
    ? workers.map(w => {
      const phone = normalizePhone10(w.phone) || getWorkerKey(w);
      const onlineTag = isWorkerCurrentlyOnline(w) ? " [ONLINE]" : "";
      return `<option value="${escapeHtml(phone)}" ${b.assignedWorkerPhone === phone ? "selected" : ""}>${escapeHtml(w.name)}${onlineTag} (${escapeHtml(w.subRole || "Staff")})</option>`;
    }).join("")
    : `<option value="">Koi staff available nahi hai</option>`;
  document.getElementById("assignModal").classList.add("open");
};

window.confirmAssignWorker = async function() {
  if (!activeAssignBookingId || (!currentOwner && !activeBm)) return;
  const existing = bookings.find(item => (item.docId || item.id) === activeAssignBookingId) || {};
  const selectedPhone = document.getElementById("assignWorkerSelect").value;
  if (!selectedPhone) return alert("⚠️ Kripya staff select karein.");
  const worker = getStaffList().find(w => (normalizePhone10(w.phone) || getWorkerKey(w)) === selectedPhone);
  if (!worker) return alert("⚠️ Staff profile nahi mila.");
  const updateData = { status: "Assigned", assignedWorkerName: worker.name, assignedWorkerPhone: normalizePhone10(worker.phone) || "" };
  if (currentPortal === "bm" && activeBm) updateData.updatedByBm = `${activeBm.name} (${activeBm.email || activeBm.phone || "BM"})`;
  await updateDoc(doc(db, "bookings", activeAssignBookingId), updateData);
  const waUrl = buildStaffAssignWhatsappUrl({ ...existing, ...updateData }, worker.phone);
  closeAssignModal();
  if (confirm(`✅ ${worker.name} ko booking assign kar di gayi hai! Kya aap staff ko WhatsApp alert bhejna chahte hain?`)) {
    window.open(waUrl, "_blank", "noopener");
  }
};
window.closeAssignModal = function() {
  activeAssignBookingId = null;
  document.getElementById("assignModal").classList.remove("open");
};

window.openBillModal = function(docId) {
  const b = bookings.find(item => (item.docId || item.id) === docId);
  if (!b) return;
  const vFee = Number(b.visitingFee ?? DEFAULT_VISITING_FEE) || 0;
  const pAmt = Number(b.partAmount ?? 0) || 0;
  const totalAmount = getBookingAmount(b);
  document.getElementById("billContent").innerHTML = `
    <div class="bill-row"><span>Booking ID:</span><strong>${escapeHtml(b.id || docId)}</strong></div>
    <div class="bill-row"><span>Customer:</span><span>${escapeHtml(b.customerName || "N/A")} (${escapeHtml(b.customerPhone || "N/A")})</span></div>
    <div class="bill-row"><span>Service:</span><strong>${escapeHtml(b.service || "N/A")}</strong></div>
    <div class="bill-row"><span>Staff:</span><span>${escapeHtml(b.assignedWorkerName || "Not Assigned")}</span></div>
    <div class="bill-row"><span>Visiting Charge:</span><span>₹${vFee}</span></div>
    <div class="bill-row"><span>Samaan Charge:</span><span>₹${pAmt}${b.partDetails ? ` (${escapeHtml(b.partDetails)})` : ""}</span></div>
    <div class="bill-row" style="border:none; font-size:14px;"><strong>Total Bill:</strong><strong style="color:#16a34a;">₹${totalAmount}</strong></div>
    ${(b.afterPhoto || b.partPhoto || b.customerSignature) ? `
      <div class="proof-grid">
        ${b.afterPhoto ? `<div class="proof-card"><strong>Kaam Photo</strong><img src="${escapeHtml(b.afterPhoto)}" alt="Kaam"/></div>` : ""}
        ${b.partPhoto ? `<div class="proof-card"><strong>Samaan Photo</strong><img src="${escapeHtml(b.partPhoto)}" alt="Samaan"/></div>` : ""}
        ${b.customerSignature ? `<div class="proof-card"><strong>Signature</strong><img src="${escapeHtml(b.customerSignature)}" alt="Signature"/></div>` : ""}
      </div>
    ` : ""}
  `;
  document.getElementById("billWhatsappBtnWrap").innerHTML = `
    <a href="${escapeHtml(buildOwnerWhatsappUrl(b))}" target="_blank" rel="noopener" class="btn btn-success btn-sm" style="width:100%; margin-top:0;">📲 WhatsApp Alert Kholein</a>
  `;
  document.getElementById("billModal").classList.add("open");
};
window.closeBillModal = function() {
  document.getElementById("billModal").classList.remove("open");
};

// ---------------- SIGNATURE PAD & JOB COMPLETION ----------------
let sigCtx = null;
let isDrawingSig = false;
let sigEventsBound = false;

function initSignaturePad() {
  const canvas = document.getElementById("customerSigCanvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width || 360));
  canvas.height = 130;
  sigCtx = canvas.getContext("2d");
  sigCtx.lineWidth = 2.4;
  sigCtx.lineCap = "round";
  sigCtx.strokeStyle = "#0f172a";

  if (sigEventsBound) return;
  sigEventsBound = true;

  const getPos = (evt) => {
    const r = canvas.getBoundingClientRect();
    const touch = evt.touches && evt.touches[0];
    const clientX = touch ? touch.clientX : evt.clientX;
    const clientY = touch ? touch.clientY : evt.clientY;
    return {
      x: (clientX - r.left) * (canvas.width / Math.max(1, r.width)),
      y: (clientY - r.top) * (canvas.height / Math.max(1, r.height))
    };
  };

  canvas.addEventListener("mousedown", (evt) => {
    evt.preventDefault();
    isDrawingSig = true;
    const p = getPos(evt);
    sigCtx.beginPath();
    sigCtx.moveTo(p.x, p.y);
  });
  canvas.addEventListener("mousemove", (evt) => {
    if (!isDrawingSig) return;
    evt.preventDefault();
    const p = getPos(evt);
    sigCtx.lineTo(p.x, p.y);
    sigCtx.stroke();
    jobReportDraft.hasSignature = true;
  });
  window.addEventListener("mouseup", () => { isDrawingSig = false; });

  canvas.addEventListener("touchstart", (evt) => {
    evt.preventDefault();
    isDrawingSig = true;
    const p = getPos(evt);
    sigCtx.beginPath();
    sigCtx.moveTo(p.x, p.y);
  }, { passive: false });
  canvas.addEventListener("touchmove", (evt) => {
    if (!isDrawingSig) return;
    evt.preventDefault();
    const p = getPos(evt);
    sigCtx.lineTo(p.x, p.y);
    sigCtx.stroke();
    jobReportDraft.hasSignature = true;
  }, { passive: false });
  canvas.addEventListener("touchend", () => { isDrawingSig = false; });
}

function exportWhiteBackgroundSignatureDataUrl(sourceCanvas) {
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = sourceCanvas.width;
  tempCanvas.height = sourceCanvas.height;
  const tCtx = tempCanvas.getContext("2d");
  tCtx.fillStyle = "#ffffff";
  tCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
  tCtx.drawImage(sourceCanvas, 0, 0);
  return tempCanvas.toDataURL("image/png");
}

window.clearCustomerSignaturePad = function() {
  const canvas = document.getElementById("customerSigCanvas");
  if (!canvas || !sigCtx) return;
  sigCtx.clearRect(0, 0, canvas.width, canvas.height);
  jobReportDraft.hasSignature = false;
};

window.recalcJobReportTotal = function() {
  const vFee = Number(document.getElementById("jrVisitingFee")?.value) || 0;
  const pAmt = Number(document.getElementById("jrPartAmount")?.value) || 0;
  document.getElementById("jrTotalBillText").innerText = `₹${Math.max(0, vFee + pAmt).toLocaleString("en-IN")}`;
};

function renderJobReportPhotoPreviews() {
  const wDiv = document.getElementById("jrWorkPhotoPreview");
  const pDiv = document.getElementById("jrPartPhotoPreview");
  if (wDiv) wDiv.innerHTML = jobReportDraft.afterPhoto ? `<img src="${escapeHtml(jobReportDraft.afterPhoto)}" alt="Kaam Photo" class="sig-preview-img" />` : "";
  if (pDiv) pDiv.innerHTML = jobReportDraft.partPhoto ? `<img src="${escapeHtml(jobReportDraft.partPhoto)}" alt="Samaan Photo" class="sig-preview-img" />` : "";
}

window.openJobReportModal = function(docId) {
  if (!activeWorker || currentPortal !== "technician" || !isWorkerRegistered(activeWorker)) return;
  const b = bookings.find(item => (item.docId || item.id) === docId);
  if (!b) return;
  jobReportDraft = { docId, afterPhoto: b.afterPhoto || "", partPhoto: b.partPhoto || "", hasSignature: Boolean(b.customerSignature) };
  document.getElementById("jobReportMeta").innerText = `Booking #${b.id || docId} — ${b.customerName || ""} (${b.service || ""})`;
  document.getElementById("jrWorkPhotoInput").value = "";
  document.getElementById("jrPartPhotoInput").value = "";
  document.getElementById("jrPartDetails").value = b.partDetails || "";
  document.getElementById("jrVisitingFee").value = b.visitingFee ?? DEFAULT_VISITING_FEE;
  document.getElementById("jrPartAmount").value = b.partAmount ?? 0;
  recalcJobReportTotal();
  renderJobReportPhotoPreviews();
  document.getElementById("jobReportModal").classList.add("open");
  requestAnimationFrame(() => { initSignaturePad(); clearCustomerSignaturePad(); });
};

window.closeJobReportModal = function() {
  jobReportDraft.docId = null;
  document.getElementById("jobReportModal").classList.remove("open");
};

window.handleJobReportPhoto = async function(fieldName, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  try {
    inputEl.disabled = true;
    const compressed = await compressImageFile(file, 800, 0.65);
    let finalUrl = compressed;
    try { finalUrl = await uploadImageToStorage("work-proofs", jobReportDraft.docId || "job", fieldName, compressed); } catch (_) {}
    jobReportDraft[fieldName] = finalUrl;
    renderJobReportPhotoPreviews();
  } catch (err) {
    alert("❌ Photo Error: " + err.message);
  } finally {
    inputEl.disabled = false;
  }
};

window.submitJobCompletionReport = async function(e) {
  e.preventDefault();
  if (!activeWorker || currentPortal !== "technician" || !jobReportDraft.docId) return;
  if (!jobReportDraft.afterPhoto) return alert("⚠️ Kripya kiye gaye kaam ki photo upload karein.");
  if (!jobReportDraft.hasSignature) return alert("⚠️ Kripya bill pad par customer ka signature lein.");

  const existingBooking = bookings.find(item => (item.docId || item.id) === jobReportDraft.docId) || {};
  const vFee = Math.max(0, Number(document.getElementById("jrVisitingFee").value) || 0);
  const pAmt = Math.max(0, Number(document.getElementById("jrPartAmount").value) || 0);
  const totalBill = vFee + pAmt;
  const partDetails = document.getElementById("jrPartDetails").value.trim();
  const sigDataUrl = exportWhiteBackgroundSignatureDataUrl(document.getElementById("customerSigCanvas"));

  const btn = document.getElementById("jrSubmitBtn");
  btn.disabled = true;
  btn.innerText = "⏳ Save & WhatsApp khul raha hai...";
  try {
    const afterPhotoUrl = await uploadImageToStorage("work-proofs", jobReportDraft.docId, "after_photo", jobReportDraft.afterPhoto);
    const partPhotoUrl = jobReportDraft.partPhoto
      ? await uploadImageToStorage("work-proofs", jobReportDraft.docId, "part_photo", jobReportDraft.partPhoto)
      : "";
    const signatureUrl = await uploadImageToStorage("work-proofs", jobReportDraft.docId, "customer_signature", sigDataUrl);

    const updatedFields = {
      status: "Completed",
      afterPhoto: afterPhotoUrl,
      partPhoto: partPhotoUrl,
      partDetails,
      visitingFee: vFee,
      partAmount: pAmt,
      finalAmount: totalBill,
      customerSignature: signatureUrl,
      completedAt: Date.now()
    };

    await updateDoc(doc(db, "bookings", jobReportDraft.docId), updatedFields);
    const fullBooking = { ...existingBooking, ...updatedFields, docId: jobReportDraft.docId };
    const waUrl = buildOwnerWhatsappUrl(fullBooking);

    closeJobReportModal();
    window.open(waUrl, "_blank", "noopener");
  } catch (err) {
    alert("❌ Submit Error: " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "📲 Save & WhatsApp Par Bhejein";
  }
};

window.acceptOpenJobByWorker = async function(docId) {
  if (!activeWorker || currentPortal !== "technician" || !isWorkerRegistered(activeWorker)) return;
  try {
    await updateDoc(doc(db, "bookings", docId), {
      status: "Assigned",
      assignedWorkerName: activeWorker.name,
      assignedWorkerPhone: normalizePhone10(activeWorker.phone) || "",
      acceptedAt: Date.now()
    });
    alert("✅ Booking aapne accept kar li hai!");
  } catch (err) {
    alert("❌ Accept Error: " + err.message);
  }
};

function renderAssignedJobs() {
  if (!activeWorker || currentPortal !== "technician" || !isWorkerRegistered(activeWorker)) return;

  const relevantBookings = bookings.filter(b =>
    b.branch === activeWorker.branch && doesBookingMatchWorkerService(b, activeWorker)
  );

  const openEl = document.getElementById("branchOpenJobsList");
  if (openEl) {
    const openJobs = relevantBookings.filter(b => !b.assignedWorkerPhone && b.status !== "Completed" && b.status !== "Cancelled");
    openEl.innerHTML = openJobs.length ? openJobs.map(b => {
      const docKey = escapeHtml(b.docId || b.id);
      return `
        <div class="order-item" style="border-left-color: #f59e0b; background: #fffbeb;">
          <div style="display:flex; justify-content:space-between;">
            <strong>🆕 #${escapeHtml(b.id)} - ${escapeHtml(b.service)}</strong>
            <span class="badge badge-pending">${escapeHtml(b.status || "Pending")}</span>
          </div>
          <div><strong>Customer:</strong> ${escapeHtml(b.customerName)} | <strong>Area:</strong> ${escapeHtml(b.address)}</div>
          <div><strong>Date:</strong> ${escapeHtml(b.date)} | <strong>Fee:</strong> ₹${getBookingAmount(b)}</div>
          <button type="button" class="btn btn-success btn-sm" onclick="acceptOpenJobByWorker('${docKey}')">✅ Job Accept Karein</button>
        </div>
      `;
    }).join("") : `<p style="font-size:12px; color:#64748b;">Aapke kaam (${escapeHtml(activeWorker.subRole)}) ki abhi koi nayi open booking nahi hai.</p>`;
  }

  const el = document.getElementById("assignedJobsList");
  const myPhone10 = normalizePhone10(activeWorker.phone);
  const mine = relevantBookings.filter(b => myPhone10 && normalizePhone10(b.assignedWorkerPhone) === myPhone10);
  if (!mine.length) {
    el.innerHTML = `<p style="font-size:12px; color:#64748b;">Abhi koi booking assign nahi hui hai.</p>`;
    return;
  }
  el.innerHTML = mine.map(b => {
    const docKey = escapeHtml(b.docId || b.id);
    const mapBtn = (b.lat != null && b.lng != null)
      ? `<a href="https://maps.google.com/?q=${encodeURIComponent(b.lat)},${encodeURIComponent(b.lng)}" target="_blank" rel="noopener" class="btn btn-loc btn-sm">📍 Customer Map</a>`
      : "";
    const waBtn = `<a href="${escapeHtml(buildStaffAssignWhatsappUrl(b, activeWorker.phone))}" target="_blank" rel="noopener" class="btn btn-dark btn-sm">📲 WhatsApp Details</a>`;
    return `
      <div class="order-item">
        <div style="display:flex; justify-content:space-between;">
          <strong>#${escapeHtml(b.id)} - ${escapeHtml(b.service)}</strong>
          <span class="badge">${escapeHtml(b.status || "Assigned")}</span>
        </div>
        <div><strong>Customer:</strong> ${escapeHtml(b.customerName)} | 📞 <a href="tel:${escapeHtml(b.customerPhone)}">${escapeHtml(b.customerPhone)}</a></div>
        <div><strong>Address:</strong> ${escapeHtml(b.address)}</div>
        <div><strong>Date:</strong> ${escapeHtml(b.date)} | <strong>Total Bill:</strong> ₹${getBookingAmount(b)}</div>
        ${mapBtn}
        ${waBtn}
        <button type="button" class="btn btn-success btn-sm" onclick="openJobReportModal('${docKey}')">
          🧾 Bill, Samaan Photo & Signature Bhejein
        </button>
      </div>
    `;
  }).join("");
}

// ---------------- ROLE-SCOPED REALTIME LISTENERS ----------------
function detachBookingsListener() {
  if (bookingsUnsub) {
    try { bookingsUnsub(); } catch (_) {}
    bookingsUnsub = null;
  }
}

function syncBookingsListenerScope() {
  detachBookingsListener();
  bookings = [];

  if (currentPortal === "owner" && currentOwner) {
    updateOwnerSyncStatus("⏳ Firestore se bookings load ho rahi hain...");
    bookingsUnsub = onSnapshot(collection(db, "bookings"), (snap) => {
      bookings = snap.docs
        .map(d => ({ docId: d.id, ...d.data() }))
        .sort((a, b) => getCreatedAtMs(b) - getCreatedAtMs(a));
      updateOwnerSyncStatus(`✅ Live Connected • Total Bookings: ${bookings.length}`);
      if (currentPortal === "owner" && currentOwner) renderOwnerAll();
    }, (err) => {
      console.error("Firestore Live Sync Error:", err);
      updateOwnerSyncStatus("❌ Booking Load Error: " + err.message, true);
      alert("⚠️ Live Data Error: " + err.message);
    });
    return;
  }

  if (currentPortal === "bm" && activeBm && isBmRegistered(activeBm)) {
    bookingsUnsub = onSnapshot(
      query(collection(db, "bookings"), where("branch", "==", activeBm.branch)),
      (snap) => {
        bookings = snap.docs
          .map(d => ({ docId: d.id, ...d.data() }))
          .sort((a, b) => getCreatedAtMs(b) - getCreatedAtMs(a));
        if (currentPortal === "bm" && activeBm && isBmRegistered(activeBm)) renderBmBookings();
      },
      (err) => {
        console.error("BM Live Sync Error:", err);
        alert("⚠️ BM Live Data Error: " + err.message);
      }
    );
    return;
  }

  if (currentPortal === "technician" && activeWorker && isWorkerRegistered(activeWorker)) {
    const myPhone10 = normalizePhone10(activeWorker.phone);
    bookingsUnsub = onSnapshot(
      query(collection(db, "bookings"), where("branch", "==", activeWorker.branch)),
      (snap) => {
        const list = snap.docs
          .map(d => ({ docId: d.id, ...d.data() }))
          .filter(item => doesBookingMatchWorkerService(item, activeWorker))
          .sort((a, b) => getCreatedAtMs(b) - getCreatedAtMs(a));
        bookings = list;

        if (!assignedListenerReady) {
          seenAssignedKeys = new Set(list.map(item => `${item.docId || item.id}_${item.status || ""}`));
          assignedListenerReady = true;
        } else {
          list.forEach(item => {
            const key = `${item.docId || item.id}_${item.status || ""}`;
            const isMine = myPhone10 && normalizePhone10(item.assignedWorkerPhone) === myPhone10;
            const isOpen = !item.assignedWorkerPhone && item.status !== "Completed";
            if (!seenAssignedKeys.has(key) && (isMine || isOpen) && item.status !== "Completed") {
              seenAssignedKeys.add(key);
              notifyStaffNewBooking(item);
            }
          });
        }

        if (currentPortal === "technician" && activeWorker && isWorkerRegistered(activeWorker)) renderAssignedJobs();
      },
      (err) => {
        console.error("Tech Sync Error:", err);
        alert("⚠️ Tech Live Data Error: " + err.message);
      }
    );
  }
}

function clearBaseListeners() {
  unsubListeners.forEach(fn => { try { fn(); } catch (_) {} });
  unsubListeners = [];
}

function initListeners() {
  clearBaseListeners();

  unsubListeners.push(onSnapshot(collection(db, "workerLocations"), (snap) => {
    const map = {}; snap.forEach(d => { map[d.id] = d.data(); }); workerLocations = map;
    if (currentPortal === "owner" && currentOwner) { renderOnlineWorkersForOwner(); renderWorkersDirectory(); }
    if (currentPortal === "bm" && activeBm && isBmRegistered(activeBm)) renderBmWorkersList();
    if (currentPortal === "technician" && activeWorker && isWorkerRegistered(activeWorker)) syncWorkerOnlineDutyBadge();
  }, (err) => console.error("workerLocations error:", err)));

  unsubListeners.push(onSnapshot(collection(db, "workerProfiles"), (snap) => {
    const map = {}; snap.forEach(d => { map[d.id] = d.data(); }); workerProfiles = map;
    if (currentPortal === "owner" && currentOwner) { renderOnlineWorkersForOwner(); renderWorkersDirectory(); }
    if (currentPortal === "bm" && activeBm && isBmRegistered(activeBm)) renderBmWorkersList();
    if (currentPortal === "technician" && activeWorker) {
      const k = getWorkerKey(activeWorker);
      if (map[k]) {
        activeWorker = { ...activeWorker, ...map[k] };
        syncWorkerUI();
      }
    }
  }, (err) => console.error("workerProfiles error:", err)));

  unsubListeners.push(onSnapshot(collection(db, "bmProfiles"), (snap) => {
    const map = {}; snap.forEach(d => { map[d.id] = d.data(); }); bmProfiles = map;
    if (currentPortal === "owner" && currentOwner) renderOwnerBmSection();
    if (currentPortal === "bm" && activeBm) {
      const k = activeBm.docKey || makeProfileDocKey(activeBm.email, activeBm.phone);
      if (map[k]) {
        activeBm = { ...activeBm, ...map[k] };
        syncBmUI();
      }
    }
  }, (err) => console.error("bmProfiles error:", err)));
}

onAuthStateChanged(auth, () => {});

document.getElementById("custDate").value = getLocalTodayString();
toggleTxnField();
toggleWorkerRegPayoutFields();
toggleBmRegPayoutFields();
renderDocsPreview("wRegDocsPreview", workerRegDocs);
renderDocsPreview("bmRegDocsPreview", bmRegDocs);
renderServiceTiles();
updateNotifStatusLabel();
initListeners();
selectLoginRole("customer");
switchPortal("login");
</script>
</body>
</html>


