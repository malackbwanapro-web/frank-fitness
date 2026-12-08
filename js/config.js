/**
 * Centralized Application Configuration, Validation Services & External Contact Boundary
 * KIMOGAINS FITNESS — Diani Beach & Ukunda, Kenya
 */

const KIMOGAINS_CONFIG = Object.freeze({
  BRAND_NAME: 'KIMOGAINS FITNESS',
  BRAND_SLUG: 'Kimogains_Fitness',
  SERVICE_AREA: 'Diani Beach & Ukunda, Kenya',
  WHATSAPP_PHONE: '254795619675',
  DISPLAY_PHONE: '+254 795 619 675',
  CONTACT_EMAIL: 'erickfrankboucher@gmail.com',
  LBS_PER_KG: 2.20462,
  HEADER_SCROLL_OFFSET: 80,
  NAVBAR_GLASS_THRESHOLD: 40,
  NAVBAR_HIDE_THRESHOLD: 80,
  NAVBAR_SCROLL_DEADZONE: 8,
  FLOATING_WHATSAPP_THRESHOLD: 300,
  WHATSAPP_DISPATCH_DELAY_MS: 400,
  CALCULATOR: Object.freeze({
    TDEE_MULTIPLIER: 1.45,
    PROTEIN_GRAMS_PER_KG: 2.2,
    FAT_CALORIE_RATIO: 0.25,
    MIN_CALORIES_MALE: 1500,
    MIN_CALORIES_FEMALE: 1200,
    SURPLUS_HYPERTROPHY: 350,
    DEFICIT_GET_LEAN: 500,
    DEFICIT_WEIGHT_LOSS: 700,
    CALORIES_PER_GRAM_PROTEIN: 4,
    CALORIES_PER_GRAM_CARB: 4,
    CALORIES_PER_GRAM_FAT: 9,
  }),
});

/**
 * Per-country WhatsApp/phone validation rules with crisp inline SVG flags.
 */
