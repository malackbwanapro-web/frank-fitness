/**
 * 4-Step Interactive Transformation Blueprint Wizard Engine
 * Frank Fitness & Performance — Diani & Ukunda, Kenya
 */

// Fitness Calculation Constants
const CALCULATOR_CONFIG = {
  TDEE_MULTIPLIER: 1.45,
  PROTEIN_GRAMS_PER_KG: 2.2,
  FAT_CALORIE_RATIO: 0.25,
  MIN_CALORIES_MALE: 1500,
  MIN_CALORIES_FEMALE: 1200,
  SURPLUS_HYPERTROPHY: 350,
  DEFICIT_GET_LEAN: 500,
  DEFICIT_WEIGHT_LOSS: 700,
};

document.addEventListener('DOMContentLoaded', () => {
  const wizardContainer = document.getElementById('transformation-wizard');
  if (!wizardContainer) return;

  // State Management
  let currentStep = 1;
  let isKg = true; // Weight unit state
  let latestBlueprintData = null; // Saved blueprint data for PNG export

  // DOM Step Containers
  const stepContainers = {
    1: document.getElementById('wizard-step-1'),
    2: document.getElementById('wizard-step-2'),
    3: document.getElementById('wizard-step-3'),
    4: document.getElementById('wizard-step-4'),
  };

  // Progress & Header Indicators
  const stepText = document.getElementById('wizard-step-text');
  const progressBars = document.querySelectorAll('.wizard-progress-bar');
  const stepIndicators = document.querySelectorAll('.wizard-step-indicator');

  // Input Controls
  const unitToggleKg = document.getElementById('wiz-unit-kg');
  const unitToggleLbs = document.getElementById('wiz-unit-lbs');
  const weightInput = document.getElementById('wiz-weight');
  const weightVal = document.getElementById('wiz-weight-val');
  const ageInput = document.getElementById('wiz-age');
  const ageVal = document.getElementById('wiz-age-val');
  const heightInput = document.getElementById('wiz-height');
  const heightVal = document.getElementById('wiz-height-val');

  // Selectors & Groups
  const physiqueCards = document.querySelectorAll('input[name="wiz-physique"]');
  const goalCards = document.querySelectorAll('input[name="wiz-goal"]');
  const timelineSelect = document.getElementById('wiz-timeline');
  const formatSelect = document.getElementById('wiz-format');

  // Navigation Buttons & Triggers
  const btnNext1 = document.getElementById('btn-next-1');
  const btnNext2 = document.getElementById('btn-next-2');
  const btnNext3 = document.getElementById('btn-next-3');
  const btnBack2 = document.getElementById('btn-back-2');
  const btnBack3 = document.getElementById('btn-back-3');
  const btnReset4 = document.getElementById('btn-reset-4');
  const downloadPngBtn = document.getElementById('wiz-download-png-btn');

  // Output Elements (Step 4)
  const outCalories = document.getElementById('wiz-out-calories');
  const outBmr = document.getElementById('wiz-out-bmr');
  const outTdee = document.getElementById('wiz-out-tdee');
  const outProtein = document.getElementById('wiz-out-protein');
  const outCarbs = document.getElementById('wiz-out-carbs');
  const outFat = document.getElementById('wiz-out-fat');
  const outTargetDate = document.getElementById('wiz-out-target-date');
  const outStrategyText = document.getElementById('wiz-out-strategy-text');
  const outMatchedPackage = document.getElementById('wiz-out-matched-package');
  const whatsappBtn = document.getElementById('wiz-whatsapp-btn');

  // Unit Toggle Logic (KG vs LBS)
  if (unitToggleKg && unitToggleLbs && weightInput) {
    unitToggleKg.addEventListener('click', () => {
      if (isKg) return;
      isKg = true;
      unitToggleKg.classList.add('bg-lime-400', 'text-black');
      unitToggleKg.classList.remove('bg-dark-900', 'text-slate-400');
      unitToggleLbs.classList.remove('bg-lime-400', 'text-black');
      unitToggleLbs.classList.add('bg-dark-900', 'text-slate-400');

      // Convert LBS -> KG
      const currentLbs = parseFloat(weightInput.value) || 165;
      const convertedKg = Math.round(currentLbs / 2.20462);
      weightInput.min = "40";
      weightInput.max = "160";
      weightInput.value = Math.min(160, Math.max(40, convertedKg));
      updateInputLabels();
    });

    unitToggleLbs.addEventListener('click', () => {
      if (!isKg) return;
      isKg = false;
      unitToggleLbs.classList.add('bg-lime-400', 'text-black');
      unitToggleLbs.classList.remove('bg-dark-900', 'text-slate-400');
      unitToggleKg.classList.remove('bg-lime-400', 'text-black');
      unitToggleKg.classList.add('bg-dark-900', 'text-slate-400');

      // Convert KG -> LBS
      const currentKg = parseFloat(weightInput.value) || 75;
      const convertedLbs = Math.round(currentKg * 2.20462);
      weightInput.min = "90";
      weightInput.max = "350";
      weightInput.value = Math.min(350, Math.max(90, convertedLbs));
      updateInputLabels();
    });
  }

  // Live Slider Values Update
  function updateInputLabels() {
    if (weightVal && weightInput) {
      weightVal.textContent = `${weightInput.value} ${isKg ? 'kg' : 'lbs'}`;
    }
    if (ageVal && ageInput) {
      ageVal.textContent = `${ageInput.value} yrs`;
    }
    if (heightVal && heightInput) {
      heightVal.textContent = `${heightInput.value} cm`;
    }
  }

  [weightInput, ageInput, heightInput].forEach(inp => {
    inp?.addEventListener('input', updateInputLabels);
  });
  updateInputLabels();

  // Wizard Step Switching Function
  function goToStep(stepNumber) {
    currentStep = stepNumber;

    // Show/Hide Containers
    Object.keys(stepContainers).forEach(step => {
      const stepInt = parseInt(step);
      if (stepInt === stepNumber) {
        stepContainers[step]?.classList.remove('hidden');
      } else {
        stepContainers[step]?.classList.add('hidden');
      }
    });

    // Update Step Text Header
    if (stepText) {
      stepText.textContent = `Step ${stepNumber} of 4`;
    }

    // Update Progress Bar
    const progressPercentage = ((stepNumber - 1) / 3) * 100;
    progressBars.forEach(bar => {
      bar.style.width = `${progressPercentage}%`;
    });

    // Update Top Step Indicators
    stepIndicators.forEach((ind, idx) => {
      const stepIdx = idx + 1;
      if (stepIdx <= stepNumber) {
        ind.classList.add('bg-lime-400', 'text-black', 'border-lime-400', 'cursor-pointer');
        ind.classList.remove('bg-dark-900', 'text-slate-400', 'border-slate-700');
      } else {
        ind.classList.remove('bg-lime-400', 'text-black', 'border-lime-400');
        ind.classList.add('bg-dark-900', 'text-slate-400', 'border-slate-700', 'cursor-pointer');
      }
    });

    // Calculate Blueprint on Step 4
    if (stepNumber === 4) {
      calculateTransformationBlueprint();
    }
  }

  // Clickable Top Step Indicators
  stepIndicators.forEach((ind, idx) => {
    ind.addEventListener('click', () => {
      const targetStep = idx + 1;
      goToStep(targetStep);
    });
  });

  // Navigation Button Handlers
  btnNext1?.addEventListener('click', () => goToStep(2));
  btnNext2?.addEventListener('click', () => goToStep(3));
  btnNext3?.addEventListener('click', () => goToStep(4));
  btnBack2?.addEventListener('click', () => goToStep(1));
  btnBack3?.addEventListener('click', () => goToStep(2));
  btnReset4?.addEventListener('click', () => goToStep(1));

  // Download PNG Blueprint Trigger
  downloadPngBtn?.addEventListener('click', () => {
    if (latestBlueprintData) {
      generateBlueprintPNG(latestBlueprintData);
    } else {
      calculateTransformationBlueprint();
      if (latestBlueprintData) generateBlueprintPNG(latestBlueprintData);
    }
  });

  // Comprehensive Blueprint Calculation Engine
  function calculateTransformationBlueprint() {
    const gender = document.querySelector('input[name="wiz-gender"]:checked')?.value || 'male';
    const rawWeight = parseFloat(weightInput?.value) || 75;
    const weightKg = isKg ? rawWeight : rawWeight / 2.20462;
    const age = parseFloat(ageInput?.value) || 28;
    const heightCm = parseFloat(heightInput?.value) || 175;

    const selectedPhysique = document.querySelector('input[name="wiz-physique"]:checked')?.value || 'weight_loss_major';
    const selectedGoal = document.querySelector('input[name="wiz-goal"]:checked')?.value || 'get_lean';
    const weeks = parseInt(timelineSelect?.value) || 12;
    const format = formatSelect?.value || 'home_visit';

    // 1. Mifflin-St Jeor BMR Formula
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    bmr += (gender === 'male') ? 5 : -161;

    // 2. TDEE (Activity Multiplier)
    const tdee = bmr * CALCULATOR_CONFIG.TDEE_MULTIPLIER;

    // 3. Goal Specific Caloric Adjustments
    let targetCalories = tdee;
    let strategyText = '';

    if (selectedGoal === 'get_bigger') {
      targetCalories = tdee + CALCULATOR_CONFIG.SURPLUS_HYPERTROPHY;
      strategyText = `Progressive Hypertrophy Surplus (+${CALCULATOR_CONFIG.SURPLUS_HYPERTROPHY} kcal/day). High protein allocation to maximize muscle synthesis during your ${weeks}-week mass phase.`;
    } else if (selectedGoal === 'get_lean') {
      targetCalories = tdee - CALCULATOR_CONFIG.DEFICIT_GET_LEAN;
      strategyText = `Controlled Caloric Deficit (-${CALCULATOR_CONFIG.DEFICIT_GET_LEAN} kcal/day). Preserves lean muscle mass while systematically shedding body fat over ${weeks} weeks.`;
    } else if (selectedGoal === 'weight_loss') {
      targetCalories = tdee - CALCULATOR_CONFIG.DEFICIT_WEIGHT_LOSS;
      strategyText = `Structured Metabolic Deficit (-${CALCULATOR_CONFIG.DEFICIT_WEIGHT_LOSS} kcal/day). Designed for substantial scale weight reduction over your ${weeks}-week roadmap.`;
    } else if (selectedGoal === 'recomp') {
      targetCalories = tdee;
      strategyText = `Metabolic Recomposition (Maintenance Calories). Swaps fat mass for lean muscle definition over ${weeks} weeks.`;
    }

    // Safety Floor
    const minCalories = gender === 'male' ? CALCULATOR_CONFIG.MIN_CALORIES_MALE : CALCULATOR_CONFIG.MIN_CALORIES_FEMALE;
    if (targetCalories < minCalories) targetCalories = minCalories;
    targetCalories = Math.round(targetCalories);

    // 4. Macronutrient Allocation
    const proteinGrams = Math.round(weightKg * CALCULATOR_CONFIG.PROTEIN_GRAMS_PER_KG);
    const proteinCalories = proteinGrams * 4;
    const fatCalories = targetCalories * CALCULATOR_CONFIG.FAT_CALORIE_RATIO;
    const fatGrams = Math.round(fatCalories / 9);
    const carbCalories = Math.max(0, targetCalories - (proteinCalories + fatCalories));
    const carbGrams = Math.round(carbCalories / 4);

    // 5. Target Completion Date
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + (weeks * 7));
    const formattedDate = targetDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    // 6. Recommended Venue & Package Mapping
    let venueLabel = 'Home / Villa Visit (Diani & Ukunda)';
    let matchedPackageName = '1-on-1 Personal Training (Home Visit)';

    if (format === 'home_visit') {
      venueLabel = 'Home / Villa Visit (Diani & Ukunda)';
      matchedPackageName = '1-on-1 Personal Training (Home Visit)';
    } else if (format === 'partner_gym') {
      venueLabel = 'Frank\'s Recommended Partner Gym (Diani/Ukunda)';
      matchedPackageName = '1-on-1 Personal Training (Partner Gym)';
    } else if (format === 'client_gym') {
      venueLabel = 'Client\'s Preferred Gym / Resort Facility';
      matchedPackageName = '1-on-1 Personal Training (Client Gym)';
    } else if (format === 'online') {
      venueLabel = '100% Online Coaching (Global Remote)';
      matchedPackageName = 'Monthly Programme / Online Coaching';
    }

    // Save Data State
    latestBlueprintData = {
      gender,
      weight: `${rawWeight} ${isKg ? 'kg' : 'lbs'}`,
      age,
      goalTitle: getGoalTitle(selectedGoal),
      physiqueTitle: getPhysiqueTitle(selectedPhysique),
      venueLabel,
      targetCalories,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      proteinGrams,
      carbGrams,
      fatGrams,
      weeks,
      formattedDate,
      matchedPackageName,
      strategyText
    };

    // 7. Render UI Results
    animateNumber(outCalories, targetCalories);
    if (outBmr) outBmr.textContent = `${Math.round(bmr)} kcal/day`;
    if (outTdee) outTdee.textContent = `${Math.round(tdee)} kcal/day`;
    if (outProtein) outProtein.textContent = `${proteinGrams}g`;
    if (outCarbs) outCarbs.textContent = `${carbGrams}g`;
    if (outFat) outFat.textContent = `${fatGrams}g`;
    if (outTargetDate) outTargetDate.textContent = formattedDate;
    if (outStrategyText) outStrategyText.textContent = strategyText;
    if (outMatchedPackage) outMatchedPackage.textContent = matchedPackageName;

    // 8. WhatsApp Lead Message Builder
    buildWhatsAppLeadMessage(latestBlueprintData);
  }

  // Readable Label Helpers
  function getGoalTitle(goalKey) {
    const goals = {
      'get_bigger': 'Get Bigger & Pack On Muscle',
      'get_lean': 'Get Lean & Shred Body Fat',
      'weight_loss': 'Significant Weight Loss & Reset',
      'recomp': 'Body Recomposition (Build Muscle + Burn Fat)',
    };
    return goals[goalKey] || 'Body Transformation';
  }

  function getPhysiqueTitle(physiqueKey) {
    const physiques = {
      'weight_loss_major': 'Major Fat Loss Target',
      'recomp': 'Recomposition / Soft Build',
      'muscle_base': 'Lean / Athletic Base',
      'metabolic_reset': 'Metabolic Reset & Weight Loss',
    };
    return physiques[physiqueKey] || 'Starting Point';
  }

  // Smooth Counter Animation Function
  function animateNumber(element, finalValue) {
    if (!element) return;
    const startValue = parseInt(element.textContent.replace(/,/g, '')) || 0;
    const duration = 400;
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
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

  // WhatsApp Lead Message Builder
  function buildWhatsAppLeadMessage(data) {
    if (!whatsappBtn) return;
    const phone = '254795619675';
    const message = `Hi Coach Frank! I completed the Transformation Blueprint Wizard on your website:

📊 *MY TRANSFORMATION BLUEPRINT:*
• Starting Weight: ${data.weight} (${data.gender}, ${data.age} yrs)
• Starting Status: ${data.physiqueTitle}
• Primary Goal: *${data.goalTitle}*
• Preferred Location/Venue: *${data.venueLabel}*
• Target Completion Date: *${data.formattedDate}* (${data.weeks} Weeks)

⚡ *MY DAILY TARGETS:*
• Calories: *${data.targetCalories} kcal/day*
• Macros: ${data.proteinGrams}g Protein | ${data.carbGrams}g Carbs | ${data.fatGrams}g Fat
• Recommended Plan: *${data.matchedPackageName}*

I'd like to book a consultation call to lock in my location and start!`;

    const encodedMsg = encodeURIComponent(message.trim());
    whatsappBtn.href = `https://wa.me/${phone}?text=${encodedMsg}`;
  }

  // HTML5 Canvas PNG Blueprint Card Generator (Centered & Auto-Fitted)
  function generateBlueprintPNG(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1150;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;

    // Background Gradient & Outer Box
    ctx.fillStyle = '#0B0F17';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer Neon Border
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#CCFF00';
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    // Header Area - Centered
    ctx.textAlign = 'center';

    // Top Brand Name
    ctx.fillStyle = '#CCFF00';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText('FRANK FITNESS & PERFORMANCE', centerX, 85);

    // Subheader Area
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('DIANI BEACH & UKUNDA AREA · PERSONAL TRAINING BLUEPRINT', centerX, 115);

    // Divider Line
    ctx.strokeStyle = '#1F2937';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, 145);
    ctx.lineTo(canvas.width - 50, 145);
    ctx.stroke();

    // Blueprint Title - Centered & Auto-fitted
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('YOUR PERSONALIZED TRANSFORMATION BLUEPRINT', centerX, 195);

    // Main Calorie Banner Card (Width 800px, height 150px)
    const cardWidth = 800;
    const cardX = (canvas.width - cardWidth) / 2; // 50px margin
    
    ctx.fillStyle = '#131924';
    ctx.strokeStyle = '#1F2937';
    ctx.lineWidth = 2;
    roundRect(ctx, cardX, 230, cardWidth, 150, 16, true, true);

    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('RECOMMENDED DAILY CALORIC INTAKE', centerX, 270);

    ctx.fillStyle = '#CCFF00';
    ctx.font = 'bold 58px sans-serif';
    ctx.fillText(`${data.targetCalories.toLocaleString()} KCAL / DAY`, centerX, 340);

    // Macro Split Box (3 Columns)
    const boxW = 252;
    const boxH = 95;
    const boxY = 410;
    const gap = 22;

    // Left Box (Protein)
    const pX = cardX;
    ctx.fillStyle = '#131924';
    roundRect(ctx, pX, boxY, boxW, boxH, 14, true, true);
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('PROTEIN', pX + (boxW / 2), boxY + 35);
    ctx.fillStyle = '#CCFF00';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(`${data.proteinGrams}g`, pX + (boxW / 2), boxY + 75);

    // Middle Box (Carbs)
    const cX = pX + boxW + gap;
    ctx.fillStyle = '#131924';
    roundRect(ctx, cX, boxY, boxW, boxH, 14, true, true);
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('CARBS', cX + (boxW / 2), boxY + 35);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(`${data.carbGrams}g`, cX + (boxW / 2), boxY + 75);

    // Right Box (Fats)
    const fX = cX + boxW + gap;
    ctx.fillStyle = '#131924';
    roundRect(ctx, fX, boxY, boxW, boxH, 14, true, true);
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('FATS', fX + (boxW / 2), boxY + 35);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(`${data.fatGrams}g`, fX + (boxW / 2), boxY + 75);

    // Summary Details Section
    ctx.fillStyle = '#131924';
    roundRect(ctx, cardX, 535, cardWidth, 310, 16, true, true);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#CCFF00';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('TRANSFORMATION DETAILS:', cardX + 30, 580);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '15px sans-serif';
    ctx.fillText(`• Starting Stats: ${data.weight} (${data.gender}, ${data.age} yrs)`, cardX + 30, 625);
    ctx.fillText(`• Primary Goal: ${data.goalTitle}`, cardX + 30, 665);
    ctx.fillText(`• Target Completion Date: ${data.formattedDate} (${data.weeks} Weeks)`, cardX + 30, 705);
    ctx.fillText(`• Preferred Location/Venue: ${data.venueLabel}`, cardX + 30, 745);
    ctx.fillText(`• Recommended Plan: ${data.matchedPackageName}`, cardX + 30, 785);

    // Bottom Contact Callout Banner
    ctx.fillStyle = '#131924';
    roundRect(ctx, cardX, 875, cardWidth, 200, 16, true, true);

    ctx.strokeStyle = '#CCFF00';
    ctx.lineWidth = 2;
    ctx.strokeRect(cardX, 875, cardWidth, 200);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#CCFF00';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('READY TO START YOUR TRANSFORMATION?', centerX, 920);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('Call / WhatsApp Coach Frank: +254 795 619 675', centerX, 970);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '15px sans-serif';
    ctx.fillText('Email: erickfrankboucher@gmail.com · Diani Beach & Ukunda, Kenya', centerX, 1010);

    // Trigger Image Download
    const link = document.createElement('a');
    link.download = `Frank_Fitness_Blueprint_${data.goalTitle.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  // Rounded Rectangle Drawing Helper for Canvas
  function roundRect(ctx, x, y, w, h, radius, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }
});
