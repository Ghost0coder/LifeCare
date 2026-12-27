/* ==========================================================================
   LifeCare — Core JavaScript & Demonstration Data
   Plain Vanilla JS (Zero Frameworks)
   Note: All donor, request, and hospital records are fictional DEMO DATA.
   No personal donor information is stored or exposed publicly.
   ========================================================================== */

'use strict';

const LIFECARE_DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha',
  'Kottayam', 'Idukki', 'Ernakulam', 'Thrissur',
  'Palakkad', 'Malappuram', 'Kozhikode', 'Wayanad',
  'Kannur', 'Kasaragod'
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const COMPAT = {
  'A+':  { give: ['A+', 'AB+'], take: ['A+', 'A-', 'O+', 'O-'] },
  'A-':  { give: ['A+', 'A-', 'AB+', 'AB-'], take: ['A-', 'O-'] },
  'B+':  { give: ['B+', 'AB+'], take: ['B+', 'B-', 'O+', 'O-'] },
  'B-':  { give: ['B+', 'B-', 'AB+', 'AB-'], take: ['B-', 'O-'] },
  'AB+': { give: ['AB+'], take: BLOOD_GROUPS },
  'AB-': { give: ['AB+', 'AB-'], take: ['A-', 'B-', 'AB-', 'O-'] },
  'O+':  { give: ['O+', 'A+', 'B+', 'AB+'], take: ['O+', 'O-'] },
  'O-':  { give: BLOOD_GROUPS, take: ['O-'] }
};

const THOUGHTS = [
  '“One pint of blood can help save up to three lives.”',
  '“You don’t need a cape to be a hero — just twenty minutes and a willing heart.”',
  '“The blood you donate today gives someone another tomorrow.”',
  '“Kindness flows strongest when shared freely with strangers.”',
  '“Healthy habits keep you ready to help when your community needs you.”',
  '“Every drop counts. Every donor matters.”'
];

const DEMO_DONORS = [
  { id: 'LC-101', name: 'Sample Donor #101 (Demo)', bloodGroup: 'O+', district: 'Ernakulam', area: 'Civic Zone (Sample)', status: 'Available', lastDonation: '2026-07-14', donationsCount: 6, maskedContact: 'Masked (+00 XXXX 0101)', mapX: 46, mapY: 54 },
  { id: 'LC-102', name: 'Sample Donor #102 (Demo)', bloodGroup: 'A+', district: 'Thiruvananthapuram', area: 'Park Sector (Sample)', status: 'Available', lastDonation: '2026-08-02', donationsCount: 4, maskedContact: 'Masked (+00 XXXX 0102)', mapX: 62, mapY: 86 },
  { id: 'LC-103', name: 'Sample Donor #103 (Demo)', bloodGroup: 'B-', district: 'Kozhikode', area: 'Beach Road (Sample)', status: 'Available', lastDonation: '2026-06-21', donationsCount: 8, maskedContact: 'Masked (+00 XXXX 0103)', mapX: 34, mapY: 32 },
  { id: 'LC-104', name: 'Sample Donor #104 (Demo)', bloodGroup: 'AB+', district: 'Thrissur', area: 'Round South (Sample)', status: 'Cooldown', lastDonation: '2026-11-18', donationsCount: 3, maskedContact: 'Masked (+00 XXXX 0104)', mapX: 44, mapY: 46 },
  { id: 'LC-105', name: 'Sample Donor #105 (Demo)', bloodGroup: 'O-', district: 'Kottayam', area: 'Hilltop Ward (Sample)', status: 'Available', lastDonation: '2026-05-10', donationsCount: 11, maskedContact: 'Masked (+00 XXXX 0105)', mapX: 54, mapY: 64 },
  { id: 'LC-106', name: 'Sample Donor #106 (Demo)', bloodGroup: 'A-', district: 'Kannur', area: 'Fort Lane (Sample)', status: 'Available', lastDonation: '2026-08-19', donationsCount: 5, maskedContact: 'Masked (+00 XXXX 0106)', mapX: 28, mapY: 20 },
  { id: 'LC-107', name: 'Sample Donor #107 (Demo)', bloodGroup: 'B+', district: 'Kollam', area: 'Lakeview Block (Sample)', status: 'Cooldown', lastDonation: '2026-11-29', donationsCount: 2, maskedContact: 'Masked (+00 XXXX 0107)', mapX: 54, mapY: 77 },
  { id: 'LC-108', name: 'Sample Donor #108 (Demo)', bloodGroup: 'AB-', district: 'Palakkad', area: 'East Gate (Sample)', status: 'Available', lastDonation: '2026-04-28', donationsCount: 7, maskedContact: 'Masked (+00 XXXX 0108)', mapX: 56, mapY: 41 },
  { id: 'LC-109', name: 'Sample Donor #109 (Demo)', bloodGroup: 'O+', district: 'Alappuzha', area: 'Canal Side (Sample)', status: 'Available', lastDonation: '2026-07-30', donationsCount: 9, maskedContact: 'Masked (+00 XXXX 0109)', mapX: 44, mapY: 67 },
  { id: 'LC-110', name: 'Sample Donor #110 (Demo)', bloodGroup: 'B+', district: 'Wayanad', area: 'Green Ridge (Sample)', status: 'Available', lastDonation: '2026-06-11', donationsCount: 5, maskedContact: 'Masked (+00 XXXX 0110)', mapX: 42, mapY: 24 }
];

