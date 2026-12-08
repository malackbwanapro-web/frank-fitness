/**
 * Main Interactive Script & UI Orchestrator
 * Kimogains Fitness
 */

function getCoreServices() {
  if (typeof window !== 'undefined' && window.KimogainsCore) {
    return window.KimogainsCore;
  }
  if (typeof require === 'function') {
    return require('./config.js');
  }
  throw new Error('KimogainsCore configuration is required before main.js');
}

function initializeApplication() {
  const {
    KIMOGAINS_CONFIG,
    COUNTRY_PHONE_RULES,
    PhoneValidationService,
    EmailValidationService,
    ContactDispatchService,
  } = getCoreServices();
  const mobileMenuElement = initializeMobileMenu();
  initializeSmartNavbar(mobileMenuElement, KIMOGAINS_CONFIG);
  initializeTransformationFilters();
  initializeFaqAccordion();
  initializeFloatingWhatsApp(KIMOGAINS_CONFIG);
  initializeSmoothScroll(KIMOGAINS_CONFIG);
  const resetCountrySelector = initializeCountryPhoneSelector(COUNTRY_PHONE_RULES);
  initializeBookingEngine(
    KIMOGAINS_CONFIG,
    ContactDispatchService,
    PhoneValidationService,
    EmailValidationService,
    resetCountrySelector
  );
}

function initializeMobileMenu() {
  const mobileMenuButton = document.getElementById('mobile-menu-btn');
  const mobileMenuElement = document.getElementById('mobile-menu');
  if (!mobileMenuButton || !mobileMenuElement) return null;

  mobileMenuButton.addEventListener('click', () => {
    mobileMenuElement.classList.toggle('hidden');
    const isExpanded = !mobileMenuElement.classList.contains('hidden');
    mobileMenuButton.setAttribute('aria-expanded', String(isExpanded));
  });

  document.querySelectorAll('.nav-link').forEach((navigationLink) => {
    navigationLink.addEventListener('click', () => {
      mobileMenuElement.classList.add('hidden');
    });
  });

  return mobileMenuElement;
}

function initializeSmartNavbar(mobileMenuElement, config) {
  const navbarElement = document.getElementById('main-navbar');
  if (!navbarElement) return;

  let lastScrollY = window.scrollY;
  let isScrollTicking = false;

  const updateNavbarState = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > config.NAVBAR_GLASS_THRESHOLD) {
      navbarElement.classList.add('nav-glass', 'py-3');
      navbarElement.classList.remove('py-5', 'bg-transparent');
    } else {
      navbarElement.classList.remove('nav-glass', 'py-3', 'nav-hidden');
      navbarElement.classList.add('py-5', 'bg-transparent');
    }

    const isMobileMenuOpen = mobileMenuElement && !mobileMenuElement.classList.contains('hidden');
    if (isMobileMenuOpen) {
      navbarElement.classList.remove('nav-hidden');
      lastScrollY = Math.max(0, currentScrollY);
      isScrollTicking = false;
      return;
    }

    const scrollDelta = currentScrollY - lastScrollY;
    if (Math.abs(scrollDelta) >= config.NAVBAR_SCROLL_DEADZONE) {
      if (currentScrollY > config.NAVBAR_HIDE_THRESHOLD && scrollDelta > 0) {
        navbarElement.classList.add('nav-hidden');
      } else if (scrollDelta < 0) {
        navbarElement.classList.remove('nav-hidden');
      }
      lastScrollY = Math.max(0, currentScrollY);
    }

    isScrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (isScrollTicking) return;
    window.requestAnimationFrame(updateNavbarState);
    isScrollTicking = true;
  }, { passive: true });
}

function initializeTransformationFilters() {
  const tabButtons = document.querySelectorAll('.transformation-tab');
  const transformationCards = document.querySelectorAll('.transformation-card');

  tabButtons.forEach((activeButton) => {
    activeButton.addEventListener('click', () => {
      const selectedCategory = activeButton.getAttribute('data-category');
      updateActiveFilterButton(tabButtons, activeButton);
      filterTransformationCards(transformationCards, selectedCategory);
    });
  });
}

