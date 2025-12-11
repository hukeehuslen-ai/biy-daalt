// Events data: add or edit entries here. Each item must have: id, title, type, date, location, image, description
const disasters = [
  {
    id: "eq-1",
    title: "Хүчтэй газар хөдлөлт",
    type: "Газар хөдлөлт",
    date: "2024-05-12",
    location: "Солонгосын хойд хэсэг",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Earthquake_damage_in_Tainan_2016.jpg",
    description: "Магнитуд 7.2, олон барилга сүйдэж, зам харгуй эвдэрсэн. Хүмүүсийг яаралтай шалгах, хохирлыг тооцох шаардлагатай."
  },
  {
    id: "flood-1",
    title: "Аюултай үер",
    type: "Үер",
    date: "2023-08-10",
    location: "Голын хөвөө, Монгол",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/09/Flooded_street_in_Lynchburg%2C_VA.jpg",
    description: "Үерийн усны түвшин хэт ихсэж, олон суурин газар усанд автаж, түр нүүлгэн шилжүүлэлт шаардлагатай болсон."
  },
  {
    id: "storm-1",
    title: "Хүчтэй шуурга / циклон",
    type: "Шуурга",
    date: "2025-04-02",
    location: "Африкийн төв хэсэг",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Cyclone_Banda_Aceh.jpg",
    description: "Салхи 140+ км/ц, айлуудын дээвэр, цахилгаан тоноглолд их хохирол учруулсан."
  },
  {
    id: "wild-1",
    title: "Ойн түймэр",
    type: "Түймэр",
    date: "2025-07-18",
    location: "Калифорни, АНУ",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Wildfire_%2843646771474%29.jpg",
    description: "Хөвөөнд гарсан ойн түймэр, хурдан тархаж олон га талбай шатаасан."
  },
  {
    id: "volc-1",
    title: "Агуулагдсан галт уулын дэлбэрэлт",
    type: "Галт уул",
    date: "2022-11-30",
    location: "Исланд",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Volcanic_eruption_of_Eyjafjallaj%C3%B6kull%2C_Iceland%2C_2010.jpg",
    description: "Агаарын бохирдол, лава урсах эрсдэлтэй дэлбэрэлт болсон."
  }
];

// Elements
const gallery = document.getElementById('gallery');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');
const searchInput = document.getElementById('search');
const filterSelect = document.getElementById('filter');

// Build unique type list for filter
const types = Array.from(new Set(disasters.map(d => d.type)));
types.forEach(t => {
  const opt = document.createElement('option');
  opt.value = t;
  opt.textContent = t;
  filterSelect.appendChild(opt);
});

// Render cards
function render(list){
  gallery.innerHTML = '';
  if(list.length === 0){
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.innerHTML = `<div class="card-body"><h3>Үр дүн олдсонгүй</h3><p class="meta">Өөр хайлт хийх эсвэл бүх төрлийг сонгоно уу.</p></div>`;
    gallery.appendChild(empty);
    return;
  }
  list.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card';
    card.tabIndex = 0;
    card.setAttribute('role','button');
    card.setAttribute('aria-pressed','false');
    card.dataset.id = item.id;

    card.innerHTML = `
      <div class="thumb" aria-hidden="true">
        <img loading="lazy" src="${item.image}" alt="${item.title}">
      </div>
      <div class="card-body">
        <div class="type-pill">${item.type}</div>
        <h3>${item.title}</h3>
        <div class="meta">${item.date} • ${item.location}</div>
      </div>
    `;

    // open modal on click or Enter/Space
    card.addEventListener('click', () => openModal(item));
    card.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        openModal(item);
      }
    });

    gallery.appendChild(card);
  });
}

// Modal functions
let lastFocused = null;
function openModal(item){
  lastFocused = document.activeElement;
  modalImage.src = item.image;
  modalImage.alt = item.title;
  modalCaption.innerHTML = `<strong>${item.title}</strong> — ${item.description} <div style="opacity:.8;margin-top:.25rem;font-size:.9rem">${item.date} • ${item.location}</div>`;
  modal.setAttribute('aria-hidden','false');
  modal.style.display = 'flex';
  // lock scroll
  document.body.style.overflow = 'hidden';
  // focus close button for accessibility
  modalClose.focus();
}
function closeModal(){
  modal.setAttribute('aria-hidden','true');
  modal.style.display = 'none';
  document.body.style.overflow = '';
  modalImage.src = '';
  modalCaption.textContent = '';
  if(lastFocused) lastFocused.focus();
}

// Click backdrop or close button
modal.addEventListener('click', (e) => {
  if (e.target.dataset.close !== undefined || e.target.classList.contains('modal-backdrop') || e.target === modal) {
    closeModal();
  }
});
document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', closeModal);
});
modalClose.addEventListener('click', closeModal);

// Close on Esc
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    closeModal();
  }
});

// Search & Filter
function applyFilters(){
  const q = (searchInput.value || '').trim().toLowerCase();
  const f = filterSelect.value;
  const filtered = disasters.filter(d => {
    const matchesQuery = q === '' || [d.title,d.type,d.description,d.location,d.date].join(' ').toLowerCase().includes(q);
    const matchesFilter = f === 'all' || d.type === f;
    return matchesQuery && matchesFilter;
  });
  render(filtered);
}

searchInput.addEventListener('input', applyFilters);
filterSelect.addEventListener('change', applyFilters);

// Initialize
render(disasters);