const DEMO_REQUESTS = [
  { id: 'a1f4c9d2e8b071356c2a', patient: 'Demo Case #201', bloodGroup: 'O-', units: 2, district: 'Kottayam', hospital: 'Demo District General (Placeholder)', urgency: 'Critical', status: 'Pending', date: '2026-12-27' },
  { id: 'b7e2d1a9c4f682035d1e', patient: 'Demo Case #202', bloodGroup: 'A+', units: 1, district: 'Ernakulam', hospital: 'Sample City Medical (Placeholder)', urgency: 'Urgent', status: 'Accepted', date: '2026-12-26' },
  { id: 'c3d8e5f1a2b947016e3f', patient: 'Demo Case #203', bloodGroup: 'B-', units: 2, district: 'Kozhikode', hospital: 'Demo Coastal Health (Placeholder)', urgency: 'Normal', status: 'Pending', date: '2026-12-25' },
  { id: 'd9a2b6c4e1f308527a4b', patient: 'Demo Case #204', bloodGroup: 'AB+', units: 1, district: 'Thrissur', hospital: 'Sample Regional Clinic (Placeholder)', urgency: 'Urgent', status: 'Completed', date: '2026-12-24' }
];

const DEMO_HOSPITALS = [
  { id: 'HSP-01', name: 'Demo Ernakulam Medical Center', district: 'Ernakulam', type: 'General Hospital', verificationStatus: 'Demo Placeholder', bloodBank: true, emergency24x7: true, address: '100 Sample Civic Ave, Ernakulam (Placeholder)', phone: '+00 (000) 000-0101 (Demo)', hours: '24/7 Emergency • Blood Bank (Sample)', services: ['Blood Bank', '24/7 Emergency', 'Trauma Care'] },
  { id: 'HSP-02', name: 'Sample Capital Care Hospital', district: 'Thiruvananthapuram', type: 'Multi-Specialty', verificationStatus: 'Demo Placeholder', bloodBank: true, emergency24x7: true, address: '24 Sample Park Road, Thiruvananthapuram (Placeholder)', phone: '+00 (000) 000-0102 (Demo)', hours: '24/7 Emergency • OPD 09:00–17:00 (Sample)', services: ['Blood Bank', 'ICU', 'Maternity'] },
  { id: 'HSP-03', name: 'Demo Coastal Health Institute', district: 'Kozhikode', type: 'Specialty Center', verificationStatus: 'Verification Pending', bloodBank: true, emergency24x7: true, address: '8 Harbor Demo Way, Kozhikode (Placeholder)', phone: '+00 (000) 000-0103 (Demo)', hours: 'Verify hours before real use', services: ['Blood Bank', 'Cardiology', 'Emergency'] },
  { id: 'HSP-04', name: 'Sample Thrissur Community Clinic', district: 'Thrissur', type: 'Community Clinic', verificationStatus: 'Demo Placeholder', bloodBank: false, emergency24x7: false, address: '55 Round Demo Lane, Thrissur (Placeholder)', phone: '+00 (000) 000-0104 (Demo)', hours: 'Mon–Sat 08:30–18:30 (Sample)', services: ['Primary Care', 'Screening'] },
  { id: 'HSP-05', name: 'Demo Kottayam Regional Hospital', district: 'Kottayam', type: 'General Hospital', verificationStatus: 'Verification Pending', bloodBank: true, emergency24x7: true, address: '19 Hilltop Demo Road, Kottayam (Placeholder)', phone: '+00 (000) 000-0105 (Demo)', hours: '24/7 Emergency (Placeholder)', services: ['Blood Bank', 'Pediatrics', 'Emergency'] },
  { id: 'HSP-06', name: 'Sample Kannur Care & Labs', district: 'Kannur', type: 'Community Clinic', verificationStatus: 'Demo Placeholder', bloodBank: false, emergency24x7: true, address: '72 Fort Demo Street, Kannur (Placeholder)', phone: '+00 (000) 000-0106 (Demo)', hours: 'Daily 07:30–22:00 (Sample)', services: ['Diagnostics', 'First Aid'] }
];

const DEMO_ARTICLES = [
  { id: 'ART-01', title: 'Before & After You Donate Blood', category: 'Blood Donation', readTime: '4 min read', image: '/LifeCare/assets/images/health-donation.jpg', excerpt: 'Simple hydration, iron-rich meals, and brief rest make voluntary blood donation comfortable and safe.', content: ['Voluntary donation is medically supervised and usually takes under an hour from registration to refreshments.', 'Hydrate well and eat a balanced low-fat meal 2–3 hours before visiting a licensed blood bank.'], points: ['Drink extra water before and after donating.', 'Rest 10–15 minutes with a light snack afterwards.', 'Avoid strenuous exercise for the rest of the day.'] },
  { id: 'ART-02', title: 'Home First-Aid Kit Checklist', category: 'First Aid', readTime: '5 min read', image: '/LifeCare/assets/images/health-firstaid.jpg', excerpt: 'Organize sterile bandages, antiseptic wipes, thermometer, and emergency numbers for quick family response.', content: ['Keep your household kit in a cool, dry place out of children’s reach and check expiry dates twice a year.'], points: ['Assorted bandages, sterile gauze, and medical tape.', 'Digital thermometer, tweezers, and disposable gloves.', 'Printed list of local verified hospital and emergency numbers (112 / 108).'] },
  { id: 'ART-03', title: 'Iron-Rich Foods & Hydration', category: 'General Health', readTime: '4 min read', image: '/LifeCare/assets/images/health-wellness.jpg', excerpt: 'Everyday foods that support healthy hemoglobin levels and how vitamin C improves iron absorption.', content: ['Healthy hemoglobin carries oxygen throughout your body and is checked before every blood donation.'], points: ['Eat lentils, spinach, beans, dates, eggs, or lean meats regularly.', 'Pair plant iron with citrus fruits or berries for better absorption.', 'Consult a doctor before starting iron supplements.'] },
  { id: 'ART-04', title: 'Understanding Blood Compatibility', category: 'Blood Donation', readTime: '3 min read', image: '/LifeCare/assets/images/hero-blood-donation.jpg', excerpt: 'Why O-negative red cells are vital in emergencies and why lab cross-matching is always required.', content: ['Blood is grouped by ABO and Rh systems. Compatibility charts are educational — hospitals always perform laboratory cross-matching before any transfusion.'], points: ['O- red cells can be transfused across groups in emergencies.', 'AB+ individuals can generally receive red cells from all groups.', 'Always rely on licensed blood banks.'] },
  { id: 'ART-05', title: 'Safe Steps for Minor Cuts & Burns', category: 'First Aid', readTime: '4 min read', image: '/LifeCare/assets/images/health-firstaid.jpg', excerpt: 'Clean initial wound care reduces infection risk while helping recognize serious emergencies.', content: ['For deep bleeding, electrical burns, or severe injury, call 112 immediately and seek urgent hospital care.'], points: ['Apply gentle firm pressure with clean gauze to slow minor bleeding.', 'Cool minor burns under gently running cool water for 10–20 minutes.', 'Never pop blisters or apply butter/toothpaste to burns.'] },
  { id: 'ART-06', title: 'Preventive Health Checkups', category: 'General Health', readTime: '5 min read', image: '/LifeCare/assets/images/hospital-care.jpg', excerpt: 'Routine blood pressure checks, sleep habits, and annual screenings catch health changes early.', content: ['Preventive wellness helps individuals and families stay energetic and prepared long before emergencies arise.'], points: ['Track blood pressure and basic blood panels annually.', 'Aim for 7–8 hours of regular sleep and daily walking.', 'Keep allergies and current medicines listed in your phone.'] }
];

