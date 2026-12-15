(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT HUMAN EXCRETION DICTIONARY
  // =========================================================
  const URI_DICT = {
    en: {
      chapterBadge: "Chapter 09 • NCERT Complete",
      title: "Human Excretory (Urinary) System — Guided NCERT Chapter",
      subtitle:
        "Read the complete NCERT chapter step by step with live 60-FPS simulations, separated concepts, official Q&A, and quiz",
      jump: {
        guide: "1. Chapter Guide",
        organs: "2. Human Organs",
        nephron: "3. Nephron & Urine",
        dialysis: "4. Dialysis & Donation",
        vault: "5. NCERT Q&A & Quiz",
      },
      toggles: {
        pause: "Pause",
        play: "Resume",
        pins: "Hotspot Pins",
        slowOn: "1× Normal",
        slowOff: "0.5× Slow",
        fsEnter: "Smartboard",
        fsExit: "Exit Full",
      },
      canvas: {
        aorta: "Aorta",
        venaCava: "Vena Cava",
        rightKidney: "Right Kidney",
        leftKidney: "Left Kidney",
        bladder: "Bladder",
        nerveSignal: "Nerve Signal → Brain",
        tractHud: (pct) => `Kidneys filter Urea → Ureters → Bladder (${pct}% Full) → Urethra`,
        capsule: "Fibrous Capsule",
        cortex: "Renal Cortex",
        medulla: "Medulla Pyramids",
        calyx: "Calyces",
        pelvis: "Renal Pelvis",
        ureter: "Ureter",
        kidneyHud: "Cortex (Filtration) → Medulla Pyramids → Calyces → Pelvis → Ureter",
        afferent: "Afferent (Wide)",
        efferent: "Efferent (Narrow)",
        glomerulus: "Glomerulus",
        bowman: "Bowman's Capsule",
        pct: "PCT",
        loopHenle: "Loop of Henle",
        dct: "DCT",
        peritubular: "Peritubular Capillary",
        collecting: "Collecting Duct",
        filtrationLbl: "Filtration",
        reabsGlu: "Glucose → Blood",
        reabsWat: "Water/Salts → Blood",
        secretionLbl: "Secretion",
        vol180: "~180 L",
        vol65: "~65 L",
        vol18: "~18 L",
        vol15: "~1.5 L",
        legRbc: "RBC (Stays in Blood)",
        legGlucose: "Glucose (100% Saved)",
        legWater: "Water/Salts (~99%)",
        legUrea: "Urea (Excreted)",
        arteryIn: "Artery In",
        bloodPump: "Blood Pump",
        osmoticBadge: "Blood Osmotic Pressure = Dialysing Fluid  |  Urea: High → 0",
        usedFluid: "Used Fluid + Urea",
        freshFluid: "Fresh Fluid In",
        airTrap: "Air Trap",
        veinOut: "Clean Vein Out",
        dialysisHud: "Urea diffuses out through semi-permeable tubes • NO Reabsorption in Dialysis",
      },
      guide: {
        eyebrow: "STEP 1 • CHAPTER GUIDE",
        heading: "How to Understand Human Excretion (Core Concepts)",
        intro:
          "Every metabolic reaction inside your cells generates harmful nitrogenous waste (like urea and uric acid). Excretion is the biological process of removing these toxic metabolic wastes from the body.",
        cards: [
          {
            tag: "CONCEPT 1 • DEFINITION",
            title: "Excretion vs. Egestion",
            body: "Excretion removes toxic chemical wastes made INSIDE body cells (urea, uric acid, excess salts, CO₂). Egestion (digestive system) only removes undigested food that was never absorbed into cells.",
          },
          {
            tag: "CONCEPT 2 • EVOLUTION",
            title: "Unicellular vs. Multicellular",
            body: "Unicellular organisms (like Amoeba) remove wastes by simple diffusion from their body surface into surrounding water. Complex multicellular humans need specialized organs (Kidneys) to filter blood.",
          },
          {
            tag: "CONCEPT 3 • CORE MECHANISM",
            title: "Filter First, Reclaim Useful Items",
            body: "Your kidneys filter ~180 litres of fluid daily inside millions of Nephrons, then selectively reabsorb ~99% of useful water, glucose, amino acids, and salts—leaving only 1–2 litres of urine.",
          },
          {
            tag: "CONCEPT 4 • CONTROL",
            title: "Water Balance & Nervous Control",
            body: "Urine volume automatically adapts to how much excess water and dissolved waste you have. The muscular urinary bladder is under nervous control, allowing us to control the urge to urinate.",
          },
        ],
      },
      organsSec: {
        eyebrow: "STEP 2 • HUMAN EXCRETORY ORGANS",
        heading: "Kidneys, Ureters, Urinary Bladder & Urethra",
        subtitle:
          "Tap any glowing pin, switch to the Kidney Cross-Section, or drag the Water Intake slider to see urine volume & color respond",
        views: {
          tract: "Full Urinary Tract",
          kidney: "Kidney Cross-Section",
        },
        metrics: {
          daily: "Daily Filtrate",
          urine: "Urine Output",
          adh: "Water Reabsorbed",
          color: "Urine State",
        },
        hydControl: "Water Intake & Urine Concentration",
        presets: {
          dehyd: "Low Water (15%)",
          opt: "Normal (60%)",
          high: "High Water (95%)",
          empty: "Empty Bladder",
        },
        urineStates: {
          dark: "Concentrated Amber",
          pale: "Pale Yellow",
          clear: "Dilute Straw",
        },
        hydLabels: {
          low: "Low Water",
          normal: "Normal",
          high: "Well Hydrated",
        },
        readerHeading: "NCERT Organ-by-Organ Guide",
        readerHint: "Selected organ is highlighted first. Scroll down to read every organ cleanly separated:",
        tractHotspots: {
          kidneys: {
            name: "Pair of Kidneys",
            en: "Primary Filtration Organs",
            role: "Abdomen • Either Side of Backbone",
            summary:
              "Two reddish-brown, bean-shaped organs located in the abdomen, one on either side of the backbone (the right kidney sits slightly lower to make room for the liver). Each kidney houses over 1 million microscopic filtration units called Nephrons.",
            keyFact:
              "Core purpose: Filter nitrogenous waste products such as Urea and Uric Acid out of the blood to produce urine.",
          },
          renalVessels: {
            name: "Renal Artery & Renal Vein",
            en: "Blood In & Clean Blood Out",
            role: "High-Pressure Blood Supply",
            summary:
              "The Renal Artery branches from the Aorta to deliver oxygen-rich, urea-loaded blood into the kidneys. After filtration, the Renal Vein returns clean, urea-free blood back to the Inferior Vena Cava.",
            keyFact: "About 20–25% of every heartbeat's blood output passes through your kidneys!",
          },
          ureters: {
            name: "Pair of Ureters",
            en: "Urine Transport Tubes",
            role: "Kidneys → Urinary Bladder",
            summary:
              "Two thin, muscular tubes (~25–30 cm long) emerging from the renal pelvis of each kidney. Gentle wave-like muscular contractions (peristalsis) carry drops of urine continuously down to the urinary bladder.",
            keyFact: "One-way entry into the bladder prevents urine from flowing backward to the kidneys.",
          },
          bladder: {
            name: "Urinary Bladder",
            en: "Muscular Storage Bag",
            role: "Under Nervous Control!",
            summary:
              "A hollow, elastic, muscular sac in the lower pelvis that collects and stores urine until the pressure of the expanded bladder creates the urge to pass it out.",
            keyFact:
              "Exact NCERT point: Because the bladder is muscular and under nervous control, we can usually control the urge to urinate!",
          },
          urethra: {
            name: "Urethra",
            en: "Exit Passage",
            role: "Expels Urine Out of Body",
            summary:
              "A muscular tube leading from the base of the urinary bladder to the exterior of the body. Guarded by sphincter muscles that relax when you choose to urinate.",
            keyFact: "Completes the excretory path: Kidney → Ureter → Urinary Bladder → Urethra.",
          },
        },
        kidneyHotspots: {
          cortex: {
            name: "Renal Cortex & Capsule",
            en: "Outer Granular Layer",
            role: "Houses Glomeruli & Bowman's Capsules",
            summary:
              "Protected by a tough fibrous capsule, the outer Renal Cortex is packed with millions of Bowman's capsules, glomeruli, and coiled tubules where initial blood filtration occurs.",
            keyFact: "Gives the outer cut section of the kidney a dotted (granular) appearance.",
          },
          medulla: {
            name: "Renal Medulla (Pyramids)",
            en: "Inner Cone-Shaped Region",
            role: "Loops of Henle & Collecting Ducts",
            summary:
              "The inner region arranged into striped cone-shaped Renal Pyramids (separated by Renal Columns) containing the long Loops of Henle and Collecting Ducts that concentrate urine and conserve water.",
            keyFact: "The tip (papilla) of each pyramid drips finished urine into cup-like Minor & Major Calyces.",
          },
          pelvis: {
            name: "Calyces & Renal Pelvis",
            en: "Central Funnel Cavity",
            role: "Collects Urine Into Ureter",
            summary:
              "Minor and Major Calyces collect urine from the pyramid tips and merge into the hollow, funnel-shaped Renal Pelvis at the inner notch (hilum), channeling urine straight into the Ureter.",
            keyFact: "Acts like a branching funnel joining all pyramids to the Ureter.",
          },
          vessels: {
            name: "Renal Hilum & Vessels",
            en: "Entry/Exit Gateway",
            role: "Renal Artery, Vein & Ureter",
            summary:
              "The concave inner notch of the bean-shaped kidney where the Renal Artery enters (branching into segmental arteries between pyramids), the Renal Vein exits, and the Ureter leaves downward.",
            keyFact: "Every drop of blood entering here gets screened by millions of nephrons.",
          },
        },
      },
      nephronSec: {
        eyebrow: "STEP 3 • CORE MECHANISM",
        heading: "The Nephron — Basic Filtration Unit of the Kidney",
        subtitle:
          "Trace Glomerular Filtration and Selective Reabsorption live — filter by Glucose, Water, or Urea, or tap any zone on the diagram",
        tapHint: "💡 Tip: Tap Glomerulus, PCT, Loop of Henle, DCT, or Collecting Duct directly on the diagram",
        subFilterTitle: "Track Individual Substances Inside Nephron",
        subLabels: {
          all: "All",
          glucose: "Glucose",
          water: "Water & Salts",
          urea: "Urea",
        },
        subPills: {
          all: "Tracking: All Substances",
          glucose: "Glucose: 100% Reabsorbed in PCT!",
          water: "Water & Salts: ~99% Reabsorbed!",
          urea: "Urea: Excreted in Urine (Not Reabsorbed)",
        },
        stepsTitle: "Interactive Urine Formation Steps",
        steps: [
          {
            btn: "1. Glomerular Filtration",
            pill: "Step 1: Ultrafiltration",
            role: "Glomerulus → Bowman's Capsule (~180 L/day)",
            title: "1. Glomerular Filtration (~180 L/day Initial Filtrate)",
            summary:
              "Blood enters the Glomerulus through a wider Afferent Arteriole and exits via a narrower Efferent Arteriole, creating high filtration pressure. Water, glucose, amino acids, salts, and urea filter into Bowman's Capsule, while RBCs and large blood proteins stay safely inside the blood.",
            fact: "NCERT Figure: In a healthy adult, the initial filtrate in the kidneys is about 180 L daily!",
          },
          {
            btn: "2. Selective Reabsorption",
            pill: "Step 2: Selective Reabsorption",
            role: "PCT, Loop of Henle & DCT → Peritubular Capillaries",
            title: "2. Selective Reabsorption (~180 L → ~18 L)",
            summary:
              "The Efferent Arteriole continues as Peritubular Capillaries wrapped tightly around the coiled tubule. As filtrate flows along, 100% of Glucose and Amino Acids (in PCT), useful Salts, and ~99% of Water (in PCT, Loop of Henle & DCT) cross back into the blood.",
            fact: "Tap the 'Glucose' filter above and switch to 0.5× Slow to watch every green Glucose dot return to blood at the PCT bridge!",
          },
          {
            btn: "3. Urine Collection",
            pill: "Step 3: Collection & Regulation",
            role: "Collecting Duct → Ureter → Bladder (~1.5 L/day)",
            title: "3. Urine Collection & Volume Regulation (~1–2 L/day)",
            summary:
              "After minor tubular secretion of extra ions/wastes in the DCT, the remaining urea-rich fluid enters the Collecting Duct as Urine, flows to the Renal Pelvis and Ureter, and is stored in the Urinary Bladder.",
            fact: "Exact 2 NCERT Factors: Water reabsorbed depends on (1) how much excess water is in the body, and (2) how much dissolved waste needs to be excreted.",
          },
        ],
        zoneDetails: {
          glomerulus: {
            role: "Selected Zone • Glomerulus & Bowman's Capsule",
            title: "Glomerulus & Bowman's Capsule (Filtration Pressure)",
            summary:
              "Because the incoming Afferent Arteriole is wider than the outgoing Efferent Arteriole, high pressure forces water, glucose, amino acids, salts, and urea through thin capillary walls into Bowman's Capsule (~180 L/day). Red Blood Cells stay inside the blood.",
            fact: "Notice the pulsing Filtration arrows moving into Bowman's Capsule while red RBC dots stay strictly inside the vessel!",
          },
          pct: {
            role: "Selected Zone • Proximal Convoluted Tubule (PCT)",
            title: "PCT — Primary Reabsorption Hub (~180 L → ~65 L)",
            summary:
              "The coiled PCT sits wrapped in Peritubular Capillaries. Here, 100% of Glucose and Amino Acids plus a large share of Water and Salts are selectively reabsorbed back into the bloodstream.",
            fact: "In a healthy person, zero Glucose leaves the PCT—so normal urine contains NO glucose.",
          },
          loop: {
            role: "Selected Zone • Loop of Henle & Vasa Recta",
            title: "Loop of Henle — Water & Salt Conservation (~65 L → ~18 L)",
            summary:
              "This hairpin U-shaped loop dips deep into the Renal Medulla surrounded by Vasa Recta capillaries. It reabsorbs more water and essential salts to concentrate the urine and prevent dehydration.",
            fact: "When you drink less water, more water is reclaimed here and in the collecting duct, producing concentrated amber urine.",
          },
          dct: {
            role: "Selected Zone • Distal Convoluted Tubule (DCT)",
            title: "DCT — Fine-Tuning & Tubular Secretion",
            summary:
              "The DCT performs final adjustments of water and salt balance while actively secreting extra hydrogen/potassium ions and drug wastes from the blood directly into the tubule.",
            fact: "Tubular secretion helps maintain your blood's exact pH (~7.4) and ionic balance.",
          },
          collecting: {
            role: "Selected Zone • Collecting Duct",
            title: "Collecting Duct — Final Urine (~1–2 L/day)",
            summary:
              "Receives urine from many nephrons, performs final water regulation based on body hydration, and delivers concentrated urea-rich urine into the Renal Pelvis and Ureter.",
            fact: "Out of ~180 L filtered daily, only ~1.5 L reaches the end of the Collecting Duct as urine.",
          },
        },
        notes: [
          {
            title: "1. Structure of a Nephron (NCERT Exact Description)",
            html: `<p>Each kidney contains over a million closely packed filtration units called <strong>Nephrons</strong>. Every nephron has:<br/>
            • <strong>Bowman's Capsule &amp; Glomerulus:</strong> A double-walled cup enclosing a high-pressure knot of thin-walled blood capillaries (wide Afferent Arteriole in, narrow Efferent Arteriole out).<br/>
            • <strong>Coiled Tubule (PCT → Loop of Henle → DCT):</strong> Surrounded closely by <strong>Peritubular Capillaries</strong> (continuing from the Efferent Arteriole) for selective reabsorption.<br/>
            • <strong>Collecting Duct:</strong> Receives finished urine from multiple nephrons and carries it to the Renal Pelvis and Ureter.</p>`,
          },
          {
            title: "2. The 180 Litres → 1–2 Litres Miracle",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>Initial Filtrate (Bowman's):</strong> ~180 Litres / day<br/><strong>Selectively Reabsorbed (PCT + Loop + DCT):</strong> ~178.5 Litres (Water + 100% Glucose + Amino Acids + Useful Salts)<br/><strong>Final Urine Excreted (Collecting Duct):</strong> Only 1–2 Litres / day!</div>`,
          },
          {
            title: "3. Two Exact NCERT Factors That Regulate Urine Amount",
            html: `<p>How much water is reabsorbed along the nephron tubule depends on:<br/>
            1. <strong>How much excess water</strong> there is in the body (drink lots of water → less reabsorption → dilute, high-volume urine).<br/>
            2. <strong>How much of dissolved waste</strong> (like urea and salts) there is to be excreted.</p>`,
          },
        ],
      },
      dialysisSec: {
        eyebrow: "STEP 4 • NCERT 'MORE TO KNOW'",
        heading: "Artificial Kidney (Hemodialysis) & Organ Donation",
        subtitle:
          "See how semi-permeable tubes and dialysing fluid clean blood when kidneys fail — and why there is NO reabsorption in dialysis",
        flushBtn: "Flush Fresh Dialysing Fluid (Speed Up Urea Diffusion)",
        donation: {
          tag: "NCERT BOX • ORGAN DONATION",
          title: "Organ Donation — Giving the Gift of Life",
          summary:
            "Organ donation is a generous act of donating an organ to a person suffering from non-functional organs. Anyone, regardless of age or gender, can pledge to become a donor (with family consent).",
          fact: "• Living donors can safely donate one kidney, part of the liver, lung, or bone marrow (a healthy person can live normally with one kidney).<br/>• After death, corneas, heart, kidneys, liver, lungs, and pancreas can save multiple lives!",
        },
        notes: [
          {
            title: "1. Why Kidney Failure Is Dangerous",
            html: `<p>Kidneys are vital organs for survival. Factors like <strong>infections, injury, or restricted blood flow</strong> reduce kidney activity. This leads to accumulation of poisonous nitrogenous wastes in the body, which can even lead to death. In kidney failure, an <strong>Artificial Kidney (Hemodialysis)</strong> is used.</p>`,
          },
          {
            title: "2. How Hemodialysis Works (Step by Step)",
            html: `<p>1. Blood is drawn from a patient's artery via a <strong>Blood Pump</strong> and passed through many <strong>semi-permeable cellophane tubes</strong> suspended in a tank.<br/>
            2. The tank is filled with <strong>Dialysing Fluid</strong> (flowing counter-current), which has the <strong>same osmotic pressure as blood</strong>, EXCEPT it is <strong>devoid of nitrogenous wastes (urea)</strong>.<br/>
            3. As blood passes through the tubes, tiny toxic urea molecules diffuse out into the outer dialysing fluid channels while large RBCs stay inside the tubes.<br/>
            4. Purified blood passes through an <strong>Air Trap</strong> and is pumped safely back into the patient's vein.</p>`,
          },
          {
            title: "3. Crucial NCERT Difference: Natural Kidney vs. Hemodialysis",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>Natural Kidney:</strong> Performs BOTH Filtration AND <strong>Selective Reabsorption</strong> (saves ~99% of water &amp; nutrients).<br/><strong>Artificial Kidney (Hemodialysis):</strong> Cleans blood by diffusion, but <strong>NO REABSORPTION is involved!</strong></div>`,
          },
        ],
      },
      vaultSec: {
        eyebrow: "STEP 5 • NCERT EXAM VAULT",
        heading: "Alveoli vs. Nephron, Official NCERT Q&A & Chapter Quiz",
        subtitle:
          "Every high-yield NCERT comparison and back-exercise question cleanly separated for quick revision",
        compHeading: "Compare Alveoli (Lungs) and Nephrons (Kidneys) — NCERT Exercise",
        compHeaders: ["Feature", "Alveoli (Lungs)", "Nephrons (Kidneys)"],
        compRows: [
          ["Basic Unit Of", "Respiratory System (Lungs)", "Excretory System (Kidneys)"],
          [
            "Structure",
            "Tiny balloon-like air sacs with 1-cell-thin walls surrounded by dense blood capillaries.",
            "Microscopic tubular units with Bowman's capsule, Glomerulus capillary cluster, coiled tubule & collecting duct.",
          ],
          [
            "Main Function",
            "Exchange of respiratory gases: absorbs O₂ into blood and removes CO₂ out of blood.",
            "Filters blood to remove liquid nitrogenous wastes (urea, uric acid) and excess water/salts as urine.",
          ],
          [
            "Core Mechanism",
            "Simple diffusion of gases across moist membranes.",
            "Ultrafiltration + Selective Reabsorption + Urine Collection.",
          ],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. Describe the structure and functioning of Nephrons. (NCERT In-Text)",
            a: "Structure: Each nephron consists of a cup-shaped Bowman's capsule enclosing a cluster of thin-walled blood capillaries (Glomerulus), leading into a long coiled tubule surrounded by peritubular capillaries and ending in a collecting duct. Functioning: (1) Blood is filtered under pressure in the glomerulus into Bowman's capsule (~180 L/day initial filtrate). (2) Useful substances—glucose, amino acids, salts, and major water—are selectively reabsorbed back into blood along the tubule. (3) Remaining urea-rich urine flows into the collecting duct and ureter.",
          },
          {
            q: "2. How is the amount of urine produced regulated? (NCERT In-Text)",
            a: "The amount of urine produced depends on how much water is reabsorbed along the nephron tubule. This is regulated by two factors: (1) How much excess water is present in the body, and (2) How much dissolved nitrogenous waste needs to be excreted. More excess water → less reabsorption → dilute, larger volume of urine.",
          },
          {
            q: "3. Why can we usually control the urge to urinate? (NCERT Concept)",
            a: "Urine is stored in the urinary bladder until pressure expands it. Because the urinary bladder is muscular and under nervous control, our nervous system allows us to consciously control the urge to urinate until an appropriate time.",
          },
          {
            q: "4. How is an Artificial Kidney (Hemodialysis) similar to and different from a natural kidney?",
            a: "Similarity: Both remove toxic nitrogenous wastes (like urea) from the blood while keeping RBCs and proteins inside the blood. Key Difference: A natural kidney performs selective reabsorption of useful substances (~180 L → 1.5 L), whereas in Hemodialysis NO reabsorption takes place.",
          },
          {
            q: "5. What is the difference between Excretion and Egestion?",
            a: "Excretion is the removal of harmful chemical wastes produced inside cells during metabolism (such as urea, uric acid, and CO₂). Egestion is the removal of undigested solid food residue from the alimentary canal (anus) that never entered body cells.",
          },
        ],
        quiz: {
          title: "Complete NCERT Chapter Quiz (8 Questions)",
          correctMsg: "Correct! NCERT concept mastered.",
          wrongMsg: "Not quite — review the explanation below.",
          nextBtn: "Next Question",
          restartBtn: "Restart Quiz",
          scoreLabel: "Score",
          questions: [
            {
              q: "The kidneys in human beings are a part of the system for: (NCERT Back Exercise)",
              options: ["Nutrition", "Respiration", "Excretion", "Transportation"],
              answer: 2,
              explain: "Kidneys filter nitrogenous wastes like urea from the blood as the main organs of the Excretory System.",
            },
            {
              q: "What is the basic structural and functional filtration unit of the human kidney?",
              options: ["Neuron", "Nephron", "Alveolus", "Villus"],
              answer: 1,
              explain: "Each kidney contains over a million microscopic Nephrons that filter blood and form urine.",
            },
            {
              q: "In a healthy adult, approximately how much initial filtrate is produced in the kidneys daily, and how much is actually excreted as urine?",
              options: [
                "18 L filtrate → 10 L urine",
                "180 L filtrate → 1 to 2 L urine",
                "5 L filtrate → 5 L urine",
                "50 L filtrate → 20 L urine",
              ],
              answer: 1,
              explain: "About 180 L of initial filtrate is formed daily, but ~99% is selectively reabsorbed, leaving only 1–2 L of urine.",
            },
            {
              q: "Which of the following substances are selectively reabsorbed along the nephron tubule?",
              options: [
                "Urea and Uric acid only",
                "Glucose, Amino acids, Salts, and major amount of Water",
                "Red Blood Cells and Platelets",
                "Carbon dioxide and Bile",
              ],
              answer: 1,
              explain: "NCERT specifically lists glucose, amino acids, salts, and a major amount of water as selectively reabsorbed.",
            },
            {
              q: "Why can humans usually control the urge to urinate?",
              options: [
                "Because the kidneys have valves",
                "Because the urinary bladder is muscular and under nervous control",
                "Because ureters stop peristalsis",
                "Because urine turns solid in the bladder",
              ],
              answer: 1,
              explain: "The urinary bladder is a muscular sac controlled by the nervous system.",
            },
            {
              q: "What is the key difference between the functioning of a natural kidney and an artificial kidney (Hemodialysis)?",
              options: [
                "Dialysis uses oxygen instead of blood",
                "There is NO reabsorption involved in Hemodialysis",
                "Dialysis adds urea into the blood",
                "Natural kidneys do not filter urea",
              ],
              answer: 1,
              explain: "Dialysis cleans blood by diffusion across semi-permeable tubes without selective reabsorption.",
            },
            {
              q: "In Hemodialysis, what is the composition of the dialysing fluid inside the tank?",
              options: [
                "Pure distilled water with high urea",
                "Same osmotic pressure as blood, but devoid of nitrogenous wastes",
                "Concentrated stomach acid",
                "Blood mixed with extra glucose and urea",
              ],
              answer: 1,
              explain: "Having the same osmotic pressure prevents useful solutes/water from rushing out, while zero urea lets toxic urea diffuse out.",
            },
            {
              q: "Which sequence correctly shows the path of urine from formation to exit?",
              options: [
                "Kidney → Urethra → Bladder → Ureter",
                "Kidney → Ureter → Urinary Bladder → Urethra",
                "Bladder → Kidney → Ureter → Urethra",
                "Ureter → Kidney → Urethra → Bladder",
              ],
              answer: 1,
              explain: "Urine forms in the Kidneys, travels through Ureters, is stored in the Urinary Bladder, and exits via the Urethra.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 09 • संपूर्ण NCERT",
      title: "मानव उत्सर्जन (मूत्र) तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "लाइव 60-FPS एनीमेशन, स्पष्ट अलग-अलग खंडों, आधिकारिक NCERT प्रश्न-उत्तर और क्विज़ के साथ पूरा अध्याय समझें",
      jump: {
        guide: "1. अध्याय गाइड",
        organs: "2. मानव अंग",
        nephron: "3. नेफ्रॉन व मूत्र",
        dialysis: "4. डायलिसिस व अंगदान",
        vault: "5. NCERT प्रश्न व क्विज़",
      },
      toggles: {
        pause: "रोकें",
        play: "चलाएँ",
        pins: "हॉटस्पॉट पिन",
        slowOn: "1× सामान्य",
        slowOff: "0.5× धीमा",
        fsEnter: "स्मार्टबोर्ड",
        fsExit: "बाहर निकलें",
      },
      canvas: {
        aorta: "महाधमनी",
        venaCava: "महाशिरा",
        rightKidney: "दायाँ वृक्क",
        leftKidney: "बायाँ वृक्क",
        bladder: "मूत्राशय",
        nerveSignal: "तंत्रिका संकेत → मस्तिष्क",
        tractHud: (pct) => `वृक्क यूरिया छानते हैं → मूत्रवाहिनी → मूत्राशय (${pct}% भरा) → मूत्रमार्ग`,
        capsule: "आवरण",
        cortex: "वल्कुट (Cortex)",
        medulla: "मध्यांश पिरामिड",
        calyx: "कैलिक्स",
        pelvis: "वृक्क श्रोणि",
        ureter: "मूत्रवाहिनी",
        kidneyHud: "वल्कुट (छनन) → मध्यांश पिरामिड → कैलिक्स → श्रोणि → मूत्रवाहिनी",
        afferent: "अभिवाही (चौड़ी)",
        efferent: "अपवाही (सँकरी)",
        glomerulus: "ग्लोमेरुलस",
        bowman: "बोमन संपुट",
        pct: "PCT",
        loopHenle: "हेनले लूप",
        dct: "DCT",
        peritubular: "रक्त केशिका जाल",
        collecting: "संग्रह वाहिनी",
        filtrationLbl: "छनन",
        reabsGlu: "ग्लूकोज़ → रक्त",
        reabsWat: "जल/लवण → रक्त",
        secretionLbl: "स्राव",
        vol180: "~180 L",
        vol65: "~65 L",
        vol18: "~18 L",
        vol15: "~1.5 L",
        legRbc: "RBC (रक्त में)",
        legGlucose: "ग्लूकोज़ (100% बचत)",
        legWater: "जल/लवण (~99%)",
        legUrea: "यूरिया (उत्सर्जित)",
        arteryIn: "धमनी से रक्त",
        bloodPump: "रक्त पंप",
        osmoticBadge: "रक्त परासरण दाब = अपोहन द्रव  |  यूरिया: उच्च → 0",
        usedFluid: "प्रयुक्त द्रव + यूरिया",
        freshFluid: "ताज़ा द्रव प्रवेश",
        airTrap: "एयर ट्रैप",
        veinOut: "शुद्ध रक्त वापसी",
        dialysisHud: "अर्धपारगम्य नलिकाओं से यूरिया बाहर जाता है • डायलिसिस में पुनरावशोषण नहीं होता",
      },
      guide: {
        eyebrow: "चरण 1 • अध्याय गाइड",
        heading: "मानव उत्सर्जन को सरलता से कैसे समझें (मूल अवधारणाएँ)",
        intro:
          "शरीर की कोशिकाओं में होने वाली उपापचयी (Metabolic) क्रियाओं से हानिकारक नाइट्रोजनी अपशिष्ट (जैसे यूरिया व यूरिक अम्ल) बनते हैं। इन विषैले अपशिष्टों को शरीर से बाहर निकालने की जैव प्रक्रम को उत्सर्जन (Excretion) कहते हैं।",
        cards: [
          {
            tag: "अवधारणा 1 • परिभाषा",
            title: "उत्सर्जन बनाम बहिःक्षेपण",
            body: "उत्सर्जन (Excretion) कोशिकाओं के भीतर बने रासायनिक अपशिष्ट (यूरिया, यूरिक अम्ल, अतिरिक्त लवण) हटाता है। बहिःक्षेपण (Egestion) केवल अपचित ठोस भोजन बाहर निकालता है।",
          },
          {
            tag: "अवधारणा 2 • विकास",
            title: "एककोशिकीय बनाम बहुकोशिकीय",
            body: "एककोशिकीय जीव (जैसे अमीबा) शरीर की सतह से जल में सरल विसरण (Diffusion) द्वारा अपशिष्ट निकालते हैं, जबकि जटिल बहुकोशिकीय मनुष्य में विशेष अंग (वृक्क/किडनी) होते हैं।",
          },
          {
            tag: "अवधारणा 3 • मुख्य क्रियाविधि",
            title: "पहले छानना, फिर उपयोगी बचाना",
            body: "किडनी के लाखों नेफ्रॉन प्रतिदिन ~180 लीटर आरंभिक निस्यंद छानते हैं, फिर ~99% उपयोगी जल, ग्लूकोज़, अमीनो अम्ल व लवण पुनः अवशोषित कर केवल 1–2 लीटर मूत्र बाहर भेजते हैं।",
          },
          {
            tag: "अवधारणा 4 • नियंत्रण",
            title: "जल संतुलन व तंत्रिका नियंत्रण",
            body: "मूत्र की मात्रा शरीर में अतिरिक्त जल और घुले अपशिष्ट पर निर्भर करती है। मूत्राशय पेशीय होता है और तंत्रिका नियंत्रण में रहता है, इसलिए हम मूत्र त्याग के आवेग को नियंत्रित कर सकते हैं।",
          },
        ],
      },
      organsSec: {
        eyebrow: "चरण 2 • मानव उत्सर्जन अंग",
        heading: "वृक्क (किडनी), मूत्रवाहिनी, मूत्राशय और मूत्रमार्ग",
        subtitle:
          "किसी भी पिन पर टैप करें, वृक्क अनुप्रस्थ काट देखें, या जल सेवन स्लाइडर बदलकर मूत्र की मात्रा व रंग का लाइव बदलाव देखें",
        views: {
          tract: "पूर्ण मूत्र तंत्र",
          kidney: "वृक्क (किडनी) काट",
        },
        metrics: {
          daily: "दैनिक निस्यंद",
          urine: "मूत्र मात्रा",
          adh: "जल पुनरावशोषण",
          color: "मूत्र अवस्था",
        },
        hydControl: "जल सेवन और मूत्र सांद्रता",
        presets: {
          dehyd: "कम जल (15%)",
          opt: "सामान्य (60%)",
          high: "अधिक जल (95%)",
          empty: "मूत्राशय खाली करें",
        },
        urineStates: {
          dark: "गाढ़ा पीला (सांद्र)",
          pale: "हल्का पीला",
          clear: "तनु (स्वच्छ)",
        },
        hydLabels: {
          low: "कम जल",
          normal: "सामान्य",
          high: "अच्छा जलयोजन",
        },
        readerHeading: "NCERT अंग-दर-अंग विवरण",
        readerHint: "चुना गया अंग ऊपर हाइलाइट है। सभी अंग स्पष्ट रूप से अलग-अलग नीचे पढ़ें:",
        tractHotspots: {
          kidneys: {
            name: "एक जोड़ा वृक्क (किडनी)",
            en: "Pair of Kidneys",
            role: "उदर में रीढ़ की हड्डी के दोनों ओर",
            summary:
              "उदर में रीढ़ की हड्डी के दोनों ओर स्थित सेम के बीज के आकार के दो अंग (यकृत के कारण दायाँ वृक्क थोड़ा नीचे होता है)। प्रत्येक वृक्क में 10 लाख से अधिक सूक्ष्म निस्यंदन इकाइयाँ (नेफ्रॉन) होती हैं।",
            keyFact: "मुख्य उद्देश्य: रक्त से यूरिया और यूरिक अम्ल जैसे नाइट्रोजनी अपशिष्ट छानकर मूत्र बनाना।",
          },
          renalVessels: {
            name: "वृक्क धमनी व वृक्क शिरा",
            en: "Renal Artery & Vein",
            role: "रक्त प्रवेश व शुद्ध रक्त वापसी",
            summary:
              "वृक्क धमनी यूरिया-युक्त रक्त को किडनी में लाती है। नेफ्रॉन द्वारा छनने के बाद वृक्क शिरा स्वच्छ रक्त को वापस शरीर में लौटा देती है।",
            keyFact: "प्रत्येक हृदय धड़कन का लगभग 20–25% रक्त किडनी से होकर गुजरता है।",
          },
          ureters: {
            name: "एक जोड़ा मूत्रवाहिनी",
            en: "Pair of Ureters",
            role: "वृक्क → मूत्राशय",
            summary:
              "प्रत्येक वृक्क से निकलने वाली पतली पेशीय नलिकाएँ जो वृक्क में बने मूत्र को बूंद-बूंद कर मूत्राशय तक ले जाती हैं।",
            keyFact: "मूत्र को केवल नीचे की दिशा में मूत्राशय तक पहुँचाती हैं।",
          },
          bladder: {
            name: "मूत्राशय (Urinary Bladder)",
            en: "Urinary Bladder",
            role: "तंत्रिका नियंत्रण में पेशीय थैली!",
            summary:
              "एक पेशीय थैली जिसमें मूत्र तब तक एकत्र रहता है जब तक फैले हुए मूत्राशय का दाब इसे बाहर निकालने का आवेग उत्पन्न न करे।",
            keyFact: "NCERT विशेष बिंदु: मूत्राशय पेशीय होता है और तंत्रिका नियंत्रण में होता है, अतः हम सामान्यतः मूत्र त्याग के आवेग को नियंत्रित कर सकते हैं।",
          },
          urethra: {
            name: "मूत्रमार्ग (Urethra)",
            en: "Urethra",
            role: "मूत्र का बाहरी निर्गम",
            summary: "मूत्राशय से जुड़ा मार्ग जिसके द्वारा संचित मूत्र शरीर से बाहर निकाला जाता है।",
            keyFact: "सही क्रम: वृक्क → मूत्रवाहिनी → मूत्राशय → मूत्रमार्ग।",
          },
        },
        kidneyHotspots: {
          cortex: {
            name: "वृक्क वल्कुट (Cortex)",
            en: "Renal Cortex",
            role: "बाहरी परत (ग्लोमेरुलस व बोमन संपुट)",
            summary: "कठोर बाहरी आवरण से सुरक्षित वल्कुट भाग जिसमें लाखों बोमन संपुट और केशिका गुच्छ (ग्लोमेरुलस) स्थित होते हैं।",
            keyFact: "रक्त का आरंभिक छनन यहीं से शुरू होता है।",
          },
          medulla: {
            name: "वृक्क मध्यांश (Medulla)",
            en: "Renal Medulla",
            role: "भीतरी पिरामिड व संग्रह नलिकाएँ",
            summary: "भीतरी शंकु-आकार के पिरामिड जहाँ हेनले लूप व संग्रह नलिकाएँ जल बचाकर मूत्र को सांद्र करती हैं।",
            keyFact: "तैयार मूत्र पिरामिड के सिरों से कैलिक्स द्वारा वृक्क श्रोणि में टपकता है।",
          },
          pelvis: {
            name: "कैलिक्स व वृक्क श्रोणि",
            en: "Calyces & Renal Pelvis",
            role: "केंद्रीय कीपनुमा गुहा",
            summary: "कैलिक्स सभी पिरामिडों से मूत्र इकट्ठा कर कीपनुमा वृक्क श्रोणि में लाते हैं, जहाँ से यह सीधे मूत्रवाहिनी में जाता है।",
            keyFact: "वृक्क को मूत्रवाहिनी से जोड़ता है।",
          },
          vessels: {
            name: "वृक्क हाइलम व वाहिकाएँ",
            en: "Hilum & Vessels",
            role: "प्रवेश/निर्गम द्वार",
            summary: "किडनी का भीतरी धँसा भाग जहाँ से वृक्क धमनी अंदर आती है और वृक्क शिरा व मूत्रवाहिनी बाहर निकलती हैं।",
            keyFact: "रक्त और मूत्र का मुख्य संधि स्थल।",
          },
        },
      },
      nephronSec: {
        eyebrow: "चरण 3 • मुख्य क्रियाविधि",
        heading: "वृक्काणु (नेफ्रॉन) — वृक्क की आधारभूत निस्यंदन इकाई",
        subtitle:
          "ग्लोमेरुलस निस्यंदन और चयनात्मक पुनरावशोषण लाइव देखें — ग्लूकोज़, जल या यूरिया चुनें या चित्र के किसी भी भाग पर टैप करें",
        tapHint: "💡 टिप: चित्र पर सीधे ग्लोमेरुलस, PCT, हेनले लूप, DCT या संग्रह वाहिनी पर टैप करें",
        subFilterTitle: "नेफ्रॉन के भीतर अलग-अलग पदार्थों को ट्रैक करें",
        subLabels: {
          all: "सभी",
          glucose: "ग्लूकोज़",
          water: "जल व लवण",
          urea: "यूरिया",
        },
        subPills: {
          all: "ट्रैकिंग: सभी पदार्थ",
          glucose: "ग्लूकोज़: PCT में 100% पुनः अवशोषित!",
          water: "जल व लवण: ~99% पुनः अवशोषित!",
          urea: "यूरिया: मूत्र द्वारा उत्सर्जित (अवशोषित नहीं)",
        },
        stepsTitle: "मूत्र निर्माण के 3 चरण",
        steps: [
          {
            btn: "1. केशिकागुच्छ निस्यंदन",
            pill: "चरण 1: आरंभिक निस्यंदन",
            role: "ग्लोमेरुलस → बोमन संपुट (~180 ली/दिन)",
            title: "1. ग्लोमेरुलस निस्यंदन (~180 लीटर/दिन आरंभिक निस्यंद)",
            summary:
              "चौड़ी अभिवाही धमनी से रक्त ग्लोमेरुलस में आता है और सँकरी अपवाही धमनी से निकलता है, जिससे उच्च दाब बनता है। जल, ग्लूकोज़, अमीनो अम्ल, लवण व यूरिया बोमन संपुट में छनते हैं, जबकि RBC व बड़े प्रोटीन रक्त में ही रह जाते हैं।",
            fact: "NCERT तथ्य: स्वस्थ वयस्क में प्रतिदिन लगभग 180 लीटर आरंभिक निस्यंद बनता है!",
          },
          {
            btn: "2. चयनात्मक पुनरावशोषण",
            pill: "चरण 2: चयनात्मक पुनरावशोषण",
            role: "कुंडलित नलिका → रक्त केशिकाएँ",
            title: "2. चयनात्मक पुनरावशोषण (~180 L → ~18 L)",
            summary:
              "अपवाही धमनी आगे रक्त केशिका जाल बनकर नलिका को घेरे रहती है। यहाँ 100% ग्लूकोज़ व अमीनो अम्ल (PCT में), उपयोगी लवण और ~99% जल वापस रक्त में अवशोषित हो जाते हैं।",
            fact: "ऊपर 'ग्लूकोज़' चुनें और 0.5× धीमा चलाकर देखें कि हर हरा कण PCT से वापस रक्त में लौट जाता है!",
          },
          {
            btn: "3. मूत्र संग्रह व नियमन",
            pill: "चरण 3: संग्रह व नियमन",
            role: "संग्रह वाहिनी → मूत्रवाहिनी → मूत्राशय",
            title: "3. मूत्र संग्रह और मात्रा का नियमन (~1–2 ली/दिन)",
            summary:
              "DCT में सूक्ष्म नलिका स्राव के बाद शेष यूरिया-युक्त तरल संग्रह वाहिनी से मूत्र बनकर मूत्रवाहिनी द्वारा मूत्राशय में जाता है।",
            fact: "NCERT के 2 कारक: जल का पुनरावशोषण (1) शरीर में अतिरिक्त जल की मात्रा और (2) उत्सर्जित किए जाने वाले विलेय अपशिष्ट की मात्रा पर निर्भर करता है।",
          },
        ],
        zoneDetails: {
          glomerulus: {
            role: "चुना गया भाग • ग्लोमेरुलस व बोमन संपुट",
            title: "ग्लोमेरुलस व बोमन संपुट (उच्च दाब छनन)",
            summary: "चौड़ी अभिवाही और सँकरी अपवाही धमनी के कारण उच्च दाब बनता है जिससे जल, ग्लूकोज़, लवण व यूरिया बोमन संपुट में छनते हैं (~180 ली/दिन), जबकि RBC रक्त में ही रहती हैं।",
            fact: "ग्लोमेरुलस से बोमन संपुट की ओर जाते तीर और रक्तनली में रुकी लाल RBC स्पष्ट देखें।",
          },
          pct: {
            role: "चुना गया भाग • समीपस्थ कुंडलित नलिका (PCT)",
            title: "PCT — प्रमुख पुनरावशोषण केंद्र (~180 L → ~65 L)",
            summary: "यहाँ 100% ग्लूकोज़ व अमीनो अम्ल तथा अधिकांश जल और लवण वापस रक्त केशिकाओं में अवशोषित कर लिए जाते हैं।",
            fact: "स्वस्थ व्यक्ति के मूत्र में ग्लूकोज़ बिल्कुल नहीं होता।",
          },
          loop: {
            role: "चुना गया भाग • हेनले लूप (Loop of Henle)",
            title: "हेनले लूप — जल व लवण संरक्षण (~65 L → ~18 L)",
            summary: "U-आकार का यह लूप वृक्क मध्यांश में उतरकर अतिरिक्त जल और लवण बचाता है और मूत्र को सांद्र बनाता है।",
            fact: "कम पानी पीने पर यहाँ अधिक जल बचाकर शरीर को निर्जलीकरण से बचाया जाता है।",
          },
          dct: {
            role: "चुना गया भाग • दूरस्थ कुंडलित नलिका (DCT)",
            title: "DCT — अंतिम संतुलन व नलिका स्राव",
            summary: "जल व लवण का अंतिम समायोजन करता है और रक्त से अतिरिक्त अपशिष्ट आयन सीधे नलिका में स्रावित करता है।",
            fact: "रक्त के pH (~7.4) को स्थिर रखने में सहायक है।",
          },
          collecting: {
            role: "चुना गया भाग • संग्रह वाहिनी (Collecting Duct)",
            title: "संग्रह वाहिनी — अंतिम मूत्र (~1–2 ली/दिन)",
            summary: "अनेक नेफ्रॉन से मूत्र एकत्र कर वृक्क श्रोणि और मूत्रवाहिनी में भेजती है।",
            fact: "180 लीटर आरंभिक निस्यंद से अंत में केवल ~1.5 लीटर मूत्र ही बाहर निकलता है।",
          },
        },
        notes: [
          {
            title: "1. नेफ्रॉन (वृक्काणु) की संरचना — NCERT विवरण",
            html: `<p>प्रत्येक वृक्क में लाखों निस्यंदन एकक होते हैं जिन्हें <strong>वृक्काणु (Nephron)</strong> कहते हैं:<br/>
            • <strong>बोमन संपुट व ग्लोमेरुलस:</strong> कप के आकार का सिरा जिसमें पतली भित्ति वाली केशिकाओं का उच्च-दाब गुच्छ होता है।<br/>
            • <strong>कुंडलित नलिका (PCT → हेनले लूप → DCT):</strong> रक्त केशिकाओं से घिरी लंबी नलिका जो अंत में <strong>संग्रह वाहिनी</strong> से जुड़ती है।</p>`,
          },
          {
            title: "2. 180 लीटर → 1–2 लीटर का विज्ञान",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>आरंभिक निस्यंद:</strong> ~180 लीटर / दिन<br/><strong>पुनः अवशोषित:</strong> ~178.5 लीटर (जल + 100% ग्लूकोज़ + अमीनो अम्ल + लवण)<br/><strong>अंतिम मूत्र:</strong> केवल 1–2 लीटर / दिन!</div>`,
          },
          {
            title: "3. मूत्र की मात्रा नियंत्रित करने वाले 2 NCERT कारक",
            html: `<p>1. <strong>शरीर में कितना अतिरिक्त जल</strong> उपलब्ध है।<br/>
            2. <strong>कितना विलेय अपशिष्ट</strong> (यूरिया व लवण) बाहर निकालना है।</p>`,
          },
        ],
      },
      dialysisSec: {
        eyebrow: "चरण 4 • NCERT 'यह भी जानिए'",
        heading: "कृत्रिम वृक्क (अपोहन / Hemodialysis) और अंगदान",
        subtitle:
          "देखें कि किडनी खराब होने पर अर्धपारगम्य नलिकाएँ व अपोहन द्रव रक्त कैसे साफ करते हैं — और डायलिसिस में पुनरावशोषण क्यों नहीं होता",
        flushBtn: "ताज़ा अपोहन द्रव चलाएँ (यूरिया विसरण तेज़ करें)",
        donation: {
          tag: "NCERT बॉक्स • अंगदान (Organ Donation)",
          title: "अंगदान — जीवन का अमूल्य उपहार",
          summary:
            "अंगदान एक उदार कार्य है जिसमें किसी ज़रूरतमंद व्यक्ति को अंग दान किया जाता है। किसी भी आयु या लिंग का व्यक्ति (परिवार की सहमति से) अंगदान का संकल्प ले सकता है।",
          fact: "• जीवित दाता एक किडनी, यकृत या फेफड़े का हिस्सा सुरक्षित दान कर सकता है (मनुष्य एक किडनी के साथ सामान्य जीवन जी सकता है)।<br/>• मृत्यु के बाद कॉर्निया, हृदय, किडनी, यकृत, फेफड़े व अग्न्याशय कई जीवन बचा सकते हैं।",
        },
        notes: [
          {
            title: "1. वृक्क का अक्रिय (Failure) होना घातक क्यों है?",
            html: `<p>संक्रमण, चोट या वृक्क में सीमित रुधिर प्रवाह से किडनी की क्रियाशीलता कम हो जाती है। इससे शरीर में विषैले अपशिष्ट जमा होने लगते हैं जिससे मृत्यु भी हो सकती है। ऐसे में <strong>कृत्रिम वृक्क (Hemodialysis)</strong> का उपयोग किया जाता है।</p>`,
          },
          {
            title: "2. अपोहन (Hemodialysis) कैसे काम करता है?",
            html: `<p>1. रोगी की धमनी से <strong>रक्त पंप</strong> द्वारा रक्त निकालकर टैंक में लटकी <strong>अर्धपारगम्य सेलोफेन नलिकाओं</strong> से गुजारा जाता है।<br/>
            2. टैंक में <strong>अपोहन द्रव (Dialysing Fluid)</strong> विपरीत दिशा में बहता है, जिसका परासरण दाब रक्त के समान है, पर इसमें <strong>यूरिया बिल्कुल नहीं</strong> होता।<br/>
            3. विसरण से केवल छोटा यूरिया बाहर बाहरी चैनल में निकल जाता है जबकि RBC अंदर ही रहती हैं; <strong>एयर ट्रैप</strong> से होकर शुद्ध रक्त शिरा में लौट जाता है।</p>`,
          },
          {
            title: "3. महत्वपूर्ण NCERT अंतर: प्राकृतिक वृक्क बनाम डायलिसिस",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>प्राकृतिक वृक्क:</strong> निस्यंदन और <strong>चयनात्मक पुनरावशोषण</strong> दोनों करता है।<br/><strong>कृत्रिम वृक्क (डायलिसिस):</strong> रक्त से अपशिष्ट विसरण द्वारा हटाता है, पर इसमें <strong>पुनरावशोषण (Reabsorption) बिल्कुल नहीं होता!</strong></div>`,
          },
        ],
      },
      vaultSec: {
        eyebrow: "चरण 5 • NCERT परीक्षा कोष",
        heading: "कूपिका बनाम नेफ्रॉन, आधिकारिक NCERT प्रश्न-उत्तर व क्विज़",
        subtitle: "त्वरित रिवीजन के लिए हर महत्वपूर्ण NCERT तुलना व अभ्यास प्रश्न अलग-अलग",
        compHeading: "फुफ्फुस की कूपिकाओं (Alveoli) और वृक्क के नेफ्रॉन की तुलना — NCERT अभ्यास",
        compHeaders: ["विशेषता", "कूपिकाएँ (फेफड़े / Alveoli)", "नेफ्रॉन (वृक्क / Nephrons)"],
        compRows: [
          ["मूल इकाई", "श्वसन तंत्र (फेफड़े)", "उत्सर्जन तंत्र (वृक्क)"],
          [
            "संरचना",
            "गुब्बारे जैसी पतली भित्ति वाली वायु कोष जो घने रक्त केशिका जाल से घिरी होती हैं।",
            "बोमन संपुट, ग्लोमेरुलस केशिका गुच्छ, कुंडलित नलिका व संग्रह वाहिनी से बनी सूक्ष्म नलिका।",
          ],
          [
            "मुख्य कार्य",
            "गैसों का विनिमय: रक्त में O₂ लेना और CO₂ बाहर निकालना।",
            "रक्त से तरल नाइट्रोजनी अपशिष्ट (यूरिया) और अतिरिक्त जल/लवण मूत्र के रूप में हटाना।",
          ],
          ["क्रियाविधि", "सरल विसरण (Diffusion)", "परा-निस्यंदन + चयनात्मक पुनरावशोषण"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. वृक्काणु (नेफ्रॉन) की रचना तथा क्रियाविधि का वर्णन कीजिए। (NCERT)",
            a: "रचना: प्रत्येक नेफ्रॉन में कप के आकार का बोमन संपुट (जिसमें ग्लोमेरुलस केशिका गुच्छ होता है), लंबी कुंडलित नलिका और संग्रह वाहिनी होती है। क्रियाविधि: (1) ग्लोमेरुलस में रक्त छनकर बोमन संपुट में आता है (~180 ली/दिन)। (2) नलिका में ग्लूकोज़, अमीनो अम्ल, लवण व प्रचुर जल पुनः अवशोषित हो जाते हैं। (3) शेष यूरिया-युक्त मूत्र संग्रह वाहिनी से मूत्रवाहिनी में जाता है।",
          },
          {
            q: "2. मूत्र बनने की मात्रा का नियमन किस प्रकार होता है? (NCERT)",
            a: "मूत्र की मात्रा नेफ्रॉन नलिका में जल के पुनरावशोषण पर निर्भर करती है, जो दो कारकों से नियंत्रित होती है: (1) शरीर में अतिरिक्त जल की मात्रा, और (2) उत्सर्जित किए जाने वाले विलेय अपशिष्ट की मात्रा।",
          },
          {
            q: "3. हम सामान्यतः मूत्र त्याग के आवेग को नियंत्रित कैसे कर पाते हैं?",
            a: "मूत्राशय एक पेशीय थैली है जो तंत्रिका नियंत्रण (Nervous Control) में होती है। इसलिए हम उचित समय तक मूत्र त्याग के आवेग को नियंत्रित कर सकते हैं।",
          },
          {
            q: "4. कृत्रिम वृक्क (अपोहन) प्राकृतिक वृक्क से किस प्रकार भिन्न है?",
            a: "प्राकृतिक वृक्क में छनने के बाद उपयोगी पदार्थों का चयनात्मक पुनरावशोषण होता है, जबकि कृत्रिम वृक्क (हेमोडायलिसिस) में कोई पुनरावशोषण (Reabsorption) नहीं होता।",
          },
          {
            q: "5. उत्सर्जन (Excretion) और बहिःक्षेपण (Egestion) में क्या अंतर है?",
            a: "उत्सर्जन कोशिकाओं के भीतर बने उपापचयी अपशिष्टों (यूरिया, CO₂) को बाहर निकालना है; बहिःक्षेपण केवल अपचित भोजन को गुदा से बाहर निकालना है।",
          },
        ],
        quiz: {
          title: "संपूर्ण NCERT अध्याय क्विज़ (8 प्रश्न)",
          correctMsg: "बिल्कुल सही! अवधारणा स्पष्ट है।",
          wrongMsg: "सही नहीं — नीचे स्पष्टीकरण पढ़ें।",
          nextBtn: "अगला प्रश्न",
          restartBtn: "फिर से शुरू करें",
          scoreLabel: "स्कोर",
          questions: [
            {
              q: "मनुष्य में वृक्क (किडनी) एक तंत्र का भाग है जो संबंधित है: (NCERT अभ्यास)",
              options: ["पोषण", "श्वसन", "उत्सर्जन", "परिवहन"],
              answer: 2,
              explain: "वृक्क उत्सर्जन तंत्र का प्रमुख अंग है जो रक्त से यूरिया छानता है।",
            },
            {
              q: "मानव वृक्क की आधारभूत निस्यंदन इकाई कौन-सी है?",
              options: ["न्यूरॉन", "वृक्काणु (नेफ्रॉन)", "कूपिका", "दीर्घरोम"],
              answer: 1,
              explain: "प्रत्येक वृक्क में लाखों नेफ्रॉन रक्त छानने का कार्य करते हैं।",
            },
            {
              q: "स्वस्थ वयस्क में प्रतिदिन कितना आरंभिक निस्यंद बनता है और कितना मूत्र उत्सर्जित होता है?",
              options: ["18 ली → 10 ली", "180 लीटर निस्यंद → 1 से 2 लीटर मूत्र", "5 ली → 5 ली", "50 ली → 20 ली"],
              answer: 1,
              explain: "~180 लीटर निस्यंद का ~99% पुनः अवशोषित हो जाता है, केवल 1–2 लीटर मूत्र निकलता है।",
            },
            {
              q: "नेफ्रॉन की नलिका में किन पदार्थों का चयनात्मक पुनरावशोषण होता है?",
              options: ["केवल यूरिया", "ग्लूकोज़, अमीनो अम्ल, लवण और प्रचुर जल", "RBC और प्लेटलेट्स", "CO₂ और पित्त"],
              answer: 1,
              explain: "NCERT के अनुसार ग्लूकोज़, अमीनो अम्ल, लवण और जल का चयनात्मक पुनरावशोषण होता है।",
            },
            {
              q: "हम सामान्यतः मूत्र त्याग के आवेग को क्यों नियंत्रित कर सकते हैं?",
              options: ["किडनी में वाल्व से", "मूत्राशय पेशीय व तंत्रिका नियंत्रण में होता है", "मूत्रवाहिनी रुक जाती है", "मूत्र जम जाता है"],
              answer: 1,
              explain: "मूत्राशय पेशीय है और तंत्रिका तंत्र के नियंत्रण में कार्य करता है।",
            },
            {
              q: "प्राकृतिक वृक्क और हेमोडायलिसिस (कृत्रिम वृक्क) में मुख्य अंतर क्या है?",
              options: ["डायलिसिस में ऑक्सीजन चलती है", "डायलिसिस में कोई पुनरावशोषण (Reabsorption) नहीं होता", "डायलिसिस यूरिया जोड़ता है", "किडनी यूरिया नहीं छानती"],
              answer: 1,
              explain: "डायलिसिस केवल विसरण से अपशिष्ट हटाता है; इसमें पुनरावशोषण नहीं होता।",
            },
            {
              q: "हेमोडायलिसिस टैंक के अपोहन द्रव (Dialysing Fluid) का गुण क्या होता है?",
              options: ["अधिक यूरिया वाला जल", "रक्त जैसा परासरण दाब, पर नाइट्रोजनी अपशिष्ट रहित", "तेज़ अम्ल", "केवल ग्लूकोज़"],
              answer: 1,
              explain: "समान परासरण दाब और शून्य यूरिया होने से केवल विषैला यूरिया विसरण से बाहर निकलता है।",
            },
            {
              q: "मूत्र के निर्माण से बाहर निकलने तक का सही मार्ग कौन-सा है?",
              options: [
                "वृक्क → मूत्रमार्ग → मूत्राशय → मूत्रवाहिनी",
                "वृक्क → मूत्रवाहिनी → मूत्राशय → मूत्रमार्ग",
                "मूत्राशय → वृक्क → मूत्रवाहिनी → मूत्रमार्ग",
                "मूत्रवाहिनी → वृक्क → मूत्रमार्ग → मूत्राशय",
              ],
              answer: 1,
              explain: "मूत्र वृक्क में बनकर मूत्रवाहिनी से मूत्राशय में जमा होता है और मूत्रमार्ग से निकलता है।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৯ • সম্পূর্ণ NCERT",
      title: "মানব রেচন (মূত্র) তন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "লাইভ 60-FPS অ্যানিমেশন, স্পষ্ট আলাদা অধ্যায়-বিভাগ, সরকারি NCERT প্রশ্নোত্তর ও কুইজসহ পুরো অধ্যায় বুঝুন",
      jump: {
        guide: "১. অধ্যায় গাইড",
        organs: "২. মানব অঙ্গ",
        nephron: "৩. নেফ্রন ও মূত্র",
        dialysis: "৪. ডায়ালিসিস ও অঙ্গদান",
        vault: "৫. NCERT প্রশ্ন ও কুইজ",
      },
      toggles: {
        pause: "থামান",
        play: "চালান",
        pins: "হটস্পট পিন",
        slowOn: "1× স্বাভাবিক",
        slowOff: "0.5× ধীর",
        fsEnter: "স্মার্টবোর্ড",
        fsExit: "বের হন",
      },
      canvas: {
        aorta: "মহাধমনী",
        venaCava: "মহাশিরা",
        rightKidney: "ডান বৃক্ক",
        leftKidney: "বাম বৃক্ক",
        bladder: "মূত্রাশয়",
        nerveSignal: "স্নায়ু সংকেত → মস্তিষ্ক",
        tractHud: (pct) => `বৃক্ক ইউরিয়া ছাঁকে → গবিনী → মূত্রাশয় (${pct}% পূর্ণ) → মূত্রনালী`,
        capsule: "ক্যাপসুল",
        cortex: "কর্টেক্স",
        medulla: "মেডালা পিরামিড",
        calyx: "ক্যালিক্স",
        pelvis: "রেনাল পেলভিস",
        ureter: "গবিনী",
        kidneyHud: "কর্টেক্স (পরিশ্রাবণ) → মেডালা পিরামিড → ক্যালিক্স → পেলভিস → গবিনী",
        afferent: "অ্যাফারেন্ট (চওড়া)",
        efferent: "ইফারেন্ট (সরু)",
        glomerulus: "গ্লোমেরুলাস",
        bowman: "বোম্যানস ক্যাপসুল",
        pct: "PCT",
        loopHenle: "হেনলির লুপ",
        dct: "DCT",
        peritubular: "পেরিটিউবুলার ক্যাপিলারি",
        collecting: "সংগ্রাহী নালী",
        filtrationLbl: "পরিশ্রাবণ",
        reabsGlu: "গ্লুকোজ → রক্তে",
        reabsWat: "জল/লবণ → রক্তে",
        secretionLbl: "ক্ষরণ",
        vol180: "~180 L",
        vol65: "~65 L",
        vol18: "~18 L",
        vol15: "~1.5 L",
        legRbc: "RBC (রক্তে থাকে)",
        legGlucose: "গ্লুকোজ (১০০% শোষিত)",
        legWater: "জল/লবণ (~৯৯%)",
        legUrea: "ইউরিয়া (নিষ্কাশিত)",
        arteryIn: "ধমনী থেকে রক্ত",
        bloodPump: "ব্লাড পাম্প",
        osmoticBadge: "রক্তের অভিস্রবণ চাপ = ডায়ালাইসিং তরল  |  ইউরিয়া: বেশি → 0",
        usedFluid: "ব্যবহৃত তরল + ইউরিয়া",
        freshFluid: "তাজা তরল প্রবেশ",
        airTrap: "এয়ার ট্র্যাপ",
        veinOut: "শুদ্ধ রক্ত ফেরা",
        dialysisHud: "অর্ধভেদ্য নালী দিয়ে ইউরিয়া বেরিয়ে যায় • ডায়ালিসিসে পুনঃশোষণ হয় না",
      },
      guide: {
        eyebrow: "ধাপ ১ • অধ্যায় গাইড",
        heading: "মানব রেচন প্রক্রিয়া সহজে বোঝার মূল সূত্র",
        intro:
          "দেহকোষের বিপাকীয় (Metabolic) বিক্রিয়ার ফলে ক্ষতিকর নাইট্রোজেনঘটিত বর্জ্য (যেমন ইউরিয়া ও ইউরিক অ্যাসিড) তৈরি হয়। এই বিষাক্ত বিপাকীয় বর্জ্য দেহ থেকে বের করে দেওয়ার জৈব প্রক্রিয়াকে রেচন (Excretion) বলে।",
        cards: [
          {
            tag: "ধারণা ১ • সংজ্ঞা",
            title: "রেচন (Excretion) বনাম বহিষ্করণ (Egestion)",
            body: "রেচন কোষের ভেতরে তৈরি রাসায়নিক বর্জ্য (ইউরিয়া, ইউরিক অ্যাসিড, বাড়তি লবণ) দূর করে। বহিষ্করণ কেবল অপাচ্য কঠিন খাদ্য মল রূপে বের করে দেয়।",
          },
          {
            tag: "ধারণা ২ • বিবর্তন",
            title: "এককোষী বনাম বহুকোষী জীব",
            body: "এককোষী জীব (যেমন অ্যামিবা) দেহতল থেকে জলে সরল ব্যাপন (Diffusion) প্রক্রিয়ায় বর্জ্য ছাড়ে, কিন্তু জটিল বহুকোষী মানুষের রক্ত ছাঁকতে বিশেষ অঙ্গ (বৃক্ক/কিডনি) দরকার।",
          },
          {
            tag: "ধারণা ৩ • মূল প্রক্রিয়া",
            title: "আগে ছাঁকা, পরে দরকারি জিনিস ফেরত নেওয়া",
            body: "কিডনির লক্ষ লক্ষ নেফ্রন দিনে ~১৮০ লিটার প্রাথমিক পরিশ্রুত তরল ছাঁকে, তারপর ~৯৯% দরকারি জল, গ্লুকোজ, অ্যামিনো অ্যাসিড ও লবণ পুনরায় শুষে নিয়ে মাত্র ১–২ লিটার মূত্র তৈরি করে।",
          },
          {
            tag: "ধারণা ৪ • নিয়ন্ত্রণ",
            title: "জলসাম্য ও স্নায়বিক নিয়ন্ত্রণ",
            body: "মূত্রের পরিমাণ দেহে বাড়তি জল ও দ্রবীভূত বর্জ্যের ওপর নির্ভর করে। মূত্রাশয় পেশীবহুল ও স্নায়বিক নিয়ন্ত্রণে থাকে বলে আমরা সাধারণত প্রস্রাবের বেগ নিয়ন্ত্রণ করতে পারি।",
          },
        ],
      },
      organsSec: {
        eyebrow: "ধাপ ২ • মানব রেচন অঙ্গসমূহ",
        heading: "বৃক্ক (কিডনি), গবিনী, মূত্রাশয় ও মূত্রনালী",
        subtitle:
          "যেকোনো পিনে ট্যাপ করুন, বৃক্কের লম্বচ্ছেদ দেখুন, অথবা জলপান স্লাইডার সরিয়ে মূত্রের পরিমাণ ও রঙের লাইভ পরিবর্তন দেখুন",
        views: {
          tract: "সম্পূর্ণ রেচন পথ",
          kidney: "বৃক্কের (কিডনি) ছেদ",
        },
        metrics: {
          daily: "দৈনিক পরিশ্রুত",
          urine: "মূত্রের পরিমাণ",
          adh: "জল পুনঃশোষণ",
          color: "মূত্রের অবস্থা",
        },
        hydControl: "জলপান ও মূত্রের ঘনত্ব",
        presets: {
          dehyd: "কম জল (15%)",
          opt: "স্বাভাবিক (60%)",
          high: "বেশি জল (95%)",
          empty: "মূত্রাশয় খালি করুন",
        },
        urineStates: {
          dark: "গাঢ় হলুদ (ঘন)",
          pale: "হালকা হলুদ",
          clear: "পাতলা (স্বচ্ছ)",
        },
        hydLabels: {
          low: "কম জল",
          normal: "স্বাভাবিক",
          high: "পর্যাপ্ত জল",
        },
        readerHeading: "NCERT অঙ্গ-ভিত্তিক স্পষ্ট বিবরণ",
        readerHint: "নির্বাচিত অঙ্গটি সবার ওপরে রয়েছে। প্রতিটি অঙ্গ আলাদাভাবে নিচে পড়ুন:",
        tractHotspots: {
          kidneys: {
            name: "একজোড়া বৃক্ক (কিডনি)",
            en: "Pair of Kidneys",
            role: "উদর গহ্বরে মেরুদণ্ডের দু'পাশে",
            summary:
              "উদর গহ্বরে মেরুদণ্ডের দু'পাশে অবস্থিত শিমবীজের মতো দেখতে দুটি অঙ্গ (যকৃতের জন্য ডান বৃক্ক সামান্য নিচে থাকে)। প্রতিটি বৃক্কে ১০ লক্ষের বেশি সূক্ষ্ম ছাঁকনি একক বা নেফ্রন থাকে।",
            keyFact: "প্রধান কাজ: রক্ত থেকে ইউরিয়া ও ইউরিক অ্যাসিডের মতো নাইট্রোজেনঘটিত বর্জ্য ছেঁকে মূত্র তৈরি করা।",
          },
          renalVessels: {
            name: "বৃক্কীয় ধমনী ও শিরা",
            en: "Renal Artery & Vein",
            role: "রক্ত প্রবেশ ও পরিশুদ্ধ রক্ত ফেরা",
            summary:
              "বৃক্কীয় ধমনী ইউরিয়াযুক্ত রক্ত কিডনিতে আনে। নেফ্রনে পরিশোধনের পর বৃক্কীয় শিরা পরিষ্কার রক্ত সারা দেহে ফিরিয়ে নিয়ে যায়।",
            keyFact: "প্রতিটি হৃদস্পন্দনের প্রায় ২০–২৫% রক্ত কিডনির মধ্য দিয়ে প্রবাহিত হয়।",
          },
          ureters: {
            name: "একজোড়া গবিনী (Ureters)",
            en: "Pair of Ureters",
            role: "বৃক্ক → মূত্রাশয়",
            summary: "প্রতিটি বৃক্ক থেকে বের হওয়া সরু পেশীবহুল নালী যা উৎপন্ন মূত্রকে ফোঁটা ফোঁটা করে মূত্রাশয়ে পৌঁছে দেয়।",
            keyFact: "একমুখী পথে মূত্রকে মূত্রাশয়ে নামিয়ে আনে।",
          },
          bladder: {
            name: "মূত্রাশয় (Urinary Bladder)",
            en: "Urinary Bladder",
            role: "স্নায়বিক নিয়ন্ত্রণে পেশীবহুল থলি!",
            summary: "একটি স্থিতিস্থাপক পেশীবহুল থলি যেখানে মূত্র জমা থাকে যতক্ষণ না প্রসারিত মূত্রাশয়ের চাপে মূত্রত্যাগের বেগ তৈরি হয়।",
            keyFact: "NCERT মূল তথ্য: মূত্রাশয় পেশীবহুল এবং স্নায়বিক নিয়ন্ত্রণে থাকায় আমরা সাধারণত প্রস্রাবের বেগ নিয়ন্ত্রণ করতে পারি।",
          },
          urethra: {
            name: "মূত্রনালী (Urethra)",
            en: "Urethra",
            role: "মূত্র নির্গমন পথ",
            summary: "মূত্রাশয়ের নিচের প্রান্ত থেকে দেহের বাইরে উন্মুক্ত নালী, যার মাধ্যমে জমানো মূত্র বেরিয়ে যায়।",
            keyFact: "সঠিক ক্রম: বৃক্ক → গবিনী → মূত্রাশয় → মূত্রনালী।",
          },
        },
        kidneyHotspots: {
          cortex: {
            name: "বৃক্কীয় কর্টেক্স (Cortex)",
            en: "Renal Cortex",
            role: "বাইরের স্তর (গ্লোমেরুলাস ও বোম্যানস ক্যাপসুল)",
            summary: "শক্ত ক্যাপসুলে ঘেরা বাইরের কর্টেক্স অংশে লক্ষ লক্ষ বোম্যানস ক্যাপসুল ও গ্লোমেরুলাস রক্ত ছাঁকার কাজ শুরু করে।",
            keyFact: "বাইরের স্তরটি দেখতে দানাদার হয়।",
          },
          medulla: {
            name: "বৃক্কীয় মেডালা (Medulla)",
            en: "Renal Medulla",
            role: "ভেতরের পিরামিড ও সংগ্রাহী নালী",
            summary: "ভেতরের শঙ্কু-আকৃতির পিরামিড যেখানে হেনলির লুপ ও সংগ্রাহী নালী জল সঞ্চয় করে মূত্র ঘন করে।",
            keyFact: "প্রতিটি পিরামিডের শীর্ষ থেকে মূত্র ক্যালিক্স হয়ে পেলভিসে জমা হয়।",
          },
          pelvis: {
            name: "ক্যালিক্স ও রেনাল পেলভিস",
            en: "Calyces & Renal Pelvis",
            role: "কেন্দ্রীয় ফানেল গহ্বর",
            summary: "ক্যালিক্স সব পিরামিড থেকে মূত্র সংগ্রহ করে ফানেল-আকৃতির রেনাল পেলভিসে আনে, সেখান থেকে মূত্র গবিনীতে যায়।",
            keyFact: "বৃক্ককে গবিনীর সাথে যুক্ত করে।",
          },
          vessels: {
            name: "হাইলাম ও রক্তনালী",
            en: "Hilum & Vessels",
            role: "প্রবেশ ও নির্গমন দ্বার",
            summary: "কিডনির ভেতরের খাঁজ যেখান দিয়ে বৃক্কীয় ধমনী ঢোকে এবং বৃক্কীয় শিরা ও গবিনী বেরিয়ে যায়।",
            keyFact: "রক্ত ও মূত্রের প্রধান সংযোগস্থল।",
          },
        },
      },
      nephronSec: {
        eyebrow: "ধাপ ৩ • মূল কার্যপদ্ধতি",
        heading: "নেফ্রন (Nephron) — বৃক্কের গঠনগত ও কার্যগত একক",
        subtitle:
          "গ্লোমেরুলার পরিশ্রাবণ ও নির্বাচিত পুনঃশোষণ লাইভ দেখুন — গ্লুকোজ, জল বা ইউরিয়া বেছে নিন অথবা ছবির যেকোনো অংশে ট্যাপ করুন",
        tapHint: "💡 টিপ: ছবির ওপর সরাসরি গ্লোমেরুলাস, PCT, হেনলির লুপ, DCT বা সংগ্রাহী নালীতে ট্যাপ করুন",
        subFilterTitle: "নেফ্রনের ভেতরে প্রতিটি উপাদান আলাদা করে দেখুন",
        subLabels: {
          all: "সবকটি",
          glucose: "গ্লুকোজ",
          water: "জল ও লবণ",
          urea: "ইউরিয়া",
        },
        subPills: {
          all: "ট্র্যাকিং: সব উপাদান",
          glucose: "গ্লুকোজ: PCT-তে ১০০% পুনঃশোষিত!",
          water: "জল ও লবণ: ~৯৯% পুনঃশোষিত!",
          urea: "ইউরিয়া: মূত্রের সাথে নিষ্কাশিত (শোষিত হয় না)",
        },
        stepsTitle: "মূত্র তৈরির ৩টি ধাপ",
        steps: [
          {
            btn: "১. গ্লোমেরুলার পরিশ্রাবণ",
            pill: "ধাপ ১: অতিপরিশ্রাবণ",
            role: "গ্লোমেরুলাস → বোম্যানস ক্যাপসুল (~১৮০ লি/দিন)",
            title: "১. গ্লোমেরুলার পরিশ্রাবণ (~১৮০ লিটার/দিন প্রাথমিক তরল)",
            summary:
              "চওড়া অ্যাফারেন্ট ধমনিকা দিয়ে রক্ত গ্লোমেরুলাসে ঢোকে ও সরু ইফারেন্ট ধমনিকা দিয়ে বেরোয়, ফলে উচ্চ চাপ তৈরি হয়। জল, গ্লুকোজ, অ্যামিনো অ্যাসিড, লবণ ও ইউরিয়া বোম্যানস ক্যাপসুলে ছেঁকে যায়, কিন্তু RBC ও বড় প্রোটিন রক্তেই থেকে যায়।",
            fact: "NCERT তথ্য: সুস্থ প্রাপ্তবয়স্ক মানুষের কিডনিতে দিনে প্রায় ১৮০ লিটার প্রাথমিক পরিশ্রুত তরল তৈরি হয়!",
          },
          {
            btn: "২. নির্বাচিত পুনঃশোষণ",
            pill: "ধাপ ২: নির্বাচিত পুনঃশোষণ",
            role: "কুণ্ডলীকৃত নালী → রক্তজালক",
            title: "২. নির্বাচিত পুনঃশোষণ (~180 L → ~18 L)",
            summary:
              "ইফারেন্ট ধমনিকাই পেরিটিউবুলার ক্যাপিলারি হয়ে পুরো নালীকে জড়িয়ে থাকে। এখানে ১০০% গ্লুকোজ ও অ্যামিনো অ্যাসিড (PCT-তে), লবণ ও ~৯৯% জল আবার রক্তে ফিরে যায়।",
            fact: "ওপরের 'গ্লুকোজ' বেছে 0.5× ধীর গতিতে দেখুন কীভাবে প্রতিটি সবুজ গ্লুকোজ কণা PCT থেকে রক্তে ফিরে যাচ্ছে!",
          },
          {
            btn: "৩. মূত্র সংগ্রহ ও নিয়ন্ত্রণ",
            pill: "ধাপ ৩: সংগ্রহ ও নিয়ন্ত্রণ",
            role: "সংগ্রাহী নালী → গবিনী → মূত্রাশয়",
            title: "৩. মূত্র সংগ্রহ ও পরিমাণ নিয়ন্ত্রণ (~১–২ লি/দিন)",
            summary:
              "DCT-তে সামান্য নালী ক্ষরণের পর অবশিষ্ট ইউরিয়াযুক্ত তরল মূত্র রূপে সংগ্রাহী নালী থেকে গবিনী পথে মূত্রাশয়ে জমা হয়।",
            fact: "NCERT-এর ২টি শর্ত: জল পুনঃশোষণ নির্ভর করে (১) দেহে কতটা বাড়তি জল আছে এবং (২) কতটা দ্রবীভূত বর্জ্য বের করতে হবে তার ওপর।",
          },
        ],
        zoneDetails: {
          glomerulus: {
            role: "নির্বাচিত অংশ • গ্লোমেরুলাস ও বোম্যানস ক্যাপসুল",
            title: "গ্লোমেরুলাস ও বোম্যানস ক্যাপসুল (উচ্চ-চাপ পরিশ্রাবণ)",
            summary: "চওড়া অ্যাফারেন্ট ও সরু ইফারেন্ট ধমনিকার পার্থক্যে উচ্চ চাপে জল, গ্লুকোজ, লবণ ও ইউরিয়া বোম্যানস ক্যাপসুলে ছেঁকে পড়ে (~১৮০ লি/দিন), কিন্তু RBC রক্তনালীর ভেতরেই থাকে।",
            fact: "গ্লোমেরুলাস থেকে বোম্যানস ক্যাপসুলে ঢোকা তীরচিহ্ন ও রক্তের লাল RBC স্পষ্ট দেখুন।",
          },
          pct: {
            role: "নির্বাচিত অংশ • নিকটবর্তী সংবর্ত নালিকা (PCT)",
            title: "PCT — প্রধান পুনঃশোষণ অঞ্চল (~180 L → ~65 L)",
            summary: "পেরিটিউবুলার ক্যাপিলারিতে ঘেরা এই অংশে ১০০% গ্লুকোজ ও অ্যামিনো অ্যাসিড এবং প্রচুর জল ও লবণ রক্তে ফিরে যায়।",
            fact: "সুস্থ মানুষের মূত্রে কখনো গ্লুকোজ থাকে না।",
          },
          loop: {
            role: "নির্বাচিত অংশ • হেনলির লুপ (Loop of Henle)",
            title: "হেনলির লুপ — জল ও লবণ সংরক্ষণ (~65 L → ~18 L)",
            summary: "U-আকৃতির এই লুপ মেডালার গভীরে গিয়ে বাড়তি জল ও দরকারি লবণ শুষে নিয়ে মূত্রকে ঘন করে।",
            fact: "কম জল পান করলে এই অংশ বেশি জল ধরে রেখে দেহকে জলশূন্যতা থেকে বাঁচায়।",
          },
          dct: {
            role: "নির্বাচিত অংশ • দূরবর্তী সংবর্ত নালিকা (DCT)",
            title: "DCT — সূক্ষ্ম ভারসাম্য ও নালী ক্ষরণ",
            summary: "জল ও লবণের চূড়ান্ত সমতা রক্ষা করে এবং রক্তের বাড়তি বর্জ্য আয়ন সরাসরি নালীতে ক্ষরণ করে।",
            fact: "রক্তের সঠিক pH (~৭.৪) বজায় রাখতে সাহায্য করে।",
          },
          collecting: {
            role: "নির্বাচিত অংশ • সংগ্রাহী নালী (Collecting Duct)",
            title: "সংগ্রাহী নালী — চূড়ান্ত মূত্র (~১–২ লি/দিন)",
            summary: "অনেক নেফ্রন থেকে মূত্র সংগ্রহ করে রেনাল পেলভিস ও গবিনীতে পাঠায়।",
            fact: "১৮০ লিটার প্রাথমিক তরল থেকে শেষে মাত্র ~১.৫ লিটার মূত্র বেরোয়।",
          },
        },
        notes: [
          {
            title: "১. নেফ্রনের গঠন — NCERT বিবরণ",
            html: `<p>প্রতিটি বৃক্কে লক্ষ লক্ষ সূক্ষ্ম ছাঁকনি একক থাকে যাদের <strong>নেফ্রন (Nephron)</strong> বলে:<br/>
            • <strong>বোম্যানস ক্যাপসুল ও গ্লোমেরুলাস:</strong> পেয়ালার মতো প্রান্ত যার ভেতরে উচ্চ-চাপযুক্ত রক্তজালকের গুচ্ছ থাকে।<br/>
            • <strong>কুণ্ডলীকৃত নালী (PCT → হেনলির লুপ → DCT):</strong> পেরিটিউবুলার রক্তজালকে ঘেরা দীর্ঘ নালী যা শেষে <strong>সংগ্রাহী নালীতে</strong> মেশে।</p>`,
          },
          {
            title: "২. ১৮০ লিটার → ১–২ লিটারের রহস্য",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>প্রাথমিক পরিশ্রুত তরল:</strong> ~১৮০ লিটার / দিন<br/><strong>পুনঃশোষিত:</strong> ~১৭৮.৫ লিটার (জল + ১০০% গ্লুকোজ + অ্যামিনো অ্যাসিড + লবণ)<br/><strong>চূড়ান্ত মূত্র:</strong> মাত্র ১–২ লিটার / দিন!</div>`,
          },
          {
            title: "৩. মূত্রের পরিমাণ নিয়ন্ত্রণকারী ২টি NCERT কারণ",
            html: `<p>১. <strong>দেহে কতটা অতিরিক্ত জল</strong> আছে।<br/>
            ২. <strong>কতটা দ্রবীভূত বর্জ্য</strong> (ইউরিয়া ও লবণ) নিষ্কাশন করতে হবে।</p>`,
          },
        ],
      },
      dialysisSec: {
        eyebrow: "ধাপ ৪ • NCERT 'আরও জানো'",
        heading: "কৃত্রিম বৃক্ক (হিমোডায়ালিসিস) ও অঙ্গদান",
        subtitle:
          "দেখুন কিডনি বিকল হলে অর্ধভেদ্য নালী ও ডায়ালাইসিং তরল কীভাবে রক্ত পরিষ্কার করে — এবং ডায়ালিসিসে কেন পুনঃশোষণ হয় না",
        flushBtn: "তাজা ডায়ালাইসিং তরল ছাড়ুন (ইউরিয়া ব্যাপন দ্রুত করুন)",
        donation: {
          tag: "NCERT বক্স • অঙ্গদান (Organ Donation)",
          title: "অঙ্গদান — নতুন জীবনের উপহার",
          summary:
            "অঙ্গদান একটি মহৎ কাজ যার মাধ্যমে অকেজো অঙ্গবিশিষ্ট রোগীকে সুস্থ অঙ্গ দান করা হয়। যেকোনো বয়স বা লিঙ্গের মানুষ (পরিবারের সম্মতিতে) অঙ্গদানের অঙ্গীকার করতে পারেন।",
          fact: "• জীবিত দাতা একটি কিডনি, যকৃত বা ফুসফুসের অংশ নিরাপদে দান করতে পারেন (একটি কিডনি নিয়েও মানুষ সুস্থভাবে বাঁচতে পারে)।<br/>• মৃত্যুর পর কর্নিয়া, হৃৎপিণ্ড, কিডনি, যকৃত, ফুসফুস ও অগ্ন্যাশয় একাধিক প্রাণ বাঁচাতে পারে।",
        },
        notes: [
          {
            title: "১. বৃক্ক বিকল (Kidney Failure) হওয়া বিপজ্জনক কেন?",
            html: `<p>সংক্রমণ, আঘাত বা বৃক্কে রক্তপ্রবাহ কমে গেলে কিডনির কাজ ব্যাহত হয়। ফলে দেহে বিষাক্ত নাইট্রোজেনঘটিত বর্জ্য জমতে থাকে, যা মৃত্যুর কারণও হতে পারে। তখন <strong>কৃত্রিম বৃক্ক (হিমোডায়ালিসিস)</strong> ব্যবহার করা হয়।</p>`,
          },
          {
            title: "২. হিমোডায়ালিসিস কীভাবে কাজ করে?",
            html: `<p>১. রোগীর ধমনী থেকে <strong>ব্লাড পাম্পের</strong> মাধ্যমে রক্ত টেনে ট্যাংকে ঝোলানো বহু <strong>অর্ধভেদ্য সেলোফেন নালীর</strong> ভেতর দিয়ে পাঠানো হয়।<br/>
            ২. ট্যাংকে বিপরীতমুখী <strong>ডায়ালাইসিং তরলের</strong> অভিস্রবণ চাপ রক্তের সমান, কিন্তু এতে <strong>কোনো ইউরিয়া থাকে না</strong>।<br/>
            ৩. ব্যাপনে ক্ষুদ্র ইউরিয়া বাইরের তরল চ্যানেলে বেরিয়ে যায় আর বড় RBC নালীর ভেতরেই থাকে; <strong>এয়ার ট্র্যাপ</strong> পেরিয়ে পরিষ্কার রক্ত শিরায় ফিরে যায়।</p>`,
          },
          {
            title: "৩. গুরুত্বপূর্ণ NCERT পার্থক্য: প্রাকৃতিক বৃক্ক বনাম ডায়ালিসিস",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>প্রাকৃতিক বৃক্ক:</strong> পরিশ্রাবণ ও <strong>নির্বাচিত পুনঃশোষণ</strong>—উভয়ই করে।<br/><strong>কৃত্রিম বৃক্ক (ডায়ালিসিস):</strong> ব্যাপনের মাধ্যমে বর্জ্য দূর করে, কিন্তু এতে <strong>কোনো পুনঃশোষণ (Reabsorption) হয় না!</strong></div>`,
          },
        ],
      },
      vaultSec: {
        eyebrow: "ধাপ ৫ • NCERT পরীক্ষার ভাণ্ডার",
        heading: "অ্যালভিওলাই বনাম নেফ্রন, NCERT প্রশ্নোত্তর ও কুইজ",
        subtitle: "দ্রুত রিভিশনের জন্য প্রতিটি গুরুত্বপূর্ণ NCERT তুলনা ও অনুশীলনী প্রশ্ন আলাদাভাবে",
        compHeading: "ফুসফুসের অ্যালভিওলাই ও বৃক্কের নেফ্রনের তুলনা — NCERT অনুশীলনী",
        compHeaders: ["বৈশিষ্ট্য", "অ্যালভিওলাই (ফুসফুস)", "নেফ্রন (বৃক্ক / কিডনি)"],
        compRows: [
          ["মূল একক", "শ্বসন তন্ত্র (ফুসফুস)", "রেচন তন্ত্র (বৃক্ক)"],
          [
            "গঠন",
            "এক-কোষ পাতলা প্রাচীরযুক্ত বেলুনের মতো বায়ুথলি যা ঘন রক্তজালকে ঘেরা।",
            "বোম্যানস ক্যাপসুল, গ্লোমেরুলাস, কুণ্ডলীকৃত নালী ও সংগ্রাহী নালী নিয়ে গঠিত সূক্ষ্ম নালী।",
          ],
          [
            "প্রধান কাজ",
            "শ্বাসবায়ুর বিনিময়: রক্তে O₂ গ্রহণ ও রক্ত থেকে CO₂ ত্যাগ।",
            "রক্ত থেকে তরল নাইট্রোজেনঘটিত বর্জ্য (ইউরিয়া) ও বাড়তি জল-লবণ মূত্র রূপে নিষ্কাশন।",
          ],
          ["কার্যপদ্ধতি", "সরল ব্যাপন (Diffusion)", "অতিপরিশ্রাবণ + নির্বাচিত পুনঃশোষণ"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. নেফ্রনের গঠন ও কার্যপদ্ধতি বর্ণনা করো। (NCERT)",
            a: "গঠন: প্রতিটি নেফ্রনে পেয়ালার মতো বোম্যানস ক্যাপসুল (ভেতরে গ্লোমেরুলাস), দীর্ঘ কুণ্ডলীকৃত নালী ও সংগ্রাহী নালী থাকে। কাজ: (১) গ্লোমেরুলাসে রক্ত ছেঁকে বোম্যানস ক্যাপসুলে আসে (~১৮০ লি/দিন)। (২) নালীতে গ্লুকোজ, অ্যামিনো অ্যাসিড, লবণ ও প্রচুর জল পুনঃশোষিত হয়। (৩) বাকি ইউরিয়াযুক্ত মূত্র সংগ্রাহী নালী হয়ে গবিনীতে যায়।",
          },
          {
            q: "২. উৎপন্ন মূত্রের পরিমাণ কীভাবে নিয়ন্ত্রিত হয়? (NCERT)",
            a: "নেফ্রন নালীতে কতটা জল পুনঃশোষিত হবে তা দুটি বিষয়ের ওপর নির্ভর করে: (১) দেহে কতটা বাড়তি জল আছে, এবং (২) কতটা দ্রবীভূত বর্জ্য নিষ্কাশন করতে হবে।",
          },
          {
            q: "৩. আমরা সাধারণত প্রস্রাবের বেগ নিয়ন্ত্রণ করতে পারি কেন?",
            a: "মূত্রাশয় একটি পেশীবহুল থলি যা স্নায়বিক নিয়ন্ত্রণে (Nervous Control) কাজ করে, তাই আমরা উপযুক্ত সময় পর্যন্ত মূত্রত্যাগের বেগ ধরে রাখতে পারি।",
          },
          {
            q: "৪. কৃত্রিম বৃক্ক (হিমোডায়ালিসিস) প্রাকৃতিক বৃক্ক থেকে কীভাবে আলাদা?",
            a: "প্রাকৃতিক বৃক্কে দরকারি পদার্থের নির্বাচিত পুনঃশোষণ ঘটে, কিন্তু হিমোডায়ালিসিসে কোনো পুনঃশোষণ (Reabsorption) ঘটে না।",
          },
          {
            q: "৫. রেচন (Excretion) ও বহিষ্করণ (Egestion)-এর পার্থক্য কী?",
            a: "রেচন হলো কোষের ভেতরে উৎপন্ন বিপাকীয় বর্জ্য (ইউরিয়া, CO₂) দূর করা; বহিষ্করণ হলো হজম না হওয়া কঠিন খাদ্য পায়ুপথে বের করে দেওয়া।",
          },
        ],
        quiz: {
          title: "সম্পূর্ণ NCERT অধ্যায় কুইজ (৮টি প্রশ্ন)",
          correctMsg: "একদম সঠিক! ধারণাটি পরিষ্কার।",
          wrongMsg: "সঠিক নয় — নিচের ব্যাখ্যাটি দেখুন।",
          nextBtn: "পরবর্তী প্রশ্ন",
          restartBtn: "আবার শুরু করুন",
          scoreLabel: "স্কোর",
          questions: [
            {
              q: "মানবদেহে বৃক্ক (কিডনি) কোন তন্ত্রের অংশ? (NCERT অনুশীলনী)",
              options: ["পুষ্টি", "শ্বসন", "রেচন", "সংবহন"],
              answer: 2,
              explain: "বৃক্ক রেচন তন্ত্রের প্রধান অঙ্গ যা রক্ত থেকে ইউরিয়া ছেঁকে বের করে।",
            },
            {
              q: "মানব বৃক্কের গঠনগত ও কার্যগত ছাঁকনি একক কোনটি?",
              options: ["নিউরন", "নেফ্রন (Nephron)", "অ্যালভিওলাই", "ভিলাই"],
              answer: 1,
              explain: "প্রতিটি বৃক্কে লক্ষ লক্ষ নেফ্রন রক্ত পরিশোধন করে।",
            },
            {
              q: "সুস্থ প্রাপ্তবয়স্কে দিনে কতটা প্রাথমিক পরিশ্রুত তরল তৈরি হয় এবং কতটা মূত্র বের হয়?",
              options: ["১৮ লি → ১০ লি", "১৮০ লিটার পরিশ্রুত → ১ থেকে ২ লিটার মূত্র", "৫ লি → ৫ লি", "৫০ লি → ২০ লি"],
              answer: 1,
              explain: "~১৮০ লিটার তরলের ~৯৯% পুনঃশোষিত হয়ে মাত্র ১–২ লিটার মূত্র নির্গত হয়।",
            },
            {
              q: "নেফ্রন নালীতে কোন উপাদানগুলোর নির্বাচিত পুনঃশোষণ হয়?",
              options: ["শুধু ইউরিয়া", "গ্লুকোজ, অ্যামিনো অ্যাসিড, লবণ ও প্রচুর জল", "RBC ও অণুচক্রিকা", "CO₂ ও পিত্ত"],
              answer: 1,
              explain: "NCERT অনুযায়ী গ্লুকোজ, অ্যামিনো অ্যাসিড, লবণ ও প্রচুর জল পুনঃশোষিত হয়।",
            },
            {
              q: "আমরা সাধারণত প্রস্রাবের বেগ নিয়ন্ত্রণ করতে পারি কেন?",
              options: ["কিডনির কপাটিকায়", "মূত্রাশয় পেশীবহুল ও স্নায়বিক নিয়ন্ত্রণে থাকায়", "গবিনী বন্ধ হয়ে যাওয়ায়", "মূত্র জমে যাওয়ায়"],
              answer: 1,
              explain: "মূত্রাশয় স্নায়ুতন্ত্রের নিয়ন্ত্রণে থাকায় আমরা বেগ নিয়ন্ত্রণ করতে পারি।",
            },
            {
              q: "প্রাকৃতিক বৃক্ক ও কৃত্রিম বৃক্ক (হিমোডায়ালিসিস)-এর মূল পার্থক্য কী?",
              options: ["ডায়ালিসিসে অক্সিজেন চলে", "হিমোডায়ালিসিসে কোনো পুনঃশোষণ (Reabsorption) হয় না", "ডায়ালিসিস ইউরিয়া যোগ করে", "কিডনি ইউরিয়া ছাঁকে না"],
              answer: 1,
              explain: "ডায়ালিসিসে শুধু ব্যাপনে বর্জ্য বের হয়; কোনো পুনঃশোষণ ঘটে না।",
            },
            {
              q: "হিমোডায়ালিসিস ট্যাংকের ডায়ালাইসিং তরলের বৈশিষ্ট্য কী?",
              options: ["বেশি ইউরিয়াযুক্ত জল", "রক্তের সমান অভিস্রবণ চাপ, কিন্তু নাইট্রোজেনঘটিত বর্জ্যবিহীন", "তীব্র অ্যাসিড", "শুধু গ্লুকোজ"],
              answer: 1,
              explain: "সমান অভিস্রবণ চাপ ও শূন্য ইউরিয়া থাকায় কেবল বিষাক্ত ইউরিয়া ব্যাপনে বেরিয়ে যায়।",
            },
            {
              q: "মূত্র তৈরি থেকে নির্গমন পর্যন্ত সঠিক পথ কোনটি?",
              options: [
                "বৃক্ক → মূত্রনালী → মূত্রাশয় → গবিনী",
                "বৃক্ক → গবিনী → মূত্রাশয় → মূত্রনালী",
                "মূত্রাশয় → বৃক্ক → গবিনী → মূত্রনালী",
                "গবিনী → বৃক্ক → মূত্রনালী → মূত্রাশয়",
              ],
              answer: 1,
              explain: "বৃক্কে মূত্র তৈরি হয়ে গবিনী দিয়ে মূত্রাশয়ে জমা হয় এবং মূত্রনালী দিয়ে বের হয়।",
            },
          ],
        },
      },
    },
  };

  // Well-spaced Hotspot Pins
  const TRACT_PINS = [
    { id: "kidneys", x: 22.0, y: 27.5, tone: "arterial" },
    { id: "renalVessels", x: 50.0, y: 17.5, tone: "venous" },
    { id: "ureters", x: 69.0, y: 49.0, tone: "electric" },
    { id: "bladder", x: 50.0, y: 71.0, tone: "electric" },
    { id: "urethra", x: 50.0, y: 83.5, tone: "venous" },
  ];

  const KIDNEY_PINS = [
    { id: "cortex", x: 24.0, y: 22.0, tone: "arterial" },
    { id: "medulla", x: 33.0, y: 47.0, tone: "electric" },
    { id: "pelvis", x: 51.0, y: 50.0, tone: "venous" },
    { id: "vessels", x: 78.0, y: 38.0, tone: "arterial" },
  ];

  const ui = {
    view: "tract", // "tract" | "kidney"
    paused: false,
    showPins: true,
    hydration: 60,
    bladderFill: 0.42,
    selectedTractHotspot: "kidneys",
    selectedKidneyHotspot: "cortex",

    // Section 3: Nephron
    nephronPaused: false,
    nephronSlow: false,
    nephronStep: 0, // 0, 1, 2
    nephronSub: "all", // "all" | "glucose" | "water" | "urea"
    nephronZone: null, // null | "glomerulus" | "pct" | "loop" | "dct" | "collecting"

    // Section 4: Dialysis
    dialysisPaused: false,
    dialysisBoost: 0,

    // Section 5: Q&A + Quiz
    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getUD() {
    const lang = BL.getState().lang;
    return URI_DICT[lang] || URI_DICT.en;
  }

  // =========================================================
  // MATH & DRAWING HELPERS (BUG-FREE INDIVIDUAL PATHS!)
  // =========================================================
  function drawDot(ctx, x, y, r, fill, stroke, strokeW) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = strokeW || 1;
      ctx.stroke();
    }
  }

  function cubicPt(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    return [
      mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0],
      mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1],
    ];
  }

  // Build dense lookup table along a chain of cubic Bézier segments so particles move at uniform speed 100% INSIDE tubes
  function buildCubicLUT(segments, stepsPerSeg) {
    const pts = [];
    const n = stepsPerSeg || 24;
    segments.forEach((seg, sIdx) => {
      const start = sIdx === 0 ? 0 : 1;
      for (let i = start; i <= n; i++) {
        pts.push(cubicPt(seg[0], seg[1], seg[2], seg[3], i / n));
      }
    });
    const dists = [0];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      dists.push(total);
    }
    return { pts, dists, total };
  }

  function sampleLUT(lut, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const target = clamped * lut.total;
    const d = lut.dists;
    let lo = 0;
    let hi = d.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (d[mid] <= target) lo = mid;
      else hi = mid;
    }
    const span = d[hi] - d[lo] || 1;
    const frac = (target - d[lo]) / span;
    return [
      lut.pts[lo][0] + (lut.pts[hi][0] - lut.pts[lo][0]) * frac,
      lut.pts[lo][1] + (lut.pts[hi][1] - lut.pts[lo][1]) * frac,
    ];
  }

  function strokeCubicChain(ctx, segments) {
    if (!segments.length) return;
    ctx.beginPath();
    ctx.moveTo(segments[0][0][0], segments[0][0][1]);
    segments.forEach((s) => {
      ctx.bezierCurveTo(s[1][0], s[1][1], s[2][0], s[2][1], s[3][0], s[3][1]);
    });
    ctx.stroke();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, headSize) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hs = headSize || 5.5;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hs * Math.cos(ang - 0.5), y2 - hs * Math.sin(ang - 0.5));
    ctx.lineTo(x2 - hs * Math.cos(ang + 0.5), y2 - hs * Math.sin(ang + 0.5));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPillTag(ctx, x, y, text, color, isLight, fontSize) {
    ctx.save();
    ctx.font = `700 ${fontSize || 8.5}px 'Plus Jakarta Sans', sans-serif`;
    const w = ctx.measureText(text).width + 12;
    const h = (fontSize || 8.5) + 7;
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(8,16,30,0.86)";
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }

  function getUrineColor(hyd) {
    if (hyd < 35) return "#d97706";
    if (hyd < 75) return "#eab308";
    return "#fef08a";
  }

  // =========================================================
  // RENDER ALL 5 STRUCTURED NCERT SECTIONS
  // =========================================================
  function renderGuide() {
    const ud = getUD();
    const cardsEl = document.getElementById("guide-cards");
    if (!cardsEl) return;
    cardsEl.innerHTML = "";
    ud.guide.cards.forEach((c) => {
      const div = document.createElement("div");
      div.className = "guide-card glass-panel";
      div.innerHTML = `
        <span class="micro-label" style="color:var(--accent)">${c.tag}</span>
        <h3>${c.title}</h3>
        <p>${c.body}</p>
      `;
      cardsEl.appendChild(div);
    });
  }

  function renderUriPins() {
    const layer = document.getElementById("uri-pins-layer");
    if (!layer) return;
    const ud = getUD();
    const isTract = ui.view === "tract";
    const pins = isTract ? TRACT_PINS : KIDNEY_PINS;
    const dictMap = isTract ? ud.organsSec.tractHotspots : ud.organsSec.kidneyHotspots;
    const selId = isTract ? ui.selectedTractHotspot : ui.selectedKidneyHotspot;

    layer.classList.toggle("hidden", !ui.showPins);
    layer.innerHTML = "";

    pins.forEach((pin) => {
      const data = dictMap[pin.id];
      if (!data) return;
      const isSel = selId === pin.id;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `hotspot-pin${isSel ? " selected" : ""}`;
      btn.style.left = `${pin.x}%`;
      btn.style.top = `${pin.y}%`;
      btn.setAttribute("aria-label", BL.term(data));

      btn.innerHTML = `
        <span class="pin-dot pin-${pin.tone}"></span>
        <span class="pin-label">${data.name}</span>
      `;

      btn.addEventListener("click", () => {
        if (isTract) ui.selectedTractHotspot = pin.id;
        else ui.selectedKidneyHotspot = pin.id;
        syncUriUI();
      });

      layer.appendChild(btn);
    });
  }

  function renderOrgansReader() {
    const el = document.getElementById("uri-organs-reader");
    if (!el) return;
    const ud = getUD();
    const isTract = ui.view === "tract";
    const dictMap = isTract ? ud.organsSec.tractHotspots : ud.organsSec.kidneyHotspots;
    const selId = isTract ? ui.selectedTractHotspot : ui.selectedKidneyHotspot;

    el.innerHTML = `
      <h3 class="detail-title" style="margin-top:0">${ud.organsSec.readerHeading}</h3>
      <p class="heart-subtitle">${ud.organsSec.readerHint}</p>
    `;

    const pillsWrap = document.createElement("div");
    pillsWrap.className = "part-pills";
    Object.keys(dictMap).forEach((id) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `part-pill${selId === id ? " active" : ""}`;
      btn.textContent = dictMap[id].name;
      btn.addEventListener("click", () => {
        if (isTract) ui.selectedTractHotspot = id;
        else ui.selectedKidneyHotspot = id;
        syncUriUI();
      });
      pillsWrap.appendChild(btn);
    });
    el.appendChild(pillsWrap);

    const cur = dictMap[selId] || Object.values(dictMap)[0];
    const focusBox = document.createElement("div");
    focusBox.className = "detail-box";
    focusBox.style.marginBottom = "16px";
    focusBox.innerHTML = `
      <span class="detail-type">${cur.role}</span>
      <h4 class="detail-title">${BL.term(cur)}</h4>
      <p class="detail-summary">${cur.summary}</p>
      <div class="detail-fact">💡 ${cur.keyFact}</div>
    `;
    el.appendChild(focusBox);

    Object.keys(dictMap).forEach((id) => {
      if (id === selId) return;
      const item = dictMap[id];
      const sec = document.createElement("div");
      sec.className = "chapter-sec";
      sec.innerHTML = `
        <h3>${BL.term(item)} <span class="micro-label" style="margin-left:6px;color:var(--accent)">• ${item.role}</span></h3>
        <p style="margin-top:5px;font-size:13.5px;line-height:1.65">${item.summary}</p>
      `;
      el.appendChild(sec);
    });
  }

  function renderNephronSection() {
    const ud = getUD();
    const step = ud.nephronSec.steps[ui.nephronStep] || ud.nephronSec.steps[0];
    const zoneData = ui.nephronZone && ud.nephronSec.zoneDetails[ui.nephronZone];

    const tapHint = document.getElementById("lbl-nephron-tap-hint");
    if (tapHint) tapHint.textContent = ud.nephronSec.tapHint;

    const spdBtn = document.getElementById("btn-nephron-speed");
    const spdLbl = document.getElementById("lbl-nephron-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.nephronSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.nephronSlow));
    }
    if (spdLbl) spdLbl.textContent = ui.nephronSlow ? ud.toggles.slowOn : ud.toggles.slowOff;

    const subTitle = document.getElementById("lbl-sub-filter-title");
    if (subTitle) subTitle.textContent = ud.nephronSec.subFilterTitle;
    const subPill = document.getElementById("sub-filter-pill");
    if (subPill) subPill.textContent = ud.nephronSec.subPills[ui.nephronSub];

    ["all", "glucose", "water", "urea"].forEach((k) => {
      const lbl = document.getElementById(`lbl-nsub-${k}`);
      if (lbl) lbl.textContent = ud.nephronSec.subLabels[k];
      const btn = document.getElementById(`btn-nsub-${k}`);
      if (btn) btn.classList.toggle("active", ui.nephronSub === k);
    });

    const pill = document.getElementById("nephron-step-pill");
    if (pill) pill.textContent = step.pill;

    ud.nephronSec.steps.forEach((s, idx) => {
      const b = document.getElementById(`btn-nstep-${idx}`);
      if (b) {
        b.textContent = s.btn;
        b.classList.toggle("active", idx === ui.nephronStep);
      }
    });

    const activeCard = document.getElementById("nephron-active-card");
    const cardData = zoneData || step;
    if (activeCard) {
      activeCard.innerHTML = `
        <span class="detail-type">${cardData.role}</span>
        <h3 class="detail-title">${cardData.title}</h3>
        <p class="detail-summary">${cardData.summary}</p>
        <div class="detail-fact">📌 ${cardData.fact}</div>
      `;
    }

    const notesEl = document.getElementById("nephron-notes-body");
    if (notesEl) {
      notesEl.innerHTML = "";
      ud.nephronSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        notesEl.appendChild(div);
      });
    }
  }

  function renderDialysisSection() {
    const ud = getUD();
    const donBox = document.getElementById("organ-donation-box");
    if (donBox) {
      const d = ud.dialysisSec.donation;
      donBox.innerHTML = `
        <span class="detail-type">${d.tag}</span>
        <h3 class="detail-title">${d.title}</h3>
        <p class="detail-summary">${d.summary}</p>
        <div class="detail-fact">${d.fact}</div>
      `;
    }

    const notesEl = document.getElementById("dialysis-notes-body");
    if (notesEl) {
      notesEl.innerHTML = "";
      ud.dialysisSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        notesEl.appendChild(div);
      });
    }
  }

  function renderVaultSection() {
    const ud = getUD();

    const tblWrap = document.getElementById("alveoli-nephron-table");
    if (tblWrap) {
      const h = ud.vaultSec.compHeaders;
      const rowsHtml = ud.vaultSec.compRows
        .map(
          (r) =>
            `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`
        )
        .join("");
      tblWrap.innerHTML = `
        <table class="ncert-table">
          <thead><tr><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
    }

    const qaList = document.getElementById("ncert-qa-list");
    if (qaList) {
      qaList.innerHTML = "";
      ud.vaultSec.qas.forEach((item, idx) => {
        const isOpen = ui.openQA === idx;
        const card = document.createElement("div");
        card.className = "qa-card";
        card.innerHTML = `
          <button type="button" class="qa-q-btn" aria-expanded="${isOpen}">
            <span>${item.q}</span>
            <span aria-hidden="true">${isOpen ? "▾" : "▸"}</span>
          </button>
          ${isOpen ? `<div class="qa-ans">${item.a}</div>` : ""}
        `;
        card.querySelector(".qa-q-btn").addEventListener("click", () => {
          ui.openQA = isOpen ? -1 : idx;
          renderVaultSection();
        });
        qaList.appendChild(card);
      });
    }

    const qBoxEl = document.getElementById("uri-quiz-box");
    if (!qBoxEl) return;
    const quizObj = ud.vaultSec.quiz;
    const qs = quizObj.questions;
    qBoxEl.innerHTML = "";

    const topBar = document.createElement("div");
    topBar.className = "control-head";
    topBar.innerHTML = `
      <h3 class="detail-title" style="margin-top:0">${quizObj.title}</h3>
      <span class="accent-pill">${quizObj.scoreLabel}: ${ui.quizScore}/${qs.length}</span>
    `;
    qBoxEl.appendChild(topBar);

    if (ui.quizDone) {
      const doneBox = document.createElement("div");
      doneBox.className = "detail-box";
      doneBox.style.textAlign = "center";
      doneBox.style.marginTop = "14px";
      doneBox.innerHTML = `
        <p class="detail-title">${ui.quizScore} / ${qs.length}</p>
        <button id="btn-uri-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-uri-quiz-restart");
      if (rst) {
        rst.addEventListener("click", () => {
          ui.quizQ = 0;
          ui.quizOpt = null;
          ui.quizScore = 0;
          ui.quizDone = false;
          renderVaultSection();
        });
      }
      return;
    }

    const cur = qs[ui.quizQ];
    const qBlock = document.createElement("div");
    qBlock.className = "chapter-sec";
    qBlock.innerHTML = `
      <span class="micro-label">Q${ui.quizQ + 1} / ${qs.length}</span>
      <p style="font-weight:700;color:var(--text);margin-top:4px">${cur.q}</p>
    `;
    qBoxEl.appendChild(qBlock);

    cur.options.forEach((opt, idx) => {
      const optBtn = document.createElement("button");
      optBtn.type = "button";
      optBtn.className = "quiz-option";
      if (ui.quizOpt !== null) {
        if (idx === cur.answer) optBtn.classList.add("correct");
        else if (idx === ui.quizOpt) optBtn.classList.add("wrong");
        optBtn.disabled = true;
      }
      optBtn.textContent = opt;
      optBtn.addEventListener("click", () => {
        if (ui.quizOpt !== null) return;
        ui.quizOpt = idx;
        if (idx === cur.answer) ui.quizScore += 1;
        renderVaultSection();
      });
      qBoxEl.appendChild(optBtn);
    });

    if (ui.quizOpt !== null) {
      const fb = document.createElement("div");
      fb.className = "detail-fact";
      const ok = ui.quizOpt === cur.answer;
      fb.innerHTML = `
        <strong style="color:${ok ? "#56c99b" : "var(--arterial)"}">${ok ? quizObj.correctMsg : quizObj.wrongMsg}</strong>
        <p style="margin-top:4px">${cur.explain}</p>
        <button id="btn-uri-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-uri-quiz-next");
      if (nxt) {
        nxt.addEventListener("click", () => {
          if (ui.quizQ + 1 < qs.length) {
            ui.quizQ += 1;
            ui.quizOpt = null;
          } else {
            ui.quizDone = true;
          }
          renderVaultSection();
        });
      }
    }
  }

  function syncFullscreenLabels() {
    const ud = getUD();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? ud.toggles.fsExit : ud.toggles.fsEnter;
    });
  }

  function syncUriUI() {
    const ud = getUD();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("uri-chapter-badge", ud.chapterBadge);
    setText("uri-title", ud.title);
    setText("uri-subtitle", ud.subtitle);

    setText("jmp-guide", ud.jump.guide);
    setText("jmp-organs", ud.jump.organs);
    setText("jmp-nephron", ud.jump.nephron);
    setText("jmp-dialysis", ud.jump.dialysis);
    setText("jmp-vault", ud.jump.vault);

    setText("guide-eyebrow", ud.guide.eyebrow);
    setText("guide-heading", ud.guide.heading);
    setText("guide-intro", ud.guide.intro);

    setText("organs-eyebrow", ud.organsSec.eyebrow);
    setText("organs-heading", ud.organsSec.heading);
    setText("organs-subtitle", ud.organsSec.subtitle);
    setText("lbl-view-tract", ud.organsSec.views.tract);
    setText("lbl-view-kidney", ud.organsSec.views.kidney);
    setText("lbl-uri-pins", ud.toggles.pins);
    setText("lbl-m-daily", ud.organsSec.metrics.daily);
    setText("lbl-m-urine", ud.organsSec.metrics.urine);
    setText("lbl-m-adh", ud.organsSec.metrics.adh);
    setText("lbl-m-color", ud.organsSec.metrics.color);
    setText("lbl-hyd-control", ud.organsSec.hydControl);
    setText("preset-dehyd", ud.organsSec.presets.dehyd);
    setText("preset-opt", ud.organsSec.presets.opt);
    setText("preset-high", ud.organsSec.presets.high);
    setText("btn-empty-bladder", ud.organsSec.presets.empty);

    const h = ui.hydration;
    const urineL = (0.6 + (h / 100) * 2.1).toFixed(1);
    const reabsPct = (100 - (Number(urineL) / 180) * 100).toFixed(1);
    const uState =
      h < 35
        ? ud.organsSec.urineStates.dark
        : h < 75
        ? ud.organsSec.urineStates.pale
        : ud.organsSec.urineStates.clear;
    const hLbl =
      h < 35
        ? ud.organsSec.hydLabels.low
        : h < 75
        ? ud.organsSec.hydLabels.normal
        : ud.organsSec.hydLabels.high;

    setText("metric-urine", urineL);
    setText("metric-adh", `${reabsPct}%`);
    setText("metric-ucolor", uState);
    setText("hyd-pill", `${hLbl} • ${h}%`);

    const slider = document.getElementById("hyd-slider");
    if (slider && document.activeElement !== slider) slider.value = String(h);

    setText("nephron-eyebrow", ud.nephronSec.eyebrow);
    setText("nephron-heading", ud.nephronSec.heading);
    setText("nephron-subtitle", ud.nephronSec.subtitle);
    setText("lbl-nephron-steps-title", ud.nephronSec.stepsTitle);

    setText("dialysis-eyebrow", ud.dialysisSec.eyebrow);
    setText("dialysis-heading", ud.dialysisSec.heading);
    setText("dialysis-subtitle", ud.dialysisSec.subtitle);
    setText("lbl-flush-dialysis", ud.dialysisSec.flushBtn);

    setText("vault-eyebrow", ud.vaultSec.eyebrow);
    setText("vault-heading", ud.vaultSec.heading);
    setText("vault-subtitle", ud.vaultSec.subtitle);
    setText("comp-heading", ud.vaultSec.compHeading);
    setText("qa-heading", ud.vaultSec.qaHeading);

    const btnTract = document.getElementById("btn-view-tract");
    const btnKidney = document.getElementById("btn-view-kidney");
    if (btnTract) {
      btnTract.classList.toggle("active-accent", ui.view === "tract");
      btnTract.setAttribute("aria-pressed", String(ui.view === "tract"));
    }
    if (btnKidney) {
      btnKidney.classList.toggle("active-accent", ui.view === "kidney");
      btnKidney.setAttribute("aria-pressed", String(ui.view === "kidney"));
    }

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${ud.toggles.play}</span>`
          : `⏸ <span>${ud.toggles.pause}</span>`;
      }
    };
    syncPause("btn-uri-pause", ui.paused);
    syncPause("btn-nephron-pause", ui.nephronPaused);
    syncPause("btn-dialysis-pause", ui.dialysisPaused);

    const pinsBtn = document.getElementById("btn-uri-pins");
    if (pinsBtn) {
      pinsBtn.classList.toggle("active-accent", ui.showPins);
      pinsBtn.setAttribute("aria-pressed", String(ui.showPins));
    }

    document.querySelectorAll("[data-hyd]").forEach((b) => {
      b.classList.toggle("active", Math.abs(Number(b.getAttribute("data-hyd")) - h) < 12);
    });

    syncFullscreenLabels();
    renderGuide();
    renderUriPins();
    renderOrgansReader();
    renderNephronSection();
    renderDialysisSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: BUG-FREE URINARY TRACT & KIDNEY CROSS-SECTION
  // =========================================================
  function startUriCanvas() {
    const canvas = document.getElementById("uri-canvas");
    const box = document.getElementById("uri-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 420;
    let height = 440;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(272, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // Exact smooth Bézier centerline for Kidney Cross-Section Pelvis -> Ureter
    const KIDNEY_URETER_SEG = [
      [[204, 206], [234, 212], [252, 236], [264, 358]],
    ];
    const KIDNEY_URETER_LUT = buildCubicLUT(KIDNEY_URETER_SEG, 32);

    let lastTime = performance.now();
    let elapsed = 0;

    function drawTractView(ctx, isLight, cv) {
      const sel = ui.selectedTractHotspot;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#2b7eb3" : "#68b8e6";
      const gold = isLight ? "#b58428" : "#fbbf24";
      const urineCol = getUrineColor(ui.hydration);
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const vHighlight = sel === "renalVessels";

      // 1. Inferior Vena Cava (Blue, x=198) + Iliac Veins
      if (vHighlight) {
        ctx.strokeStyle = "rgba(251,191,36,0.45)";
        ctx.lineWidth = 15;
        ctx.beginPath();
        ctx.moveTo(198, 36);
        ctx.lineTo(198, 232);
        ctx.moveTo(222, 36);
        ctx.lineTo(222, 224);
        ctx.stroke();
      }

      ctx.strokeStyle = cyan;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(198, 36);
      ctx.lineTo(198, 232);
      ctx.moveTo(198, 232);
      ctx.quadraticCurveTo(188, 258, 152, 286);
      ctx.moveTo(198, 232);
      ctx.quadraticCurveTo(212, 258, 246, 286);
      ctx.stroke();

      // Abdominal Aorta (Red, x=222) + Iliac Arteries
      ctx.strokeStyle = rose;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(222, 36);
      ctx.lineTo(222, 224);
      ctx.moveTo(222, 224);
      ctx.quadraticCurveTo(208, 252, 168, 286);
      ctx.moveTo(222, 224);
      ctx.quadraticCurveTo(234, 252, 268, 286);
      ctx.stroke();

      // Renal Arteries (Aorta -> Both Kidney Hilums)
      ctx.strokeStyle = rose;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(222, 134);
      ctx.lineTo(146, 134);
      ctx.moveTo(222, 122);
      ctx.lineTo(274, 122);
      ctx.stroke();

      // Renal Veins (Both Kidney Hilums -> Vena Cava)
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(198, 144);
      ctx.lineTo(146, 144);
      ctx.moveTo(198, 132);
      ctx.lineTo(274, 132);
      ctx.stroke();

      // BUG-FREE Animated Blood Flow (EVERY dot uses its own beginPath() via drawDot!)
      for (let i = 0; i < 4; i++) {
        const t = (elapsed * 0.5 + i * 0.25) % 1;
        // Aorta downward
        drawDot(ctx, 222, 42 + t * 176, 2.5, "#fda4af");
        // Urea-loaded arterial blood entering kidneys
        drawDot(ctx, 222 - t * 74, 134, 2.5, gold);
        drawDot(ctx, 222 + t * 50, 122, 2.5, gold);
        // Clean urea-free venous blood returning to Vena Cava & moving upward
        drawDot(ctx, 148 + t * 50, 144, 2.4, "#bae6fd");
        drawDot(ctx, 272 - t * 74, 132, 2.4, "#bae6fd");
        drawDot(ctx, 198, 224 - t * 182, 2.5, "#bae6fd");
      }

      // 2. Smooth Bézier Ureters (Seamless from Kidney Hilum -> Bladder Base)
      const uLeftPts = [[148, 152], [148, 214], [176, 266], [192, 304]];
      const uRightPts = [[272, 140], [272, 208], [244, 264], [228, 304]];

      ctx.strokeStyle = sel === "ureters" ? gold : urineCol;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(uLeftPts[0][0], uLeftPts[0][1]);
      ctx.bezierCurveTo(uLeftPts[1][0], uLeftPts[1][1], uLeftPts[2][0], uLeftPts[2][1], uLeftPts[3][0], uLeftPts[3][1]);
      ctx.moveTo(uRightPts[0][0], uRightPts[0][1]);
      ctx.bezierCurveTo(uRightPts[1][0], uRightPts[1][1], uRightPts[2][0], uRightPts[2][1], uRightPts[3][0], uRightPts[3][1]);
      ctx.stroke();

      // Animated Urine Droplets Flowing Down Both Ureters (Individual beginPath!)
      const flowSpeed = 0.28 + (ui.hydration / 100) * 0.45;
      for (let i = 0; i < 4; i++) {
        const t = (elapsed * flowSpeed + i * 0.25) % 1;
        const [lx, ly] = cubicPt(uLeftPts[0], uLeftPts[1], uLeftPts[2], uLeftPts[3], t);
        const [rx, ry] = cubicPt(uRightPts[0], uRightPts[1], uRightPts[2], uRightPts[3], t);
        drawDot(ctx, lx, ly, 2.8, "#ffffff");
        drawDot(ctx, rx, ry, 2.8, "#ffffff");
      }

      // 3. Detailed Bean-Shaped Kidneys
      const drawDetailedKidney = (cx, cy, flip) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(flip, 1);

        const grad = ctx.createRadialGradient(-8, -6, 4, 0, 0, 46);
        grad.addColorStop(0, isLight ? "rgba(220,90,90,0.68)" : "rgba(235,112,136,0.72)");
        grad.addColorStop(1, isLight ? "rgba(154,48,58,0.82)" : "rgba(166,52,78,0.86)");
        ctx.fillStyle = grad;
        ctx.strokeStyle = sel === "kidneys" ? gold : "#fda4af";
        ctx.lineWidth = sel === "kidneys" ? 3 : 2.1;

        ctx.beginPath();
        ctx.moveTo(14, -14);
        ctx.bezierCurveTo(22, -52, -32, -52, -36, 0);
        ctx.bezierCurveTo(-32, 52, 22, 52, 14, 14);
        ctx.quadraticCurveTo(3, 0, 14, -14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(-8, 0, 22, Math.PI * 0.65, Math.PI * 1.35);
        ctx.stroke();
        ctx.restore();
      };
      drawDetailedKidney(132, 140, 1);
      drawDetailedKidney(288, 128, -1);

      // 4. Muscular Urinary Bladder + Nervous Control Stretch Signal (when >= 75% full!)
      const bScale = 0.88 + ui.bladderFill * 0.22;
      if (ui.bladderFill >= 0.75) {
        const pulse = (Math.sin(elapsed * 7) + 1) / 2;
        ctx.save();
        ctx.strokeStyle = gold;
        ctx.globalAlpha = 0.4 + pulse * 0.55;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(210, 312, 46 + pulse * 7, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawPillTag(ctx, 326, 294, `⚡ ${cv.nerveSignal}`, gold, isLight, 8);
      }

      ctx.save();
      ctx.translate(210, 312);
      ctx.scale(bScale, bScale);

      ctx.fillStyle = isLight ? "rgba(43,126,179,0.14)" : "rgba(104,184,230,0.18)";
      ctx.strokeStyle = sel === "bladder" ? gold : cyan;
      ctx.lineWidth = sel === "bladder" ? 3 : 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.bezierCurveTo(44, -30, 48, 14, 12, 30);
      ctx.lineTo(-12, 30);
      ctx.bezierCurveTo(-48, 14, -44, -30, 0, -32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      const fillTop = 30 - ui.bladderFill * 58;
      ctx.fillStyle = urineCol;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.moveTo(-48, fillTop);
      ctx.quadraticCurveTo(0, fillTop + Math.sin(elapsed * 3) * 3, 48, fillTop);
      ctx.lineTo(48, 36);
      ctx.lineTo(-48, 36);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.restore();

      // 5. Urethra
      ctx.strokeStyle = sel === "urethra" ? gold : cyan;
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(210, 340);
      ctx.lineTo(210, 374);
      ctx.stroke();

      // Clean Vessel Labels
      ctx.font = "700 9px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
      ctx.textAlign = "right";
      ctx.fillText(cv.venaCava, 188, 52);
      ctx.textAlign = "left";
      ctx.fillText(cv.aorta, 232, 52);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.78)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(16, 386, 388, 38, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`💧 ${cv.tractHud(Math.round(ui.bladderFill * 100))}`, 210, 409);
      ctx.restore();
    }

    function drawKidneyCrossSection(ctx, isLight, cv) {
      const sel = ui.selectedKidneyHotspot;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#2b7eb3" : "#68b8e6";
      const gold = isLight ? "#b58428" : "#fbbf24";
      const urineCol = getUrineColor(ui.hydration);
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Outer Fibrous Capsule + Renal Cortex
      const cortexGrad = ctx.createRadialGradient(148, 198, 25, 160, 198, 155);
      cortexGrad.addColorStop(0, isLight ? "rgba(224,112,126,0.24)" : "rgba(224,99,125,0.22)");
      cortexGrad.addColorStop(1, isLight ? "rgba(194,75,101,0.44)" : "rgba(194,75,101,0.46)");
      ctx.fillStyle = sel === "cortex" ? "rgba(251,191,36,0.26)" : cortexGrad;
      ctx.strokeStyle = sel === "cortex" ? gold : "#fda4af";
      ctx.lineWidth = 4;

      ctx.beginPath();
      ctx.moveTo(244, 140);
      ctx.bezierCurveTo(268, 46, 72, 42, 72, 198);
      ctx.bezierCurveTo(72, 354, 268, 350, 244, 256);
      ctx.quadraticCurveTo(212, 198, 244, 140);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle Granular Cortex Stippling
      for (let a = -1.25; a <= 1.25; a += 0.25) {
        const sx = 204 - Math.cos(a) * 114;
        const sy = 198 + Math.sin(a) * 124;
        drawDot(ctx, sx, sy, 1.8, isLight ? "rgba(154,48,58,0.25)" : "rgba(255,228,235,0.22)");
      }

      // 2. Renal Artery (Red) & Vein (Blue) — Keep True Red/Blue Colors with Outer Glow When Selected!
      if (sel === "vessels") {
        ctx.strokeStyle = "rgba(251,191,36,0.45)";
        ctx.lineWidth = 15;
        ctx.beginPath();
        ctx.moveTo(358, 166);
        ctx.lineTo(232, 172);
        ctx.moveTo(358, 192);
        ctx.lineTo(232, 196);
        ctx.stroke();
      }

      ctx.strokeStyle = rose;
      ctx.lineWidth = 9.5;
      ctx.beginPath();
      ctx.moveTo(358, 166);
      ctx.lineTo(232, 172);
      ctx.stroke();

      ctx.strokeStyle = cyan;
      ctx.lineWidth = 9.5;
      ctx.beginPath();
      ctx.moveTo(358, 192);
      ctx.lineTo(232, 196);
      ctx.stroke();

      // Segmental Artery & Vein branches fanning between pyramids
      const branchAngles = [-0.88, -0.44, 0, 0.44, 0.88];
      branchAngles.forEach((ang) => {
        const tx = 206 - Math.cos(ang) * 96;
        const ty = 198 + Math.sin(ang) * 106;
        ctx.strokeStyle = isLight ? "rgba(194,75,101,0.52)" : "rgba(224,99,125,0.55)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(232, 172);
        ctx.quadraticCurveTo(204, 198, tx, ty);
        ctx.stroke();

        ctx.strokeStyle = isLight ? "rgba(43,126,179,0.45)" : "rgba(104,184,230,0.48)";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(232, 196);
        ctx.quadraticCurveTo(206, 202, tx + 3, ty + 3);
        ctx.stroke();
      });

      // 3. Smooth Calyces + Funnel Renal Pelvis + Ureter Drawn Directly Along Exact Centerline
      const pyrAngles = [-1.05, -0.63, -0.21, 0.21, 0.63, 1.05];
      pyrAngles.forEach((ang) => {
        const tipX = 206 - Math.cos(ang) * 52;
        const tipY = 198 + Math.sin(ang) * 58;
        ctx.strokeStyle = sel === "pelvis" ? "#ffffff" : urineCol;
        ctx.lineWidth = 8.5;
        ctx.beginPath();
        ctx.moveTo(208, 208);
        ctx.quadraticCurveTo(198, 202, tipX, tipY);
        ctx.stroke();
      });

      // Ureter outer lumen following the EXACT same Bézier curve as the animated droplets!
      ctx.strokeStyle = sel === "pelvis" ? "#ffffff" : urineCol;
      ctx.lineWidth = 15;
      strokeCubicChain(ctx, KIDNEY_URETER_SEG);

      ctx.strokeStyle = isLight ? "rgba(255,250,230,0.65)" : "rgba(40,32,12,0.55)";
      ctx.lineWidth = 9;
      strokeCubicChain(ctx, KIDNEY_URETER_SEG);

      // 4. Six Rounded-Base Striated Renal Medulla Pyramids
      pyrAngles.forEach((ang) => {
        const cx = 206;
        const cy = 198;
        const apexX = cx - Math.cos(ang) * 48;
        const apexY = cy + Math.sin(ang) * 54;
        const b1X = cx - Math.cos(ang - 0.17) * 96;
        const b1Y = cy + Math.sin(ang - 0.17) * 106;
        const b2X = cx - Math.cos(ang + 0.17) * 96;
        const b2Y = cy + Math.sin(ang + 0.17) * 106;
        const midX = cx - Math.cos(ang) * 106;
        const midY = cy + Math.sin(ang) * 116;

        ctx.fillStyle =
          sel === "medulla"
            ? "rgba(251,191,36,0.52)"
            : isLight
            ? "rgba(176,52,74,0.64)"
            : "rgba(216,78,108,0.66)";
        ctx.strokeStyle = sel === "medulla" ? gold : "#fda4af";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(apexX, apexY);
        ctx.lineTo(b1X, b1Y);
        ctx.quadraticCurveTo(midX, midY, b2X, b2Y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(255,255,255,0.26)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(apexX, apexY);
        ctx.lineTo(midX * 0.95 + apexX * 0.05, midY * 0.95 + apexY * 0.05);
        ctx.stroke();
      });

      // 5. Animated Urine Droplets Strictly Inside Ureter Centerline (ZERO drift outside wall!)
      for (let i = 0; i < 5; i++) {
        const t = (elapsed * 0.42 + i * 0.2) % 1;
        const [ux, uy] = sampleLUT(KIDNEY_URETER_LUT, t);
        drawDot(ctx, ux, uy, 3.3, "#ffffff", urineCol, 1);
      }

      // Clean Label
      drawPillTag(ctx, 304, 342, cv.ureter, urineCol, isLight, 8.5);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.78)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(16, 386, 388, 38, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.8px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`🔬 ${cv.kidneyHud}`, 210, 409);
      ctx.restore();
    }

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.paused) {
        elapsed += dt;
        ui.bladderFill += dt * (0.015 + (ui.hydration / 100) * 0.045);
        if (ui.bladderFill > 0.96) ui.bladderFill = 0.22;
      }

      const isLight = BL.getState().theme === "light";
      const cv = getUD().canvas;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / 420) * dpr, 0, 0, (height / 440) * dpr, 0, 0);

      if (ui.view === "tract") {
        drawTractView(ctx, isLight, cv);
      } else {
        drawKidneyCrossSection(ctx, isLight, cv);
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: FLAGSHIP SMARTBOARD NEPHRON SIMULATION
  //   - Smooth Cubic Bézier Tubule & Connected Blood Vessels
  //   - 100% Path-Faithful Particles (Zero Flying Outside!)
  //   - Process Arrows, 180L->1.5L Checkpoints, Clickable Zones
  // =========================================================
  function startNephronCanvas() {
    const canvas = document.getElementById("nephron-canvas");
    const box = document.getElementById("nephron-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 500;
    const LOG_H = 360;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(210, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // 1. CONTINUOUS BLOOD VESSEL CURVE:
    //    Wide Afferent -> Glomerulus Capillary Loops -> Narrow Efferent -> Peritubular Capillaries -> Vasa Recta -> Renal Vein
    const AFFERENT_SEG = [[[18, 66], [38, 68], [52, 74], [68, 82]]];
    const GLOMERULUS_SEGS = [
      [[68, 82], [96, 60], [116, 86], [84, 92]],
      [[84, 92], [116, 98], [104, 124], [74, 108]],
      [[74, 108], [94, 126], [76, 130], [64, 120]],
    ];
    const EFFERENT_AND_PERITUBULAR_SEGS = [
      [[64, 120], [56, 140], [92, 152], [142, 140]],  // Under PCT
      [[142, 140], [174, 132], [206, 132], [218, 174]], // Descending Vasa Recta
      [[218, 174], [224, 244], [234, 266], [260, 266]], // Vasa Recta U-turn
      [[260, 266], [286, 266], [294, 240], [298, 174]], // Ascending Vasa Recta
      [[298, 174], [304, 134], [344, 134], [368, 148]], // Under DCT
      [[368, 148], [384, 162], [382, 224], [380, 282]], // Exit to Renal Vein
    ];

    const FULL_BLOOD_LUT = buildCubicLUT(
      [...AFFERENT_SEG, ...GLOMERULUS_SEGS, ...EFFERENT_AND_PERITUBULAR_SEGS],
      22
    );

    // 2. CONTINUOUS NEPHRON TUBULE CURVE:
    //    Bowman's Outlet -> Coiled PCT -> U-Shaped Loop of Henle -> Coiled DCT -> Collecting Duct
    const PCT_SEGS = [
      [[122, 100], [136, 100], [140, 74], [158, 76]],
      [[158, 76], [174, 78], [166, 118], [186, 118]],
      [[186, 118], [204, 118], [200, 80], [218, 86]],
    ];
    const LOOP_SEGS = [
      [[218, 86], [234, 94], [234, 176], [236, 232]], // Descending limb
      [[236, 232], [238, 256], [282, 256], [284, 232]], // Hairpin U-turn
      [[284, 232], [286, 176], [286, 94], [302, 86]], // Ascending limb
    ];
    const DCT_SEGS = [
      [[302, 86], [320, 78], [316, 118], [336, 118]],
      [[336, 118], [354, 118], [352, 80], [374, 88]],
      [[374, 88], [392, 96], [412, 104], [430, 104]], // Joins Collecting Duct
    ];
    const COLLECTING_SEGS = [
      [[430, 104], [430, 162], [430, 220], [430, 278]],
    ];

    const FULL_TUBULE_LUT = buildCubicLUT(
      [...PCT_SEGS, ...LOOP_SEGS, ...DCT_SEGS, ...COLLECTING_SEGS],
      20
    );

    // 3. EXACT PATH-FAITHFUL REABSORPTION LUTs (Every particle travels strictly inside tubule -> crosses at exact capillary contact -> exits inside blood!)
    const GLUCOSE_LUT = buildCubicLUT([
      [[96, 98], [108, 100], [116, 100], [122, 100]], // Filtered in Bowman's -> PCT entry
      PCT_SEGS[0],
      PCT_SEGS[1], // Reaches PCT lower coil at (186, 118) right above Peritubular Capillary (186, 134)!
      [[186, 118], [186, 126], [186, 130], [186, 134]], // Short direct bridge into Peritubular Capillary
      [[186, 134], [206, 134], [216, 152], [218, 174]], // Travels inside Vasa Recta
      EFFERENT_AND_PERITUBULAR_SEGS[2],
      EFFERENT_AND_PERITUBULAR_SEGS[3],
      EFFERENT_AND_PERITUBULAR_SEGS[4],
      EFFERENT_AND_PERITUBULAR_SEGS[5],
    ], 16);

    const WATER_PCT_LUT = buildCubicLUT([
      [[96, 98], [108, 100], [116, 100], [122, 100]],
      PCT_SEGS[0],
      [[158, 76], [170, 86], [166, 112], [166, 136]], // Crosses cleanly into Peritubular under PCT
      [[166, 136], [192, 134], [212, 146], [218, 174]],
      EFFERENT_AND_PERITUBULAR_SEGS[2],
      EFFERENT_AND_PERITUBULAR_SEGS[3],
      EFFERENT_AND_PERITUBULAR_SEGS[4],
      EFFERENT_AND_PERITUBULAR_SEGS[5],
    ], 16);

    const WATER_LOOP_LUT = buildCubicLUT([
      [[96, 98], [108, 100], [116, 100], [122, 100]],
      ...PCT_SEGS,
      LOOP_SEGS[0],
      [[236, 232], [236, 248], [244, 262], [260, 266]], // Crosses directly from Loop bottom into Vasa Recta!
      EFFERENT_AND_PERITUBULAR_SEGS[3],
      EFFERENT_AND_PERITUBULAR_SEGS[4],
      EFFERENT_AND_PERITUBULAR_SEGS[5],
    ], 16);

    const WATER_DCT_LUT = buildCubicLUT([
      [[96, 98], [108, 100], [116, 100], [122, 100]],
      ...PCT_SEGS,
      ...LOOP_SEGS,
      DCT_SEGS[0],
      [[336, 118], [336, 126], [336, 132], [344, 138]], // Crosses directly from DCT into Peritubular!
      [[344, 138], [356, 142], [364, 144], [368, 148]],
      EFFERENT_AND_PERITUBULAR_SEGS[5],
    ], 16);

    const UREA_LUT = buildCubicLUT([
      [[96, 98], [108, 100], [116, 100], [122, 100]],
      ...PCT_SEGS,
      ...LOOP_SEGS,
      ...DCT_SEGS,
      ...COLLECTING_SEGS,
    ], 18);

    // Clickable interactive zones on the 500x360 canvas
    const ZONES = [
      { id: "glomerulus", step: 0, cx: 90, cy: 96, r: 44 },
      { id: "pct", step: 1, cx: 174, cy: 96, r: 44 },
      { id: "loop", step: 1, cx: 260, cy: 204, r: 54 },
      { id: "dct", step: 1, cx: 344, cy: 98, r: 42 },
      { id: "collecting", step: 2, cx: 430, cy: 176, r: 46 },
    ];

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * LOG_W;
      const y = ((e.clientY - rect.top) / rect.height) * LOG_H;
      let hit = null;
      let bestDist = Infinity;
      ZONES.forEach((z) => {
        const d = Math.hypot(x - z.cx, y - z.cy);
        if (d <= z.r && d < bestDist) {
          bestDist = d;
          hit = z;
        }
      });
      if (hit) {
        ui.nephronZone = hit.id;
        ui.nephronStep = hit.step;
        renderNephronSection();
      }
    });

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.nephronPaused) {
        elapsed += dt * (ui.nephronSlow ? 0.45 : 1.0);
      }

      const isLight = BL.getState().theme === "light";
      const cv = getUD().canvas;
      const step = ui.nephronStep;
      const sub = ui.nephronSub;
      const zone = ui.nephronZone;
      const pulse = (Math.sin(elapsed * 4.5) + 1) / 2;

      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const orange = "#fb923c";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Active Step / Tapped Zone Soft Highlight Glow
      const activeZoneObj = ZONES.find((z) => z.id === zone);
      const glowTarget = activeZoneObj
        ? [activeZoneObj.cx, activeZoneObj.cy, activeZoneObj.r + 14]
        : step === 0
        ? [90, 96, 54]
        : step === 1
        ? [258, 152, 108]
        : [430, 176, 56];

      const fg = ctx.createRadialGradient(
        glowTarget[0],
        glowTarget[1],
        8,
        glowTarget[0],
        glowTarget[1],
        glowTarget[2] + pulse * 8
      );
      fg.addColorStop(
        0,
        step === 0 ? "rgba(251,191,36,0.22)" : step === 1 ? "rgba(86,201,155,0.20)" : "rgba(234,179,8,0.22)"
      );
      fg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(glowTarget[0], glowTarget[1], glowTarget[2] + 10, 0, Math.PI * 2);
      ctx.fill();

      // 1. CONTINUOUS PERITUBULAR CAPILLARIES & VASA RECTA (Background layer behind tubule)
      ctx.strokeStyle = step === 1 ? "rgba(224,99,125,0.82)" : "rgba(224,99,125,0.48)";
      ctx.lineWidth = step === 1 ? 5.2 : 4.2;
      strokeCubicChain(ctx, EFFERENT_AND_PERITUBULAR_SEGS);

      // 2. DOUBLE-WALLED BOWMAN'S CAPSULE (Clean Cup embracing Glomerulus)
      ctx.fillStyle = step === 0 ? "rgba(251,191,36,0.18)" : "rgba(56,189,248,0.14)";
      ctx.strokeStyle = step === 0 || zone === "glomerulus" ? gold : cyan;
      ctx.lineWidth = step === 0 || zone === "glomerulus" ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.arc(88, 96, 35, -Math.PI * 0.68, Math.PI * 0.68);
      ctx.stroke();
      ctx.fill();

      // 3. SMOOTH COILED NEPHRON TUBULE (Outer Wall + Inner Lumen)
      const allTubuleSegs = [...PCT_SEGS, ...LOOP_SEGS, ...DCT_SEGS];
      ctx.strokeStyle = step === 1 ? "rgba(86,201,155,0.52)" : "rgba(56,189,248,0.42)";
      ctx.lineWidth = 14;
      strokeCubicChain(ctx, allTubuleSegs);

      ctx.strokeStyle = isLight ? "rgba(255,255,255,0.68)" : "rgba(9,17,31,0.66)";
      ctx.lineWidth = 7.5;
      strokeCubicChain(ctx, allTubuleSegs);

      // 4. COLLECTING DUCT (Vertical Right Tube with Side Branch Stubs)
      ctx.strokeStyle = step === 2 || zone === "collecting" ? gold : "#eab308";
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(430, 56);
      ctx.lineTo(430, 278);
      ctx.stroke();

      ctx.strokeStyle = isLight ? "rgba(255,250,220,0.6)" : "rgba(32,26,10,0.55)";
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(430, 58);
      ctx.lineTo(430, 276);
      ctx.stroke();

      // 5. WIDE AFFERENT ARTERIOLE -> DENSE GLOMERULUS KNOT -> NARROW EFFERENT ARTERIOLE
      ctx.strokeStyle = rose;
      ctx.lineWidth = 8.5; // Visually WIDER for high filtration pressure!
      strokeCubicChain(ctx, AFFERENT_SEG);

      ctx.strokeStyle = rose;
      ctx.lineWidth = 4.6;
      strokeCubicChain(ctx, GLOMERULUS_SEGS);

      // 6. DIRECTIONAL PHYSIOLOGICAL ARROWS (Makes Mechanism Unforgettable on Smartboards!)
      // A) Glomerular Filtration Arrow (Glomerulus -> Bowman's Capsule)
      const fAlpha = step === 0 ? 0.85 + pulse * 0.15 : 0.65;
      ctx.save();
      ctx.globalAlpha = fAlpha;
      drawArrow(ctx, 94, 96, 118, 99, gold, 5.5);
      ctx.restore();

      // B) Selective Reabsorption Arrows (Tubule -> Peritubular Capillaries)
      if (sub === "all" || sub === "glucose") {
        drawArrow(ctx, 186, 121, 186, 136, mint, 5.5); // Glucose 100% in PCT -> Blood
      }
      if (sub === "all" || sub === "water") {
        drawArrow(ctx, 166, 114, 166, 134, cyan, 5); // Water in PCT -> Blood
        drawArrow(ctx, 250, 251, 254, 265, cyan, 5); // Water in Loop of Henle -> Vasa Recta
        drawArrow(ctx, 336, 121, 338, 136, cyan, 5); // Water in DCT -> Blood
      }

      // C) Tubular Secretion Arrow (Blood -> DCT)
      drawArrow(ctx, 360, 134, 358, 118, orange, 4.8);

      // 7. 100% PATH-FAITHFUL ANIMATED PARTICLES (ZERO FLYING OUTSIDE TUBES!)
      // Red RBCs: Strictly inside Blood Vessel (Afferent -> Glomerulus -> Efferent -> Peritubular -> Vein)
      for (let i = 0; i < 8; i++) {
        const t = (elapsed * 0.18 + i / 8) % 1;
        const [bx, by] = sampleLUT(FULL_BLOOD_LUT, t);
        drawDot(ctx, bx, by, 3.6, rose, "#ffffff", 0.9);
      }

      // Mint Green GLUCOSE: Bowman's -> PCT -> 100% Reabsorbed into Peritubular Blood!
      if (sub === "all" || sub === "glucose") {
        const count = sub === "glucose" ? 6 : 3;
        for (let i = 0; i < count; i++) {
          const t = (elapsed * 0.22 + i / count) % 1;
          const [gx, gy] = sampleLUT(GLUCOSE_LUT, t);
          drawDot(ctx, gx, gy, sub === "glucose" ? 4.8 : 3.6, mint, "#052e16", 0.7);
        }
      }

      // Cyan WATER & SALTS: Bowman's -> PCT / Loop / DCT -> Reabsorbed into Blood!
      if (sub === "all" || sub === "water") {
        const luts = [WATER_PCT_LUT, WATER_LOOP_LUT, WATER_DCT_LUT];
        luts.forEach((lut, lIdx) => {
          const count = sub === "water" ? 3 : 2;
          for (let i = 0; i < count; i++) {
            const t = (elapsed * 0.19 + i / count + lIdx * 0.27) % 1;
            const [wx, wy] = sampleLUT(lut, t);
            drawDot(ctx, wx, wy, sub === "water" ? 4.6 : 3.4, cyan);
          }
        });
      }

      // Gold UREA: Bowman's -> PCT -> Loop -> DCT -> Collecting Duct (Never Reabsorbed!)
      if (sub === "all" || sub === "urea") {
        const count = sub === "urea" ? 8 : 5;
        for (let i = 0; i < count; i++) {
          const t = (elapsed * 0.17 + i / count) % 1;
          const [ux, uy] = sampleLUT(UREA_LUT, t);
          drawDot(ctx, ux, uy, sub === "urea" ? 4.9 : 3.8, gold, "#422006", 0.7);
        }
      }

      // 8. CLEAN PILL CALLOUT LABELS + 180 L -> 1.5 L VOLUME CHECKPOINTS
      drawPillTag(ctx, 56, 48, cv.afferent, rose, isLight, 7.8);
      drawPillTag(ctx, 64, 152, cv.efferent, rose, isLight, 7.8);
      drawPillTag(ctx, 94, 28, `${cv.glomerulus} • ${cv.vol180}`, gold, isLight, 8);
      drawPillTag(ctx, 174, 54, `${cv.pct} • ${cv.vol65}`, mint, isLight, 8);
      drawPillTag(ctx, 260, 286, `${cv.loopHenle} • ${cv.vol18}`, cyan, isLight, 8);
      drawPillTag(ctx, 344, 54, cv.dct, textCol, isLight, 8);
      drawPillTag(ctx, 430, 34, `${cv.collecting} • ${cv.vol15}`, gold, isLight, 8);

      // Process Mini-Badges near arrows
      ctx.font = "700 7.8px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = mint;
      ctx.fillText(cv.reabsGlu, 174, 158);
      ctx.fillStyle = cyan;
      ctx.fillText(cv.reabsWat, 260, 224);
      ctx.fillStyle = orange;
      ctx.fillText(cv.secretionLbl, 360, 158);

      // 9. TRUE COLOR-CODED LEGEND BAR (Bottom)
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 304, 480, 46, 10);
      ctx.fill();
      ctx.stroke();

      const legendItems = [
        { col: rose, txt: cv.legRbc, x: 24, y: 322 },
        { col: mint, txt: cv.legGlucose, x: 256, y: 322 },
        { col: cyan, txt: cv.legWater, x: 24, y: 340 },
        { col: gold, txt: cv.legUrea, x: 256, y: 340 },
      ];
      ctx.font = "700 9px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "left";
      legendItems.forEach((item) => {
        drawDot(ctx, item.x, item.y - 3, 4.2, item.col);
        ctx.fillStyle = textCol;
        ctx.fillText(item.txt, item.x + 9, item.y);
      });

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: HEMODIALYSIS (OUTER CHANNEL DIFFUSION + OSMOTIC
  //           PRESSURE BADGE + PUMP + AIR TRAP)
  // =========================================================
  function startDialysisCanvas() {
    const canvas = document.getElementById("dialysis-canvas");
    const box = document.getElementById("dialysis-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 460;
    const LOG_H = 330;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(195, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // Outer dialysate channel LUTs so diffused Urea NEVER cuts across the middle blood tube!
    const TOP_UREA_LUT = buildCubicLUT([
      [[264, 102], [250, 82], [210, 74], [148, 74]],
      [[148, 74], [116, 74], [84, 78], [50, 78]],
    ], 16);

    const BOT_UREA_LUT = buildCubicLUT([
      [[264, 182], [250, 206], [190, 212], [144, 206]],
      [[144, 206], [134, 198], [134, 118], [134, 82]],
      [[134, 82], [126, 78], [88, 78], [50, 78]],
    ], 16);

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.dialysisPaused) {
        const speedMul = 1 + ui.dialysisBoost * 1.6;
        elapsed += dt * speedMul;
        ui.dialysisBoost = Math.max(0, ui.dialysisBoost - dt * 0.4);
      }

      const isLight = BL.getState().theme === "light";
      const cv = getUD().canvas;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Osmotic Pressure Comparison Pill at Top
      drawPillTag(ctx, 230, 24, cv.osmoticBadge, cyan, isLight, 8.2);

      // 2. Dialyser Tank
      ctx.fillStyle = isLight ? "rgba(2,132,199,0.12)" : "rgba(56,189,248,0.15)";
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(126, 54, 208, 174, 18);
      ctx.fill();
      ctx.stroke();

      // Counter-current Fluid Pipes
      ctx.strokeStyle = mint;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(334, 204);
      ctx.lineTo(410, 204);
      ctx.stroke();

      ctx.strokeStyle = gold;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(126, 78);
      ctx.lineTo(50, 78);
      ctx.stroke();

      // 3. Artery In -> Spinning Blood Pump -> Semi-Permeable Cellophane Tubes -> Air Trap -> Clean Vein Out
      ctx.strokeStyle = rose;
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(20, 142);
      ctx.lineTo(148, 142);
      ctx.stroke();

      ctx.save();
      ctx.translate(76, 142);
      ctx.fillStyle = isLight ? "#ffffff" : "#0e1829";
      ctx.strokeStyle = rose;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(elapsed * 3.2);
      ctx.strokeStyle = textCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(10, 0);
      ctx.moveTo(0, -10);
      ctx.lineTo(0, 10);
      ctx.stroke();
      ctx.restore();

      [104, 142, 180].forEach((ty) => {
        ctx.strokeStyle = "rgba(224,99,125,0.74)";
        ctx.lineWidth = 6.5;
        ctx.setLineDash([6, 3]);
        ctx.beginPath();
        ctx.moveTo(148, 142);
        ctx.quadraticCurveTo(166, ty, 188, ty);
        ctx.lineTo(272, ty);
        ctx.quadraticCurveTo(294, ty, 312, 142);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      ctx.strokeStyle = mint;
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(312, 142);
      ctx.lineTo(440, 142);
      ctx.stroke();

      ctx.fillStyle = isLight ? "#ffffff" : "#0e1829";
      ctx.strokeStyle = mint;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(364, 122, 28, 40, 10);
      ctx.fill();
      ctx.stroke();

      // 4. RBCs Strictly Inside Cellophane Tubes
      for (let i = 0; i < 6; i++) {
        const t = (elapsed * 0.28 + i / 6) % 1;
        const bx = 26 + t * 408;
        const lane = [104, 142, 180][i % 3];
        const by = bx > 158 && bx < 302 ? lane : 142;
        drawDot(ctx, bx, by, 4.0, bx > 312 ? mint : rose, "#ffffff", 0.7);
      }

      // 5. Yellow Urea Diffusing Strictly Into OUTER Dialysate Channels (Never crossing middle blood tube!)
      for (let i = 0; i < 4; i++) {
        const t1 = (elapsed * 0.34 + i * 0.25) % 1;
        const [ux1, uy1] = sampleLUT(TOP_UREA_LUT, t1);
        drawDot(ctx, ux1, uy1, 3.4, gold);

        const t2 = (elapsed * 0.30 + i * 0.25 + 0.12) % 1;
        const [ux2, uy2] = sampleLUT(BOT_UREA_LUT, t2);
        drawDot(ctx, ux2, uy2, 3.4, gold);
      }

      // Counter-current Fresh Dialysate Indicator Arrow
      drawArrow(ctx, 326, 204, 296, 204, mint, 4.8);
      drawArrow(ctx, 118, 78, 86, 78, gold, 4.8);

      // Labels
      ctx.font = "800 8.5px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = rose;
      ctx.fillText(cv.arteryIn, 42, 124);
      ctx.fillText(cv.bloodPump, 76, 172);
      ctx.fillStyle = mint;
      ctx.fillText(cv.airTrap, 378, 176);
      ctx.fillText(cv.veinOut, 418, 124);
      ctx.fillStyle = gold;
      ctx.fillText(cv.usedFluid, 72, 64);
      ctx.fillStyle = mint;
      ctx.fillText(cv.freshFluid, 386, 222);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.82)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 274, 436, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.fillText(`🔄 ${cv.dialysisHud}`, 230, 299);
      ctx.restore();

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // BOOTSTRAP & EVENT WIRING
  // =========================================================
  document.addEventListener("DOMContentLoaded", () => {
    const btnTract = document.getElementById("btn-view-tract");
    const btnKidney = document.getElementById("btn-view-kidney");
    if (btnTract) {
      btnTract.addEventListener("click", () => {
        ui.view = "tract";
        syncUriUI();
      });
    }
    if (btnKidney) {
      btnKidney.addEventListener("click", () => {
        ui.view = "kidney";
        syncUriUI();
      });
    }

    const bindPause = (id, key) => {
      const b = document.getElementById(id);
      if (b) {
        b.addEventListener("click", () => {
          ui[key] = !ui[key];
          syncUriUI();
        });
      }
    };
    bindPause("btn-uri-pause", "paused");
    bindPause("btn-nephron-pause", "nephronPaused");
    bindPause("btn-dialysis-pause", "dialysisPaused");

    // 0.5x Slow-Motion Toggle for Smartboard Teaching
    const spdBtn = document.getElementById("btn-nephron-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.nephronSlow = !ui.nephronSlow;
        renderNephronSection();
      });
    }

    // Smartboard Fullscreen Toggles for All 3 Stages
    const bindFullscreen = (btnId, boxId) => {
      const btn = document.getElementById(btnId);
      const box = document.getElementById(boxId);
      if (!btn || !box) return;
      btn.addEventListener("click", () => {
        if (document.fullscreenElement === box) {
          document.exitFullscreen?.();
        } else {
          box.requestFullscreen?.();
        }
      });
    };
    bindFullscreen("btn-uri-fs", "uri-canvas-box");
    bindFullscreen("btn-nephron-fs", "nephron-canvas-box");
    bindFullscreen("btn-dialysis-fs", "dialysis-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    const pinsBtn = document.getElementById("btn-uri-pins");
    if (pinsBtn) {
      pinsBtn.addEventListener("click", () => {
        ui.showPins = !ui.showPins;
        syncUriUI();
      });
    }

    const slider = document.getElementById("hyd-slider");
    if (slider) {
      slider.addEventListener("input", (e) => {
        ui.hydration = Math.max(0, Math.min(100, Number(e.target.value) || 0));
        syncUriUI();
      });
    }

    document.querySelectorAll("[data-hyd]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.hydration = Number(b.getAttribute("data-hyd")) || 60;
        syncUriUI();
      });
    });

    const emptyBtn = document.getElementById("btn-empty-bladder");
    if (emptyBtn) {
      emptyBtn.addEventListener("click", () => {
        ui.bladderFill = 0.08;
      });
    }

    // Substance Filter Buttons (All / Glucose / Water / Urea)
    document.querySelectorAll("[data-nsub]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.nephronSub = b.getAttribute("data-nsub") || "all";
        renderNephronSection();
      });
    });

    // 3-Step Nephron Walkthrough Buttons
    document.querySelectorAll("[data-nstep]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.nephronStep = Number(b.getAttribute("data-nstep")) || 0;
        ui.nephronZone = null;
        renderNephronSection();
      });
    });

    const flushBtn = document.getElementById("btn-flush-dialysis");
    if (flushBtn) {
      flushBtn.addEventListener("click", () => {
        ui.dialysisPaused = false;
        ui.dialysisBoost = 1.0;
        syncUriUI();
      });
    }

    syncUriUI();
    BL.subscribe(syncUriUI);

    startUriCanvas();
    startNephronCanvas();
    startDialysisCanvas();
  });
})();
