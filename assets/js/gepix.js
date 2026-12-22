/* GEPIX: pestañas del visor de capturas, ampliación de capturas y botón flotante de WhatsApp. */
(() => {
  // Pestañas accesibles (patrón ARIA tabs: flechas, Inicio y Fin para moverse)
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const n = tabs.length;
        const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        select(tabs[to], true);
      });
    });
  });

  // Ampliar una captura en un cuadro de diálogo (Esc o el botón para cerrar)
  const dialog = document.getElementById('gxf-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const img = dialog.querySelector('img');
    let opener = null;
    document.querySelectorAll('[data-zoom]').forEach((btn) => btn.addEventListener('click', () => {
      opener = btn;
      img.src = btn.dataset.zoom;
      img.alt = btn.dataset.zoomAlt || '';
      dialog.showModal();
    }));
    dialog.querySelector('.gxf-dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (opener) opener.focus(); });
  } else {
    // Sin soporte de <dialog>: se abre la imagen en la misma pestaña
    document.querySelectorAll('[data-zoom]').forEach((btn) => btn.addEventListener('click', () => { location.href = btn.dataset.zoom; }));
  }

  // El botón flotante de WhatsApp se oculta sobre el formulario y el pie para no tapar campos ni enlaces
  const wa = document.querySelector('.wa-float');
  const zones = [document.getElementById('contacto'), document.querySelector('.site-footer')].filter(Boolean);
  if (wa && zones.length && 'IntersectionObserver' in window) {
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      wa.classList.toggle('is-hidden', visible.size > 0);
    }, { rootMargin: '0px 0px -15% 0px' });
    zones.forEach((z) => io.observe(z));
  }
})();
