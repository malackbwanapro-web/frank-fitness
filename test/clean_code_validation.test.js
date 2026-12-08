const test = require('node:test');
const assert = require('node:assert/strict');

const {
  KIMOGAINS_CONFIG,
  COUNTRY_PHONE_RULES,
  PhoneValidationService,
  EmailValidationService,
  ContactDispatchService,
} = require('../js/config.js');
const {
  convertPoundsToKilograms,
  convertKilogramsToPounds,
  resolveVenueRecommendation,
  calculateBlueprintMetrics,
  buildBlueprintWhatsAppMessage,
} = require('../js/calculator.js');

test('KIMOGAINS_CONFIG is frozen and holds canonical contact details', () => {
  assert.equal(Object.isFrozen(KIMOGAINS_CONFIG), true);
  assert.equal(KIMOGAINS_CONFIG.BRAND_NAME, 'KIMOGAINS FITNESS');
  assert.equal(KIMOGAINS_CONFIG.WHATSAPP_PHONE, '254795619675');
  assert.equal(KIMOGAINS_CONFIG.CONTACT_EMAIL, 'erickfrankboucher@gmail.com');
});

test('ContactDispatchService builds valid WhatsApp and mailto URLs', () => {
  const waUrl = ContactDispatchService.buildWhatsAppUrl('  Hello Coach Frank  ');
  assert.equal(
    waUrl,
    'https://wa.me/254795619675?text=Hello%20Coach%20Frank'
  );

  const mailUrl = ContactDispatchService.buildMailtoUrl('Booking', 'Line 1\nLine 2');
  assert.match(mailUrl, /^mailto:erickfrankboucher@gmail\.com\?subject=Booking&body=/);

  const formatted = ContactDispatchService.formatBookingMessage({
    clientName: 'Samuel K.',
    phone: '+254700000000',
    email: 'samuel@example.com',
    selectedPackage: 'Monthly Programme',
    venue: 'Home / Villa Visit',
    timeSlot: 'Morning',
    notes: 'Fat loss',
  });
  assert.match(formatted, /Samuel K\./);
  assert.match(formatted, /Monthly Programme/);
});

test('Weight conversion helpers convert accurately between lbs and kg', () => {
  const kg = convertPoundsToKilograms(220.462);
  assert.ok(Math.abs(kg - 100) < 0.01);

  const lbs = convertKilogramsToPounds(100);
  assert.ok(Math.abs(lbs - 220.462) < 0.01);
});

test('calculateBlueprintMetrics computes Mifflin-St Jeor BMR, TDEE, and macros accurately', () => {
  const result = calculateBlueprintMetrics({
    gender: 'male',
    rawWeight: 80,
    isKg: true,
    age: 30,
    heightCm: 180,
    selectedPhysique: 'recomp',
    selectedGoal: 'get_lean',
    weeks: 12,
    format: 'home_visit',
  });

  // BMR = 10*80 + 6.25*180 - 5*30 + 5 = 800 + 1125 - 150 + 5 = 1780
  // TDEE = 1780 * 1.45 = 2581; get_lean = 2581 - 500 = 2081
  assert.equal(result.bmr, 1780);
  assert.equal(result.tdee, 2581);
  assert.equal(result.targetCalories, 2081);
  assert.equal(result.proteinGrams, 176);
  assert.equal(result.venueLabel, 'Home / Villa Visit (Diani & Ukunda)');
});

test('calculateBlueprintMetrics enforces minimum calorie safety floors', () => {
  const maleLow = calculateBlueprintMetrics({
    gender: 'male',
    rawWeight: 50,
    isKg: true,
    age: 50,
    heightCm: 160,
    selectedPhysique: 'weight_loss_major',
    selectedGoal: 'weight_loss',
    weeks: 12,
    format: 'online',
  });
  assert.equal(maleLow.targetCalories, 1500);

  const femaleLow = calculateBlueprintMetrics({
    gender: 'female',
    rawWeight: 45,
    isKg: true,
    age: 50,
    heightCm: 150,
    selectedPhysique: 'weight_loss_major',
    selectedGoal: 'weight_loss',
    weeks: 12,
    format: 'online',
  });
  assert.equal(femaleLow.targetCalories, 1200);
});

test('resolveVenueRecommendation maps all formats and falls back safely', () => {
  assert.equal(resolveVenueRecommendation('partner_gym').matchedPackageName, '1-on-1 Personal Training (Partner Gym)');
  assert.equal(resolveVenueRecommendation('online').matchedPackageName, 'Monthly Programme / Online Coaching');
  assert.equal(resolveVenueRecommendation('unknown').venueLabel, 'Home / Villa Visit (Diani & Ukunda)');
});

test('buildBlueprintWhatsAppMessage includes target calories and macros', () => {
  const blueprint = calculateBlueprintMetrics({
    gender: 'male',
    rawWeight: 90,
    isKg: true,
    age: 40,
    heightCm: 178,
    selectedPhysique: 'weight_loss_major',
    selectedGoal: 'get_lean',
    weeks: 15,
    format: 'home_visit',
  });
  const msg = buildBlueprintWhatsAppMessage(blueprint);
  assert.match(msg, /kcal\/day/);
  assert.match(msg, /15 Weeks/);
});

test('PhoneValidationService validates and normalizes Kenyan & international numbers', () => {
  assert.equal(COUNTRY_PHONE_RULES.length, 18);

  const keLocal = PhoneValidationService.validatePhone('0795 619 675', 'KE');
  assert.equal(keLocal.isValid, true);
  assert.equal(keLocal.formattedFull, '+254 795619675');

  const keIntl = PhoneValidationService.validatePhone('+254795619675', 'KE');
  assert.equal(keIntl.isValid, true);
  assert.equal(keIntl.formattedFull, '+254 795619675');

  assert.equal(PhoneValidationService.validatePhone('71234', 'KE').isValid, false);
  assert.equal(PhoneValidationService.validatePhone('777777777', 'KE').isValid, false);
  assert.equal(PhoneValidationService.validatePhone('512345678', 'KE').isValid, false);

  const ukValid = PhoneValidationService.validatePhone('07700 900123', 'GB');
  assert.equal(ukValid.isValid, true);
  assert.equal(ukValid.formattedFull, '+44 7700900123');

  assert.equal(PhoneValidationService.validatePhone('2025550143', 'US').isValid, true);
  assert.equal(PhoneValidationService.validatePhone('15123456789', 'DE').isValid, true);
});

test('EmailValidationService blocks invalid formats and suggests typo fixes', () => {
  assert.equal(EmailValidationService.validateEmail('zzz@gmail').isValid, false);
  assert.equal(EmailValidationService.validateEmail('bad email@gmail.com').isValid, false);

  const cobTypo = EmailValidationService.validateEmail('xxx@gmail.cob');
  assert.equal(cobTypo.isValid, false);
  assert.equal(cobTypo.suggestion, 'xxx@gmail.com');

  const gmalTypo = EmailValidationService.validateEmail('samuel@gmal.com');
  assert.equal(gmalTypo.isValid, false);
  assert.equal(gmalTypo.suggestion, 'samuel@gmail.com');

  const validKe = EmailValidationService.validateEmail('coach@kimogainsfitness.co.ke');
  assert.equal(validKe.isValid, true);
  assert.equal(validKe.normalizedEmail, 'coach@kimogainsfitness.co.ke');
});