const COUNTRY_PHONE_RULES = Object.freeze([
  {
    code: 'KE',
    name: 'Kenya',
    dialCode: '+254',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[17]/,
    example: '712 345 678',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#0B0F17"/><rect y="4.5" width="24" height="7" fill="#FFFFFF"/><rect y="5.5" width="24" height="5" fill="#BB1E10"/><rect y="11.5" width="24" height="4.5" fill="#186A3B"/><ellipse cx="12" cy="8" rx="2.3" ry="4.2" fill="#BB1E10" stroke="#FFFFFF" stroke-width="0.6"/></svg>',
  },
  {
    code: 'TZ',
    name: 'Tanzania',
    dialCode: '+255',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[67]/,
    example: '712 345 678',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#1EB53A"/><polygon points="24,0 24,16 0,16" fill="#00A3DD"/><polygon points="0,13 19,0 24,0 24,3 5,16 0,16" fill="#FCD116"/><polygon points="0,14 20.5,0 24,0 24,2 3.5,16 0,16" fill="#0B0F17"/></svg>',
  },
  {
    code: 'UG',
    name: 'Uganda',
    dialCode: '+256',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^7/,
    example: '712 345 678',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#0B0F17"/><rect y="2.7" width="24" height="2.7" fill="#FCDC04"/><rect y="5.4" width="24" height="2.7" fill="#D90000"/><rect y="10.7" width="24" height="2.7" fill="#FCDC04"/><rect y="13.4" width="24" height="2.6" fill="#D90000"/><circle cx="12" cy="8" r="2.3" fill="#FFFFFF"/></svg>',
  },
  {
    code: 'RW',
    name: 'Rwanda',
    dialCode: '+250',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^7/,
    example: '788 123 456',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="8" rx="2" fill="#00A1DE"/><rect y="8" width="24" height="4" fill="#FAD201"/><rect y="12" width="24" height="4" fill="#20603D"/><circle cx="18.5" cy="4" r="1.7" fill="#FAD201"/></svg>',
  },
  {
    code: 'ET',
    name: 'Ethiopia',
    dialCode: '+251',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[79]/,
    example: '911 234 567',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="5.3" fill="#078930"/><rect y="5.3" width="24" height="5.4" fill="#FCDD09"/><rect y="10.7" width="24" height="5.3" fill="#DA121A"/><circle cx="12" cy="8" r="2.6" fill="#0F47AF"/></svg>',
  },
  {
    code: 'ZA',
    name: 'South Africa',
    dialCode: '+27',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[678]/,
    example: '82 123 4567',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="8" fill="#E03C31"/><rect y="8" width="24" height="8" fill="#001489"/><polygon points="0,0 10,8 0,16" fill="#0B0F17"/><polygon points="0,1.8 8.2,8 0,14.2" fill="#FFB81C"/><rect y="6.2" width="24" height="3.6" fill="#007749"/></svg>',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    dialCode: '+44',
    minDigits: 10,
    maxDigits: 10,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[1-9]/,
    example: '7700 900123',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" stroke-width="2.6"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.2"/><path d="M12 0V16M0 8H24" stroke="#FFFFFF" stroke-width="4"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="2.2"/></svg>',
  },
  {
    code: 'DE',
    name: 'Germany',
    dialCode: '+49',
    minDigits: 10,
    maxDigits: 11,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[1-9]/,
    example: '151 23456789',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="5.3" fill="#0B0F17"/><rect y="5.3" width="24" height="5.4" fill="#DD0000"/><rect y="10.7" width="24" height="5.3" fill="#FFCE00"/></svg>',
  },
  {
    code: 'IT',
    name: 'Italy',
    dialCode: '+39',
    minDigits: 9,
    maxDigits: 10,
    stripLeadingZero: false,
    mobilePrefixRegex: /^3/,
    example: '312 345 6789',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="8" height="16" fill="#009246"/><rect x="8" width="8" height="16" fill="#FFFFFF"/><rect x="16" width="8" height="16" fill="#CE2B37"/></svg>',
  },
  {
    code: 'FR',
    name: 'France',
    dialCode: '+33',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^[67]/,
    example: '6 12 34 56 78',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="8" height="16" fill="#0055A4"/><rect x="8" width="8" height="16" fill="#FFFFFF"/><rect x="16" width="8" height="16" fill="#EF4135"/></svg>',
  },
  {
    code: 'CH',
    name: 'Switzerland',
    dialCode: '+41',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^7/,
    example: '79 123 45 67',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#D52B1E"/><rect x="10.5" y="3.5" width="3" height="9" fill="#FFFFFF"/><rect x="7.5" y="6.5" width="9" height="3" fill="#FFFFFF"/></svg>',
  },
  {
    code: 'NL',
    name: 'Netherlands',
    dialCode: '+31',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^6/,
    example: '6 12345678',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="5.3" fill="#AE1C28"/><rect y="5.3" width="24" height="5.4" fill="#FFFFFF"/><rect y="10.7" width="24" height="5.3" fill="#21468B"/></svg>',
  },
  {
    code: 'SE',
    name: 'Sweden',
    dialCode: '+46',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^7/,
    example: '70 123 45 67',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#006AA7"/><rect x="7" width="3" height="16" fill="#FECC00"/><rect y="6.5" width="24" height="3" fill="#FECC00"/></svg>',
  },
  {
    code: 'ES',
    name: 'Spain',
    dialCode: '+34',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: false,
    mobilePrefixRegex: /^[67]/,
    example: '612 34 56 78',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="4" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/><rect y="12" width="24" height="4" fill="#AA151B"/></svg>',
  },
  {
    code: 'US',
    name: 'United States',
    dialCode: '+1',
    minDigits: 10,
    maxDigits: 10,
    stripLeadingZero: false,
    mobilePrefixRegex: /^[2-9]/,
    example: '202 555 0143',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#B22234"/><rect y="2" width="24" height="2" fill="#FFFFFF"/><rect y="6" width="24" height="2" fill="#FFFFFF"/><rect y="10" width="24" height="2" fill="#FFFFFF"/><rect y="14" width="24" height="2" fill="#FFFFFF"/><rect width="10" height="9" fill="#3C3B6E"/></svg>',
  },
  {
    code: 'CA',
    name: 'Canada',
    dialCode: '+1',
    minDigits: 10,
    maxDigits: 10,
    stripLeadingZero: false,
    mobilePrefixRegex: /^[2-9]/,
    example: '416 555 0198',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="6" height="16" fill="#FF0000"/><rect x="6" width="12" height="16" fill="#FFFFFF"/><rect x="18" width="6" height="16" fill="#FF0000"/><polygon points="12,4 13.5,8 10.5,8" fill="#FF0000"/><rect x="11.4" y="8" width="1.2" height="4" fill="#FF0000"/></svg>',
  },
  {
    code: 'AE',
    name: 'UAE',
    dialCode: '+971',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^5/,
    example: '50 123 4567',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect x="6" width="18" height="5.3" fill="#00732F"/><rect x="6" y="5.3" width="18" height="5.4" fill="#FFFFFF"/><rect x="6" y="10.7" width="18" height="5.3" fill="#0B0F17"/><rect width="6" height="16" fill="#FF0000"/></svg>',
  },
  {
    code: 'AU',
    name: 'Australia',
    dialCode: '+61',
    minDigits: 9,
    maxDigits: 9,
    stripLeadingZero: true,
    mobilePrefixRegex: /^4/,
    example: '412 345 678',
    flagSvg: '<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#00008B"/><rect width="10" height="8" fill="#012169"/><path d="M0 0L10 8M10 0L0 8" stroke="#FFFFFF" stroke-width="1.2"/><path d="M5 0V8M0 4H10" stroke="#C8102E" stroke-width="1.4"/><circle cx="18" cy="5" r="1" fill="#FFFFFF"/><circle cx="16" cy="11" r="1" fill="#FFFFFF"/><circle cx="20" cy="10" r="1" fill="#FFFFFF"/></svg>',
  },
]);