const HEALTHY_FOODS = [
  { name: 'Spinach', icon: '🥬', tag: 'Iron & Folate', color: '#1e9e5a', info: 'Rich in plant iron, folate, and vitamins A & K that support healthy red blood cell production.', tip: 'Pair with lemon juice or oranges to boost iron absorption.' },
  { name: 'Pomegranate', icon: '🍎', tag: 'Antioxidants', color: '#d7263d', info: 'Packed with vitamin C, potassium, and antioxidants that support circulation and energy.', tip: 'Enjoy fresh seeds as a mid-morning snack.' },
  { name: 'Beetroot', icon: '🍠', tag: 'Nitrates & Iron', color: '#9d174d', info: 'Contains natural nitrates, folate, and iron supporting healthy blood flow and stamina.', tip: 'Lightly roasted, grated into salads, or blended.' },
  { name: 'Dates', icon: '🌴', tag: 'Natural Energy', color: '#92400e', info: 'Good source of natural sugars, iron, fiber, and potassium for quick gentle energy.', tip: 'A great post-donation snack alongside water.' },
  { name: 'Oranges', icon: '🍊', tag: 'Vitamin C', color: '#ea580c', info: 'High in vitamin C, which helps the body absorb non-heme iron from plant foods.', tip: 'Drink fresh or eat whole fruit after iron-rich meals.' },
  { name: 'Lentils (Dal)', icon: '🥣', tag: 'Plant Protein', color: '#b45309', info: 'Excellent everyday staple providing iron, folate, zinc, and steady complex carbohydrates.', tip: 'Add tomatoes or a squeeze of lime when serving.' },
  { name: 'Bananas', icon: '🍌', tag: 'Potassium', color: '#ca8a04', info: 'Provides quick energy, vitamin B6, and potassium to help restore comfort after donation.', tip: 'Ideal before or after a voluntary donation.' },
  { name: 'Eggs', icon: '🥚', tag: 'Vitamin B12', color: '#d97706', info: 'Supplies high-quality protein, iron, and vitamin B12 needed for healthy red blood cells.', tip: 'Boiled or scrambled makes a balanced breakfast.' },
  { name: 'Watermelon', icon: '🍉', tag: 'Hydration', color: '#e11d48', info: 'Over 90% water with refreshing electrolytes and lycopene to support daily hydration.', tip: 'Helpful on warm days before donating.' },
  { name: 'Almonds', icon: '🌰', tag: 'Healthy Fats', color: '#78350f', info: 'Contains vitamin E, magnesium, iron, and healthy fats for heart and cell wellness.', tip: 'A small unsalted handful daily works well.' },
  { name: 'Broccoli', icon: '🥦', tag: 'Iron + Vit C', color: '#15803d', info: 'Uniquely combines iron with vitamin C and fiber in one nutrient-dense vegetable.', tip: 'Lightly steam to retain vitamin C.' },
  { name: 'Berries', icon: '🍇', tag: 'Heart Health', color: '#6d28d9', info: 'Rich in anthocyanins, vitamin C, and fiber supporting vascular and immune health.', tip: 'Add to oats or plain yogurt.' },
  { name: 'Chickpeas', icon: '🥗', tag: 'Iron & Fiber', color: '#a16207', info: 'Filling legume rich in iron, folate, and plant protein supporting long-term blood health.', tip: 'Enjoy spiced, in salads, or as hummus.' },
  { name: 'Coconut Water', icon: '🥥', tag: 'Electrolytes', color: '#0f766e', info: 'Natural, light hydrating drink containing potassium and sodium to replenish fluids.', tip: 'Great refresher after donating on hot days.' },
  { name: 'Pumpkin Seeds', icon: '🌻', tag: 'Iron & Zinc', color: '#4d7c0f', info: 'Small nutrient powerhouse high in iron, magnesium, and zinc for recovery.', tip: 'Sprinkle over fruit bowls or porridge.' },
  { name: 'Plain Water', icon: '💧', tag: 'Essential', color: '#1a73e8', info: 'Staying well hydrated keeps blood volume steady and reduces post-donation dizziness.', tip: 'Aim for steady sips throughout the day.' }
];

