/**
 * 4-Step Interactive Transformation Blueprint Wizard Engine
 * KIMOGAINS FITNESS — Diani & Ukunda, Kenya
 */

function getCalculatorCoreServices() {
  if (typeof window !== 'undefined' && window.KimogainsCore) {
    return window.KimogainsCore;
  }
  if (typeof require === 'function') {
    return require('./config.js');
  }
  throw new Error('KimogainsCore configuration is required before calculator.js');
}

const GOAL_TITLES = Object.freeze({
  get_bigger: 'Get Bigger & Pack On Muscle',
  get_lean: 'Get Lean & Shred Body Fat',
  weight_loss: 'Significant Weight Loss & Reset',
  recomp: 'Body Recomposition (Build Muscle + Burn Fat)',
});

const PHYSIQUE_TITLES = Object.freeze({
  weight_loss_major: 'Major Fat Loss Target',
  recomp: 'Recomposition / Soft Build',
  muscle_base: 'Lean / Athletic Base',
  metabolic_reset: 'Metabolic Reset & Weight Loss',
});

const VENUE_RECOMMENDATIONS = Object.freeze({
  home_visit: {
    venueLabel: 'Home / Villa Visit (Diani & Ukunda)',
    matchedPackageName: '1-on-1 Personal Training (Home Visit)',
  },
  partner_gym: {
    venueLabel: "Frank's Recommended Partner Gym (Diani/Ukunda)",
    matchedPackageName: '1-on-1 Personal Training (Partner Gym)',
  },
  client_gym: {
    venueLabel: "Client's Preferred Gym / Resort Facility",
    matchedPackageName: '1-on-1 Personal Training (Client Gym)',
  },
  online: {
    venueLabel: '100% Online Coaching (Global Remote)',
    matchedPackageName: 'Monthly Programme / Online Coaching',
  },
});

function convertPoundsToKilograms(pounds) {
  const { KIMOGAINS_CONFIG } = getCalculatorCoreServices();
  return pounds / KIMOGAINS_CONFIG.LBS_PER_KG;
}

function convertKilogramsToPounds(kilograms) {
  const { KIMOGAINS_CONFIG } = getCalculatorCoreServices();
  return kilograms * KIMOGAINS_CONFIG.LBS_PER_KG;
}

function getGoalTitle(goalKey) {
  return GOAL_TITLES[goalKey] || 'Body Transformation';
}

function getPhysiqueTitle(physiqueKey) {
  return PHYSIQUE_TITLES[physiqueKey] || 'Starting Point';
}

function resolveVenueRecommendation(formatKey) {
  return VENUE_RECOMMENDATIONS[formatKey] || VENUE_RECOMMENDATIONS.home_visit;
}

function resolveCalorieStrategy(selectedGoal, tdee, weeks, calcConfig) {
  const strategies = {
    get_bigger: {
      calories: tdee + calcConfig.SURPLUS_HYPERTROPHY,
      strategyText: `Progressive Hypertrophy Surplus (+${calcConfig.SURPLUS_HYPERTROPHY} kcal/day). High protein allocation to maximize muscle synthesis during your ${weeks}-week mass phase.`,
    },
    get_lean: {
      calories: tdee - calcConfig.DEFICIT_GET_LEAN,
      strategyText: `Controlled Caloric Deficit (-${calcConfig.DEFICIT_GET_LEAN} kcal/day). Preserves lean muscle mass while systematically shedding body fat over ${weeks} weeks.`,
    },
    weight_loss: {
      calories: tdee - calcConfig.DEFICIT_WEIGHT_LOSS,
      strategyText: `Structured Metabolic Deficit (-${calcConfig.DEFICIT_WEIGHT_LOSS} kcal/day). Designed for substantial scale weight reduction over your ${weeks}-week roadmap.`,
    },
    recomp: {
      calories: tdee,
      strategyText: `Metabolic Recomposition (Maintenance Calories). Swaps fat mass for lean muscle definition over ${weeks} weeks.`,
    },
  };

  return strategies[selectedGoal] || strategies.get_lean;
}

