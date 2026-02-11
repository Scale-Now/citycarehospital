// Main JS for CityCare demo site
document.addEventListener('DOMContentLoaded', function(){
  // Elements
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const siteHeader = document.getElementById('header');

  // Mobile nav toggle (slide-in style)
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    document.body.classList.toggle('nav-open');
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile nav
        nav.classList.remove('open');
        document.body.classList.remove('nav-open');
      }
    });
  });

  // Sticky header effect on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 60) siteHeader.classList.add('scrolled'); else siteHeader.classList.remove('scrolled');
    lastScroll = current;
  });

  // Accordion FAQ with smooth animation
  document.querySelectorAll('.accordion-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const open = panel.style.maxHeight && panel.style.maxHeight !== '0px';
      // close all
      document.querySelectorAll('.accordion-panel').forEach(p => { p.style.maxHeight = null; });
      if(!open){
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // Appointment form validation (mobile-first, friendly messages)
  const form = document.getElementById('appointmentForm');
  const formMessage = document.getElementById('formMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const department = form.department.value;
    const date = form.date.value;
    if(!name || !phone || !department || !date){
      formMessage.textContent = 'Please fill in all required fields.';
      formMessage.style.color = 'crimson';
      return;
    }
    // Simulate success message
    formMessage.style.color = 'var(--accent)';
    formMessage.textContent = `Thanks ${name}! We'll contact you to confirm.`;
    form.reset();
  });

  // IntersectionObserver for subtle scroll animations
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!prefersReduced){
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const el = entry.target;
          // If container requests staggered children, animate children sequentially
          if(el.dataset.stagger === 'true'){
            const children = el.querySelectorAll('.animate-on-scroll');
            children.forEach((child, i) => {
              setTimeout(() => child.classList.add('in-view'), i * 110);
            });
            observer.unobserve(el);
            return;
          }
          // If element itself contains animate-on-scroll children, reveal sequentially
          const inner = el.querySelectorAll && el.querySelectorAll('.animate-on-scroll');
          if(inner && inner.length > 0){
            inner.forEach((child, i) => setTimeout(() => child.classList.add('in-view'), i * 90));
            observer.unobserve(el);
            return;
          }
          el.classList.add('in-view');
          observer.unobserve(el);
        }
      });
    }, {threshold: 0.12});
    document.querySelectorAll('.animate-on-scroll').forEach(el => io.observe(el));
    // Also observe containers marked for staggering
    document.querySelectorAll('[data-stagger="true"]').forEach(el => io.observe(el));
  } else {
    // If user prefers reduced motion, simply reveal elements
    document.querySelectorAll('.animate-on-scroll').forEach(el => el.classList.add('in-view'));
  }

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
});
