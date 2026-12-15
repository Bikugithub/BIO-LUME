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
              "The Renal Artery branches from the Aorta to deliver oxygen-rich but urea-loaded blood into the kidneys. After filtration, the Renal Vein returns clean, urea-free blood back to the Inferior Vena Cava.",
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
            name: "Renal Cortex",
            en: "Outer Granular Layer",
            role: "Houses Glomeruli & Bowman's Capsules",
            summary:
              "The outer protective region of the kidney packed with millions of Bowman's capsules, glomeruli, and coiled tubules where initial blood filtration occurs.",
            keyFact: "Gives the outer cut section of the kidney a dotted (granular) appearance.",
          },
          medulla: {
            name: "Renal Medulla (Pyramids)",
            en: "Inner Cone-Shaped Region",
            role: "Loops of Henle & Collecting Ducts",
            summary:
              "The inner region arranged into cone-shaped Renal Pyramids containing the long Loops of Henle and Collecting Ducts that concentrate urine and conserve water.",
            keyFact: "Tip of each pyramid drips finished urine into funnel-like calyces.",
          },
          pelvis: {
            name: "Renal Pelvis",
            en: "Central Funnel Cavity",
            role: "Collects Urine Into Ureter",
            summary:
              "A hollow, funnel-shaped basin at the inner notch (hilum) of the kidney that gathers urine from all collecting ducts and channels it straight into the Ureter.",
            keyFact: "Acts like a funnel joining the kidney to the ureter.",
          },
          vessels: {
            name: "Renal Hilum & Vessels",
            en: "Entry/Exit Gateway",
            role: "Renal Artery, Vein & Ureter",
            summary:
              "The concave inner notch of the bean-shaped kidney where the Renal Artery enters, the Renal Vein exits, and the Ureter leaves downward.",
            keyFact: "Every drop of blood entering here gets screened by nephrons.",
          },
        },
      },
      nephronSec: {
        eyebrow: "STEP 3 • CORE MECHANISM",
        heading: "The Nephron — Basic Filtration Unit of the Kidney",
        subtitle:
          "Walk through the 3 stages of urine formation and see how 180 L of initial filtrate becomes just 1–2 L of urine",
        stepsTitle: "Interactive Urine Formation Steps",
        steps: [
          {
            btn: "1. Glomerular Filtration",
            pill: "Step 1: Ultrafiltration",
            role: "Glomerulus → Bowman's Capsule",
            title: "1. Glomerular Filtration (~180 L/day Initial Filtrate)",
            summary:
              "Blood enters a cluster of very thin-walled capillaries called the Glomerulus under high pressure. Water, glucose, amino acids, salts, and urea filter out into the cup-shaped Bowman's Capsule, while RBCs and large blood proteins stay inside the blood.",
            fact: "NCERT Figure: In a healthy adult, the initial filtrate in the kidneys is about 180 L daily!",
          },
          {
            btn: "2. Selective Reabsorption",
            pill: "Step 2: Selective Reabsorption",
            role: "Coiled Tubule → Peritubular Capillaries",
            title: "2. Selective Reabsorption (Saving Useful Substances)",
            summary:
              "As the initial filtrate flows along the long coiled tubular part of the nephron, useful substances—Glucose (100%), Amino Acids, useful Salts, and a major amount of Water—are selectively reabsorbed back into surrounding blood capillaries.",
            fact: "Because ~99% of the filtrate is reabsorbed, only 1 to 2 litres of urine is actually excreted per day!",
          },
          {
            btn: "3. Urine Collection",
            pill: "Step 3: Collection & Regulation",
            role: "Collecting Duct → Ureter → Bladder",
            title: "3. Urine Collection & Volume Regulation",
            summary:
              "The remaining fluid—rich in toxic Urea, uric acid, and excess salts/water—is now Urine. It drains into the Collecting Duct, enters the Ureter, and is stored in the Urinary Bladder until released.",
            fact: "Exact 2 NCERT Factors: Water reabsorbed depends on (1) how much excess water is in the body, and (2) how much dissolved waste needs to be excreted.",
          },
        ],
        notes: [
          {
            title: "1. Structure of a Nephron (NCERT Exact Description)",
            html: `<p>Each kidney contains large numbers of closely packed filtration units called <strong>Nephrons</strong>. Every nephron has two main parts:<br/>
            • <strong>Cup-shaped Bowman's Capsule:</strong> Encloses a cluster of very thin-walled blood capillaries called the <strong>Glomerulus</strong>.<br/>
            • <strong>Long Coiled Tubule:</strong> Extends from Bowman's capsule, surrounded by a network of blood capillaries (for reabsorption), and ends in a <strong>Collecting Duct</strong>.</p>`,
          },
          {
            title: "2. The 180 Litres → 1–2 Litres Miracle",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>Initial Filtrate:</strong> ~180 Litres / day<br/><strong>Selectively Reabsorbed:</strong> ~178.5 Litres (Water + 100% Glucose + Amino Acids + Useful Salts)<br/><strong>Final Urine Excreted:</strong> Only 1–2 Litres / day!</div>`,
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
            html: `<p>1. Blood is drawn from a patient's artery and pumped through many <strong>semi-permeable cellophane tubes</strong> suspended in a tank.<br/>
            2. The tank is filled with <strong>Dialysing Fluid</strong>, which has the <strong>same osmotic pressure as blood</strong>, EXCEPT it is <strong>devoid of nitrogenous wastes (urea)</strong>.<br/>
            3. As blood passes through the tubes, toxic waste products diffuse out from the blood into the dialysing fluid.<br/>
            4. Purified blood is pumped back into the patient's vein.</p>`,
          },
          {
            title: "3. Crucial NCERT Difference: Natural Kidney vs. Hemodialysis",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>Natural Kidney:</strong> Performs BOTH Filtration AND <strong>Selective Reabsorption</strong> (saves 99% of water &amp; nutrients).<br/><strong>Artificial Kidney (Hemodialysis):</strong> Cleans blood by diffusion, but <strong>NO REABSORPTION is involved!</strong></div>`,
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
            a: "Structure: Each nephron consists of a cup-shaped Bowman's capsule enclosing a cluster of thin-walled blood capillaries (Glomerulus), leading into a long coiled tubule surrounded by capillaries and ending in a collecting duct. Functioning: (1) Blood is filtered under pressure in the glomerulus into Bowman's capsule (~180 L/day initial filtrate). (2) Useful substances—glucose, amino acids, salts, and major water—are selectively reabsorbed back into blood along the tubule. (3) Remaining urea-rich urine flows into the collecting duct and ureter.",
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
            summary: "किडनी का बाहरी भाग जिसमें लाखों बोमन संपुट और केशिका गुच्छ (ग्लोमेरुलस) स्थित होते हैं।",
            keyFact: "रक्त का आरंभिक छनन यहीं से शुरू होता है।",
          },
          medulla: {
            name: "वृक्क मध्यांश (Medulla)",
            en: "Renal Medulla",
            role: "भीतरी पिरामिड व संग्रह नलिकाएँ",
            summary: "भीतरी शंकु-आकार का क्षेत्र जहाँ हेनले लूप व संग्रह नलिकाएँ जल बचाकर मूत्र को सांद्र करती हैं।",
            keyFact: "तैयार मूत्र पिरामिड के सिरों से वृक्क श्रोणि में टपकता है।",
          },
          pelvis: {
            name: "वृक्क श्रोणि (Pelvis)",
            en: "Renal Pelvis",
            role: "केंद्रीय कीपनुमा गुहा",
            summary: "किडनी के भीतर कीप जैसा भाग जो सभी संग्रह नलिकाओं से मूत्र इकट्ठा कर मूत्रवाहिनी में भेजता है।",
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
          "मूत्र निर्माण के 3 चरण देखें और समझें कि 180 लीटर आरंभिक निस्यंद से केवल 1–2 लीटर मूत्र कैसे बनता है",
        stepsTitle: "मूत्र निर्माण के 3 चरण",
        steps: [
          {
            btn: "1. केशिकागुच्छ निस्यंदन",
            pill: "चरण 1: आरंभिक निस्यंदन",
            role: "ग्लोमेरुलस → बोमन संपुट",
            title: "1. ग्लोमेरुलस निस्यंदन (~180 लीटर/दिन आरंभिक निस्यंद)",
            summary:
              "पतली भित्ति वाली केशिकाओं के गुच्छ (ग्लोमेरुलस) से उच्च दाब पर रक्त छनकर कप के आकार के बोमन संपुट में आता है। जल, ग्लूकोज़, अमीनो अम्ल, लवण व यूरिया छन जाते हैं, जबकि RBC व बड़े प्रोटीन रक्त में ही रह जाते हैं।",
            fact: "NCERT तथ्य: स्वस्थ वयस्क में प्रतिदिन लगभग 180 लीटर आरंभिक निस्यंद बनता है!",
          },
          {
            btn: "2. चयनात्मक पुनरावशोषण",
            pill: "चरण 2: चयनात्मक पुनरावशोषण",
            role: "कुंडलित नलिका → रक्त केशिकाएँ",
            title: "2. चयनात्मक पुनरावशोषण (उपयोगी पदार्थों की वापसी)",
            summary:
              "जैसे-जैसे निस्यंद नेफ्रॉन की लंबी कुंडलित नलिका में आगे बढ़ता है, उपयोगी पदार्थ—ग्लूकोज़ (100%), अमीनो अम्ल, लवण और प्रचुर मात्रा में जल—चारों ओर लिपटी रक्त केशिकाओं में पुनः अवशोषित कर लिए जाते हैं।",
            fact: "~99% भाग पुनः अवशोषित होने के कारण प्रतिदिन केवल 1 से 2 लीटर मूत्र ही उत्सर्जित होता है!",
          },
          {
            btn: "3. मूत्र संग्रह व नियमन",
            pill: "चरण 3: संग्रह व नियमन",
            role: "संग्रह वाहिनी → मूत्रवाहिनी → मूत्राशय",
            title: "3. मूत्र संग्रह और मात्रा का नियमन",
            summary:
              "शेष तरल (जिसमें यूरिया, यूरिक अम्ल और अतिरिक्त जल/लवण हैं) मूत्र कहलाता है, जो संग्रह वाहिनी से मूत्रवाहिनी द्वारा मूत्राशय में जाता है।",
            fact: "NCERT के 2 कारक: जल का पुनरावशोषण (1) शरीर में अतिरिक्त जल की मात्रा और (2) उत्सर्जित किए जाने वाले विलेय अपशिष्ट की मात्रा पर निर्भर करता है।",
          },
        ],
        notes: [
          {
            title: "1. नेफ्रॉन (वृक्काणु) की संरचना — NCERT विवरण",
            html: `<p>प्रत्येक वृक्क में अनेक निस्यंदन एकक होते हैं जिन्हें <strong>वृक्काणु (Nephron)</strong> कहते हैं:<br/>
            • <strong>बोमन संपुट:</strong> कप के आकार का सिरा जिसमें पतली भित्ति वाली केशिकाओं का गुच्छ (<strong>ग्लोमेरुलस</strong>) होता है।<br/>
            • <strong>कुंडलित नलिका:</strong> रक्त केशिकाओं से घिरी लंबी नलिका जो अंत में <strong>संग्रह वाहिनी</strong> से जुड़ती है।</p>`,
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
            html: `<p>1. रोगी की धमनी से रक्त निकालकर टैंक में लटकी अनेक <strong>अर्धपारगम्य (Semi-permeable) नलिकाओं</strong> से गुजारा जाता है।<br/>
            2. टैंक में <strong>अपोहन द्रव (Dialysing Fluid)</strong> भरा होता है, जिसका परासरण दाब रक्त के समान होता है, पर इसमें <strong>नाइट्रोजनी अपशिष्ट (यूरिया) बिल्कुल नहीं</strong> होता।<br/>
            3. विसरण द्वारा रक्त से यूरिया बाहर अपोहन द्रव में चला जाता है और शुद्ध रक्त रोगी की शिरा में लौटा दिया जाता है।</p>`,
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
            summary: "কিডনির বাইরের অংশ যেখানে লক্ষ লক্ষ বোম্যানস ক্যাপসুল ও গ্লোমেরুলাস রক্ত ছাঁকার কাজ শুরু করে।",
            keyFact: "বাইরের স্তরটি দেখতে দানাদার হয়।",
          },
          medulla: {
            name: "বৃক্কীয় মেডালা (Medulla)",
            en: "Renal Medulla",
            role: "ভেতরের পিরামিড ও সংগ্রাহী নালী",
            summary: "ভেতরের শঙ্কু-আকৃতির অংশ যেখানে হেনলির লুপ ও সংগ্রাহী নালী জল সঞ্চয় করে মূত্র ঘন করে।",
            keyFact: "প্রতিটি পিরামিডের শীর্ষ থেকে মূত্র পেলভিসে জমা হয়।",
          },
          pelvis: {
            name: "রেনাল পেলভিস (Pelvis)",
            en: "Renal Pelvis",
            role: "কেন্দ্রীয় ফানেল গহ্বর",
            summary: "কিডনির ভেতরে ফানেলের মতো অংশ যা সব সংগ্রাহী নালী থেকে মূত্র সংগ্রহ করে গবিনীতে পাঠায়।",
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
          "মূত্র তৈরির ৩টি ধাপ দেখুন এবং বুঝুন কীভাবে ১৮০ লিটার প্রাথমিক পরিশ্রুত তরল থেকে মাত্র ১–২ লিটার মূত্র তৈরি হয়",
        stepsTitle: "মূত্র তৈরির ৩টি ধাপ",
        steps: [
          {
            btn: "১. গ্লোমেরুলার পরিশ্রাবণ",
            pill: "ধাপ ১: অতিপরিশ্রাবণ",
            role: "গ্লোমেরুলাস → বোম্যানস ক্যাপসুল",
            title: "১. গ্লোমেরুলার পরিশ্রাবণ (~১৮০ লিটার/দিন প্রাথমিক তরল)",
            summary:
              "পাতলা প্রাচীরযুক্ত রক্তজালকের গুচ্ছ (গ্লোমেরুলাস) থেকে উচ্চ চাপে রক্ত ছেঁকে পেয়ালার মতো বোম্যানস ক্যাপসুলে আসে। জল, গ্লুকোজ, অ্যামিনো অ্যাসিড, লবণ ও ইউরিয়া ছেঁকে যায়, কিন্তু RBC ও বড় প্রোটিন রক্তেই থেকে যায়।",
            fact: "NCERT তথ্য: সুস্থ প্রাপ্তবয়স্ক মানুষের কিডনিতে দিনে প্রায় ১৮০ লিটার প্রাথমিক পরিশ্রুত তরল তৈরি হয়!",
          },
          {
            btn: "২. নির্বাচিত পুনঃশোষণ",
            pill: "ধাপ ২: নির্বাচিত পুনঃশোষণ",
            role: "কুণ্ডলীকৃত নালী → রক্তজালক",
            title: "২. নির্বাচিত পুনঃশোষণ (দরকারি উপাদান ফেরত নেওয়া)",
            summary:
              "পরিশ্রুত তরল নেফ্রনের দীর্ঘ কুণ্ডলীকৃত নালী দিয়ে যাওয়ার সময় দরকারি উপাদান—গ্লুকোজ (১০০%), অ্যামিনো অ্যাসিড, লবণ ও প্রচুর জল—চারপাশের রক্তজালকে পুনরায় শোষিত হয়।",
            fact: "~৯৯% অংশ পুনঃশোষিত হওয়ায় দিনে মাত্র ১ থেকে ২ লিটার মূত্র দেহ থেকে বের হয়!",
          },
          {
            btn: "৩. মূত্র সংগ্রহ ও নিয়ন্ত্রণ",
            pill: "ধাপ ৩: সংগ্রহ ও নিয়ন্ত্রণ",
            role: "সংগ্রাহী নালী → গবিনী → মূত্রাশয়",
            title: "৩. মূত্র সংগ্রহ ও পরিমাণ নিয়ন্ত্রণ",
            summary:
              "অবশিষ্ট ইউরিয়া, ইউরিক অ্যাসিড ও বাড়তি জল-লবণযুক্ত তরলই হলো মূত্র, যা সংগ্রাহী নালী থেকে গবিনী পথে মূত্রাশয়ে জমা হয়।",
            fact: "NCERT-এর ২টি শর্ত: জল পুনঃশোষণ নির্ভর করে (১) দেহে কতটা বাড়তি জল আছে এবং (২) কতটা দ্রবীভূত বর্জ্য বের করতে হবে তার ওপর।",
          },
        ],
        notes: [
          {
            title: "১. নেফ্রনের গঠন — NCERT বিবরণ",
            html: `<p>প্রতিটি বৃক্কে অসংখ্য সূক্ষ্ম ছাঁকনি একক থাকে যাদের <strong>নেফ্রন (Nephron)</strong> বলে:<br/>
            • <strong>বোম্যানস ক্যাপসুল:</strong> পেয়ালার মতো প্রান্ত যার ভেতরে পাতলা রক্তজালকের গুচ্ছ (<strong>গ্লোমেরুলাস</strong>) থাকে।<br/>
            • <strong>কুণ্ডলীকৃত নালী:</strong> রক্তজালকে ঘেরা দীর্ঘ নালী যা শেষে <strong>সংগ্রাহী নালীতে</strong> মেশে।</p>`,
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
            html: `<p>১. রোগীর ধমনী থেকে রক্ত টেনে ট্যাংকে ঝোলানো বহু <strong>অর্ধভেদ্য (Semi-permeable) সেলোফেন নালীর</strong> ভেতর দিয়ে পাঠানো হয়।<br/>
            ২. ট্যাংকে থাকা <strong>ডায়ালাইসিং তরলের</strong> অভিস্রবণ চাপ রক্তের সমান, কিন্তু এতে <strong>কোনো নাইট্রোজেনঘটিত বর্জ্য (ইউরিয়া) থাকে না</strong>।<br/>
            ৩. ব্যাপন প্রক্রিয়ায় রক্ত থেকে ইউরিয়া বাইরে ডায়ালাইসিং তরলে চলে যায় এবং পরিষ্কার রক্ত রোগীর শিরায় ফিরিয়ে দেওয়া হয়।</p>`,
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

  // Hotspot Pins (420x440 stage)
  const TRACT_PINS = [
    { id: "kidneys", x: 31.0, y: 29.0, tone: "arterial" },
    { id: "renalVessels", x: 50.0, y: 27.0, tone: "venous" },
    { id: "ureters", x: 64.0, y: 50.0, tone: "electric" },
    { id: "bladder", x: 50.0, y: 69.0, tone: "electric" },
    { id: "urethra", x: 50.0, y: 81.5, tone: "venous" },
  ];

  const KIDNEY_PINS = [
    { id: "cortex", x: 30.0, y: 24.0, tone: "arterial" },
    { id: "medulla", x: 42.0, y: 44.0, tone: "electric" },
    { id: "pelvis", x: 56.0, y: 51.0, tone: "venous" },
    { id: "vessels", x: 74.0, y: 44.0, tone: "arterial" },
  ];

  const URETER_L = [
    [156, 152],
    [166, 214],
    [182, 266],
    [194, 292],
  ];
  const URETER_R = [
    [264, 144],
    [254, 210],
    [238, 266],
    [226, 292],
  ];

  const ui = {
    view: "tract", // "tract" | "kidney"
    paused: false,
    showPins: true,
    hydration: 60, // 0..100
    bladderFill: 0.42, // 0..1
    selectedTractHotspot: "kidneys",
    selectedKidneyHotspot: "cortex",

    // Section 3: Nephron
    nephronPaused: false,
    nephronStep: 0, // 0, 1, 2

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

  function samplePolyline(points, t) {
    const clamped = Math.max(0, Math.min(0.9999, t));
    const segCount = points.length - 1;
    const scaled = clamped * segCount;
    const idx = Math.floor(scaled);
    const localT = scaled - idx;
    const p0 = points[idx];
    const p1 = points[idx + 1];
    return [
      p0[0] + (p1[0] - p0[0]) * localT,
      p0[1] + (p1[1] - p0[1]) * localT,
    ];
  }

  function getUrineColor(hyd) {
    if (hyd < 35) return "#d97706"; // Concentrated dark amber
    if (hyd < 75) return "#eab308"; // Normal pale yellow
    return "#fef08a"; // Dilute straw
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

    // Quick selector pills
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

    // Highlighted Selected Organ Box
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

    // All Other Organs Cleanly Separated Below (so student reads the whole chapter effortlessly)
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
    if (activeCard) {
      activeCard.innerHTML = `
        <span class="detail-type">${step.role}</span>
        <h3 class="detail-title">${step.title}</h3>
        <p class="detail-summary">${step.summary}</p>
        <div class="detail-fact">📌 ${step.fact}</div>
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

    // 5A: Alveoli vs Nephron Table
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

    // 5B: Official NCERT Q&A Reveal Cards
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

    // 5C: 8-Question Chapter Quiz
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

    // Section 1
    setText("guide-eyebrow", ud.guide.eyebrow);
    setText("guide-heading", ud.guide.heading);
    setText("guide-intro", ud.guide.intro);

    // Section 2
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

    // Hydration telemetry math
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

    // Section 3
    setText("nephron-eyebrow", ud.nephronSec.eyebrow);
    setText("nephron-heading", ud.nephronSec.heading);
    setText("nephron-subtitle", ud.nephronSec.subtitle);
    setText("lbl-nephron-steps-title", ud.nephronSec.stepsTitle);

    // Section 4
    setText("dialysis-eyebrow", ud.dialysisSec.eyebrow);
    setText("dialysis-heading", ud.dialysisSec.heading);
    setText("dialysis-subtitle", ud.dialysisSec.subtitle);
    setText("lbl-flush-dialysis", ud.dialysisSec.flushBtn);

    // Section 5
    setText("vault-eyebrow", ud.vaultSec.eyebrow);
    setText("vault-heading", ud.vaultSec.heading);
    setText("vault-subtitle", ud.vaultSec.subtitle);
    setText("comp-heading", ud.vaultSec.compHeading);
    setText("qa-heading", ud.vaultSec.qaHeading);

    // Button states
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

    renderGuide();
    renderUriPins();
    renderOrgansReader();
    renderNephronSection();
    renderDialysisSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: 60-FPS URINARY TRACT & KIDNEY CROSS-SECTION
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

    let lastTime = performance.now();
    let elapsed = 0;

    function drawTractView(ctx, isLight) {
      const sel = ui.selectedTractHotspot;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#2b7eb3" : "#68b8e6";
      const gold = isLight ? "#b58428" : "#fbbf24";
      const urineCol = getUrineColor(ui.hydration);
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Central Aorta (Red) & Inferior Vena Cava (Blue)
      ctx.strokeStyle = sel === "renalVessels" ? gold : rose;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(202, 54);
      ctx.lineTo(202, 260);
      ctx.stroke();

      ctx.strokeStyle = sel === "renalVessels" ? gold : cyan;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(218, 54);
      ctx.lineTo(218, 260);
      ctx.stroke();

      // Renal Arteries & Veins branching into both kidneys
      ctx.strokeStyle = rose;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(202, 134);
      ctx.lineTo(154, 134);
      ctx.moveTo(202, 126);
      ctx.lineTo(266, 126);
      ctx.stroke();

      ctx.strokeStyle = cyan;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(218, 142);
      ctx.lineTo(154, 142);
      ctx.moveTo(218, 134);
      ctx.lineTo(266, 134);
      ctx.stroke();

      // 2. Bean-Shaped Kidneys (Right Kidney on viewer's left is slightly lower!)
      const drawBeanKidney = (cx, cy, flip) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(flip, 1);
        ctx.fillStyle = isLight ? "rgba(180,62,48,0.42)" : "rgba(224,99,125,0.44)";
        ctx.strokeStyle = sel === "kidneys" ? gold : rose;
        ctx.lineWidth = sel === "kidneys" ? 3 : 2.2;
        ctx.beginPath();
        ctx.moveTo(14, -14);
        ctx.bezierCurveTo(22, -48, -28, -48, -32, 0);
        ctx.bezierCurveTo(-28, 48, 22, 48, 14, 14);
        ctx.quadraticCurveTo(2, 0, 14, -14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawBeanKidney(138, 136, 1); // Anatomical Right Kidney (slightly lower)
      drawBeanKidney(282, 128, -1); // Anatomical Left Kidney

      // 3. Pair of Ureters carrying Urine downward
      ctx.strokeStyle = sel === "ureters" ? gold : urineCol;
      ctx.lineWidth = 5;
      [URETER_L, URETER_R].forEach((pts) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.stroke();
      });

      // Animated Urine Droplets Flowing Down Both Ureters!
      const flowSpeed = 0.28 + (ui.hydration / 100) * 0.45;
      ctx.fillStyle = urineCol;
      for (let i = 0; i < 4; i++) {
        const t = (elapsed * flowSpeed + i * 0.25) % 1;
        const [lx, ly] = samplePolyline(URETER_L, t);
        const [rx, ry] = samplePolyline(URETER_R, t);
        ctx.beginPath();
        ctx.arc(lx, ly, 3.6, 0, Math.PI * 2);
        ctx.arc(rx, ry, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Muscular Urinary Bladder (Expands smoothly as it fills!)
      const bScale = 0.88 + ui.bladderFill * 0.24;
      ctx.save();
      ctx.translate(210, 310);
      ctx.scale(bScale, bScale);

      // Outer Muscular Wall
      ctx.fillStyle = isLight ? "rgba(43,126,179,0.14)" : "rgba(104,184,230,0.16)";
      ctx.strokeStyle = sel === "bladder" ? gold : cyan;
      ctx.lineWidth = sel === "bladder" ? 3 : 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Liquid Urine Level inside Bladder (clipped)
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, 35, 27, 0, 0, Math.PI * 2);
      ctx.clip();
      const fillTop = 27 - ui.bladderFill * 52;
      ctx.fillStyle = urineCol;
      ctx.globalAlpha = 0.72;
      ctx.fillRect(-38, fillTop, 76, 60);
      ctx.restore();
      ctx.restore();

      // 5. Urethra Exit Tube
      ctx.strokeStyle = sel === "urethra" ? gold : cyan;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(210, 338);
      ctx.lineTo(210, 372);
      ctx.stroke();

      // Bottom Status Strip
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
      ctx.fillText(
        `💧 Kidneys → Ureters → Bladder (${Math.round(ui.bladderFill * 100)}% Full) → Urethra`,
        210,
        409
      );
      ctx.restore();
    }

    function drawKidneyCrossSection(ctx, isLight) {
      const sel = ui.selectedKidneyHotspot;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#2b7eb3" : "#68b8e6";
      const gold = isLight ? "#b58428" : "#fbbf24";
      const urineCol = getUrineColor(ui.hydration);
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Outer Renal Cortex Bean Silhouette
      ctx.fillStyle =
        sel === "cortex"
          ? "rgba(251,191,36,0.28)"
          : isLight
          ? "rgba(194,75,101,0.24)"
          : "rgba(224,99,125,0.26)";
      ctx.strokeStyle = sel === "cortex" ? gold : rose;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(246, 152);
      ctx.bezierCurveTo(270, 56, 86, 48, 86, 204);
      ctx.bezierCurveTo(86, 360, 270, 352, 246, 256);
      ctx.quadraticCurveTo(214, 204, 246, 152);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 2. Inner Renal Medulla Pyramids (6 Radial Cone Pyramids)
      const pyrAngles = [-1.05, -0.62, -0.2, 0.22, 0.64, 1.05];
      pyrAngles.forEach((ang) => {
        const cx = 212;
        const cy = 204;
        const x1 = cx - Math.cos(ang) * 98;
        const y1 = cy + Math.sin(ang) * 112;
        const x2 = cx - Math.cos(ang - 0.16) * 52;
        const y2 = cy + Math.sin(ang - 0.16) * 58;
        const x3 = cx - Math.cos(ang + 0.16) * 52;
        const y3 = cy + Math.sin(ang + 0.16) * 58;

        ctx.fillStyle =
          sel === "medulla"
            ? "rgba(251,191,36,0.45)"
            : isLight
            ? "rgba(194,75,101,0.48)"
            : "rgba(224,99,125,0.52)";
        ctx.strokeStyle = sel === "medulla" ? gold : "#fda4af";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // 3. Funnel-Shaped Renal Pelvis draining into Ureter
      ctx.fillStyle = sel === "pelvis" ? "rgba(251,191,36,0.55)" : "rgba(234,179,8,0.34)";
      ctx.strokeStyle = sel === "pelvis" ? "#ffffff" : urineCol;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(192, 162);
      ctx.quadraticCurveTo(234, 186, 252, 232);
      ctx.lineTo(270, 356);
      ctx.lineTo(254, 356);
      ctx.lineTo(234, 240);
      ctx.quadraticCurveTo(206, 224, 192, 246);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 4. Renal Artery (Red) & Renal Vein (Blue) Entering Hilum
      ctx.strokeStyle = sel === "vessels" ? gold : rose;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(356, 178);
      ctx.lineTo(236, 186);
      ctx.stroke();

      ctx.strokeStyle = sel === "vessels" ? gold : cyan;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(356, 206);
      ctx.lineTo(236, 212);
      ctx.stroke();

      // Animated Urine Droplets Flowing Down Pelvis -> Ureter
      for (let i = 0; i < 4; i++) {
        const t = (elapsed * 0.45 + i * 0.25) % 1;
        const ux = 236 + t * 26;
        const uy = 224 + t * 128;
        ctx.fillStyle = urineCol;
        ctx.beginPath();
        ctx.arc(ux, uy, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bottom Strip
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
      ctx.fillText("🔬 Outer Renal Cortex → Inner Medulla Pyramids → Renal Pelvis → Ureter", 210, 409);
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
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / 420) * dpr, 0, 0, (height / 440) * dpr, 0, 0);

      if (ui.view === "tract") {
        drawTractView(ctx, isLight);
      } else {
        drawKidneyCrossSection(ctx, isLight);
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: 60-FPS NEPHRON 3-STEP FILTRATION & REABSORPTION
  // =========================================================
  function startNephronCanvas() {
    const canvas = document.getElementById("nephron-canvas");
    const box = document.getElementById("nephron-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 460;
    let height = 300;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(170, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // Tubule flow centerline
    const TUBULE_PATH = [
      [112, 92],
      [158, 92],
      [188, 72],
      [216, 114],
      [226, 206],
      [246, 214],
      [264, 206],
      [272, 108],
      [308, 76],
      [348, 100],
      [390, 104],
      [390, 224],
    ];

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.nephronPaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const step = ui.nephronStep; // 0, 1, 2
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#2b7eb3" : "#68b8e6";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / 460) * dpr, 0, 0, (height / 300) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Cup-Shaped Bowman's Capsule (Left: 96, 92)
      ctx.fillStyle = step === 0 ? "rgba(251,191,36,0.22)" : "rgba(104,184,230,0.16)";
      ctx.strokeStyle = step === 0 ? gold : cyan;
      ctx.lineWidth = step === 0 ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.arc(92, 92, 34, -Math.PI * 0.72, Math.PI * 0.72);
      ctx.stroke();
      ctx.fill();

      // 2. Glomerulus Capillary Knot inside Bowman's Capsule
      ctx.strokeStyle = rose;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(22, 72);
      ctx.lineTo(74, 78);
      ctx.bezierCurveTo(106, 66, 108, 92, 82, 94);
      ctx.bezierCurveTo(108, 96, 106, 116, 74, 106);
      ctx.lineTo(24, 118);
      ctx.stroke();

      // 3. Coiled Nephron Tubule (PCT -> Loop of Henle -> DCT)
      ctx.strokeStyle = step === 1 ? mint : "rgba(104,184,230,0.52)";
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(TUBULE_PATH[0][0], TUBULE_PATH[0][1]);
      for (let i = 1; i < TUBULE_PATH.length - 1; i++) {
        ctx.lineTo(TUBULE_PATH[i][0], TUBULE_PATH[i][1]);
      }
      ctx.stroke();

      // 4. Peritubular Blood Capillary Wrapping Around Tubule (for Selective Reabsorption!)
      ctx.strokeStyle = step === 1 ? rose : "rgba(224,99,125,0.42)";
      ctx.lineWidth = step === 1 ? 3.5 : 2.2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(154, 134);
      ctx.bezierCurveTo(192, 166, 294, 166, 334, 134);
      ctx.stroke();
      ctx.setLineDash([]);

      // 5. Collecting Duct (Right vertical tube -> Urine to Ureter)
      ctx.strokeStyle = step === 2 ? gold : "#eab308";
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.moveTo(390, 60);
      ctx.lineTo(390, 226);
      ctx.stroke();

      // 6. Animated Particles Along the Nephron:
      // - Yellow Urea stays inside tubule all the way to Collecting Duct!
      // - Mint Glucose & Water cross OUT of the coiled tubule back into blood capillaries!
      for (let i = 0; i < 6; i++) {
        const t = (elapsed * 0.22 + i / 6) % 1;
        const [ux, uy] = samplePolyline(TUBULE_PATH, t);
        ctx.fillStyle = gold; // Urea stays in urine!
        ctx.beginPath();
        ctx.arc(ux, uy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Reabsorbed Glucose + Water jumping back from tubule into red Peritubular Capillaries!
      for (let i = 0; i < 4; i++) {
        const rt = (elapsed * 0.45 + i * 0.25) % 1;
        const rx = 186 + i * 36;
        const ry = 104 + rt * 52;
        ctx.fillStyle = i % 2 === 0 ? mint : cyan;
        ctx.beginPath();
        ctx.arc(rx, ry, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Clean Labels
      ctx.font = "700 8.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText("GLOMERULUS", 86, 48);
      ctx.fillText("BOWMAN'S CAPSULE", 86, 142);
      ctx.fillText("REABSORPTION → BLOOD", 244, 178);
      ctx.fillText("LOOP OF HENLE", 246, 232);
      ctx.fillText("COLLECTING DUCT", 390, 48);

      // Legend + Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.78)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(14, 248, 432, 38, 9);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.fillText(
        "● Urea (Excreted)   ● Glucose & Amino Acids (100% Reabsorbed)   ● Water (~99% Saved)",
        230,
        271
      );
      ctx.restore();

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: 60-FPS ARTIFICIAL KIDNEY (HEMODIALYSIS)
  // =========================================================
  function startDialysisCanvas() {
    const canvas = document.getElementById("dialysis-canvas");
    const box = document.getElementById("dialysis-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 460;
    let height = 300;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(170, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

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
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#2b7eb3" : "#68b8e6";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / 460) * dpr, 0, 0, (height / 300) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Dialyser Tank Filled With Fresh Dialysing Fluid (Zero Urea!)
      ctx.fillStyle = isLight ? "rgba(43,126,179,0.14)" : "rgba(104,184,230,0.16)";
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(124, 52, 212, 166, 18);
      ctx.fill();
      ctx.stroke();

      // Fresh Dialysate In (Bottom-Right) & Used Dialysate Out (Top-Left)
      ctx.strokeStyle = mint;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(336, 192);
      ctx.lineTo(404, 192);
      ctx.stroke();

      ctx.strokeStyle = gold;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(124, 78);
      ctx.lineTo(56, 78);
      ctx.stroke();

      // 2. Semi-Permeable Cellophane Tubes Carrying Patient's Blood Across Tank
      ctx.strokeStyle = rose;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(32, 134);
      ctx.lineTo(146, 134);
      ctx.stroke();

      // 3 Parallel Semi-Permeable Cellophane Tubes inside Dialysing Fluid
      [96, 134, 172].forEach((ty) => {
        ctx.strokeStyle = "rgba(224,99,125,0.68)";
        ctx.lineWidth = 6;
        ctx.setLineDash([6, 3]);
        ctx.beginPath();
        ctx.moveTo(146, 134);
        ctx.quadraticCurveTo(164, ty, 188, ty);
        ctx.lineTo(272, ty);
        ctx.quadraticCurveTo(296, ty, 314, 134);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Purified Blood Returning to Patient's Vein (Right)
      ctx.strokeStyle = mint;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(314, 134);
      ctx.lineTo(428, 134);
      ctx.stroke();

      // 3. Live Animated Blood Cells + Urea Diffusing OUT Through Semi-Permeable Walls!
      for (let i = 0; i < 6; i++) {
        const t = (elapsed * 0.32 + i / 6) % 1;
        const bx = 42 + t * 376;
        const lane = [96, 134, 172][i % 3];
        const by = bx > 158 && bx < 302 ? lane : 134;
        ctx.fillStyle = bx > 302 ? mint : rose;
        ctx.beginPath();
        ctx.arc(bx, by, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Toxic Yellow Urea Particles Diffusing OUT of tubes into Dialysing Fluid!
      for (let i = 0; i < 8; i++) {
        const dtNorm = (elapsed * 0.4 + i * 0.125) % 1;
        const ux = 174 + (i % 4) * 34;
        const startY = i < 4 ? 96 : 172;
        const uy = startY + (i < 4 ? -1 : 1) * (dtNorm * 28);
        ctx.fillStyle = gold;
        ctx.globalAlpha = 1 - dtNorm * 0.7;
        ctx.beginPath();
        ctx.arc(ux, uy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Labels
      ctx.font = "800 8.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText("DIALYSING FLUID (0 UREA)", 230, 42);
      ctx.fillStyle = rose;
      ctx.fillText("ARTERY IN", 72, 122);
      ctx.fillStyle = mint;
      ctx.fillText("CLEAN VEIN OUT", 386, 122);
      ctx.fillStyle = gold;
      ctx.fillText("USED + UREA", 76, 68);
      ctx.fillStyle = mint;
      ctx.fillText("FRESH FLUID IN", 384, 210);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.78)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(14, 248, 432, 38, 9);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.fillText("🔄 Urea Diffuses Out Across Semi-Permeable Tubes • NO Reabsorption in Dialysis!", 230, 271);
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

    document.querySelectorAll("[data-nstep]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.nephronStep = Number(b.getAttribute("data-nstep")) || 0;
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