function calculateBlueprintMetrics(profileInput) {
  const { KIMOGAINS_CONFIG } = getCalculatorCoreServices();
  const calcConfig = KIMOGAINS_CONFIG.CALCULATOR;

  const weightKg = profileInput.isKg
    ? profileInput.rawWeight
    : convertPoundsToKilograms(profileInput.rawWeight);

  const bmrOffset = profileInput.gender === 'male' ? 5 : -161;
  const bmr = 10 * weightKg + 6.25 * profileInput.heightCm - 5 * profileInput.age + bmrOffset;
  const tdee = bmr * calcConfig.TDEE_MULTIPLIER;

  const { calories, strategyText } = resolveCalorieStrategy(
    profileInput.selectedGoal,
    tdee,
    profileInput.weeks,
    calcConfig
  );

  const minCalories =
    profileInput.gender === 'male' ? calcConfig.MIN_CALORIES_MALE : calcConfig.MIN_CALORIES_FEMALE;
  const targetCalories = Math.round(Math.max(calories, minCalories));

  const proteinGrams = Math.round(weightKg * calcConfig.PROTEIN_GRAMS_PER_KG);
  const proteinCalories = proteinGrams * calcConfig.CALORIES_PER_GRAM_PROTEIN;
  const fatCalories = targetCalories * calcConfig.FAT_CALORIE_RATIO;
  const fatGrams = Math.round(fatCalories / calcConfig.CALORIES_PER_GRAM_FAT);
  const carbCalories = Math.max(0, targetCalories - (proteinCalories + fatCalories));
  const carbGrams = Math.round(carbCalories / calcConfig.CALORIES_PER_GRAM_CARB);

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + profileInput.weeks * 7);
  const formattedDate = targetDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const { venueLabel, matchedPackageName } = resolveVenueRecommendation(profileInput.format);

  return {
    gender: profileInput.gender,
    weight: `${profileInput.rawWeight} ${profileInput.isKg ? 'kg' : 'lbs'}`,
    age: profileInput.age,
    goalTitle: getGoalTitle(profileInput.selectedGoal),
    physiqueTitle: getPhysiqueTitle(profileInput.selectedPhysique),
    venueLabel,
    targetCalories,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    proteinGrams,
    carbGrams,
    fatGrams,
    weeks: profileInput.weeks,
    formattedDate,
    matchedPackageName,
    strategyText,
  };
}

function buildBlueprintWhatsAppMessage(blueprintData) {
  return [
    'Hi Coach Frank! I completed the Transformation Blueprint Wizard on your website:',
    '',
    '*MY TRANSFORMATION BLUEPRINT:*',
    `- Starting Weight: ${blueprintData.weight} (${blueprintData.gender}, ${blueprintData.age} yrs)`,
    `- Starting Status: ${blueprintData.physiqueTitle}`,
    `- Primary Goal: *${blueprintData.goalTitle}*`,
    `- Preferred Location/Venue: *${blueprintData.venueLabel}*`,
    `- Target Completion Date: *${blueprintData.formattedDate}* (${blueprintData.weeks} Weeks)`,
    '',
    '*MY DAILY TARGETS:*',
    `- Calories: *${blueprintData.targetCalories} kcal/day*`,
    `- Macros: ${blueprintData.proteinGrams}g Protein | ${blueprintData.carbGrams}g Carbs | ${blueprintData.fatGrams}g Fat`,
    `- Recommended Plan: *${blueprintData.matchedPackageName}*`,
    '',
    "I'd like to book a consultation call to lock in my location and start!",
  ].join('\n');
}

function initializeBlueprintWizard() {
  const wizardContainer = document.getElementById('transformation-wizard');
  if (!wizardContainer) return;

  const { ContactDispatchService } = getCalculatorCoreServices();
  const state = { currentStep: 1, isKg: true, latestBlueprintData: null };

  const elements = collectWizardDomElements();
  bindUnitToggleHandlers(elements, state);
  bindSliderInputHandlers(elements, state);
  bindStepNavigationHandlers(elements, state, ContactDispatchService);
  updateInputLabels(elements, state);
}

