// ============ DATA ============

const specIcons = {
  size: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 3h7v7H3V3zM14 3h7v7h-7V3zM3 14h7v7H3v-7zM14 14h7v7h-7v-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  floor: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M4 21V8l8-5 8 5v13M9 21v-6h6v6" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  bed: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 18h18M3 18v3M21 18v3M3 13h18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  bath: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 12h16v3a4 4 0 01-4 4H8a4 4 0 01-4-4v-3zM7 12V6a2 2 0 012-2h1M4 19v2M18 19v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function specsHTML(size, floors, beds, baths){
  return `
    <span class="spec">${specIcons.size}${size}</span>
    <span class="spec">${specIcons.floor}${floors}</span>
    <span class="spec">${specIcons.bed}${beds}</span>
    <span class="spec">${specIcons.bath}${baths}</span>
  `;
}

const properties = [
  {
    name: "Serenity Tower", price: "$340,000", location: "USA/California/Los Angeles",
    size: "300 m²", floors: "1 floor", beds: "6 beds", baths: "2 baths",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Island Retreat", price: "$220,000", location: "Caribbean/Bahamas/Exuma",
    size: "250 m²", floors: "1 floor", beds: "4 beds", baths: "1 bath",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Mountain Lodge", price: "$500,000", location: "USA/Colorado/Aspen",
    size: "400 m²", floors: "3 floors", beds: "6 beds", baths: "3 baths",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Comporta Beach Lux", price: "$296,000", location: "Portugal/Lisbon Coast/Comporta",
    size: "230 m²", floors: "1 floor", beds: "6 beds", baths: "3 baths",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Tulum Eco Retreat", price: "$450,000", location: "Mexico/Yucatan/Tulum",
    size: "150 m²", floors: "1 floor", beds: "3 beds", baths: "1 bath",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Azura Villa", price: "$470,000", location: "Greece/Cyclades/Mykonos",
    size: "400 m²", floors: "2 floors", beds: "6 beds", baths: "2 baths",
    img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=80"
  }
];