const MEDICINES_INFO = [
  { name: 'Paracetamol', icon: '💊', use: 'Fever & mild pain', note: 'Common over-the-counter option for mild aches or fever. Follow package dose limits carefully — excess harms the liver.' },
  { name: 'ORS (Oral Rehydration)', icon: '🥤', use: 'Mild dehydration', note: 'Replaces lost water and salts after vomiting, diarrhea, or heat exhaustion. Mix with clean drinking water as directed.' },
  { name: 'Antiseptic Solution', icon: '🧴', use: 'Minor wound care', note: 'For external cleaning of small cuts and scrapes only. Do not use deep inside wounds or near eyes.' },
  { name: 'Iron Supplements', icon: '🩸', use: 'Diagnosed deficiency', note: 'Only take iron tablets if advised by a qualified doctor after blood testing. Overuse can cause stomach upset or iron overload.' },
  { name: 'Folic Acid', icon: '🟡', use: 'Red blood cell support', note: 'Often prescribed for certain anemias or pregnancy nutrition. Ask a clinician for the right daily dose.' },
  { name: 'Vitamin B12', icon: '✨', use: 'Nerve & blood health', note: 'Supports red blood cell production and energy; especially important for strict vegetarian diets when deficient.' },
  { name: 'Antihistamine (OTC)', icon: '🌿', use: 'Mild allergy relief', note: 'Used for minor sneezing or itching; some types cause drowsiness. Seek emergency care (112) for throat swelling or breathing trouble.' },
  { name: 'Hydrocortisone Cream', icon: '🩹', use: 'Minor skin irritation', note: 'Short-term topical relief for mild insect bites or rashes. Avoid broken skin or face without medical advice.' },
  { name: 'Saline Nasal Spray', icon: '💨', use: 'Dry or blocked nose', note: 'Gentle non-medicated salt water spray safe for everyday nasal congestion relief.' },
  { name: 'Cough Syrup (OTC)', icon: '🥄', use: 'Short-term cough', note: 'Use only as directed for age and symptom type. Persistent cough (> 2 weeks) needs doctor evaluation.' },
  { name: 'Antacid', icon: '🫧', use: 'Occasional acidity', note: 'Helps brief heartburn or indigestion. Frequent symptoms should be reviewed by a physician.' },
  { name: 'Cold Compress Pack', icon: '🧊', use: 'Sprains & swelling', note: 'Wrap in a thin cloth before applying to minor bumps or sprains for 15–20 minutes.' }
];

/* Helpers
   ========================================================================== */
function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(msg) {
  let wrap = document.querySelector('.toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    wrap.setAttribute('aria-live', 'polite');
    document.body.appendChild(wrap);
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  window.setTimeout(() => el.remove(), 3200);
}

function openPop(title, html) {
  let back = document.getElementById('pop');
  if (!back) {
    back = document.createElement('div');
    back.id = 'pop';
    back.className = 'modal-back';
    back.setAttribute('role', 'dialog');
    back.setAttribute('aria-modal', 'true');
    back.innerHTML = `<div class="modal-box"><div class="modal-head"><h3 id="popTitle"></h3><button type="button" class="modal-x" data-close-pop aria-label="Close">×</button></div><div id="popBody"></div></div>`;
    document.body.appendChild(back);
  }
  document.getElementById('popTitle').textContent = title;
  document.getElementById('popBody').innerHTML = html;
  back.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePop() {
  const back = document.getElementById('pop');
  if (!back) return;
  back.classList.remove('open');
  document.body.style.overflow = '';
}

function setupPopListeners() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-pop]') || e.target.id === 'pop') closePop();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePop();
  });
}

/* Theme Toggle (only UI preference stored, never PII)
   ========================================================================== */
function setupTheme() {
  const btn = document.getElementById('theme');
  const saved = (() => {
    try { return window.localStorage.getItem('lifecare-theme'); } catch { return null; }
  })();
  const preferDark = saved ? saved === 'dark' : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  function apply(dark) {
    document.body.classList.toggle('dark', dark);
    if (btn) {
      btn.textContent = dark ? '☀️' : '🌙';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
    try { window.localStorage.setItem('lifecare-theme', dark ? 'dark' : 'light'); } catch {}
  }

  apply(preferDark);
  btn?.addEventListener('click', () => apply(!document.body.classList.contains('dark')));
}

/* Active Nav Highlighting (clean /LifeCare/ & legacy .html URLs)
   ========================================================================== */
function getRouteSlug(pathname) {
  let clean = (pathname || '/').split('?')[0].split('#')[0];
  clean = clean.replace(/^\/lifecare(?=\/|$)/i, '').replace(/^\/+|\/+$/g, '');
  if (!clean || clean === 'index' || clean === 'index.html') return '';
  if (clean.endsWith('.html')) clean = clean.slice(0, -5);
  return clean;
}

function setupActiveNav() {
  const slug = getRouteSlug(window.location.pathname);
  document.querySelectorAll('.lc-nav a, .tabbar a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (getRouteSlug(href) === slug) {
      a.classList.add('on');
      a.setAttribute('aria-current', 'page');
    }
  });
}

function populateDistricts() {
  document.querySelectorAll('select[data-populate="districts"]').forEach((sel) => {
    if (sel.options.length > 1) return;
    LIFECARE_DISTRICTS.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      sel.appendChild(opt);
    });
  });
}

/* Rotating Thought Quote (Home)
   ========================================================================== */
function setupThoughts() {
  const el = document.getElementById('thought');
  if (!el) return;
  let i = 0;
  window.setInterval(() => {
    i = (i + 1) % THOUGHTS.length;
    el.style.opacity = '0';
    window.setTimeout(() => {
      el.textContent = THOUGHTS[i];
      el.style.transition = 'opacity 320ms ease';
      el.style.opacity = '1';
    }, 200);
  }, 4200);
}

/* Blood Compatibility Explorer (Home)
   ========================================================================== */