function updateActiveFilterButton(tabButtons, activeButton) {
  tabButtons.forEach((button) => {
    button.classList.remove('active', 'bg-lime-400', 'text-black');
    button.classList.add('bg-dark-800', 'text-slate-300');
  });
  activeButton.classList.add('active', 'bg-lime-400', 'text-black');
  activeButton.classList.remove('bg-dark-800', 'text-slate-300');
}

function filterTransformationCards(transformationCards, selectedCategory) {
  transformationCards.forEach((cardElement) => {
    const cardCategory = cardElement.getAttribute('data-category');
    const isVisible = selectedCategory === 'all' || cardCategory === selectedCategory;
    cardElement.style.display = isVisible ? 'block' : 'none';
    if (isVisible) cardElement.classList.add('animate-fade-in');
  });
}

function initializeFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((faqItem) => {
    const questionButton = faqItem.querySelector('.faq-question');
    questionButton?.addEventListener('click', () => {
      const wasActive = faqItem.classList.contains('active');
      closeAllFaqItems(faqItems);

      if (!wasActive) {
        faqItem.classList.add('active');
        questionButton.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function closeAllFaqItems(faqItems) {
  faqItems.forEach((item) => {
    item.classList.remove('active');
    const button = item.querySelector('.faq-question');
    if (button) button.setAttribute('aria-expanded', 'false');
  });
}

function initializeFloatingWhatsApp(config) {
  const floatingButton = document.getElementById('floating-whatsapp');
  if (!floatingButton) return;

  window.addEventListener('scroll', () => {
    const isPastThreshold = window.scrollY > config.FLOATING_WHATSAPP_THRESHOLD;
    floatingButton.classList.toggle('opacity-100', isPastThreshold);
    floatingButton.classList.toggle('pointer-events-auto', isPastThreshold);
    floatingButton.classList.toggle('opacity-0', !isPastThreshold);
    floatingButton.classList.toggle('pointer-events-none', !isPastThreshold);
  }, { passive: true });
}

function initializeSmoothScroll(config) {
  document.querySelectorAll('a[href^="#"]').forEach((anchorElement) => {
    anchorElement.addEventListener('click', (event) => {
      const targetId = anchorElement.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      scrollToElementWithOffset(targetElement, config.HEADER_SCROLL_OFFSET);
    });
  });
}

function scrollToElementWithOffset(targetElement, headerOffset) {
  const elementTop = targetElement.getBoundingClientRect().top;
  const targetPosition = elementTop + window.pageYOffset - headerOffset;
  window.scrollTo({ top: targetPosition, behavior: 'smooth' });
}

function initializeCountryPhoneSelector(countryRules) {
  const selectorButton = document.getElementById('country-selector-btn');
  const dropdown = document.getElementById('country-dropdown');
  const searchInput = document.getElementById('country-search');
  const countryList = document.getElementById('country-list');
  const hiddenCodeInput = document.getElementById('book-country-code');
  const selectedFlag = document.getElementById('selected-country-flag');
  const selectedDial = document.getElementById('selected-country-dial');
  const phoneInput = document.getElementById('book-phone');

  if (!selectorButton || !dropdown || !countryList || !hiddenCodeInput) {
    return () => {};
  }

  const applyCountrySelection = (countryRule) => {
    hiddenCodeInput.value = countryRule.code;
    if (selectedFlag) selectedFlag.innerHTML = countryRule.flagSvg;
    if (selectedDial) selectedDial.textContent = countryRule.dialCode;
    if (phoneInput) phoneInput.placeholder = countryRule.example;
  };

  const renderCountryOptions = (filterQuery = '') => {
    const query = filterQuery.trim().toLowerCase();
    const filtered = countryRules.filter(
      (country) =>
        country.name.toLowerCase().includes(query) ||
        country.dialCode.includes(query) ||
        country.code.toLowerCase().includes(query)
    );

    countryList.innerHTML = filtered
      .map(
        (country) => `
        <button type="button" role="option" data-country-code="${country.code}" class="country-option w-full px-3 py-2 rounded-lg flex items-center justify-between text-left text-xs text-white">
          <span class="flex items-center gap-2.5">
            ${country.flagSvg}
            <span class="font-medium">${country.name}</span>
          </span>
          <span class="text-slate-400 font-semibold">${country.dialCode}</span>
        </button>`
      )
      .join('');

    countryList.querySelectorAll('.country-option').forEach((optionBtn) => {
      optionBtn.addEventListener('click', () => {
        const chosen = countryRules.find((c) => c.code === optionBtn.getAttribute('data-country-code'));
        if (chosen) applyCountrySelection(chosen);
        dropdown.classList.add('hidden');
        selectorButton.setAttribute('aria-expanded', 'false');
        phoneInput?.focus();
      });
    });
  };

  applyCountrySelection(countryRules[0]);
  renderCountryOptions();

  selectorButton.addEventListener('click', () => {
    const isHidden = dropdown.classList.toggle('hidden');
    selectorButton.setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden) {
      if (searchInput) {
        searchInput.value = '';
        renderCountryOptions();
        searchInput.focus();
      }
    }
  });

  searchInput?.addEventListener('input', () => renderCountryOptions(searchInput.value));

  document.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target) && !selectorButton.contains(event.target)) {
      dropdown.classList.add('hidden');
      selectorButton.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dropdown.classList.contains('hidden')) {
      dropdown.classList.add('hidden');
      selectorButton.setAttribute('aria-expanded', 'false');
      selectorButton.focus();
    }
  });

  return () => applyCountrySelection(countryRules[0]);
}

