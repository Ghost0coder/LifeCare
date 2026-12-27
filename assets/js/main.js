/* ==========================================================================
   LifeCare — Core JavaScript & Demonstration Data
   Plain Vanilla JS (No frameworks)
   Note: All datasets below are fictional DEMONSTRATION DATA only.
   No personal donor information or real hospital contact details are used.
   ========================================================================== */

'use strict';

/* Demonstration Datasets (Future source: PHP + MySQL API)
   ========================================================================== */
const LIFECARE_DISTRICTS = [
  'Central District',
  'North Metro',
  'South Bay',
  'East Valley',
  'Westbrook',
  'Riverside',
  'Highland',
  'Coastal District'
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const DEMO_DONORS = [
  {
    id: 'LC-DEMO-101',
    name: 'Sample Donor #101 (Demo)',
    bloodGroup: 'O+',
    district: 'Central District',
    area: 'Civic Center Zone (Sample)',
    status: 'Available',
    lastDonation: '2026-07-14',
    donationsCount: 6,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0101)',
    mapX: 48,
    mapY: 46
  },
  {
    id: 'LC-DEMO-102',
    name: 'Sample Donor #102 (Demo)',
    bloodGroup: 'A+',
    district: 'North Metro',
    area: 'Green Park Sector (Sample)',
    status: 'Available',
    lastDonation: '2026-08-02',
    donationsCount: 4,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0102)',
    mapX: 54,
    mapY: 22
  },
  {
    id: 'LC-DEMO-103',
    name: 'Sample Donor #103 (Demo)',
    bloodGroup: 'B-',
    district: 'Coastal District',
    area: 'Harbor Avenue (Sample)',
    status: 'Available',
    lastDonation: '2026-06-21',
    donationsCount: 8,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0103)',
    mapX: 20,
    mapY: 68
  },
  {
    id: 'LC-DEMO-104',
    name: 'Sample Donor #104 (Demo)',
    bloodGroup: 'AB+',
    district: 'East Valley',
    area: 'Lakeside Road (Sample)',
    status: 'Cooldown',
    lastDonation: '2026-11-18',
    donationsCount: 3,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0104)',
    mapX: 78,
    mapY: 42
  },
  {
    id: 'LC-DEMO-105',
    name: 'Sample Donor #105 (Demo)',
    bloodGroup: 'O-',
    district: 'South Bay',
    area: 'South Gate Block (Sample)',
    status: 'Available',
    lastDonation: '2026-05-10',
    donationsCount: 11,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0105)',
    mapX: 58,
    mapY: 79
  },
  {
    id: 'LC-DEMO-106',
    name: 'Sample Donor #106 (Demo)',
    bloodGroup: 'A-',
    district: 'Westbrook',
    area: 'West Hill Lane (Sample)',
    status: 'Available',
    lastDonation: '2026-08-19',
    donationsCount: 5,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0106)',
    mapX: 24,
    mapY: 34
  },
  {
    id: 'LC-DEMO-107',
    name: 'Sample Donor #107 (Demo)',
    bloodGroup: 'B+',
    district: 'Riverside',
    area: 'Bridgeview Ward (Sample)',
    status: 'Cooldown',
    lastDonation: '2026-11-29',
    donationsCount: 2,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0107)',
    mapX: 68,
    mapY: 62
  },
  {
    id: 'LC-DEMO-108',
    name: 'Sample Donor #108 (Demo)',
    bloodGroup: 'AB-',
    district: 'Highland',
    area: 'Summit Square (Sample)',
    status: 'Available',
    lastDonation: '2026-04-28',
    donationsCount: 7,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0108)',
    mapX: 35,
    mapY: 20
  },
  {
    id: 'LC-DEMO-109',
    name: 'Sample Donor #109 (Demo)',
    bloodGroup: 'O+',
    district: 'North Metro',
    area: 'Cedar Crossing (Sample)',
    status: 'Available',
    lastDonation: '2026-07-30',
    donationsCount: 9,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0109)',
    mapX: 43,
    mapY: 30
  },
  {
    id: 'LC-DEMO-110',
    name: 'Sample Donor #110 (Demo)',
    bloodGroup: 'B+',
    district: 'Central District',
    area: 'Station Road (Sample)',
    status: 'Available',
    lastDonation: '2026-06-11',
    donationsCount: 5,
    maskedContact: 'Masked — Placeholder Only (+00 XXXX 0110)',
    mapX: 52,
    mapY: 54
  }
];

const DEMO_REQUESTS = [
  {
    id: 'REQ-DEMO-201',
    patient: 'Demo Patient Case #201',
    bloodGroup: 'O-',
    units: 2,
    district: 'South Bay',
    hospital: 'Demo South Bay General Hospital (Placeholder)',
    urgency: 'Critical',
    status: 'Open',
    date: '2026-12-26'
  },
  {
    id: 'REQ-DEMO-202',
    patient: 'Demo Patient Case #202',
    bloodGroup: 'A+',
    units: 1,
    district: 'Central District',
    hospital: 'Sample Civic Medical Center (Placeholder)',
    urgency: 'Urgent',
    status: 'In Review',
    date: '2026-12-26'
  },
  {
    id: 'REQ-DEMO-203',
    patient: 'Demo Patient Case #203',
    bloodGroup: 'B-',
    units: 2,
    district: 'Coastal District',
    hospital: 'Demo Coastal Health Institute (Placeholder)',
    urgency: 'Normal',
    status: 'Open',
    date: '2026-12-25'
  },
  {
    id: 'REQ-DEMO-204',
    patient: 'Demo Patient Case #204',
    bloodGroup: 'AB+',
    units: 1,
    district: 'East Valley',
    hospital: 'Sample Valley Regional Clinic (Placeholder)',
    urgency: 'Urgent',
    status: 'Matched (Demo)',
    date: '2026-12-24'
  }
];