const agents = [
  { name: "Olivia Barnes", role: "Real estate agent", rating: "5.0", reviews: "120", phone: "+1 (213) 555-...", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80" },
  { name: "Carlos Garcia", role: "Commercial real estate expert", rating: "4.9", reviews: "80", phone: "+1 (416) 555-...", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80" },
  { name: "Avi Chen", role: "Real estate broker", rating: "4.7", reviews: "88", phone: "+1 (408) 555-...", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80" },
  { name: "Marcus Lee", role: "Real estate agent", rating: "4.5", reviews: "76", phone: "+1 (917) 555-...", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" }
];

const investOffers = [
  {
    name: "Azura Villa", location: "Greece/Cyclades/Mykonos",
    size: "650 m²", floors: "2 floors", beds: "8 beds", baths: "2 baths",
    desc: "More than a residence — a curated living concept. Enjoy private concierge, peaceful courtyards, and custom interiors for daily life.",
    action: "Invest", price: "$7,000", irr: "10%", ret: "$11,275",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Serenity Harbor", location: "Italy/Tuscany/Siena",
    size: "550 m²", floors: "3 floors", beds: "8 beds", baths: "3 baths",
    desc: "A tranquil retreat set amidst rolling hills, with lush gardens, a pool, and stunning countryside views, ideal for relaxation and events.",
    action: "Acquire", price: "$9,500", irr: "12%", ret: "$14,500",
    img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Ocean Breeze Retreat", location: "Spain/Andalusia/Malaga",
    size: "150 m²", floors: "1 floor", beds: "4 beds", baths: "1 bath",
    desc: "A chic coastal villa offering beach access, amenities, and breathtaking ocean views, designed for an ideal seaside retreat.",
    action: "Invest", price: "$15,000", irr: "15%", ret: "$22,000",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80"
  }
];

const howSteps = [
  {
    title: "Request &amp; requirements",
    desc: "Tell us your budget, must-haves, and timeline. We turn your brief into a clear search plan.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
  },
  {
    title: "Property<br>selection",
    desc: "Agent provides a tailored list of verified listings. Includes photos, 3D tours, and offline/online viewings.",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80"
  },
  {
    title: "Legal support",
    desc: "Our legal team reviews contracts, handles due diligence, and guides you through every signature.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
  },
  {
    title: "Key transfer",
    desc: "We coordinate closing, final walkthrough, and handover so you can move in with confidence.",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80"
  }
];

// ============ RENDER: PROPERTIES ============
function renderProperties(){
  const grid1 = document.getElementById('property-grid-1');
  const grid2 = document.getElementById('property-grid-2');
  properties.slice(0,3).forEach(p => grid1.appendChild(propertyCard(p)));
  properties.slice(3,6).forEach(p => grid2.appendChild(propertyCard(p)));
}

function propertyCard(p){
  const el = document.createElement('div');
  el.className = 'property-card';
  el.innerHTML = `
    <div class="property-card-img"><img src="${p.img}" alt="${p.name}"></div>
    <div class="property-card-top">
      <h4>${p.name}</h4>
      <span class="property-price">${p.price}</span>
    </div>
    <div class="property-location">${p.location}</div>
    <div class="property-specs">${specsHTML(p.size, p.floors, p.beds, p.baths)}</div>
  `;
  return el;
}

// ============ RENDER: AGENTS ============
function renderAgents(){
  const grid = document.getElementById('agents-grid');
  agents.forEach(a => {
    const el = document.createElement('div');
    el.className = 'agent-card';
    el.innerHTML = `
      <div class="agent-photo">
        <span class="agent-brand">HORIZON<br>ESTATE</span>
        <img src="${a.img}" alt="${a.name}">
      </div>
      <div class="agent-info">
        <h4>${a.name}</h4>
        <div class="agent-role">${a.role}</div>
        <div class="agent-rating"><strong>${a.rating}</strong> <span>/ ${a.reviews} reviews</span></div>
        <div class="agent-contact">
          <button class="agent-phone">${a.phone}</button>
          <button class="agent-mail">@</button>
        </div>
      </div>
    `;
    grid.appendChild(el);
  });
}

// ============ RENDER: INVEST OFFERS ============
function renderInvestOffers(){
  const list = document.getElementById('invest-list');
  investOffers.forEach(o => {
    const el = document.createElement('div');
    el.className = 'invest-card';
    el.innerHTML = `
      <div class="invest-img"><img src="${o.img}" alt="${o.name}"></div>
      <div class="invest-info">
        <h4>${o.name}</h4>
        <div class="invest-location">${o.location}</div>
        <div class="invest-specs">${specsHTML(o.size, o.floors, o.beds, o.baths)}</div>
        <p class="invest-desc">${o.desc}</p>
        <div class="invest-buttons">
          <button class="btn btn-dark btn-small">Book now</button>
          <button class="btn btn-outline btn-small">Download brochure ↓</button>
        </div>
      </div>
      <div class="invest-stats">
        <div><span class="invest-stat-value">${o.price}</span><span class="invest-stat-label">${o.action}</span></div>
        <div><span class="invest-stat-value">${o.irr}</span><span class="invest-stat-label">IRR</span></div>
        <div><span class="invest-stat-value">${o.ret}</span><span class="invest-stat-label">Return</span></div>
      </div>
    `;
    list.appendChild(el);
  });
}

// ============ RENDER: BAR CHARTS ============
function renderBars(){
  document.querySelectorAll('.bars').forEach(container => {
    const values = container.dataset.values.split(',').map(Number);
    const max = Math.max(...values);
    values.forEach((v, i) => {
      const bar = document.createElement('div');
      bar.className = 'bar' + (v === max ? ' highlight' : '');
      bar.style.height = (v / max * 100) + '%';
      container.appendChild(bar);
    });
  });
}

// ============ TABS: BUY/RENT/ETC ============
function initSearchTabs(){
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

// ============ HOW IT WORKS STEP SWITCHER ============
function initHowSteps(){
  const items = document.querySelectorAll('.how-steps li');
  const titleEl = document.getElementById('how-title');
  const descEl = document.getElementById('how-desc');
  const imgEl = document.getElementById('how-image');

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const step = howSteps[Number(item.dataset.step)];
      titleEl.innerHTML = step.title;
      descEl.textContent = step.desc;
      imgEl.src = step.img;
    });
  });
}

// ============ AGENTS CAROUSEL (simple scroll) ============
function initAgentsCarousel(){
  const grid = document.getElementById('agents-grid');
  document.getElementById('agents-next').addEventListener('click', () => {
    grid.scrollBy({ left: 300, behavior: 'smooth' });
  });
  document.getElementById('agents-prev').addEventListener('click', () => {
    grid.scrollBy({ left: -300, behavior: 'smooth' });
  });
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  renderProperties();
  renderAgents();
  renderInvestOffers();
  renderBars();
  initSearchTabs();
  initHowSteps();
  initAgentsCarousel();
});