function initializeBookingEngine(
  config,
  contactService,
  phoneValidator,
  emailValidator,
  resetCountrySelector
) {
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccessCard = document.getElementById('booking-success-card');
  const resetButton = document.getElementById('reset-booking-btn');
  const nameInput = document.getElementById('book-name');
  const phoneInput = document.getElementById('book-phone');
  const emailInput = document.getElementById('book-email');

  document.querySelectorAll('a[href="#booking-section"]').forEach((packageLink) => {
    packageLink.addEventListener('click', (event) => {
      event.preventDefault();
      preselectBookingPackage(packageLink.getAttribute('data-package'));
      bookingSuccessCard?.classList.add('hidden');
      bookingForm?.classList.remove('hidden');

      const bookingSection = document.getElementById('booking-section');
      if (bookingSection) {
        scrollToElementWithOffset(bookingSection, config.HEADER_SCROLL_OFFSET);
      }
    });
  });

  nameInput?.addEventListener('blur', () => validateBookingNameField());
  phoneInput?.addEventListener('blur', () => validateBookingPhoneField(phoneValidator));
  emailInput?.addEventListener('blur', () => validateBookingEmailField(emailValidator));

  bookingForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const isNameValid = validateBookingNameField();
    const phoneResult = validateBookingPhoneField(phoneValidator);
    const emailResult = validateBookingEmailField(emailValidator);

    if (!isNameValid) {
      nameInput?.focus();
      return;
    }
    if (!phoneResult.isValid) {
      phoneInput?.focus();
      return;
    }
    if (!emailResult.isValid) {
      emailInput?.focus();
      return;
    }

    const bookingDetails = extractBookingFormDetails(
      phoneResult.formattedFull,
      emailResult.normalizedEmail
    );
    const leadMessage = contactService.formatBookingMessage(bookingDetails);
    const whatsAppUrl = contactService.buildWhatsAppUrl(leadMessage);
    const mailtoUrl = contactService.buildMailtoUrl(
      `New Booking Request - ${bookingDetails.clientName}`,
      leadMessage
    );

    renderBookingSuccessCard(bookingDetails, whatsAppUrl);
    bookingForm.classList.add('hidden');
    bookingSuccessCard?.classList.remove('hidden');
    dispatchBookingNotifications(mailtoUrl, whatsAppUrl, config.WHATSAPP_DISPATCH_DELAY_MS);
  });

  resetButton?.addEventListener('click', () => {
    bookingSuccessCard?.classList.add('hidden');
    bookingForm?.reset();
    clearBookingValidationState();
    resetCountrySelector?.();
    bookingForm?.classList.remove('hidden');
  });
}