function collectWizardDomElements() {
  return {
    stepContainers: {
      1: document.getElementById('wizard-step-1'),
      2: document.getElementById('wizard-step-2'),
      3: document.getElementById('wizard-step-3'),
      4: document.getElementById('wizard-step-4'),
    },
    stepText: document.getElementById('wizard-step-text'),
    progressBars: document.querySelectorAll('.wizard-progress-bar'),
    stepIndicators: document.querySelectorAll('.wizard-step-indicator'),
    unitToggleKg: document.getElementById('wiz-unit-kg'),
    unitToggleLbs: document.getElementById('wiz-unit-lbs'),
    weightInput: document.getElementById('wiz-weight'),
    weightVal: document.getElementById('wiz-weight-val'),
    ageInput: document.getElementById('wiz-age'),
    ageVal: document.getElementById('wiz-age-val'),
    heightInput: document.getElementById('wiz-height'),
    heightVal: document.getElementById('wiz-height-val'),
    timelineSelect: document.getElementById('wiz-timeline'),
    formatSelect: document.getElementById('wiz-format'),
    btnNext1: document.getElementById('btn-next-1'),
    btnNext2: document.getElementById('btn-next-2'),
    btnNext3: document.getElementById('btn-next-3'),
    btnBack2: document.getElementById('btn-back-2'),
    btnBack3: document.getElementById('btn-back-3'),
    btnReset4: document.getElementById('btn-reset-4'),
    downloadPngBtn: document.getElementById('wiz-download-png-btn'),
    outCalories: document.getElementById('wiz-out-calories'),
    outBmr: document.getElementById('wiz-out-bmr'),
    outTdee: document.getElementById('wiz-out-tdee'),
    outProtein: document.getElementById('wiz-out-protein'),
    outCarbs: document.getElementById('wiz-out-carbs'),
    outFat: document.getElementById('wiz-out-fat'),
    outTargetDate: document.getElementById('wiz-out-target-date'),
    outStrategyText: document.getElementById('wiz-out-strategy-text'),
    outMatchedPackage: document.getElementById('wiz-out-matched-package'),
    whatsappBtn: document.getElementById('wiz-whatsapp-btn'),
  };
}

function bindUnitToggleHandlers(elements, state) {
  const { unitToggleKg, unitToggleLbs, weightInput } = elements;
  if (!unitToggleKg || !unitToggleLbs || !weightInput) return;

  unitToggleKg.addEventListener('click', () => {
    if (state.isKg) return;
    state.isKg = true;
    applyUnitToggleClasses(unitToggleKg, unitToggleLbs);

    const convertedKg = Math.round(convertPoundsToKilograms(parseFloat(weightInput.value) || 165));
    weightInput.min = '40';
    weightInput.max = '160';
    weightInput.value = String(Math.min(160, Math.max(40, convertedKg)));
    updateInputLabels(elements, state);
  });

  unitToggleLbs.addEventListener('click', () => {
    if (!state.isKg) return;
    state.isKg = false;
    applyUnitToggleClasses(unitToggleLbs, unitToggleKg);

    const convertedLbs = Math.round(convertKilogramsToPounds(parseFloat(weightInput.value) || 75));
    weightInput.min = '90';
    weightInput.max = '350';
    weightInput.value = String(Math.min(350, Math.max(90, convertedLbs)));
    updateInputLabels(elements, state);
  });
}

function applyUnitToggleClasses(activeButton, inactiveButton) {
  activeButton.classList.add('bg-lime-400', 'text-black');
  activeButton.classList.remove('bg-dark-900', 'text-slate-400');
  inactiveButton.classList.remove('bg-lime-400', 'text-black');
  inactiveButton.classList.add('bg-dark-900', 'text-slate-400');
}

function bindSliderInputHandlers(elements, state) {
  [elements.weightInput, elements.ageInput, elements.heightInput].forEach((inputElement) => {
    inputElement?.addEventListener('input', () => updateInputLabels(elements, state));
  });
}

