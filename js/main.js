/**
 * Main Interactive Script & Features
 * Frank Fitness & Performance
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const isExpanded = !mobileMenu.classList.contains('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. Navbar Background Scroll Effect
  const navbar = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('nav-glass', 'py-3');
      navbar?.classList.remove('py-5', 'bg-transparent');
    } else {
      navbar?.classList.remove('nav-glass', 'py-3');
      navbar?.classList.add('py-5', 'bg-transparent');
    }
  }, { passive: true });

  // 3. Transformation Category Tabs Filter
  const tabBtns = document.querySelectorAll('.transformation-tab');
  const transformationCards = document.querySelectorAll('.transformation-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');

      // Active state button update
      tabBtns.forEach(b => b.classList.remove('active', 'bg-lime-400', 'text-black'));
      tabBtns.forEach(b => b.classList.add('bg-dark-800', 'text-slate-300'));
      btn.classList.add('active', 'bg-lime-400', 'text-black');
      btn.classList.remove('bg-dark-800', 'text-slate-300');

      // Filter cards
      transformationCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'block';
          card.classList.add('animate-fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Interactive Drag Before/After Comparison Sliders
  const imageSliders = document.querySelectorAll('.image-comparison-slider');

  imageSliders.forEach(slider => {
    const handle = slider.querySelector('.slider-handle');
    const overlay = slider.querySelector('.slider-before-overlay');
    let isDragging = false;

    function setSliderPosition(xPos) {
      const rect = slider.getBoundingClientRect();
      let offsetX = xPos - rect.left;
      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;

      const percentage = (offsetX / rect.width) * 100;
      if (overlay) overlay.style.width = `${percentage}%`;
      if (handle) handle.style.left = `${percentage}%`;
    }

    // Mouse Events
    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });

    // Touch Events for Mobile
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) setSliderPosition(e.touches[0].clientX);
    });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    slider.addEventListener('touchmove', (e) => {
      if (!isDragging || !e.touches[0]) return;
      setSliderPosition(e.touches[0].clientX);
    });
  });

  // 5. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Package Direct WhatsApp Pre-filled Links
  const packageBtns = document.querySelectorAll('.package-cta-btn');
  const trainerPhone = '254795619675';

  packageBtns.forEach(btn => {
    const packageName = btn.getAttribute('data-package') || 'Fitness Training';
    const message = `Hi Frank! I'm interested in signing up for the *${packageName}* package. Please let me know your availability for an intro consultation!`;
    btn.href = `https://wa.me/${trainerPhone}?text=${encodeURIComponent(message)}`;
  });

  // 7. Floating WhatsApp Contact Button Scroll Visibility
  const floatingWhatsapp = document.getElementById('floating-whatsapp');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      floatingWhatsapp?.classList.remove('opacity-0', 'pointer-events-none');
      floatingWhatsapp?.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      floatingWhatsapp?.classList.add('opacity-0', 'pointer-events-none');
      floatingWhatsapp?.classList.remove('opacity-100', 'pointer-events-auto');
    }
  }, { passive: true });

  // 8. Smooth Scroll for Internal Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 9. On-Page Consultation Booking Section Engine (WhatsApp + Email + Instant Success Card)
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccessCard = document.getElementById('booking-success-card');
  const bookPackageSelect = document.getElementById('book-package');
  const resetBookingBtn = document.getElementById('reset-booking-btn');

  // Intercept Package CTA clicks to smooth scroll to #booking-section and pre-select package
  document.querySelectorAll('a[href="#booking-section"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPackage = link.getAttribute('data-package');
      if (targetPackage && bookPackageSelect) {
        const matchingOption = Array.from(bookPackageSelect.options).find(opt => opt.value.toLowerCase().includes(targetPackage.toLowerCase()));
        if (matchingOption) bookPackageSelect.value = matchingOption.value;
      }

      // Reset card state if returning to form
      bookingSuccessCard?.classList.add('hidden');
      bookingForm?.classList.remove('hidden');

      const bookingSection = document.getElementById('booking-section');
      if (bookingSection) {
        const headerOffset = 80;
        const elementPosition = bookingSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Handle Form Submission: Morph into Success Card & Fire Background Dispatches
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('book-name')?.value || 'Client';
    const phone = document.getElementById('book-phone')?.value || 'N/A';
    const email = document.getElementById('book-email')?.value || 'N/A';
    const selectedPkg = bookPackageSelect?.value || 'Personal Training';
    const venue = document.getElementById('book-venue')?.value || 'Diani Area';
    const timeSlot = document.getElementById('book-time')?.value || 'Anytime';
    const notes = document.getElementById('book-notes')?.value || 'None';

    const leadMessage = `📋 NEW CONSULTATION BOOKING REQUEST:
• Client Name: ${name}
• WhatsApp/Phone: ${phone}
• Email: ${email}
• Selected Package: ${selectedPkg}
• Preferred Venue: ${venue}
• Preferred Time Window: ${timeSlot}
• Goals / Notes: ${notes}`;

    const trainerPhone = '254795619675';
    const waUrl = `https://wa.me/${trainerPhone}?text=${encodeURIComponent(leadMessage)}`;
    const mailtoUrl = `mailto:erickfrankboucher@gmail.com?subject=${encodeURIComponent(`New Booking Request - ${name}`)}&body=${encodeURIComponent(leadMessage)}`;

    // Populate Success Confirmation Card UI
    const clientNameEl = document.getElementById('success-client-name');
    const pkgEl = document.getElementById('success-pkg');
    const venueEl = document.getElementById('success-venue');
    const timeEl = document.getElementById('success-time');
    const phoneEl = document.getElementById('success-phone');
    const waLinkEl = document.getElementById('success-wa-link');

    if (clientNameEl) clientNameEl.textContent = name.toUpperCase();
    if (pkgEl) pkgEl.textContent = selectedPkg;
    if (venueEl) venueEl.textContent = venue;
    if (timeEl) timeEl.textContent = timeSlot;
    if (phoneEl) phoneEl.textContent = phone;
    if (waLinkEl) waLinkEl.href = waUrl;

    // Morph UI: Hide Form & Show Animated Success Card
    bookingForm.classList.add('hidden');
    bookingSuccessCard?.classList.remove('hidden');

    // 1. Background Email Dispatch
    window.location.href = mailtoUrl;

    // 2. Background WhatsApp Dispatch in new tab
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 400);
  });

  // Reset Booking Form Handler
  resetBookingBtn?.addEventListener('click', () => {
    bookingSuccessCard?.classList.add('hidden');
    bookingForm?.reset();
    bookingForm?.classList.remove('hidden');
  });
});