function setupCompatibility() {
  const chipsEl = document.getElementById('compatChips');
  const outEl = document.getElementById('compatReadout');
  const tblBody = document.getElementById('ctableBody');
  if (!chipsEl || !outEl) return;

  function selectGroup(grp) {
    chipsEl.querySelectorAll('[data-compat]').forEach((b) => b.classList.toggle('on', b.getAttribute('data-compat') === grp));
    const info = COMPAT[grp];
    if (!info) return;
    outEl.innerHTML = `
      <div class="compat-box"><small>Group <b>${esc(grp)}</b> can donate red cells to</small><strong>${esc(info.give.join(', '))}</strong></div>
      <div class="compat-box"><small>Group <b>${esc(grp)}</b> can receive red cells from</small><strong>${esc(info.take.join(', '))}</strong></div>
    `;
  }

  chipsEl.innerHTML = BLOOD_GROUPS.map((g) => `<button type="button" class="chip-btn" data-compat="${g}">${g}</button>`).join('');
  chipsEl.querySelectorAll('[data-compat]').forEach((btn) => {
    btn.addEventListener('click', () => selectGroup(btn.getAttribute('data-compat')));
  });
  selectGroup('O-');

  if (tblBody) {
    tblBody.innerHTML = BLOOD_GROUPS.map((g) => `
      <tr>
        <td><strong style="color:var(--red);">${g}</strong></td>
        <td>${COMPAT[g].give.join(', ')}</td>
        <td>${COMPAT[g].take.join(', ')}</td>
      </tr>
    `).join('');
  }
}

/* Find Donors Page
   ========================================================================== */
function initFindDonors() {
  const form = document.getElementById('donorSearchForm');
  const listEl = document.getElementById('donorResults');
  if (!form || !listEl) return;

  const bloodSel = document.getElementById('filterBloodGroup');
  const distSel = document.getElementById('filterDistrict');
  const statusSel = document.getElementById('filterStatus');
  const resetBtn = document.getElementById('resetDonorFilters');
  const geoBtn = document.getElementById('geoPreviewBtn');
  const countEl = document.getElementById('donorResultCount');
  const pinsLayer = document.getElementById('mapPinsLayer');
  const aboStrip = document.getElementById('mapAboStrip');
  const showAllBtn = document.getElementById('mapShowAllBtn');

  let activePin = null;

  function grpClass(bg) {
    if (bg.startsWith('AB')) return 'grp-AB';
    return `grp-${bg[0]}`;
  }

  function render() {
    const bg = bloodSel?.value || '';
    const dist = distSel?.value || '';
    const st = statusSel?.value || '';

    const rows = DEMO_DONORS.filter((d) => (!bg || d.bloodGroup === bg) && (!dist || d.district === dist) && (!st || d.status === st));
    if (countEl) countEl.innerHTML = `Showing <strong>${rows.length}</strong> of ${DEMO_DONORS.length} demonstration donor records`;

    if (aboStrip) {
      aboStrip.querySelectorAll('[data-abo]').forEach((b) => b.classList.toggle('on', b.getAttribute('data-abo') === bg));
    }

    if (pinsLayer) {
      pinsLayer.innerHTML = rows.map((d) => `
        <button type="button" class="map-pin ${grpClass(d.bloodGroup)} ${activePin === d.id ? 'active' : ''}"
          style="left:${d.mapX}%;top:${d.mapY}%;" data-pin="${esc(d.id)}"
          aria-label="${esc(d.name)} ${esc(d.bloodGroup)} in ${esc(d.district)}">${esc(d.bloodGroup)}</button>
      `).join('');
      pinsLayer.querySelectorAll('[data-pin]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activePin = btn.getAttribute('data-pin');
          const d = DEMO_DONORS.find((x) => x.id === activePin);
          render();
          if (d) {
            openPop(`${d.name} (${d.bloodGroup})`, `
              <div class="card warn" style="margin-bottom:12px;"><strong>Demonstration Profile</strong>Approximate sample pin on offline map sketch. Real Leaflet.js map & verified consent relay arrive in the PHP/MySQL phase.</div>
              <p><strong>District:</strong> ${esc(d.district)} — ${esc(d.area)}<br />
              <strong>Status:</strong> ${esc(d.status)} (Demo)<br />
              <strong>Contact:</strong> ${esc(d.maskedContact)}</p>
              <a class="btn" href="/LifeCare/blood-requests">Request blood →</a>
            `);
          }
        });
      });
    }

    if (!rows.length) {
      listEl.innerHTML = `<div class="card" style="text-align:center;"><strong>No matching demo donors found.</strong><p class="note" style="margin:6px 0 12px;">Try clearing a filter or selecting another blood group.</p><button type="button" class="btn sm" id="inlineResetDonors">Show all</button></div>`;
      document.getElementById('inlineResetDonors')?.addEventListener('click', resetAll);
      return;
    }

    listEl.innerHTML = rows.map((d) => `
      <article class="card card-hover rec ${activePin === d.id ? 'highlighted' : ''}" data-card-id="${esc(d.id)}">
        <div class="grp-pill">${esc(d.bloodGroup)}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <strong style="color:var(--dark);font-size:1rem;">${esc(d.name)}</strong>
            <span style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="badge ${d.status === 'Available' ? 'badge-ok' : 'badge-gray'}">${esc(d.status)} (Demo)</span>
              <span class="badge badge-warn">Sample</span>
            </span>
          </div>
          <small>📍 ${esc(d.district)} • ${esc(d.area)} • Last sample donation: ${esc(d.lastDonation)}</small>
          <small>🔒 ${esc(d.maskedContact)}</small>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn sm" data-req-donor="${esc(d.id)}">Request contact (Preview)</button>
            <button type="button" class="btn outline sm" data-focus-donor="${esc(d.id)}">Locate on map</button>
          </div>
        </div>
      </article>
    `).join('');

    listEl.querySelectorAll('[data-focus-donor]').forEach((b) => {
      b.addEventListener('click', () => {
        activePin = b.getAttribute('data-focus-donor');
        render();
        document.querySelector('.mapwrap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('Sample donor zone highlighted on map preview.');
      });
    });

    listEl.querySelectorAll('[data-req-donor]').forEach((b) => {
      b.addEventListener('click', () => {
        const d = DEMO_DONORS.find((x) => x.id === b.getAttribute('data-req-donor'));
        if (!d) return;
        openPop('Privacy-Protected Request Preview', `
          <div class="card sos"><strong>No Personal Contacts Exposed</strong>LifeCare never displays real donor phone numbers publicly. Contact matching will be enabled through verified PHP & MySQL workflows.</div>
          <p>Selected: <strong>${esc(d.name)}</strong> — Blood Group <strong>${esc(d.bloodGroup)}</strong>, ${esc(d.district)}.</p>
          <a href="/LifeCare/blood-requests" class="btn">Open Blood Request Form →</a>
        `);
      });
    });
  }

  function resetAll() {
    form.reset();
    if (bloodSel) bloodSel.value = '';
    if (distSel) distSel.value = '';
    if (statusSel) statusSel.value = '';
    activePin = null;
    if (window.location.search && window.history.replaceState) window.history.replaceState({}, '', window.location.pathname);
    render();
    showToast('Donor filters cleared.');
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('blood') && bloodSel) bloodSel.value = params.get('blood');
  if (params.get('district') && distSel) distSel.value = params.get('district');

  aboStrip?.querySelectorAll('[data-abo]').forEach((b) => {
    b.addEventListener('click', () => {
      if (bloodSel) bloodSel.value = b.getAttribute('data-abo');
      render();
    });
  });

  showAllBtn?.addEventListener('click', resetAll);
  resetBtn?.addEventListener('click', resetAll);
  geoBtn?.addEventListener('click', () => showToast('GPS filtering activates when Leaflet.js & backend are connected.'));
  form.addEventListener('submit', (e) => { e.preventDefault(); render(); });
  bloodSel?.addEventListener('change', render);
  distSel?.addEventListener('change', render);
  statusSel?.addEventListener('change', render);

  render();
}