function updateInputLabels(elements, state) {
  if (elements.weightVal && elements.weightInput) {
    elements.weightVal.textContent = `${elements.weightInput.value} ${state.isKg ? 'kg' : 'lbs'}`;
  }
  if (elements.ageVal && elements.ageInput) {
    elements.ageVal.textContent = `${elements.ageInput.value} yrs`;
  }
  if (elements.heightVal && elements.heightInput) {
    elements.heightVal.textContent = `${elements.heightInput.value} cm`;
  }
}

function bindStepNavigationHandlers(elements, state, contactService) {
  const navigateToStep = (stepNumber) => {
    state.currentStep = stepNumber;
    updateWizardStepVisibility(elements, stepNumber);
    if (stepNumber === 4) {
      renderCalculatedBlueprint(elements, state, contactService);
    }
  };

  elements.stepIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => navigateToStep(index + 1));
  });

  elements.btnNext1?.addEventListener('click', () => navigateToStep(2));
  elements.btnNext2?.addEventListener('click', () => navigateToStep(3));
  elements.btnNext3?.addEventListener('click', () => navigateToStep(4));
  elements.btnBack2?.addEventListener('click', () => navigateToStep(1));
  elements.btnBack3?.addEventListener('click', () => navigateToStep(2));
  elements.btnReset4?.addEventListener('click', () => navigateToStep(1));

  elements.downloadPngBtn?.addEventListener('click', () => {
    if (!state.latestBlueprintData) {
      renderCalculatedBlueprint(elements, state, contactService);
    }
    if (state.latestBlueprintData) {
      generateBlueprintPNG(state.latestBlueprintData);
    }
  });
}

function updateWizardStepVisibility(elements, stepNumber) {
  Object.entries(elements.stepContainers).forEach(([stepKey, container]) => {
    container?.classList.toggle('hidden', parseInt(stepKey, 10) !== stepNumber);
  });

  if (elements.stepText) {
    elements.stepText.textContent = `Step ${stepNumber} of 4`;
  }

  const progressPercentage = ((stepNumber - 1) / 3) * 100;
  elements.progressBars.forEach((bar) => {
    bar.style.width = `${progressPercentage}%`;
  });

  elements.stepIndicators.forEach((indicator, index) => {
    const isCompletedOrCurrent = index + 1 <= stepNumber;
    indicator.classList.toggle('bg-lime-400', isCompletedOrCurrent);
    indicator.classList.toggle('text-black', isCompletedOrCurrent);
    indicator.classList.toggle('border-lime-400', isCompletedOrCurrent);
    indicator.classList.toggle('bg-dark-900', !isCompletedOrCurrent);
    indicator.classList.toggle('text-slate-400', !isCompletedOrCurrent);
    indicator.classList.toggle('border-slate-700', !isCompletedOrCurrent);
    indicator.classList.add('cursor-pointer');
  });
}

function renderCalculatedBlueprint(elements, state, contactService) {
  const profileInput = {
    gender: document.querySelector('input[name="wiz-gender"]:checked')?.value || 'male',
    rawWeight: parseFloat(elements.weightInput?.value) || 75,
    isKg: state.isKg,
    age: parseFloat(elements.ageInput?.value) || 28,
    heightCm: parseFloat(elements.heightInput?.value) || 175,
    selectedPhysique: document.querySelector('input[name="wiz-physique"]:checked')?.value || 'weight_loss_major',
    selectedGoal: document.querySelector('input[name="wiz-goal"]:checked')?.value || 'get_lean',
    weeks: parseInt(elements.timelineSelect?.value, 10) || 12,
    format: elements.formatSelect?.value || 'home_visit',
  };

  const blueprintData = calculateBlueprintMetrics(profileInput);
  state.latestBlueprintData = blueprintData;

  animateNumber(elements.outCalories, blueprintData.targetCalories);
  if (elements.outBmr) elements.outBmr.textContent = `${blueprintData.bmr} kcal/day`;
  if (elements.outTdee) elements.outTdee.textContent = `${blueprintData.tdee} kcal/day`;
  if (elements.outProtein) elements.outProtein.textContent = `${blueprintData.proteinGrams}g`;
  if (elements.outCarbs) elements.outCarbs.textContent = `${blueprintData.carbGrams}g`;
  if (elements.outFat) elements.outFat.textContent = `${blueprintData.fatGrams}g`;
  if (elements.outTargetDate) elements.outTargetDate.textContent = blueprintData.formattedDate;
  if (elements.outStrategyText) elements.outStrategyText.textContent = blueprintData.strategyText;
  if (elements.outMatchedPackage) elements.outMatchedPackage.textContent = blueprintData.matchedPackageName;

  if (elements.whatsappBtn) {
    const message = buildBlueprintWhatsAppMessage(blueprintData);
    elements.whatsappBtn.href = contactService.buildWhatsAppUrl(message);
  }
}