/**
 * Pure per-country phone number normalizer and validator.
 */
const PhoneValidationService = Object.freeze({
  getCountryByCode(countryCode) {
    return (
      COUNTRY_PHONE_RULES.find((country) => country.code === countryCode) ||
      COUNTRY_PHONE_RULES[0]
    );
  },

  validatePhone(rawInput, countryCode) {
    const rule = this.getCountryByCode(countryCode);
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { isValid: false, formattedFull: '', nationalDigits: '', error: `Enter your ${rule.name} WhatsApp number (e.g. ${rule.example}).` };
    }

    let digits = trimmed.replace(/\D/g, '');
    const dialDigits = rule.dialCode.replace('+', '');
    if (digits.startsWith(dialDigits) && digits.length > rule.maxDigits) {
      digits = digits.slice(dialDigits.length);
    }
    if (rule.stripLeadingZero && digits.startsWith('0')) {
      digits = digits.slice(1);
    }

    if (digits.length < rule.minDigits || digits.length > rule.maxDigits) {
      const lengthHint = rule.minDigits === rule.maxDigits
        ? `${rule.minDigits} digits`
        : `${rule.minDigits}-${rule.maxDigits} digits`;
      return {
        isValid: false,
        formattedFull: '',
        nationalDigits: digits,
        error: `${rule.name} numbers must be ${lengthHint} after ${rule.dialCode} (e.g. ${rule.example}).`,
      };
    }

    if (!rule.mobilePrefixRegex.test(digits)) {
      return {
        isValid: false,
        formattedFull: '',
        nationalDigits: digits,
        error: `That doesn't look like a valid ${rule.name} mobile number (e.g. ${rule.example}).`,
      };
    }

    if (/^(\d)\1+$/.test(digits) || '0123456789012345'.includes(digits) || '9876543210987654'.includes(digits)) {
      return {
        isValid: false,
        formattedFull: '',
        nationalDigits: digits,
        error: 'Please enter a real WhatsApp number so Coach Frank can reach you.',
      };
    }

    return {
      isValid: true,
      formattedFull: `${rule.dialCode} ${digits}`,
      nationalDigits: digits,
      error: '',
    };
  },
});