/* Blood Requests Board + Tracking Lookup
   ========================================================================== */
function renderRecentRequestsBoard(extra = []) {
  const board = document.getElementById('recentRequestsBoard');
  if (!board) return;
  const all = [...extra, ...DEMO_REQUESTS];
  window.__lcAllRequests = all;

  board.innerHTML = all.map((r) => `
    <article class="card" style="border-left:5px solid ${r.urgency === 'Critical' ? 'var(--red)' : r.urgency === 'Urgent' ? '#d97706' : '#2563eb'};">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="grp-pill" style="min-width:40px;height:30px;font-size:0.82rem;">${esc(r.bloodGroup)}</span>
          <strong style="color:var(--dark);">${esc(r.patient)}</strong>
        </div>
        <span class="badge ${r.urgency === 'Critical' ? 'badge-red' : r.urgency === 'Urgent' ? 'badge-warn' : 'badge-info'}">${esc(r.urgency)}</span>
      </div>
      <p class="note" style="margin:0 0 6px;">${esc(r.hospital)} • ${esc(r.district)} • ${esc(r.units)} unit(s) • ${esc(r.date)}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span class="badge badge-gray">Status: ${esc(r.status)}</span>
        <span class="badge badge-warn">${r.isSessionPreview ? 'Session Preview' : 'Sample'}</span>
        <code style="font-size:0.72rem;">ID: ${esc(r.id)}</code>
      </div>
    </article>
  `).join('');
}

window.LifeCareAddPreviewRequest = function (rec) {
  window.__sessionReqs = window.__sessionReqs || [];
  window.__sessionReqs.unshift(rec);
  renderRecentRequestsBoard(window.__sessionReqs);
};

function initRequestLookup() {
  const form = document.getElementById('statusLookupForm');
  const out = document.getElementById('statusLookupResult');
  if (!form || !out) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = (document.getElementById('lookupIdInput')?.value || '').trim().toLowerCase();
    const match = (window.__lcAllRequests || DEMO_REQUESTS).find((r) => r.id.toLowerCase() === id);
    if (!match) {
      out.innerHTML = `<div class="card warn" style="margin:10px 0 0;">No demo request found with ID <code>${esc(id || 'empty')}</code>. Try copying one from the cards below.</div>`;
      return;
    }
    out.innerHTML = `<div class="card ok" style="margin:10px 0 0;"><strong>${esc(match.patient)} (${esc(match.bloodGroup)})</strong> — Status: <b>${esc(match.status)}</b> • ${esc(match.hospital)} (${esc(match.district)}).</div>`;
  });
}

/* Hospitals Page
   ========================================================================== */