function animateNumber(element, finalValue) {
  if (!element) return;
  const startValue = parseInt(element.textContent.replace(/,/g, ''), 10) || 0;
  const durationMs = 400;
  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const current = Math.floor(startValue + (finalValue - startValue) * progress);
    element.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = finalValue.toLocaleString();
    }
  }
  requestAnimationFrame(step);
}

function generateBlueprintPNG(blueprintData) {
  const { KIMOGAINS_CONFIG } = getCalculatorCoreServices();
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1150;
  const context = canvas.getContext('2d');
  if (!context) return;

  const centerX = canvas.width / 2;
  const cardWidth = 800;
  const cardX = (canvas.width - cardWidth) / 2;

  drawCanvasFrame(context, canvas.width, canvas.height);
  drawCanvasHeader(context, centerX, canvas.width, KIMOGAINS_CONFIG);
  drawCalorieBanner(context, centerX, cardX, cardWidth, blueprintData.targetCalories);
  drawMacroGrid(context, cardX, blueprintData);
  drawSummaryDetails(context, cardX, cardWidth, blueprintData);
  drawContactBanner(context, centerX, cardX, cardWidth, KIMOGAINS_CONFIG);

  const safeGoalSlug = blueprintData.goalTitle.replace(/[^a-zA-Z0-9]/g, '_');
  const downloadLink = document.createElement('a');
  downloadLink.download = `${KIMOGAINS_CONFIG.BRAND_SLUG}_Blueprint_${safeGoalSlug}.png`;
  downloadLink.href = canvas.toDataURL('image/png');
  downloadLink.click();
}

function drawCanvasFrame(context, canvasWidth, canvasHeight) {
  context.fillStyle = '#0B0F17';
  context.fillRect(0, 0, canvasWidth, canvasHeight);
  context.lineWidth = 6;
  context.strokeStyle = '#CCFF00';
  context.strokeRect(24, 24, canvasWidth - 48, canvasHeight - 48);
}

function drawCanvasHeader(context, centerX, canvasWidth, config) {
  context.textAlign = 'center';
  context.fillStyle = '#CCFF00';
  context.font = 'bold 36px sans-serif';
  context.fillText(config.BRAND_NAME, centerX, 85);

  context.fillStyle = '#94A3B8';
  context.font = 'bold 14px sans-serif';
  context.fillText('DIANI BEACH & UKUNDA AREA - PERSONAL TRAINING BLUEPRINT', centerX, 115);

  context.strokeStyle = '#1F2937';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(50, 145);
  context.lineTo(canvasWidth - 50, 145);
  context.stroke();

  context.fillStyle = '#FFFFFF';
  context.font = 'bold 24px sans-serif';
  context.fillText('YOUR PERSONALIZED TRANSFORMATION BLUEPRINT', centerX, 195);
}

function drawCalorieBanner(context, centerX, cardX, cardWidth, targetCalories) {
  context.fillStyle = '#131924';
  context.strokeStyle = '#1F2937';
  context.lineWidth = 2;
  drawRoundedRect(context, { x: cardX, y: 230, width: cardWidth, height: 150, radius: 16, fill: true, stroke: true });

  context.fillStyle = '#94A3B8';
  context.font = 'bold 13px sans-serif';
  context.fillText('RECOMMENDED DAILY CALORIC INTAKE', centerX, 270);

  context.fillStyle = '#CCFF00';
  context.font = 'bold 58px sans-serif';
  context.fillText(`${targetCalories.toLocaleString()} KCAL / DAY`, centerX, 340);
}