const TYPO_DOMAIN_CORRECTIONS = Object.freeze({
  'gmal.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.cob': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cmo': 'gmail.com',
  'gmail.cpm': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'yahoo.cob': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outlook.con': 'outlook.com',
  'iclod.com': 'icloud.com',
  'icloud.con': 'icloud.com',
});

const TYPO_TLDS = new Set(['cob', 'con', 'cmo', 'cpm', 'vom', 'xom', 'comm', 'ocm', 'orgg', 'nett', 'c0m']);
const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

/**
 * Pure email format & typo-domain validator.
 */
const EmailValidationService = Object.freeze({
  validateEmail(rawEmail) {
    const email = String(rawEmail || '').trim().toLowerCase();
    if (!email) {
      return { isValid: false, normalizedEmail: '', error: 'Please enter your email address.', suggestion: '' };
    }

    if (/\s/.test(email) || email.includes('..') || !STRICT_EMAIL_REGEX.test(email)) {
      return {
        isValid: false,
        normalizedEmail: email,
        error: 'Enter a valid email address with a domain extension (e.g. samuel@gmail.com).',
        suggestion: '',
      };
    }

    const [localPart, domainPart] = email.split('@');
    if (TYPO_DOMAIN_CORRECTIONS[domainPart]) {
      const corrected = `${localPart}@${TYPO_DOMAIN_CORRECTIONS[domainPart]}`;
      return {
        isValid: false,
        normalizedEmail: email,
        error: 'Check your email domain spelling.',
        suggestion: corrected,
      };
    }

    const domainSegments = domainPart.split('.');
    const tld = domainSegments[domainSegments.length - 1];
    if (TYPO_TLDS.has(tld)) {
      const baseDomain = domainSegments.slice(0, -1).join('.');
      return {
        isValid: false,
        normalizedEmail: email,
        error: `".${tld}" looks like a typo.`,
        suggestion: `${localPart}@${baseDomain}.com`,
      };
    }

    return { isValid: true, normalizedEmail: email, error: '', suggestion: '' };
  },
});

/**
 * Boundary adapter isolating WhatsApp and Email URL construction.
 */
const ContactDispatchService = Object.freeze({
  buildWhatsAppUrl(messageText) {
    const normalizedMessage = String(messageText || '').trim();
    return `https://wa.me/${KIMOGAINS_CONFIG.WHATSAPP_PHONE}?text=${encodeURIComponent(normalizedMessage)}`;
  },

  buildMailtoUrl(subject, body) {
    return `mailto:${KIMOGAINS_CONFIG.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },

  formatBookingMessage(bookingDetails) {
    return [
      'NEW CONSULTATION BOOKING REQUEST:',
      `- Client Name: ${bookingDetails.clientName}`,
      `- WhatsApp/Phone: ${bookingDetails.phone}`,
      `- Email: ${bookingDetails.email}`,
      `- Selected Package: ${bookingDetails.selectedPackage}`,
      `- Preferred Venue: ${bookingDetails.venue}`,
      `- Preferred Time Window: ${bookingDetails.timeSlot}`,
      `- Goals / Notes: ${bookingDetails.notes}`,
    ].join('\n');
  },
});

if (typeof window !== 'undefined') {
  window.KimogainsCore = {
    KIMOGAINS_CONFIG,
    COUNTRY_PHONE_RULES,
    PhoneValidationService,
    EmailValidationService,
    ContactDispatchService,
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    KIMOGAINS_CONFIG,
    COUNTRY_PHONE_RULES,
    PhoneValidationService,
    EmailValidationService,
    ContactDispatchService,
  };
}