function validateBookingNameField() {
  const nameInput = document.getElementById('book-name');
  const feedback = document.getElementById('book-name-feedback');
  const isValid = Boolean(nameInput?.value.trim().length >= 2);

  nameInput?.classList.toggle('input-invalid', !isValid);
  if (feedback) {
    feedback.textContent = isValid ? '' : 'Please enter your full name.';
  }
  return isValid;
}

function validateBookingPhoneField(phoneValidator) {
  const phoneInput = document.getElementById('book-phone');
  const phoneGroup = document.getElementById('phone-input-group');
  const countryCode = document.getElementById('book-country-code')?.value || 'KE';
  const feedback = document.getElementById('book-phone-feedback');

  const result = phoneValidator.validatePhone(phoneInput?.value || '', countryCode);
  phoneGroup?.classList.toggle('input-invalid', !result.isValid);
  if (feedback) {
    feedback.textContent = result.isValid ? '' : result.error;
  }
  return result;
}

function validateBookingEmailField(emailValidator) {
  const emailInput = document.getElementById('book-email');
  const feedback = document.getElementById('book-email-feedback');
  const result = emailValidator.validateEmail(emailInput?.value || '');

  emailInput?.classList.toggle('input-invalid', !result.isValid);
  if (feedback) {
    feedback.innerHTML = '';
    if (!result.isValid) {
      feedback.appendChild(document.createTextNode(result.error));
      if (result.suggestion) {
        feedback.appendChild(document.createTextNode(' '));
        const fixButton = document.createElement('button');
        fixButton.type = 'button';
        fixButton.className = 'underline text-lime-400 font-semibold ml-1';
        fixButton.textContent = `Did you mean ${result.suggestion}?`;
        fixButton.addEventListener('click', () => {
          if (emailInput) emailInput.value = result.suggestion;
          validateBookingEmailField(emailValidator);
        });
        feedback.appendChild(fixButton);
      }
    }
  }
  return result;
}

function clearBookingValidationState() {
  ['book-name', 'book-email'].forEach((id) => {
    document.getElementById(id)?.classList.remove('input-invalid');
  });
  document.getElementById('phone-input-group')?.classList.remove('input-invalid');
  ['book-name-feedback', 'book-phone-feedback', 'book-email-feedback'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

function preselectBookingPackage(targetPackage) {
  if (!targetPackage) return;
  const packageRadios = document.querySelectorAll('input[name="book-package"]');
  const matchingRadio = Array.from(packageRadios).find((radio) =>
    radio.value.toLowerCase().includes(targetPackage.toLowerCase())
  );
  if (matchingRadio) {
    matchingRadio.checked = true;
  }
}

function extractBookingFormDetails(formattedPhone, normalizedEmail) {
  return {
    clientName: document.getElementById('book-name')?.value.trim() || 'Client',
    phone: formattedPhone || document.getElementById('book-phone')?.value || 'N/A',
    email: normalizedEmail || document.getElementById('book-email')?.value || 'N/A',
    selectedPackage: document.querySelector('input[name="book-package"]:checked')?.value || 'Personal Training',
    venue: document.querySelector('input[name="book-venue"]:checked')?.value || 'Diani Area',
    timeSlot: document.querySelector('input[name="book-time"]:checked')?.value || 'Anytime',
    notes: document.getElementById('book-notes')?.value.trim() || 'None',
  };
}

function renderBookingSuccessCard(bookingDetails, whatsAppUrl) {
  const fieldMappings = {
    'success-client-name': bookingDetails.clientName.toUpperCase(),
    'success-pkg': bookingDetails.selectedPackage,
    'success-venue': bookingDetails.venue,
    'success-time': bookingDetails.timeSlot,
    'success-phone': bookingDetails.phone,
  };

  Object.entries(fieldMappings).forEach(([elementId, textValue]) => {
    const element = document.getElementById(elementId);
    if (element) element.textContent = textValue;
  });

  const whatsAppLink = document.getElementById('success-wa-link');
  if (whatsAppLink) whatsAppLink.href = whatsAppUrl;
}

function dispatchBookingNotifications(mailtoUrl, whatsAppUrl, delayMs) {
  window.location.href = mailtoUrl;
  setTimeout(() => {
    window.open(whatsAppUrl, '_blank');
  }, delayMs);
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initializeApplication);
}
