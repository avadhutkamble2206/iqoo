// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 20);
});

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks?.classList.toggle('open');
});

// Close nav on link click
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navLinks?.classList.remove('open');
  });
});

// ===== FEATURED PHONES GRID (homepage) =====
function renderFeaturedPhones() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  const featured = PHONES.slice(0, 4);
  grid.innerHTML = featured.map(phone => `
    <div class="phone-card fade-up" onclick="window.location='pages/detail.html?id=${phone.id}'">
      <div class="phone-card-img" style="background: linear-gradient(135deg, #111118, #1a1a28);">
        <span class="phone-card-emoji">${phone.emoji}</span>
        ${phone.badge ? `<span class="phone-card-badge">${phone.badge}</span>` : ''}
      </div>
      <div class="phone-card-body">
        <div class="phone-card-series">${phone.series} Series</div>
        <div class="phone-card-name">${phone.name}</div>
        <div>
          <span class="phone-card-price">${formatPrice(phone.price)}</span>
          ${phone.oldPrice ? `<span class="phone-card-old-price">${formatPrice(phone.oldPrice)}</span>` : ''}
        </div>
        <div class="phone-card-actions">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${phone.id})">Add to Cart</button>
          <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); window.location='pages/detail.html?id=${phone.id}'">View</button>
        </div>
      </div>
    </div>
  `).join('');
}

renderFeaturedPhones();