function drawMacroGrid(context, cardX, blueprintData) {
  const macroItems = [
    { label: 'PROTEIN', value: `${blueprintData.proteinGrams}g`, color: '#CCFF00' },
    { label: 'CARBS', value: `${blueprintData.carbGrams}g`, color: '#FFFFFF' },
    { label: 'FATS', value: `${blueprintData.fatGrams}g`, color: '#FFFFFF' },
  ];

  const boxWidth = 252;
  const boxHeight = 95;
  const boxY = 410;
  const gap = 22;

  macroItems.forEach((macro, index) => {
    const boxX = cardX + index * (boxWidth + gap);
    context.fillStyle = '#131924';
    drawRoundedRect(context, { x: boxX, y: boxY, width: boxWidth, height: boxHeight, radius: 14, fill: true, stroke: true });

    context.fillStyle = '#94A3B8';
    context.font = 'bold 13px sans-serif';
    context.fillText(macro.label, boxX + boxWidth / 2, boxY + 35);

    context.fillStyle = macro.color;
    context.font = 'bold 36px sans-serif';
    context.fillText(macro.value, boxX + boxWidth / 2, boxY + 75);
  });
}

function drawSummaryDetails(context, cardX, cardWidth, blueprintData) {
  context.fillStyle = '#131924';
  drawRoundedRect(context, { x: cardX, y: 535, width: cardWidth, height: 310, radius: 16, fill: true, stroke: true });

  context.textAlign = 'left';
  context.fillStyle = '#CCFF00';
  context.font = 'bold 18px sans-serif';
  context.fillText('TRANSFORMATION DETAILS:', cardX + 30, 580);

  const detailLines = [
    `• Starting Stats: ${blueprintData.weight} (${blueprintData.gender}, ${blueprintData.age} yrs)`,
    `• Primary Goal: ${blueprintData.goalTitle}`,
    `• Target Completion Date: ${blueprintData.formattedDate} (${blueprintData.weeks} Weeks)`,
    `• Preferred Location/Venue: ${blueprintData.venueLabel}`,
    `• Recommended Plan: ${blueprintData.matchedPackageName}`,
  ];

  context.fillStyle = '#FFFFFF';
  context.font = '15px sans-serif';
  detailLines.forEach((lineText, index) => {
    context.fillText(lineText, cardX + 30, 625 + index * 40);
  });
}

function drawContactBanner(context, centerX, cardX, cardWidth, config) {
  context.fillStyle = '#131924';
  drawRoundedRect(context, { x: cardX, y: 875, width: cardWidth, height: 200, radius: 16, fill: true, stroke: true });

  context.strokeStyle = '#CCFF00';
  context.lineWidth = 2;
  context.strokeRect(cardX, 875, cardWidth, 200);

  context.textAlign = 'center';
  context.fillStyle = '#CCFF00';
  context.font = 'bold 22px sans-serif';
  context.fillText('READY TO START YOUR TRANSFORMATION?', centerX, 920);

  context.fillStyle = '#FFFFFF';
  context.font = 'bold 26px sans-serif';
  context.fillText(`Call / WhatsApp Coach Frank: ${config.DISPLAY_PHONE}`, centerX, 970);

  context.fillStyle = '#94A3B8';
  context.font = '15px sans-serif';
  context.fillText(`Email: ${config.CONTACT_EMAIL} - ${config.SERVICE_AREA}`, centerX, 1010);
}

function drawRoundedRect(context, { x, y, width, height, radius, fill, stroke }) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
  if (fill) context.fill();
  if (stroke) context.stroke();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initializeBlueprintWizard);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    convertPoundsToKilograms,
    convertKilogramsToPounds,
    getGoalTitle,
    getPhysiqueTitle,
    resolveVenueRecommendation,
    calculateBlueprintMetrics,
    buildBlueprintWhatsAppMessage,
  };
}