const DEMO_HOSPITALS = [
  {
    id: 'HSP-DEMO-01',
    name: 'Demo Central Medical Center',
    district: 'Central District',
    type: 'General Hospital',
    verificationStatus: 'Demo Placeholder',
    bloodBank: true,
    emergency24x7: true,
    address: '100 Sample Civic Boulevard, Central District (Placeholder Address)',
    phone: '+00 (000) 000-0101 (Demo Placeholder)',
    email: 'demo-central@example.invalid',
    hours: '24/7 Emergency • Blood Bank Sample Hours: 08:00–20:00',
    services: ['Blood Bank', '24/7 Emergency', 'Trauma Care', 'Diagnostics']
  },
  {
    id: 'HSP-DEMO-02',
    name: 'Sample North Metro Care Hospital',
    district: 'North Metro',
    type: 'Multi-Specialty',
    verificationStatus: 'Demo Placeholder',
    bloodBank: true,
    emergency24x7: true,
    address: '24 Sample Green Park Avenue, North Metro (Placeholder Address)',
    phone: '+00 (000) 000-0102 (Demo Placeholder)',
    email: 'demo-northmetro@example.invalid',
    hours: '24/7 Emergency • Sample OPD: 09:00–17:00',
    services: ['Blood Bank', 'ICU', 'Maternity', 'Pathology Lab']
  },
  {
    id: 'HSP-DEMO-03',
    name: 'Demo Coastal Health Institute',
    district: 'Coastal District',
    type: 'Specialty Center',
    verificationStatus: 'Verification Pending',
    bloodBank: true,
    emergency24x7: true,
    address: '8 Harborfront Demo Way, Coastal District (Placeholder Address)',
    phone: '+00 (000) 000-0103 (Demo Placeholder)',
    email: 'demo-coastal@example.invalid',
    hours: 'Placeholder Hours — Verify Before Real Launch',
    services: ['Blood Bank', 'Cardiology', '24/7 Emergency']
  },
  {
    id: 'HSP-DEMO-04',
    name: 'Sample East Valley Community Clinic',
    district: 'East Valley',
    type: 'Community Clinic',
    verificationStatus: 'Demo Placeholder',
    bloodBank: false,
    emergency24x7: false,
    address: '55 Lakeside Demo Lane, East Valley (Placeholder Address)',
    phone: '+00 (000) 000-0104 (Demo Placeholder)',
    email: 'demo-eastvalley@example.invalid',
    hours: 'Sample Hours: Mon–Sat 08:30–18:30',
    services: ['Primary Care', 'Vaccination', 'Donor Screening']
  },
  {
    id: 'HSP-DEMO-05',
    name: 'Demo South Bay Regional Hospital',
    district: 'South Bay',
    type: 'General Hospital',
    verificationStatus: 'Verification Pending',
    bloodBank: true,
    emergency24x7: true,
    address: '19 South Gate Demo Road, South Bay (Placeholder Address)',
    phone: '+00 (000) 000-0105 (Demo Placeholder)',
    email: 'demo-southbay@example.invalid',
    hours: '24/7 Emergency • Demo Placeholder Schedule',
    services: ['Blood Bank', '24/7 Emergency', 'Orthopedics', 'Pediatrics']
  },
  {
    id: 'HSP-DEMO-06',
    name: 'Sample Highland Care & Diagnostics',
    district: 'Highland',
    type: 'Community Clinic',
    verificationStatus: 'Demo Placeholder',
    bloodBank: false,
    emergency24x7: true,
    address: '72 Summit Demo Street, Highland (Placeholder Address)',
    phone: '+00 (000) 000-0106 (Demo Placeholder)',
    email: 'demo-highland@example.invalid',
    hours: 'Sample Hours: Daily 07:30–22:00',
    services: ['Diagnostics', 'First Aid', 'Health Checkups']
  }
];

