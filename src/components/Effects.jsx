'use client';

import { useEffect } from 'react';

// Re-creates the interactive behaviour of the original template
// (mobile menu, scroll-top, AOS, Swiper, Isotope, GLightbox, FAQ, skills).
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

    // header scrolled state + scroll-top button + scrollspy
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
    on(window, 'scroll', onScroll);
    on(window, 'load', onScroll);
    onScroll();
    on(scrollTop, 'click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

    // mobile nav
    const toggle = $('.mobile-nav-toggle');
    const setNav = (open) => {
      body.classList.toggle('mobile-nav-active', open);
      toggle?.classList.toggle('bi-list', !open);
      toggle?.classList.toggle('bi-x', open);
    };
    on(toggle, 'click', () => setNav(!body.classList.contains('mobile-nav-active')));
    $$('#navmenu a').forEach((a) => on(a, 'click', () => setNav(false)));

    // preloader
    $('#preloader')?.remove();

    // FAQ accordions
    $$('.faq-item h3, .faq-item .faq-toggle').forEach((el) =>
      on(el, 'click', () => el.parentNode.classList.toggle('faq-active'))
    );

    // skills progress bars
    const bars = $$('.skills-animation .progress-bar');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.style.width = en.target.getAttribute('aria-valuenow') + '%';
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach((b) => io.observe(b));
    cleanups.push(() => io.disconnect());

    // contact form -> WhatsApp (the original form had no backend)
    const contact = $('#contact form');
    on(contact, 'submit', (e) => {
      e.preventDefault();
      const f = new FormData(contact);
      const text = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nSubject: ${f.get('subject')}\n\n${f.get('message')}`;
      window.open(`https://wa.me/918865832516?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      contact.reset();
    });
    on($('#footer form'), 'submit', (e) => e.preventDefault());

    let destroyed = false;
    (async () => {
      const [{ default: AOS }, { default: GLightbox }, { default: Swiper }, { Autoplay, Pagination }, { default: Isotope }, { default: imagesLoaded }] =
        await Promise.all([
          import('aos'), import('glightbox'), import('swiper'), import('swiper/modules'),
          import('isotope-layout'), import('imagesloaded'),
        ]);
      if (destroyed) return;

      AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });
      const lightbox = GLightbox({ selector: '.glightbox' });
      cleanups.push(() => lightbox.destroy());

      $$('.init-swiper').forEach((el) => {
        const isClients = !!el.closest('.clients');
        const sw = new Swiper(el, isClients
          ? {
              modules: [Autoplay], loop: true, speed: 600, autoplay: { delay: 5000 }, slidesPerView: 'auto',
              breakpoints: {
                320: { slidesPerView: 2, spaceBetween: 40 }, 480: { slidesPerView: 3, spaceBetween: 60 },
                640: { slidesPerView: 4, spaceBetween: 80 }, 992: { slidesPerView: 6, spaceBetween: 120 },
              },
            }
          : {
              modules: [Autoplay, Pagination], loop: true, speed: 600, autoplay: { delay: 5000 }, slidesPerView: 'auto',
              pagination: { el: el.querySelector('.swiper-pagination'), type: 'bullets', clickable: true },
            });
        cleanups.push(() => sw.destroy(true, false));
      });

      $$('.isotope-layout').forEach((wrap) => {
        const container = $('.isotope-container', wrap);
        let iso;
        imagesLoaded(container, () => {
          if (destroyed) return;
          iso = new Isotope(container, { itemSelector: '.isotope-item', layoutMode: wrap.dataset.layout || 'masonry', filter: wrap.dataset.defaultFilter || '*', sortBy: wrap.dataset.sort || 'original-order' });
        });
        $$('.isotope-filters li', wrap).forEach((li) =>
          on(li, 'click', () => {
            $('.filter-active', wrap)?.classList.remove('filter-active');
            li.classList.add('filter-active');
            iso?.arrange({ filter: li.dataset.filter });
            setTimeout(() => AOS.refresh(), 100);
          })
        );
      });
    })();

    return () => { destroyed = true; cleanups.forEach((fn) => { try { fn(); } catch {} }); };
  }, []);

  return null;
}
