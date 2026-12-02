/* ============================================
   Vikingos — Carga de header/footer compartidos
   ============================================ */
(function () {
  async function loadComponent(id, url) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) el.innerHTML = await res.text();
    } catch (e) {
      // Si falla la carga, la página sigue funcionando sin el componente.
    }
  }

  function cartTotal() {
    try {
      const cart = JSON.parse(localStorage.getItem('vikingos_cart') || '[]');
      return cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    } catch (e) {
      return 0;
    }
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const total = cartTotal();
    badge.textContent = total;
    badge.classList.toggle('visible', total > 0);
    badge.classList.toggle('vis', total > 0);
  }

  window.toggleMenu = function () {
    const nav = document.getElementById('mobileNav');
    const btn = document.getElementById('menuToggle');
    if (nav) nav.classList.toggle('open');
    if (btn) btn.classList.toggle('open');
  };

  document.addEventListener('DOMContentLoaded', async () => {
    await Promise.all([
      loadComponent('navbar', '../components/navbar.html'),
      loadComponent('footer', '../components/footer.html')
    ]);

    const page = location.pathname.split('/').pop().replace('.html', '');
    document.querySelectorAll('[data-page]').forEach(link => {
      if (link.dataset.page === page) link.classList.add('active');
    });

    updateCartBadge();
  });

  window.addEventListener('storage', updateCartBadge);
  window.addEventListener('vikingos:cart-updated', updateCartBadge);
})();
