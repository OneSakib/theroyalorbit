'use client';

import { useEffect } from 'react';

// Interactive behaviour: sticky header state, mobile menu, scroll-top, scrollspy,
// FAQ accordion, AOS animations and the GLightbox gallery.
export default function Effects() {
  useEffect(() => {
    const cleanups = [];
    const on = (el, ev, fn, opts) => {
      if (!el) return;
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    };
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const body = document.body;

    const scrollTop = $('#scroll-top');
    const navLinks = $$('#navmenu a[href^="#"]');
    const onScroll = () => {
      body.classList.toggle('scrolled', window.scrollY > 100);
      scrollTop?.classList.toggle('active', window.scrollY > 100);
      const pos = window.scrollY + 200;
      navLinks.forEach((a) => {
        const sec = $(a.hash);
        if (!sec) return;
        a.classList.toggle('active', pos >= sec.offsetTop && pos <= sec.offsetTop + sec.offsetHeight);
      });
    };
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();
    on(scrollTop, 'click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

    const toggle = $('.mobile-nav-toggle');
    const setNav = (open) => {
      body.classList.toggle('mobile-nav-active', open);
      toggle?.classList.toggle('bi-list', !open);
      toggle?.classList.toggle('bi-x', open);
    };
    on(toggle, 'click', () => setNav(!body.classList.contains('mobile-nav-active')));
    $$('#navmenu a').forEach((a) => on(a, 'click', () => setNav(false)));

    $$('.faq-item h3, .faq-item .faq-toggle').forEach((el) =>
      on(el, 'click', () => el.parentNode.classList.toggle('faq-active'))
    );

    let destroyed = false;
    (async () => {
      const [{ default: AOS }, { default: GLightbox }] = await Promise.all([import('aos'), import('glightbox')]);
      if (destroyed) return;
      AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });
      const lightbox = GLightbox({ selector: '.glightbox' });
      cleanups.push(() => lightbox.destroy());
    })();

    return () => { destroyed = true; cleanups.forEach((fn) => { try { fn(); } catch {} }); };
  }, []);

  return null;
}