const DEMO_ARTICLES = [
  {
    id: 'ART-01',
    title: 'Before & After You Donate Blood: A Simple Wellness Checklist',
    category: 'Blood Donation',
    readTime: '4 min read',
    date: 'Sample Guide',
    image: '/LifeCare/assets/images/health-donation.jpg',
    featured: true,
    excerpt: 'Learn how hydration, a balanced iron-rich meal, and short post-donation rest help make every voluntary blood donation safe and comfortable.',
    content: [
      'Voluntary blood donation is a straightforward, medically supervised process that typically takes less than an hour from check-in to refreshments.',
      'Preparing well beforehand helps prevent lightheadedness and supports a smooth recovery afterward.'
    ],
    sections: [
      {
        heading: 'Before Your Donation',
        items: [
          'Eat a balanced, low-fat meal 2–3 hours prior to donating.',
          'Drink plenty of water or non-caffeinated fluids the day before and morning of donation.',
          'Get a full night of rest and bring a valid photo ID for hospital verification.'
        ]
      },
      {
        heading: 'After Your Donation',
        items: [
          'Rest in the refreshment area for 10–15 minutes and enjoy water or a light snack.',
          'Avoid heavy lifting or vigorous exercise for the remainder of the day.',
          'Keep the bandage clean and dry for several hours; seek medical advice if dizziness persists.'
        ]
      }
    ]
  },
  {
    id: 'ART-02',
    title: 'Essential Home First-Aid Kit: Items Every Household Should Check',
    category: 'First Aid',
    readTime: '5 min read',
    date: 'Sample Guide',
    image: '/LifeCare/assets/images/health-firstaid.jpg',
    featured: false,
    excerpt: 'From sterile bandages to digital thermometers, organize an accessible emergency kit and review expiration dates every six months.',
    content: [
      'A well-organized first-aid kit lets families respond calmly to minor cuts, burns, sprains, and fevers before professional care arrives.',
      'Always store medical supplies out of reach of young children in a cool, dry, clearly labelled container.'
    ],
    sections: [
      {
        heading: 'Core Supplies Checklist',
        items: [
          'Assorted adhesive bandages, sterile gauze pads, and medical tape.',
          'Alcohol-free antiseptic wipes, saline rinse, and disposable gloves.',
          'Digital thermometer, clean tweezers, blunt scissors, and a cold pack.',
          'Emergency contact card listing local verified ambulance and hospital numbers.'
        ]
      }
    ]
  },
  {
    id: 'ART-03',
    title: 'Iron-Rich Nutrition & Hydration for Healthy Blood Counts',
    category: 'General Health',
    readTime: '4 min read',
    date: 'Sample Guide',
    image: '/LifeCare/assets/images/health-wellness.jpg',
    featured: false,
    excerpt: 'Discover everyday foods that support healthy hemoglobin levels and how pairing iron with vitamin C improves natural absorption.',
    content: [
      'Healthy hemoglobin levels are essential for transporting oxygen throughout the body—and play a major role in donor eligibility screening.',
      'Balanced everyday nutrition is one of the easiest ways to maintain energy and long-term wellness.'
    ],
    sections: [
      {
        heading: 'Smart Everyday Habits',
        items: [
          'Include lentils, spinach, beans, seeds, eggs, or lean meats regularly.',
          'Pair plant-based iron sources with vitamin C foods such as citrus fruits or berries.',
          'Stay consistently hydrated and consult a qualified physician before taking supplements.'
        ]
      }
    ]
  },
  {
    id: 'ART-04',
    title: 'Understanding Blood Groups & Basic Compatibility at a Glance',
    category: 'Blood Donation',
    readTime: '3 min read',
    date: 'Sample Guide',
    image: '/LifeCare/assets/images/hero-blood-donation.jpg',
    featured: false,
    excerpt: 'Why O-negative red cells are often needed in emergencies and why cross-matching in a licensed blood bank is always mandatory.',
    content: [
      'Human blood is classified by ABO group (A, B, AB, O) and the Rh factor (positive or negative), creating eight common blood types.',
      'While compatibility charts explain general principles, real transfusions always require certified laboratory cross-matching by medical professionals.'
    ],
    sections: [
      {
        heading: 'Key Takeaways',
        items: [
          'Type O-negative red cells are frequently kept ready for urgent trauma care.',
          'Type AB plasma can often be given across blood groups.',
          'Always verify compatibility through licensed hospital transfusion services.'
        ]
      }
    ]
  },
  {
    id: 'ART-05',
    title: 'First Steps for Minor Cuts, Scrapes & Everyday Burns',
    category: 'First Aid',
    readTime: '4 min read',
    date: 'Sample Guide',
    image: '/LifeCare/assets/images/health-firstaid.jpg',
    featured: false,
    excerpt: 'Practical, evidence-informed first-aid steps to clean minor wounds safely and recognize warning signs requiring urgent hospital care.',
    content: [
      'Calm, clean initial care lowers the risk of infection in everyday minor injuries. For deep wounds, uncontrolled bleeding, or large burns, seek emergency medical services immediately.'
    ],
    sections: [
      {
        heading: 'Safe First-Aid Response',
        items: [
          'Wash hands thoroughly before touching any wound.',
          'For minor cuts, apply gentle pressure with clean gauze until bleeding slows, rinse with clean water, and cover.',
          'For minor burns, cool under gently running cool (not icy) water for 10–20 minutes and avoid popping blisters.'
        ]
      }
    ]
  },
  {
    id: 'ART-06',
    title: 'Preventive Health Checkups: Building a Year-Round Routine',
    category: 'General Health',
    readTime: '5 min read',
    date: 'Sample Guide',
    image: '/LifeCare/assets/images/hospital-care.jpg',
    featured: false,
    excerpt: 'Routine blood pressure checks, sleep habits, and annual screenings help detect common health changes early.',
    content: [
      'Preventive care empowers individuals and families to maintain good health long before emergencies arise.'
    ],
    sections: [
      {
        heading: 'Simple Annual Checklist',
        items: [
          'Monitor blood pressure and basic blood panels as advised by your doctor.',
          'Aim for consistent sleep, regular moderate movement, and balanced hydration.',
          'Keep vaccinations and personal allergy/medication records updated.'
        ]
      }
    ]
  }
];

/* Utility Helpers
   ========================================================================== */
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'true');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
    window.setTimeout(() => toast.remove(), 240);
  }, 3600);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function setupModals() {
  document.addEventListener('click', (event) => {
    const closeTrigger = event.target.closest('[data-close-modal]');
    if (closeTrigger) {
      const modal = closeTrigger.closest('.modal-backdrop');
      if (modal) closeModal(modal);
      return;
    }
    if (event.target.classList && event.target.classList.contains('modal-backdrop')) {
      closeModal(event.target);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m));
    }
  });
}

function populateDistrictSelects() {
  document.querySelectorAll('select[data-populate="districts"]').forEach((select) => {
    const placeholder = select.getAttribute('data-placeholder');
    const current = select.value;
    if (select.options.length > 1) return;
    if (placeholder) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = placeholder;
      select.appendChild(opt);
    }
    LIFECARE_DISTRICTS.forEach((district) => {
      const opt = document.createElement('option');
      opt.value = district;
      opt.textContent = district;
      select.appendChild(opt);
    });
    if (current) select.value = current;
  });
}

/* Shared Navigation & Effects
   ========================================================================== */
function setupNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    document.addEventListener('click', (event) => {
      if (menu.classList.contains('open') && !menu.contains(event.target) && !toggle.contains(event.target)) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function getRouteSlug(pathname) {
    let clean = (pathname || '/').split('?')[0].split('#')[0];
    // Strip optional /LifeCare repo base prefix (case-insensitive) and trailing slashes
    clean = clean.replace(/^\/lifecare(?=\/|$)/i, '').replace(/^\/+|\/+$/g, '');
    if (!clean || clean === 'index' || clean === 'index.html') return '';
    if (clean.endsWith('.html')) clean = clean.slice(0, -5);
    return clean;
  }

  // Highlight active page link automatically (supports clean URLs & .html URLs)
  const currentSlug = getRouteSlug(window.location.pathname);
  document.querySelectorAll('.nav-menu .nav-link').forEach((link) => {
    const href = link.getAttribute('href') || '';
    const linkSlug = getRouteSlug(href);
    if (linkSlug === currentSlug) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

function setupScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

function setupStatCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = Number(el.getAttribute('data-counter')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* Page: Find Donors (find-donors.html)
   ========================================================================== */
function initFindDonorsPage() {
  const form = document.getElementById('donorSearchForm');
  const resultsEl = document.getElementById('donorResults');
  if (!form || !resultsEl) return;

  const bloodSelect = document.getElementById('filterBloodGroup');
  const districtSelect = document.getElementById('filterDistrict');
  const statusSelect = document.getElementById('filterStatus');
  const sortSelect = document.getElementById('filterSort');
  const resetBtn = document.getElementById('resetDonorFilters');
  const countEl = document.getElementById('donorResultCount');
  const pinsLayer = document.getElementById('mapPinsLayer');
  const selectionBox = document.getElementById('mapSelectionBox');

  let activeDonorId = null;

  function renderMapPins(list) {
    if (!pinsLayer) return;
    pinsLayer.innerHTML = list
      .map((donor) => {
        const cls = [
          'map-pin-btn',
          donor.status === 'Cooldown' ? 'cooldown' : '',
          activeDonorId === donor.id ? 'active' : ''
        ]
          .filter(Boolean)
          .join(' ');
        return `<button type="button" class="${cls}" style="left:${donor.mapX}%;top:${donor.mapY}%;" data-pin-id="${escapeHtml(donor.id)}" aria-label="View ${escapeHtml(donor.name)} (${escapeHtml(donor.bloodGroup)}) in ${escapeHtml(donor.district)}">${escapeHtml(donor.bloodGroup)}</button>`;
      })
      .join('');

    pinsLayer.querySelectorAll('[data-pin-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pin-id');
        highlightDonor(id, list, true);
      });
    });
  }

  function highlightDonor(id, list, scrollToCard = false) {
    activeDonorId = id;
    const donor = list.find((d) => d.id === id);
    if (!donor) return;

    resultsEl.querySelectorAll('.donor-card').forEach((card) => {
      card.classList.toggle('highlighted', card.getAttribute('data-donor-id') === id);
    });
    pinsLayer?.querySelectorAll('[data-pin-id]').forEach((pin) => {
      pin.classList.toggle('active', pin.getAttribute('data-pin-id') === id);
    });

    if (selectionBox) {
      selectionBox.innerHTML = `
        <div>
          <strong>${escapeHtml(donor.name)}</strong>
          <div class="text-muted" style="font-size:0.78rem;">${escapeHtml(donor.district)} • ${escapeHtml(donor.area)}</div>
        </div>
        <span class="blood-badge blood-badge-sm">${escapeHtml(donor.bloodGroup)}</span>
      `;
    }

    if (scrollToCard) {
      const targetCard = resultsEl.querySelector(`[data-donor-id="${CSS.escape(id)}"]`);
      targetCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function filterAndRender() {
    const blood = bloodSelect?.value || '';
    const district = districtSelect?.value || '';
    const status = statusSelect?.value || '';
    const sort = sortSelect?.value || 'available';

    let filtered = DEMO_DONORS.filter((d) => {
      if (blood && d.bloodGroup !== blood) return false;
      if (district && d.district !== district) return false;
      if (status && d.status !== status) return false;
      return true;
    });

    if (sort === 'available') {
      filtered.sort((a, b) => (a.status === 'Available' ? -1 : 1) - (b.status === 'Available' ? -1 : 1));
    } else if (sort === 'donations') {
      filtered.sort((a, b) => b.donationsCount - a.donationsCount);
    } else if (sort === 'district') {
      filtered.sort((a, b) => a.district.localeCompare(b.district));
    }

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${DEMO_DONORS.length}</strong> demonstration donor records`;
    }

    renderMapPins(filtered);

    if (!filtered.length) {
      resultsEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <h3>No matching demonstration records</h3>
          <p class="mb-2">Try selecting a different blood group or clearing one of your filters.</p>
          <button type="button" class="btn btn-outline btn-sm" id="inlineResetDonors">Reset Filters</button>
        </div>
      `;
      if (selectionBox) {
        selectionBox.innerHTML = `<span class="text-muted">No pins match the current filter criteria.</span>`;
      }
      document.getElementById('inlineResetDonors')?.addEventListener('click', resetFilters);
      return;
    }

    resultsEl.innerHTML = filtered
      .map((donor) => {
        const statusBadge =
          donor.status === 'Available'
            ? `<span class="badge badge-available">Available (Demo)</span>`
            : `<span class="badge badge-cooldown">In Cooldown (Demo)</span>`;

        return `
          <article class="donor-card ${activeDonorId === donor.id ? 'highlighted' : ''}" data-donor-id="${escapeHtml(donor.id)}">
            <div class="blood-badge" aria-label="Blood group ${escapeHtml(donor.bloodGroup)}"><span>${escapeHtml(donor.bloodGroup)}</span><span class="blood-badge-label">Group</span></div>
            <div class="donor-card-main">
              <div class="donor-card-top">
                <div>
                  <h3 class="donor-name">${escapeHtml(donor.name)}</h3>
                  <div class="text-muted" style="font-size:0.82rem;">ID: ${escapeHtml(donor.id)} • ${escapeHtml(donor.area)}</div>
                </div>
                <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                  ${statusBadge}
                  <span class="badge badge-demo">Sample Data</span>
                </div>
              </div>
              <div class="donor-meta">
                <span class="donor-meta-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  ${escapeHtml(donor.district)}
                </span>
                <span class="donor-meta-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                  Last Sample Donation: ${escapeHtml(donor.lastDonation)}
                </span>
                <span class="donor-meta-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
                  ${escapeHtml(donor.maskedContact)}
                </span>
              </div>
              <div class="donor-actions">
                <button type="button" class="btn btn-primary btn-sm" data-request-contact="${escapeHtml(donor.id)}">Request Contact (Preview)</button>
                <button type="button" class="btn btn-outline btn-sm" data-focus-pin="${escapeHtml(donor.id)}">Highlight on Map</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    resultsEl.querySelectorAll('[data-focus-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-focus-pin');
        highlightDonor(id, filtered, false);
        showToast('Highlighted approximate sample zone on map preview.', 'warning');
      });
    });

    resultsEl.querySelectorAll('[data-request-contact]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-request-contact');
        const donor = DEMO_DONORS.find((d) => d.id === id);
        if (!donor) return;
        const body = document.getElementById('donorModalBody');
        if (body) {
          body.innerHTML = `
            <div class="alert alert-warning">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>
              <div><strong>Privacy-First Demonstration Mode</strong>No real donor contact details are stored or exposed in this frontend preview.</div>
            </div>
            <p>You selected <strong>${escapeHtml(donor.name)}</strong> (Blood Group <strong>${escapeHtml(donor.bloodGroup)}</strong>, ${escapeHtml(donor.district)}).</p>
            <p>In the upcoming PHP &amp; MySQL release, contact requests will be routed through a verified request workflow that protects personal phone numbers and email addresses until a donor explicitly consents to respond.</p>
            <p class="mb-0"><a href="/LifeCare/blood-requests" class="btn btn-primary btn-sm">Submit a Demo Blood Request Instead</a></p>
          `;
        }
        openModal('donorContactModal');
      });
    });
  }

  function resetFilters() {
    form.reset();
    if (bloodSelect) bloodSelect.value = '';
    if (districtSelect) districtSelect.value = '';
    if (statusSelect) statusSelect.value = '';
    if (sortSelect) sortSelect.value = 'available';
    if (window.location.search && window.history.replaceState) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    activeDonorId = null;
    if (selectionBox) {
      selectionBox.innerHTML = `<span class="text-muted">Click any sample pin above to inspect approximate district zone.</span>`;
    }
    filterAndRender();
    showToast('Donor search filters cleared.', 'success');
  }

  // Support query params from homepage quick links (e.g., ?blood=O%2B)
  const params = new URLSearchParams(window.location.search);
  if (params.get('blood') && bloodSelect) bloodSelect.value = params.get('blood');
  if (params.get('district') && districtSelect) districtSelect.value = params.get('district');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    filterAndRender();
  });
  bloodSelect?.addEventListener('change', filterAndRender);
  districtSelect?.addEventListener('change', filterAndRender);
  statusSelect?.addEventListener('change', filterAndRender);
  sortSelect?.addEventListener('change', filterAndRender);
  resetBtn?.addEventListener('click', resetFilters);

  filterAndRender();
}

/* Page: Blood Requests preview board (blood-requests.html)
   ========================================================================== */
function renderRecentRequestsBoard(extraRequests = []) {
  const board = document.getElementById('recentRequestsBoard');
  if (!board) return;
  const all = [...extraRequests, ...DEMO_REQUESTS];

  board.innerHTML = all
    .map((req) => {
      const urgClass = `urgency-${req.urgency.toLowerCase()}`;
      const badgeClass =
        req.urgency === 'Critical' ? 'badge-critical' : req.urgency === 'Urgent' ? 'badge-urgent' : 'badge-normal';
      return `
        <article class="card request-card ${urgClass}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.6rem;">
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span class="blood-badge blood-badge-sm">${escapeHtml(req.bloodGroup)}</span>
              <strong style="color:var(--color-navy);">${escapeHtml(req.patient)}</strong>
            </div>
            <span class="badge ${badgeClass}">${escapeHtml(req.urgency)}</span>
          </div>
          <p class="mb-0" style="font-size:0.86rem;">
            <strong>${escapeHtml(req.hospital)}</strong><br />
            ${escapeHtml(req.district)} • ${escapeHtml(req.units)} unit(s) • Date: ${escapeHtml(req.date)}
          </p>
          <div style="margin-top:0.65rem;display:flex;gap:0.45rem;flex-wrap:wrap;">
            <span class="badge badge-demo">${req.isSessionPreview ? 'Just Previewed (Not Saved)' : 'Sample Data'}</span>
            <span class="badge badge-navy">${escapeHtml(req.status)}</span>
          </div>
        </article>
      `;
    })
    .join('');
}

window.LifeCareAddPreviewRequest = function (record) {
  window.__sessionPreviewRequests = window.__sessionPreviewRequests || [];
  window.__sessionPreviewRequests.unshift(record);
  renderRecentRequestsBoard(window.__sessionPreviewRequests);
};

/* Page: Hospitals Directory (hospitals.html)
   ========================================================================== */
function initHospitalsPage() {
  const form = document.getElementById('hospitalFilterForm');
  const grid = document.getElementById('hospitalDirectoryGrid');
  if (!form || !grid) return;

  const searchInput = document.getElementById('hospitalSearchInput');
  const districtSelect = document.getElementById('hospitalDistrictSelect');
  const serviceSelect = document.getElementById('hospitalServiceSelect');
  const resetBtn = document.getElementById('resetHospitalFilters');
  const countEl = document.getElementById('hospitalResultCount');

  function renderHospitals() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const district = districtSelect?.value || '';
    const service = serviceSelect?.value || '';

    const filtered = DEMO_HOSPITALS.filter((h) => {
      if (district && h.district !== district) return false;
      if (service === 'blood-bank' && !h.bloodBank) return false;
      if (service === 'emergency' && !h.emergency24x7) return false;
      if (service === 'verified-pending' && h.verificationStatus !== 'Verification Pending') return false;
      if (query) {
        const hay = `${h.name} ${h.district} ${h.type} ${h.services.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${DEMO_HOSPITALS.length}</strong> demonstration hospital entries`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <div class="empty-state-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16"/><path d="M9 11h6M12 8v6"/></svg>
          </div>
          <h3>No demonstration hospitals matched</h3>
          <p class="mb-2">Try widening your search keyword or clearing the selected district.</p>
          <button type="button" class="btn btn-outline btn-sm" id="inlineResetHospitals">Reset Filters</button>
        </div>
      `;
      document.getElementById('inlineResetHospitals')?.addEventListener('click', () => {
        form.reset();
        renderHospitals();
      });
      return;
    }

    grid.innerHTML = filtered
      .map((h) => {
        const isPending = h.verificationStatus === 'Verification Pending';
        const statusBadge = isPending
          ? `<span class="badge badge-normal">Verification Pending</span>`
          : `<span class="badge badge-demo">Demo Placeholder</span>`;

        return `
          <article class="card card-hover hospital-card ${isPending ? 'pending' : ''}">
            <div class="hospital-card-head">
              <div style="display:flex;gap:0.85rem;align-items:flex-start;">
                <div class="hospital-icon-wrap" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:0.2rem;">${escapeHtml(h.name)}</h3>
                  <span style="font-size:0.82rem;color:var(--color-text-subtle);font-weight:600;">${escapeHtml(h.type)} • ${escapeHtml(h.district)}</span>
                </div>
              </div>
              ${statusBadge}
            </div>
            <div class="hospital-info-list">
              <div class="hospital-info-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>${escapeHtml(h.address)}</span>
              </div>
              <div class="hospital-info-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
                <span>${escapeHtml(h.phone)}</span>
              </div>
            </div>
            <div class="chip-group">
              ${h.services.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}
            </div>
            <div class="hospital-card-footer">
              <span style="font-size:0.78rem;color:var(--color-text-subtle);font-weight:600;">Not verified real listing</span>
              <button type="button" class="btn btn-outline btn-sm" data-hospital-detail="${escapeHtml(h.id)}">View Details</button>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-hospital-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hospital = DEMO_HOSPITALS.find((x) => x.id === btn.getAttribute('data-hospital-detail'));
        if (!hospital) return;
        document.getElementById('hospitalModalTitle').textContent = hospital.name;
        document.getElementById('hospitalModalBody').innerHTML = `
          <div class="alert alert-warning">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
            <div><strong>Demonstration Record — Not Verified</strong>All addresses, phone numbers, and emails below are placeholders for development preview only.</div>
          </div>
          <p><strong>District:</strong> ${escapeHtml(hospital.district)}<br />
          <strong>Facility Type:</strong> ${escapeHtml(hospital.type)}<br />
          <strong>Status:</strong> ${escapeHtml(hospital.verificationStatus)}<br />
          <strong>Blood Bank Availability (Demo):</strong> ${hospital.bloodBank ? 'Yes (Placeholder)' : 'No / Referral Only (Placeholder)'}<br />
          <strong>Placeholder Address:</strong> ${escapeHtml(hospital.address)}<br />
          <strong>Placeholder Phone:</strong> ${escapeHtml(hospital.phone)}<br />
          <strong>Placeholder Email:</strong> ${escapeHtml(hospital.email)}<br />
          <strong>Hours Note:</strong> ${escapeHtml(hospital.hours)}</p>
          <h4>Sample Services Listed</h4>
          <div class="chip-group">${hospital.services.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}</div>
        `;
        openModal('hospitalDetailModal');
      });
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    renderHospitals();
  });
  searchInput?.addEventListener('input', renderHospitals);
  districtSelect?.addEventListener('change', renderHospitals);
  serviceSelect?.addEventListener('change', renderHospitals);
  resetBtn?.addEventListener('click', () => {
    form.reset();
    if (searchInput) searchInput.value = '';
    if (districtSelect) districtSelect.value = '';
    if (serviceSelect) serviceSelect.value = '';
    renderHospitals();
    showToast('Hospital directory filters cleared.', 'success');
  });

  renderHospitals();
}

/* Page: Health Corner (health.html)
   ========================================================================== */
function initHealthPage() {
  const grid = document.getElementById('healthArticlesGrid');
  if (!grid) return;

  const tabs = document.querySelectorAll('[data-article-category]');
  const searchInput = document.getElementById('articleSearchInput');
  const countEl = document.getElementById('articleResultCount');
  let activeCategory = 'All';

  function openArticleModal(articleId) {
    const article = DEMO_ARTICLES.find((a) => a.id === articleId);
    if (!article) return;
    document.getElementById('articleModalTitle').textContent = article.title;
    const sectionsHtml = (article.sections || [])
      .map(
        (sec) => `
          <h4>${escapeHtml(sec.heading)}</h4>
          <ul>${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        `
      )
      .join('');

    document.getElementById('articleModalBody').innerHTML = `
      <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" />
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem;">
        <span class="badge badge-navy">${escapeHtml(article.category)}</span>
        <span class="badge badge-demo">${escapeHtml(article.readTime)}</span>
      </div>
      ${article.content.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      ${sectionsHtml}
      <div class="alert alert-info mb-0" style="margin-top:1.25rem;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
        <div><strong>General Educational Information Only</strong>This article does not replace professional medical advice, diagnosis, or emergency care.</div>
      </div>
    `;
    openModal('articleReaderModal');
  }

  function renderArticles() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const filtered = DEMO_ARTICLES.filter((a) => {
      if (activeCategory !== 'All' && a.category !== activeCategory) return false;
      if (query) {
        const hay = `${a.title} ${a.category} ${a.excerpt}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} article${filtered.length === 1 ? '' : 's'}`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No articles matched your search</h3>
          <p class="mb-2">Try switching categories or clearing the search box.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (article) => `
          <article class="media-card">
            <div class="media-card-img">
              <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" loading="lazy" />
              <span class="badge badge-navy media-card-badge">${escapeHtml(article.category)}</span>
            </div>
            <div class="media-card-body">
              <div class="media-card-meta">
                <span>${escapeHtml(article.date)}</span>
                <span>•</span>
                <span>${escapeHtml(article.readTime)}</span>
              </div>
              <h3>${escapeHtml(article.title)}</h3>
              <p>${escapeHtml(article.excerpt)}</p>
              <div class="media-card-footer">
                <span class="badge badge-demo">Educational</span>
                <button type="button" class="btn btn-ghost btn-sm" data-read-article="${escapeHtml(article.id)}">Read Article →</button>
              </div>
            </div>
          </article>
        `
      )
      .join('');

    grid.querySelectorAll('[data-read-article]').forEach((btn) => {
      btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-read-article')));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.getAttribute('data-article-category');
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      renderArticles();
    });
  });

  searchInput?.addEventListener('input', renderArticles);
  document.querySelectorAll('[data-open-featured-article]').forEach((btn) => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-open-featured-article')));
  });

  renderArticles();
}

/* Page: Admin Dashboard Preview (admin.html)
   ========================================================================== */
function initAdminDashboard() {
  const shell = document.querySelector('.admin-shell');
  if (!shell) return;

  const navButtons = document.querySelectorAll('[data-admin-tab]');
  const panels = document.querySelectorAll('[data-admin-panel]');
  const sidebar = document.getElementById('adminSidebar');
  const sidebarToggle = document.getElementById('adminSidebarToggle');
  const pageTitle = document.getElementById('adminSectionTitle');

  const titles = {
    overview: 'Dashboard Overview (Preview)',
    donors: 'Donor Management Preview',
    requests: 'Blood Request Management Preview',
    hospitals: 'Hospital Directory Management Preview',
    content: 'Health Content Management Preview'
  };

  // Clone arrays so preview toggles only affect current browser session memory
  const donorsState = DEMO_DONORS.map((d) => ({ ...d }));
  const requestsState = DEMO_REQUESTS.map((r) => ({ ...r }));
  const hospitalsState = DEMO_HOSPITALS.map((h) => ({ ...h }));
  const articlesState = DEMO_ARTICLES.map((a) => ({ ...a, published: true }));

  function switchTab(tab) {
    navButtons.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-admin-tab') === tab));
    panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-admin-panel') === tab));
    if (pageTitle && titles[tab]) pageTitle.textContent = titles[tab];
    sidebar?.classList.remove('open');
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-admin-tab')));
  });

  sidebarToggle?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
  });

  function updateKPIs() {
    const kpiDonors = document.getElementById('kpiTotalDonors');
    const kpiAvailable = document.getElementById('kpiAvailableDonors');
    const kpiRequests = document.getElementById('kpiOpenRequests');
    const kpiHospitals = document.getElementById('kpiHospitals');

    if (kpiDonors) kpiDonors.textContent = donorsState.length;
    if (kpiAvailable) kpiAvailable.textContent = donorsState.filter((d) => d.status === 'Available').length;
    if (kpiRequests) kpiRequests.textContent = requestsState.filter((r) => r.status !== 'Fulfilled (Demo)').length;
    if (kpiHospitals) kpiHospitals.textContent = hospitalsState.length;
  }

  function renderChart() {
    const chartEl = document.getElementById('adminBloodChart');
    if (!chartEl) return;
    const counts = BLOOD_GROUPS.map((bg) => ({
      group: bg,
      count: donorsState.filter((d) => d.bloodGroup === bg).length
    }));
    const max = Math.max(...counts.map((c) => c.count), 1);

    chartEl.innerHTML = counts
      .map((item, idx) => {
        const pct = Math.max((item.count / max) * 100, 10);
        return `
          <div class="chart-col">
            <span class="chart-val">${item.count}</span>
            <div class="chart-bar-track">
              <div class="chart-bar-fill ${idx % 2 === 1 ? 'navy' : ''}" style="height:${pct}%;"></div>
            </div>
            <span class="chart-label">${item.group}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderDonorsTable() {
    const tbody = document.getElementById('adminDonorsTableBody');
    const filter = (document.getElementById('adminDonorSearch')?.value || '').toLowerCase();
    if (!tbody) return;

    const rows = donorsState.filter((d) =>
      `${d.id} ${d.name} ${d.bloodGroup} ${d.district} ${d.status}`.toLowerCase().includes(filter)
    );

    tbody.innerHTML = rows
      .map(
        (d) => `
          <tr>
            <td><strong>${escapeHtml(d.id)}</strong></td>
            <td>${escapeHtml(d.name)}</td>
            <td><span class="blood-badge blood-badge-sm">${escapeHtml(d.bloodGroup)}</span></td>
            <td>${escapeHtml(d.district)}</td>
            <td>${escapeHtml(d.lastDonation)}</td>
            <td><span class="badge ${d.status === 'Available' ? 'badge-available' : 'badge-cooldown'}">${escapeHtml(d.status)}</span></td>
            <td>
              <button type="button" class="btn btn-outline btn-sm" data-toggle-donor="${escapeHtml(d.id)}">
                Toggle Status
              </button>
            </td>
          </tr>
        `
      )
      .join('');

    tbody.querySelectorAll('[data-toggle-donor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const donor = donorsState.find((x) => x.id === btn.getAttribute('data-toggle-donor'));
        if (!donor) return;
        donor.status = donor.status === 'Available' ? 'Cooldown' : 'Available';
        renderDonorsTable();
        updateKPIs();
        showToast(`Preview updated: ${donor.id} marked ${donor.status} (not saved).`, 'warning');
      });
    });
  }

  function renderRequestsTable() {
    const tbody = document.getElementById('adminRequestsTableBody');
    const filter = document.getElementById('adminRequestFilter')?.value || '';
    if (!tbody) return;

    const rows = requestsState.filter((r) => !filter || r.urgency === filter);
    tbody.innerHTML = rows
      .map((r) => {
        const badgeClass =
          r.urgency === 'Critical' ? 'badge-critical' : r.urgency === 'Urgent' ? 'badge-urgent' : 'badge-normal';
        return `
          <tr>
            <td><strong>${escapeHtml(r.id)}</strong></td>
            <td>${escapeHtml(r.patient)}</td>
            <td><span class="blood-badge blood-badge-sm">${escapeHtml(r.bloodGroup)}</span></td>
            <td>${escapeHtml(r.units)}</td>
            <td>${escapeHtml(r.hospital)}</td>
            <td><span class="badge ${badgeClass}">${escapeHtml(r.urgency)}</span></td>
            <td><span class="badge badge-navy">${escapeHtml(r.status)}</span></td>
            <td>
              <button type="button" class="btn btn-outline btn-sm" data-cycle-req="${escapeHtml(r.id)}">
                Advance Preview
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('[data-cycle-req]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = ['Open', 'In Review', 'Matched (Demo)', 'Fulfilled (Demo)'];
        const req = requestsState.find((x) => x.id === btn.getAttribute('data-cycle-req'));
        if (!req) return;
        req.status = order[(order.indexOf(req.status) + 1) % order.length];
        renderRequestsTable();
        updateKPIs();
        showToast(`Preview only: ${req.id} set to "${req.status}" (in-memory).`, 'warning');
      });
    });
  }

  function renderHospitalsTable() {
    const tbody = document.getElementById('adminHospitalsTableBody');
    if (!tbody) return;

    tbody.innerHTML = hospitalsState
      .map(
        (h) => `
          <tr>
            <td><strong>${escapeHtml(h.id)}</strong></td>
            <td>${escapeHtml(h.name)}</td>
            <td>${escapeHtml(h.district)}</td>
            <td>${h.bloodBank ? '<span class="badge badge-available">Yes (Demo)</span>' : '<span class="badge badge-cooldown">No</span>'}</td>
            <td><span class="badge ${h.verificationStatus === 'Demo Placeholder' ? 'badge-demo' : 'badge-normal'}">${escapeHtml(h.verificationStatus)}</span></td>
            <td>
              <button type="button" class="btn btn-outline btn-sm" data-toggle-hosp="${escapeHtml(h.id)}">
                Switch Flag
              </button>
            </td>
          </tr>
        `
      )
      .join('');

    tbody.querySelectorAll('[data-toggle-hosp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = hospitalsState.find((x) => x.id === btn.getAttribute('data-toggle-hosp'));
        if (!h) return;
        h.verificationStatus =
          h.verificationStatus === 'Demo Placeholder' ? 'Verification Pending' : 'Demo Placeholder';
        renderHospitalsTable();
        showToast(`Preview flag updated for ${h.name} (not persisted).`, 'warning');
      });
    });
  }

  function renderContentTable() {
    const tbody = document.getElementById('adminContentTableBody');
    if (!tbody) return;

    tbody.innerHTML = articlesState
      .map(
        (a) => `
          <tr>
            <td><strong>${escapeHtml(a.id)}</strong></td>
            <td>${escapeHtml(a.title)}</td>
            <td><span class="badge badge-navy">${escapeHtml(a.category)}</span></td>
            <td>${escapeHtml(a.readTime)}</td>
            <td><span class="badge ${a.published ? 'badge-available' : 'badge-cooldown'}">${a.published ? 'Published (Demo)' : 'Draft (Demo)'}</span></td>
            <td>
              <button type="button" class="btn btn-outline btn-sm" data-toggle-art="${escapeHtml(a.id)}">
                ${a.published ? 'Set Draft' : 'Publish'}
              </button>
            </td>
          </tr>
        `
      )
      .join('');

    tbody.querySelectorAll('[data-toggle-art]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = articlesState.find((x) => x.id === btn.getAttribute('data-toggle-art'));
        if (!a) return;
        a.published = !a.published;
        renderContentTable();
        showToast(`Preview state updated for "${a.id}" (in-memory only).`, 'warning');
      });
    });
  }

  document.getElementById('adminDonorSearch')?.addEventListener('input', renderDonorsTable);
  document.getElementById('adminRequestFilter')?.addEventListener('change', renderRequestsTable);
  document.querySelectorAll('[data-demo-backend-notice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Backend actions require future PHP + MySQL integration.', 'warning');
    });
  });

  updateKPIs();
  renderChart();
  renderDonorsTable();
  renderRequestsTable();
  renderHospitalsTable();
  renderContentTable();
}

/* Bootstrap on DOMContentLoaded
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  populateDistrictSelects();
  setupNavigation();
  setupModals();
  setupScrollReveal();
  setupStatCounters();
  initFindDonorsPage();
  renderRecentRequestsBoard();
  initHospitalsPage();
  initHealthPage();
  initAdminDashboard();
});