function initHospitals() {
  const form = document.getElementById('hospitalFilterForm');
  const grid = document.getElementById('hospitalDirectoryGrid');
  if (!form || !grid) return;

  const qEl = document.getElementById('hospitalSearchInput');
  const distEl = document.getElementById('hospitalDistrictSelect');
  const capEl = document.getElementById('hospitalServiceSelect');
  const countEl = document.getElementById('hospitalResultCount');
  const resetBtn = document.getElementById('resetHospitalFilters');

  function render() {
    const q = (qEl?.value || '').trim().toLowerCase();
    const dist = distEl?.value || '';
    const cap = capEl?.value || '';

    const rows = DEMO_HOSPITALS.filter((h) => {
      if (dist && h.district !== dist) return false;
      if (cap === 'blood-bank' && !h.bloodBank) return false;
      if (cap === 'emergency' && !h.emergency24x7) return false;
      if (cap === 'verified-pending' && h.verificationStatus !== 'Verification Pending') return false;
      if (q && !`${h.name} ${h.district} ${h.type} ${h.services.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (countEl) countEl.innerHTML = `Showing <strong>${rows.length}</strong> of ${DEMO_HOSPITALS.length} demonstration hospitals`;

    if (!rows.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;">No demo hospitals matched your filter.</div>`;
      return;
    }

    grid.innerHTML = rows.map((h) => `
      <article class="card card-hover" style="display:flex;flex-direction:column;gap:8px;border-top:4px solid ${h.verificationStatus === 'Verification Pending' ? '#2563eb' : 'var(--red)'};">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--dark);font-size:1.02rem;">${esc(h.name)}</strong>
          <span class="badge ${h.verificationStatus === 'Verification Pending' ? 'badge-info' : 'badge-warn'}">${esc(h.verificationStatus)}</span>
        </div>
        <small class="note">🏥 ${esc(h.type)} • ${esc(h.district)}</small>
        <small class="note">📍 ${esc(h.address)}</small>
        <small class="note">📞 ${esc(h.phone)}</small>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px;">
          ${h.services.map((s) => `<span class="badge badge-gray">${esc(s)}</span>`).join('')}
        </div>
        <button type="button" class="btn outline sm" style="margin-top:auto;align-self:flex-start;" data-hsp="${esc(h.id)}">View Details</button>
      </article>
    `).join('');

    grid.querySelectorAll('[data-hsp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = DEMO_HOSPITALS.find((x) => x.id === btn.getAttribute('data-hsp'));
        if (!h) return;
        openPop(h.name, `
          <div class="card warn" style="margin-bottom:12px;"><strong>Demo Placeholder — Not Verified</strong>Addresses and numbers are fictional development placeholders.</div>
          <p><strong>District:</strong> ${esc(h.district)}<br /><strong>Type:</strong> ${esc(h.type)}<br /><strong>Blood Bank (Demo):</strong> ${h.bloodBank ? 'Yes' : 'No / Referral'}<br /><strong>Address:</strong> ${esc(h.address)}<br /><strong>Phone:</strong> ${esc(h.phone)}<br /><strong>Hours:</strong> ${esc(h.hours)}</p>
        `);
      });
    });
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); render(); });
  qEl?.addEventListener('input', render);
  distEl?.addEventListener('change', render);
  capEl?.addEventListener('change', render);
  resetBtn?.addEventListener('click', () => {
    form.reset();
    if (qEl) qEl.value = '';
    if (distEl) distEl.value = '';
    if (capEl) capEl.value = '';
    render();
    showToast('Hospital filters cleared.');
  });

  render();
}

/* Health Page (Articles + Quick Eligibility Calculator)
   ========================================================================== */
function initHealth() {
  const eligForm = document.getElementById('eligForm');
  const eligOut = document.getElementById('eligResult');
  if (eligForm && eligOut) {
    eligForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const age = Number(document.getElementById('elAge').value);
      const weight = Number(document.getElementById('elWeight').value);
      const hb = Number(document.getElementById('elHb').value);
      const gap = Number(document.getElementById('elGap').value);
      const issues = [];
      if (!age || age < 18 || age > 65) issues.push('Age is typically required to be 18–65 years.');
      if (!weight || weight < 45) issues.push('Minimum body weight is generally 45 kg.');
      if (hb && hb < 12.5) issues.push('Haemoglobin is generally required to be ≥ 12.5 g/dL.');
      if (Number.isFinite(gap) && gap < 3) issues.push('Wait at least 3 months (90 days) between whole-blood donations.');

      if (issues.length) {
        eligOut.innerHTML = `<div class="card sos" style="margin:12px 0 0;"><strong>Please check with a doctor / blood bank:</strong><ul style="list-style:disc;padding-left:20px;margin:6px 0 0;">${issues.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`;
      } else {
        eligOut.innerHTML = `<div class="card ok" style="margin:12px 0 0;"><strong>Looks generally eligible (Preview Only)!</strong> Final eligibility is always confirmed by licensed blood bank physicians during check-in.</div>`;
      }
    });
  }

  const grid = document.getElementById('healthArticlesGrid');
  if (!grid) return;
  const tabs = document.querySelectorAll('[data-article-category]');
  let cat = 'All';

  function render() {
    const rows = DEMO_ARTICLES.filter((a) => cat === 'All' || a.category === cat);
    grid.innerHTML = rows.map((a) => `
      <article class="card card-hover article-card">
        <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy" />
        <div class="article-card-body">
          <div style="display:flex;gap:6px;margin-bottom:6px;">
            <span class="badge badge-red">${esc(a.category)}</span>
            <span class="badge badge-gray">${esc(a.readTime)}</span>
          </div>
          <h3 style="font-family:var(--font-serif);font-size:1.06rem;margin-bottom:6px;">${esc(a.title)}</h3>
          <p class="note" style="flex:1;margin-bottom:10px;">${esc(a.excerpt)}</p>
          <button type="button" class="btn sm" style="align-self:flex-start;" data-art="${esc(a.id)}">Read Guide →</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-art]').forEach((b) => {
      b.addEventListener('click', () => {
        const a = DEMO_ARTICLES.find((x) => x.id === b.getAttribute('data-art'));
        if (!a) return;
        openPop(a.title, `
          <img src="${esc(a.image)}" alt="${esc(a.title)}" />
          <p>${a.content.map((p) => esc(p)).join('</p><p>')}</p>
          <ul>${a.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
          <div class="card info" style="margin:12px 0 0;">Educational information only — not a substitute for professional medical advice.</div>
        `);
      });
    });
  }

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      cat = t.getAttribute('data-article-category');
      tabs.forEach((x) => x.classList.toggle('on', x === t));
      render();
    });
  });

  render();
}

/* Food & Medicines Galleries
   ========================================================================== */
function initFoodPage() {
  const grid = document.getElementById('foodGrid');
  if (!grid) return;
  grid.innerHTML = HEALTHY_FOODS.map((f, i) => `
    <button type="button" class="food-card" style="--c:${f.color};" data-food="${i}">
      <div class="emoji-halo">${f.icon}</div>
      <strong>${esc(f.name)}</strong>
      <small>${esc(f.tag)}</small>
    </button>
  `).join('');

  grid.querySelectorAll('[data-food]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = HEALTHY_FOODS[Number(btn.getAttribute('data-food'))];
      openPop(`${f.icon} ${f.name}`, `
        <span class="badge badge-ok" style="margin-bottom:10px;">${esc(f.tag)}</span>
        <p>${esc(f.info)}</p>
        <div class="card" style="background:var(--rose);margin:12px 0 0;"><strong>💡 Tip:</strong> ${esc(f.tip)}</div>
      `);
    });
  });
}

function initMedicinesPage() {
  const grid = document.getElementById('medGrid');
  if (!grid) return;
  grid.innerHTML = MEDICINES_INFO.map((m, i) => `
    <button type="button" class="med-card" style="--c:#d7263d;" data-med="${i}">
      <div class="emoji-halo">${m.icon}</div>
      <strong>${esc(m.name)}</strong>
      <small>${esc(m.use)}</small>
    </button>
  `).join('');

  grid.querySelectorAll('[data-med]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = MEDICINES_INFO[Number(btn.getAttribute('data-med'))];
      openPop(`${m.icon} ${m.name}`, `
        <span class="badge badge-red" style="margin-bottom:10px;">${esc(m.use)}</span>
        <p>${esc(m.note)}</p>
        <div class="card sos" style="margin:12px 0 0;"><strong>⚠️ Safety Reminder:</strong> Always consult a licensed doctor or pharmacist before taking any medicine. Never self-medicate in emergencies.</div>
      `);
    });
  });
}

/* Admin Preview Dashboard
   ========================================================================== */
function initAdmin() {
  const root = document.getElementById('adminRoot');
  if (!root) return;

  const donors = DEMO_DONORS.map((d) => ({ ...d }));
  const requests = DEMO_REQUESTS.map((r) => ({ ...r }));
  const hospitals = DEMO_HOSPITALS.map((h) => ({ ...h }));
  const articles = DEMO_ARTICLES.map((a) => ({ ...a, published: true }));

  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-admin-tab');
      document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.toggle('on', b === btn));
      document.querySelectorAll('.admin-panel').forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === tab));
    });
  });

  function kpis() {
    document.getElementById('kpiDonors').textContent = donors.length;
    document.getElementById('kpiAvail').textContent = donors.filter((d) => d.status === 'Available').length;
    document.getElementById('kpiReqs').textContent = requests.filter((r) => r.status !== 'Completed').length;
    document.getElementById('kpiHsps').textContent = hospitals.length;
  }

  function chart() {
    const el = document.getElementById('adminChart');
    if (!el) return;
    const data = BLOOD_GROUPS.map((g) => ({ g, c: donors.filter((d) => d.bloodGroup === g).length }));
    const max = Math.max(...data.map((x) => x.c), 1);
    el.innerHTML = data.map((x) => `
      <div class="chart-col">
        <strong style="font-size:0.78rem;">${x.c}</strong>
        <div class="chart-track"><div class="chart-fill" style="height:${Math.max((x.c / max) * 100, 10)}%;"></div></div>
        <span style="font-size:0.78rem;color:var(--muted);font-weight:700;">${x.g}</span>
      </div>
    `).join('');
  }

  function renderDonors() {
    const tb = document.getElementById('admDonors');
    if (!tb) return;
    tb.innerHTML = donors.map((d) => `
      <tr>
        <td><b>${esc(d.id)}</b></td><td>${esc(d.name)}</td><td><span class="badge badge-red">${esc(d.bloodGroup)}</span></td>
        <td>${esc(d.district)}</td><td><span class="badge ${d.status === 'Available' ? 'badge-ok' : 'badge-gray'}">${esc(d.status)}</span></td>
        <td><button type="button" class="btn outline sm" data-tog-d="${esc(d.id)}">Toggle</button></td>
      </tr>
    `).join('');
    tb.querySelectorAll('[data-tog-d]').forEach((b) => {
      b.addEventListener('click', () => {
        const d = donors.find((x) => x.id === b.getAttribute('data-tog-d'));
        d.status = d.status === 'Available' ? 'Cooldown' : 'Available';
        renderDonors(); kpis();
        showToast(`${d.id} set to ${d.status} (in-memory preview).`);
      });
    });
  }

  function renderReqs() {
    const tb = document.getElementById('admReqs');
    if (!tb) return;
    tb.innerHTML = requests.map((r) => `
      <tr>
        <td><code>${esc(r.id.slice(0, 8))}…</code></td><td>${esc(r.patient)}</td><td><span class="badge badge-red">${esc(r.bloodGroup)}</span></td>
        <td>${esc(r.urgency)}</td>
        <td><select data-sel-r="${esc(r.id)}" style="padding:4px 8px;width:auto;">
          ${['Pending', 'Accepted', 'Completed'].map((s) => `<option ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select></td>
      </tr>
    `).join('');
    tb.querySelectorAll('[data-sel-r]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const r = requests.find((x) => x.id === sel.getAttribute('data-sel-r'));
        r.status = sel.value;
        kpis();
        showToast(`Preview status changed to ${r.status}.`);
      });
    });
  }

  function renderHsps() {
    const tb = document.getElementById('admHsps');
    if (!tb) return;
    tb.innerHTML = hospitals.map((h) => `
      <tr><td><b>${esc(h.id)}</b></td><td>${esc(h.name)}</td><td>${esc(h.district)}</td><td><span class="badge badge-warn">${esc(h.verificationStatus)}</span></td></tr>
    `).join('');
  }

  function renderArts() {
    const tb = document.getElementById('admArts');
    if (!tb) return;
    tb.innerHTML = articles.map((a) => `
      <tr><td><b>${esc(a.id)}</b></td><td>${esc(a.title)}</td><td>${esc(a.category)}</td><td><span class="badge badge-ok">${a.published ? 'Published' : 'Draft'}</span></td></tr>
    `).join('');
  }

  kpis(); chart(); renderDonors(); renderReqs(); renderHsps(); renderArts();
}

document.addEventListener('DOMContentLoaded', () => {
  setupTheme();
  setupActiveNav();
  setupPopListeners();
  populateDistricts();
  setupThoughts();
  setupCompatibility();
  initFindDonors();
  renderRecentRequestsBoard();
  initRequestLookup();
  initHospitals();
  initHealth();
  initFoodPage();
  initMedicinesPage();
  initAdmin();
});
