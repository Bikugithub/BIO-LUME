(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT RESPIRATORY SYSTEM DICTIONARY
  // (Class 9–10 Academic Standard • English, Hindi & Bengali)
  // =========================================================
  const RESP_DICT = {
    en: {
      chapterBadge: "Chapter 05 • NCERT Complete",
      title: "Human Respiratory System — Guided NCERT Chapter",
      subtitle:
        "Class 9–10 NCERT Respiration (Fig. 5.9), 60fps Inhalation & Exhalation Mechanics, Alveolar Gas Exchange, Breakdown of Glucose Pathways (Fig. 5.8), Comparative Tables & Exam Assessment",
      jump: {
        guide: "1. Core Concepts",
        atlas: "2. Respiratory Atlas",
        breath: "3. Breathing Mechanics",
        alveoli: "4. Alveoli & Glucose Pathways",
        vault: "5. Tables, Q&A & Assessment",
      },
      toggles: {
        pause: "Pause",
        play: "Resume",
        slowOn: "1× Normal",
        slowOff: "0.5× Slow",
        fsEnter: "Smartboard",
        fsExit: "Exit Full",
      },
      panelTitle: "Tap Part to Glow",
      guide: {
        eyebrow: "PART 1 • CORE CONCEPTS (NCERT CLASS 10 CH. 5)",
        heading: "Respiration in Human Beings — Energy, Airway & Gas Transport",
        intro:
          "Respiration is the biochemical process by which living cells break down food (such as glucose) to release energy in the form of ATP. In humans, a specialized respiratory system brings oxygen-rich air into the lungs and removes carbon dioxide efficiently.",
        cards: [
          {
            tag: "CONCEPT 1 • ATP ENERGY CURRENCY",
            title: "30.5 kJ/mol Energy Storage",
            body: "Energy released during cellular respiration is immediately used to synthesize ATP from ADP and inorganic phosphate. Breaking the terminal phosphate linkage in water releases ~30.5 kJ/mol of energy to drive cellular work.",
          },
          {
            tag: "CONCEPT 2 • AQUATIC VS. TERRESTRIAL",
            title: "Why Fishes Breathe Much Faster",
            body: "Dissolved oxygen in water is fairly low compared to oxygen in air. Therefore, aquatic organisms like fishes breathe much faster than terrestrial animals to extract enough oxygen.",
          },
          {
            tag: "CONCEPT 3 • RESIDUAL VOLUME",
            title: "Air Always Retained in Lungs",
            body: "During the breathing cycle, the lungs always retain a Residual Volume of air so that there is sufficient time for oxygen to be absorbed into blood and carbon dioxide to be released.",
          },
          {
            tag: "CONCEPT 4 • HEMOGLOBIN PIGMENT",
            title: "Why Diffusion Alone Is Not Enough",
            body: "In large animals, simple diffusion alone would take about 3 years for an O₂ molecule to reach our toes from our lungs. Respiratory pigment Hemoglobin in RBCs binds O₂ with high affinity.",
          },
        ],
      },
      atlasSec: {
        eyebrow: "PART 2 • NCERT FIG. 5.9",
        heading: "Human Respiratory System — Select & Glow Anatomical Atlas",
        subtitle:
          "Select any respiratory structure on the left panel to glow it in place, trace directional airflow, and read its exact NCERT function",
        readerHeading: "NCERT Pathway of Air (Nostrils → Alveoli)",
        hudDefault: "Tap any structure on the left to glow it & trace O₂ / CO₂ airflow",
        parts: {
          nasal: {
            name: "Nasal Passage",
            hud: "Nasal Passage: Fine hairs & mucus filter dust, warm & moisten incoming air",
          },
          pharynx: {
            name: "Pharynx & Larynx",
            hud: "Pharynx & Larynx (Voice Box): Common throat passage & sound-producing cartilage box",
          },
          trachea: {
            name: "Trachea (Rings)",
            hud: "Trachea (Windpipe): Supported by C-shaped rings of cartilage so air passage never collapses",
          },
          bronchi: {
            name: "Bronchi & Bronchioles",
            hud: "Bronchi & Bronchioles: Divide inside lungs into smaller tubes ending in balloon-like alveoli",
          },
          alveoli: {
            name: "Alveolar Sacs",
            hud: "Alveoli (~80 m² surface area): Thin-walled air sacs surrounded by dense blood capillaries",
          },
          lungs: {
            name: "Lungs & Rib Cage",
            hud: "Lungs & Rib Cage: Spongy elastic lungs protected inside the bony thoracic rib cage",
          },
          diaphragm: {
            name: "Diaphragm",
            hud: "Diaphragm: Muscular dome-shaped floor of the chest cavity that flattens during inhalation",
          },
        },
        card1: {
          tag: "NCERT HIGHLIGHT • CARTILAGE RINGS",
          title: "Why the Trachea Does Not Collapse",
          summary:
            "Rings of cartilage are present in the throat (Trachea). These C-shaped incomplete cartilaginous rings keep the airway open and ensure that the air-passage does not collapse even when there is little or no air in it.",
          fact: "NCERT Question: Rings of cartilage ensure the air-passage does not collapse.",
        },
        card2: {
          tag: "MAXIMIZING EXCHANGE SURFACE",
          title: "Millions of Balloon-Like Alveoli",
          summary:
            "Within the lungs, the passage divides into smaller and smaller tubes (bronchioles) which finally terminate in balloon-like structures called Alveoli. If spread out, human alveolar walls would cover about 80 m²—maximizing gas exchange.",
          fact: "Alveolar walls are 1-cell thin and wrapped in an extensive network of blood vessels.",
        },
        notes: [
          {
            title: "1. Nostrils & Nasal Passage (Filtration)",
            html: `<p>Air enters through the nostrils, where fine hairs and mucus line the passage to filter dust and microbes while warming the air.</p>`,
          },
          {
            title: "2. Pharynx, Larynx & Trachea",
            html: `<p>Air passes through the throat (<strong>Pharynx</strong> and <strong>Larynx</strong>) into the <strong>Trachea</strong>, which is reinforced by C-shaped <strong>rings of cartilage</strong>.</p>`,
          },
          {
            title: "3. Bronchi → Bronchioles → Alveoli",
            html: `<p>The trachea divides into left and right <strong>Bronchi</strong> entering each lung, branching into fine <strong>Bronchioles</strong> that end in cluster-like <strong>Alveoli</strong>.</p>`,
          },
          {
            title: "4. Role of Ribs & Diaphragm",
            html: `<p>Muscles between the <strong>Ribs</strong> and the dome-shaped <strong>Diaphragm</strong> change the volume of the chest cavity to draw air in and push air out.</p>`,
          },
        ],
      },
      breathSec: {
        eyebrow: "PART 3 • MECHANISM OF BREATHING",
        heading: "Inhalation & Exhalation — Rib Cage, Diaphragm & Residual Volume",
        subtitle:
          "Watch synchronized rib elevation, diaphragm flattening, and lung expansion during Inhalation vs. dome relaxation during Exhalation",
        phaseTitle: "Breathing Phase Control",
        rateTitle: "Breathing Rate (Breaths / Min)",
        modes: {
          auto: "Auto Cycle",
          inhale: "Inhalation (In)",
          exhale: "Exhalation (Out)",
        },
        presets: {
          sleep: "Sleep (12)",
          rest: "Rest (15)",
          exercise: "Exercise (32)",
        },
        rateStates: {
          low: "Deep Rest",
          normal: "Normal Rest",
          high: "Active Exercise",
        },
        canvasLabels: {
          inhaleBanner: "INHALATION • CHEST CAVITY EXPANDS (O₂ IN)",
          exhaleBanner: "EXHALATION • CHEST CAVITY CONTRACTS (CO₂ OUT)",
          ribsUp: "Ribs Lift Up & Out",
          ribsDown: "Ribs Move Down & In",
          diaphFlat: "Diaphragm Flattens ↓",
          diaphDome: "Diaphragm Relaxes (Dome) ↑",
          resVol: "Residual Volume (Always Retained)",
          inhaleHud: "Inhalation: Ribs lift up & out + Diaphragm flattens → Chest volume ↑ → Air rushes into lungs",
          exhaleHud: "Exhalation: Ribs move down & in + Diaphragm arches up → Chest volume ↓ → CO₂ pushed out",
        },
        card1: {
          tag: "STEP 1 • INHALATION (TAKING AIR IN)",
          title: "Ribs Lift Upward & Diaphragm Flattens",
          summary:
            "When we breathe in, muscles between the ribs contract to lift the ribs upward and outward, while the dome-shaped Diaphragm contracts and flattens downward. As a result, the chest cavity becomes larger and air is sucked into the lungs, filling the expanded alveoli.",
          fact: "Increased chest volume lowers air pressure inside the lungs below atmospheric pressure.",
        },
        card2: {
          tag: "STEP 2 • EXHALATION & RESIDUAL VOLUME",
          title: "Elastic Recoil & Why Lungs Never Empty Completely",
          summary:
            "When we breathe out, the ribs move downward and inward and the Diaphragm relaxes back into its dome shape, reducing chest volume and pushing air out. Crucially, the lungs always keep a Residual Volume of air so gas exchange continues uninterrupted.",
          fact: "Typical adult resting breathing rate is ~12–16 breaths per minute, rising to 30+ during exercise.",
        },
      },
      alvSec: {
        eyebrow: "PART 4 • ALVEOLI & CELLULAR RESPIRATION",
        heading: "Alveolar Gas Exchange & Breakdown of Glucose Pathways (NCERT Fig. 5.8)",
        subtitle:
          "Zoom into a balloon-like Alveolus wrapped in blood capillaries, then compare the 3 NCERT pathways of Pyruvate breakdown",
        alvTitle: "A • ALVEOLAR GAS EXCHANGE (ALVEOLUS ↔ BLOOD CAPILLARY)",
        alvCtrlTitle: "Focus Gas Diffusion",
        alvModes: {
          both: { btn: "Both Gases", pill: "O₂ Uptake & CO₂ Release" },
          o2: { btn: "O₂ → Hemoglobin", pill: "O₂ Diffuses Into RBC Hemoglobin" },
          co2: { btn: "CO₂ → Alveolus", pill: "CO₂ Diffuses From Plasma to Alveolus" },
        },
        alvCanvas: {
          title: "ALVEOLUS & BLOOD CAPILLARY EXCHANGE",
          alveolus: "Alveolar Air Sac (High O₂)",
          capillary: "Blood Capillary",
          o2Label: "O₂ → Binds Hemoglobin (RBC)",
          co2Label: "CO₂ → Dissolved in Plasma",
          hud: "O₂ diffuses from Alveolus into RBCs (forming Oxyhemoglobin); CO₂ diffuses from Plasma into Alveolus",
        },
        alvCard1: {
          tag: "DIFFUSION GRADIENT • ALVEOLI",
          title: "How O₂ Enters Blood & CO₂ Leaves Blood",
          summary:
            "Blood brings carbon dioxide from the rest of the body for release into the alveoli, and the oxygen in the alveolar air is taken up by blood in the alveolar blood vessels to be transported to all cells in the body.",
          fact: "Gases move from higher concentration to lower concentration across the 1-cell-thin alveolar wall.",
        },
        alvCard2: {
          tag: "TRANSPORT OF O₂ VS. CO₂",
          title: "Hemoglobin (for O₂) vs. Blood Plasma (for CO₂)",
          summary:
            "• Oxygen (O₂): Has low solubility in water, so it is carried mainly by Hemoglobin inside Red Blood Cells.\n• Carbon Dioxide (CO₂): Is more soluble in water than O₂ and is therefore transported mostly in dissolved form in our blood plasma.",
          fact: "NCERT Important Point: CO₂ is transported mostly in dissolved form in blood.",
        },
        glucTitle: "B • BREAKDOWN OF GLUCOSE BY VARIOUS PATHWAYS (NCERT FIG. 5.8)",
        glucCtrlTitle: "Select Pyruvate Pathway",
        glucModes: {
          aerobic: { btn: "Presence of O₂", pill: "Presence of O₂ (Mitochondria)" },
          muscle: { btn: "Lack of O₂ (Muscle)", pill: "Lack of O₂ (Human Muscle Cells)" },
          yeast: { btn: "Absence of O₂ (Yeast)", pill: "Absence of O₂ (Yeast Fermentation)" },
        },
        glucCanvas: {
          title: "BREAKDOWN OF GLUCOSE BY VARIOUS PATHWAYS (NCERT FIG. 5.8)",
          glucose: "Glucose (6-Carbon)",
          cytoplasm: "In Cytoplasm",
          pyruvate: "Pyruvate (3-Carbon) + Energy",
          p1Title: "Absence of O₂ (Yeast)",
          p1Out: "Ethanol (2-C) + CO₂ + Energy",
          p2Title: "Lack of O₂ (Muscle Cells)",
          p2Out: "Lactic Acid (3-C) + Energy",
          p3Title: "Presence of O₂ (Mitochondria)",
          p3Out: "CO₂ + Water + High Energy (38 ATP)",
          hud: {
            aerobic: "Aerobic (Mitochondria): Complete breakdown of Pyruvate into CO₂ + H₂O + High Energy",
            muscle: "Lack of O₂ (Muscle): Pyruvate converts to 3-carbon Lactic Acid + Energy (causes muscle cramps)",
            yeast: "Fermentation (Yeast): Pyruvate converts to 2-carbon Ethanol + CO₂ + Energy",
          },
        },
        glucCard1: {
          tag: "STEP 1 • COMMON IN ALL ORGANISMS",
          title: "Glycolysis in Cytoplasm (Glucose → Pyruvate)",
          summary:
            "The first step in all organisms is the breakdown of Glucose (a 6-carbon molecule) into a 3-carbon molecule called Pyruvate, releasing a small amount of energy. This step takes place in the Cytoplasm and does not require oxygen.",
          fact: "After Pyruvate is formed, its fate depends on the presence or absence of oxygen.",
        },
        glucCard2: {
          tag: "THREE FATES OF PYRUVATE • NCERT FIG. 5.8",
          title: "Mitochondria vs. Muscle Cells vs. Yeast",
          summary:
            "1. Presence of O₂ (Mitochondria): Breaks down Pyruvate completely into 3 molecules of CO₂ + Water + High Energy.\n2. Lack of O₂ (Human Muscle Cells): Converts Pyruvate into Lactic Acid (3-carbon), causing cramps during sudden exercise.\n3. Absence of O₂ (Yeast): Converts Pyruvate into Ethanol (2-carbon) + CO₂ (Fermentation).",
          fact: "Aerobic respiration releases much greater energy than anaerobic respiration.",
        },
      },
      vaultSec: {
        eyebrow: "PART 5 • REVISION & ASSESSMENT",
        heading: "Comparative Tables, Official NCERT Q&A & Chapter Assessment",
        subtitle:
          "Master NCERT comparisons of Aerobic vs. Anaerobic Respiration and Inhalation vs. Exhalation, official textbook Q&A, and an 8-question evaluation",
        compHeading1: "1. Aerobic Respiration vs. Anaerobic Respiration",
        compHeaders1: ["Feature", "Aerobic Respiration", "Anaerobic Respiration"],
        compRows1: [
          ["Presence of Oxygen", "Takes place in the presence of O₂", "Takes place in the absence or lack of O₂"],
          ["Site in Cell", "Begins in Cytoplasm; completes in Mitochondria", "Occurs entirely in the Cytoplasm"],
          ["End Products", "Carbon dioxide (CO₂) and Water (H₂O)", "Ethanol + CO₂ (in Yeast) or Lactic Acid (in Muscles)"],
          ["Breakdown of Glucose", "Complete breakdown of glucose", "Incomplete breakdown of glucose"],
          ["Energy Released", "Very high amount of energy (38 ATP)", "Much less energy (2 ATP)"],
        ],
        compHeading2: "2. Mechanism of Breathing: Inhalation vs. Exhalation",
        compHeaders2: ["Feature", "Inhalation (Breathing In)", "Exhalation (Breathing Out)"],
        compRows2: [
          ["Rib Cage Movement", "Ribs lift upward and outward", "Ribs move downward and inward"],
          ["Diaphragm Shape", "Contracts and flattens downward", "Relaxes and arches upward into a dome"],
          ["Chest Cavity Volume", "Increases (expands)", "Decreases (contracts)"],
          ["Air Flow Direction", "Air rushes from outside into the alveoli", "Air is pushed out from alveoli through nostrils"],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. What advantage over an aquatic organism does a terrestrial organism have with regard to obtaining oxygen for respiration? (NCERT In-Text)",
            a: "Terrestrial organisms breathe oxygen directly from the atmosphere, which contains about 21% oxygen. Aquatic organisms use oxygen dissolved in water, where the concentration is very low—so aquatic animals must breathe much faster.",
          },
          {
            q: "2. What are the different ways in which glucose is oxidised to provide energy in various organisms? (NCERT In-Text)",
            a: "First, 6-carbon Glucose breaks down into 3-carbon Pyruvate in the cytoplasm. Then: (1) In presence of O₂ (Mitochondria) → CO₂ + Water + High Energy. (2) In lack of O₂ (Human Muscles) → Lactic Acid + Energy. (3) In absence of O₂ (Yeast) → Ethanol + CO₂ + Energy.",
          },
          {
            q: "3. How is oxygen and carbon dioxide transported in human beings? (NCERT In-Text)",
            a: "Oxygen is bound to the respiratory pigment Hemoglobin present in Red Blood Cells and carried to tissues. Carbon dioxide is more soluble in water and is transported mostly in dissolved form in our blood plasma.",
          },
          {
            q: "4. How are the lungs designed in human beings to maximise the area for exchange of gases? (NCERT In-Text)",
            a: "Inside the lungs, bronchi divide into smaller bronchioles ending in millions of balloon-like Alveoli. Their folded, 1-cell-thin walls provide an enormous surface area (~80 m²) and are surrounded by a dense network of blood capillaries.",
          },
          {
            q: "5. Why do the walls of the trachea not collapse when there is less air in it? (NCERT Exemplar)",
            a: "The walls of the trachea are supported by C-shaped rings of cartilage which keep the air passage open and prevent it from collapsing.",
          },
        ],
        quiz: {
          title: "NCERT Chapter Assessment (8 Questions)",
          correctMsg: "Correct! Well understood.",
          wrongMsg: "Not quite — review the explanation below.",
          nextBtn: "Next Question",
          restartBtn: "Restart Assessment",
          scoreLabel: "Score",
          questions: [
            {
              q: "The breakdown of Pyruvate to give carbon dioxide, water, and energy takes place in:",
              options: ["Cytoplasm", "Mitochondria", "Chloroplast", "Nucleus"],
              answer: 1,
              explain: "NCERT Exercise Q.2: Aerobic breakdown of Pyruvate occurs inside Mitochondria.",
            },
            {
              q: "Which structure prevents the trachea (windpipe) from collapsing when there is little air inside?",
              options: ["Alveoli", "Rings of cartilage", "Diaphragm", "Villi"],
              answer: 1,
              explain: "C-shaped rings of cartilage keep the trachea open at all times.",
            },
            {
              q: "During sudden vigorous exercise, lack of oxygen in human muscle cells converts Pyruvate into:",
              options: ["Ethanol (2-carbon)", "Lactic Acid (3-carbon)", "Glucose (6-carbon)", "Urea"],
              answer: 1,
              explain: "Lack of O₂ in muscle cells forms 3-carbon Lactic Acid, which can cause muscle cramps.",
            },
            {
              q: "How is Carbon Dioxide (CO₂) mostly transported in human blood?",
              options: ["Bound to platelets", "Dissolved in blood plasma", "Inside lymph only", "As solid crystals"],
              answer: 1,
              explain: "Because CO₂ is more soluble in water than O₂, it is mostly transported dissolved in blood plasma.",
            },
            {
              q: "What happens to the Diaphragm and Ribs during Inhalation?",
              options: [
                "Diaphragm flattens downward; ribs lift upward & outward",
                "Diaphragm arches upward; ribs move downward",
                "Both remain completely stationary",
                "Lungs shrink completely",
              ],
              answer: 0,
              explain: "During inhalation, ribs lift up/out and the diaphragm flattens, expanding the chest cavity.",
            },
            {
              q: "Why do lungs always retain a Residual Volume of air during the breathing cycle?",
              options: [
                "To make the chest heavier",
                "To provide sufficient time for O₂ absorption and CO₂ release",
                "To stop blood circulation",
                "To digest food",
              ],
              answer: 1,
              explain: "Residual volume ensures continuous gas exchange between breaths.",
            },
            {
              q: "In Yeast fermentation (absence of O₂), Pyruvate breaks down into:",
              options: ["Lactic acid + Water", "Ethanol + CO₂ + Energy", "Glucose + O₂", "Starch + Water"],
              answer: 1,
              explain: "Yeast converts 3-carbon Pyruvate into 2-carbon Ethanol and Carbon Dioxide.",
            },
            {
              q: "How much energy is released when the terminal phosphate linkage in ATP is broken using water?",
              options: ["3.05 kJ/mol", "30.5 kJ/mol", "305 kJ/mol", "0.35 kJ/mol"],
              answer: 1,
              explain: "NCERT Class 10 Ch. 5 states that breaking the terminal phosphate linkage in ATP releases 30.5 kJ/mol.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 05 • संपूर्ण NCERT",
      title: "मानव श्वसन तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "कक्षा 9–10 NCERT श्वसन (चित्र 5.9), 60fps अंतःश्वसन व उच्छ्वसन यांत्रिकी, कूपिका गैस विनिमय, ग्लूकोज़ विखंडन के विभिन्न पथ (चित्र 5.8), तुलनात्मक सारणी व मूल्यांकन",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        atlas: "2. श्वसन एटलस",
        breath: "3. श्वास क्रियाविधि",
        alveoli: "4. कूपिका व ग्लूकोज़ पथ",
        vault: "5. सारणी, प्रश्न व मूल्यांकन",
      },
      toggles: {
        pause: "रोकें",
        play: "चलाएँ",
        slowOn: "1× सामान्य",
        slowOff: "0.5× धीमा",
        fsEnter: "स्मार्टबोर्ड",
        fsExit: "बाहर निकलें",
      },
      panelTitle: "भाग चुनें (ग्लो)",
      guide: {
        eyebrow: "भाग 1 • मूल अवधारणाएँ (NCERT कक्षा 10 अध्याय 5)",
        heading: "मानव में श्वसन — ऊर्जा, वायुमार्ग एवं गैस परिवहन",
        intro:
          "श्वसन वह जैव-रासायनिक प्रक्रिया है जिसमें जीवित कोशिकाएँ ग्लूकोज़ का विखंडन करके ATP के रूप में ऊर्जा उत्पन्न करती हैं। मानव श्वसन तंत्र फेफड़ों तक ऑक्सीजन पहुँचाता है और कार्बन डाइऑक्साइड बाहर निकालता है।",
        cards: [
          {
            tag: "अवधारणा 1 • ATP ऊर्जा मुद्रा",
            title: "30.5 kJ/mol ऊर्जा संचय",
            body: "कोशिकीय श्वसन में मुक्त ऊर्जा से ADP और अकार्बनिक फॉस्फेट मिलकर ATP बनाते हैं। जल की उपस्थिति में अंत्य फॉस्फेट सहलग्नता टूटने पर 30.5 kJ/mol ऊर्जा मुक्त होती है।",
          },
          {
            tag: "अवधारणा 2 • जलीय बनाम स्थलीय जीव",
            title: "मछलियों की श्वास दर तेज़ क्यों होती है",
            body: "जल में विलेय ऑक्सीजन की मात्रा वायु की तुलना में बहुत कम होती है। इसलिए जलीय जीवों की श्वास दर स्थलीय जीवों की अपेक्षा कहीं अधिक तेज़ होती है।",
          },
          {
            tag: "अवधारणा 3 • अवशिष्ट आयतन (Residual Volume)",
            title: "फेफड़ों में सदैव वायु का शेष रहना",
            body: "श्वास चक्र के समय फेफड़ों में सदैव वायु का अवशिष्ट आयतन रहता है जिससे ऑक्सीजन के अवशोषण तथा कार्बन डाइऑक्साइड के मोचन के लिए पर्याप्त समय मिल जाता है।",
          },
          {
            tag: "अवधारणा 4 • श्वसन वर्णक हीमोग्लोबिन",
            title: "केवल विसरण पर्याप्त क्यों नहीं",
            body: "केवल विसरण द्वारा फेफड़ों से पैरों के अँगूठे तक ऑक्सीजन के एक अणु को पहुँचने में लगभग 3 वर्ष लग जाएँगे। RBC में उपस्थित हीमोग्लोबिन ऑक्सीजन का तेज़ी से वहन करता है।",
          },
        ],
      },
      atlasSec: {
        eyebrow: "भाग 2 • NCERT चित्र 5.9",
        heading: "मानव श्वसन तंत्र — सेलेक्ट व ग्लो एटलस",
        subtitle:
          "बाएँ पैनल से किसी भी श्वसन अंग को चुनें — वह चमकने लगेगा, वायु प्रवाह दिखेगा और उसका NCERT कार्य सामने आएगा",
        readerHeading: "NCERT वायु मार्ग (नासाद्वार → कूपिका)",
        hudDefault: "बाएँ पैनल से किसी भी भाग को चुनें — वह चमकने लगेगा और O₂ / CO₂ प्रवाह दिखेगा",
        parts: {
          nasal: { name: "नासाद्वार व मार्ग", hud: "नासामार्ग: महीन बाल व श्लेष्मा धूलकणों को छानते हैं और वायु को नम बनाते हैं" },
          pharynx: { name: "ग्रसनी व कंठ", hud: "ग्रसनी व कंठ (Larynx): वायु को श्वासनली में भेजने वाला मार्ग एवं ध्वनि पेटिका" },
          trachea: { name: "श्वासनली (वलय)", hud: "श्वासनली (Trachea): C-आकार के उपास्थि वलय जो वायुमार्ग को निपातित (पिचकने) नहीं देते" },
          bronchi: { name: "श्वसनी व श्वसनिका", hud: "श्वसनी (Bronchi) व श्वसनिकाएँ: फेफड़ों के भीतर छोटी नलिकाओं में विभाजित होकर कूपिकाओं में खुलती हैं" },
          alveoli: { name: "कूपिका कोष", hud: "कूपिकाएँ (~80 m² क्षेत्रफल): गुब्बारे जैसी पतली भित्ति वाली संरचनाएँ जो रक्त केशिकाओं से घिरी हैं" },
          lungs: { name: "फेफड़े व पसली पिंजर", hud: "फेफड़े व पसली पिंजर: वक्ष गुहा में सुरक्षित स्पंजी व लचीले फेफड़े" },
          diaphragm: { name: "मध्यपट (डायफ्राम)", hud: "डायफ्राम: वक्ष गुहा के नीचे पेशीय गुंबदाकार परत जो अंतःश्वसन में चपटी हो जाती है" },
        },
        card1: {
          tag: "NCERT मुख्य बिंदु • उपास्थि वलय",
          title: "श्वासनली (Trachea) पिचकती क्यों नहीं",
          summary:
            "कंठ व श्वासनली में उपास्थि के वलय (Rings of Cartilage) उपस्थित होते हैं। यह सुनिश्चित करते हैं कि वायु कम होने पर भी वायुमार्ग निपातित (पिचक) न हो।",
          fact: "NCERT प्रश्न: उपास्थि वलय वायुमार्ग को पिचकने से बचाते हैं।",
        },
        card2: {
          tag: "अधिकतम विनिमय सतह",
          title: "लाखों गुब्बारे जैसी कूपिकाएँ (Alveoli)",
          summary:
            "फेफड़ों के अंदर मार्ग छोटी-छोटी नलिकाओं में विभाजित हो जाता है जो अंत में गुब्बारे जैसी रचनाओं में अंतकृत हो जाता है जिन्हें कूपिका कहते हैं। यदि कूपिकाओं की सतह को फैला दिया जाए तो यह लगभग 80 वर्ग मीटर क्षेत्र ढक लेगी।",
          fact: "कूपिका की भित्ति अत्यंत पतली होती है और रुधिर वाहिकाओं के विस्तृत जाल से घिरी रहती है।",
        },
        notes: [
          {
            title: "1. नासाद्वार एवं नासामार्ग (छानना)",
            html: `<p>वायु नासाद्वार से प्रवेश करती है, जहाँ महीन बाल और श्लेष्मा धूलकणों व रोगाणुओं को रोकते हैं।</p>`,
          },
          {
            title: "2. ग्रसनी, कंठ एवं श्वासनली",
            html: `<p>ग्रसनी और कंठ से होकर वायु <strong>श्वासनली (Trachea)</strong> में जाती है, जिसमें <strong>उपास्थि के वलय</strong> होते हैं।</p>`,
          },
          {
            title: "3. श्वसनी → श्वसनिका → कूपिका",
            html: `<p>फेफड़ों में श्वासनली <strong>श्वसनी (Bronchi)</strong> व <strong>श्वसनिकाओं</strong> में बँटकर <strong>कूपिकाओं (Alveoli)</strong> में समाप्त होती है।</p>`,
          },
          {
            title: "4. पसलियों व डायफ्राम की भूमिका",
            html: `<p><strong>पसलियाँ</strong> और गुंबदाकार <strong>डायफ्राम</strong> वक्ष गुहा का आयतन बढ़ाकर वायु अंदर खींचते हैं और घटाकर बाहर निकालते हैं।</p>`,
          },
        ],
      },
      breathSec: {
        eyebrow: "भाग 3 • श्वास क्रियाविधि",
        heading: "अंतःश्वसन व उच्छ्वसन — पसली पिंजर, डायफ्राम एवं अवशिष्ट आयतन",
        subtitle:
          "अंतःश्वसन में पसलियों के ऊपर उठने व डायफ्राम के चपटे होने तथा उच्छ्वसन में पुनः गुंबदाकार होने की यांत्रिकी देखें",
        phaseTitle: "श्वास चरण नियंत्रण",
        rateTitle: "श्वास दर (प्रति मिनट श्वास)",
        modes: {
          auto: "स्वतः चक्र",
          inhale: "अंतःश्वसन (अंदर)",
          exhale: "उच्छ्वसन (बाहर)",
        },
        presets: {
          sleep: "नींद (12)",
          rest: "विश्राम (15)",
          exercise: "व्यायाम (32)",
        },
        rateStates: {
          low: "गहरा विश्राम",
          normal: "सामान्य विश्राम",
          high: "तेज़ व्यायाम",
        },
        canvasLabels: {
          inhaleBanner: "अंतःश्वसन • वक्ष गुहा फैलती है (O₂ अंदर)",
          exhaleBanner: "उच्छ्वसन • वक्ष गुहा सिकुड़ती है (CO₂ बाहर)",
          ribsUp: "पसलियाँ ऊपर व बाहर उठती हैं",
          ribsDown: "पसलियाँ नीचे व अंदर जाती हैं",
          diaphFlat: "डायफ्राम चपटा होता है ↓",
          diaphDome: "डायफ्राम गुंबदाकार होता है ↑",
          resVol: "अवशिष्ट आयतन (सदैव शेष)",
          inhaleHud: "अंतःश्वसन: पसलियाँ ऊपर उठती हैं + डायफ्राम चपटा → वक्ष आयतन ↑ → वायु फेफड़ों में आती है",
          exhaleHud: "उच्छ्वसन: पसलियाँ नीचे जाती हैं + डायफ्राम गुंबदाकार → वक्ष आयतन ↓ → CO₂ बाहर निकलती है",
        },
        card1: {
          tag: "चरण 1 • अंतःश्वसन (वायु अंदर लेना)",
          title: "पसलियाँ ऊपर उठती हैं व डायफ्राम चपटा होता है",
          summary:
            "जब हम श्वास अंदर लेते हैं, हमारी पसलियाँ ऊपर उठती हैं और हमारा डायफ्राम चपटा हो जाता है, जिसके परिणामस्वरूप वक्ष गुहा बड़ी हो जाती है। इस कारण वायु फेफड़ों के अंदर चूस ली जाती है और विस्तृत कूपिकाओं को भर लेती है।",
          fact: "वक्ष गुहा का आयतन बढ़ने से फेफड़ों के अंदर वायुदाब कम हो जाता है।",
        },
        card2: {
          tag: "चरण 2 • उच्छ्वसन एवं अवशिष्ट आयतन",
          title: "फेफड़े पूरी तरह खाली क्यों नहीं होते",
          summary:
            "श्वास बाहर छोड़ते समय पसलियाँ नीचे आती हैं और डायफ्राम पुनः गुंबदाकार हो जाता है, जिससे वायु बाहर निकल जाती है। फेफड़े सदैव वायु का एक अवशिष्ट आयतन (Residual Volume) बनाए रखते हैं ताकि गैस विनिमय निरंतर चलता रहे।",
          fact: "स्वस्थ वयस्क की सामान्य श्वास दर ~12–16 प्रति मिनट होती है।",
        },
      },
      alvSec: {
        eyebrow: "भाग 4 • कूपिका एवं कोशिकीय श्वसन",
        heading: "कूपिका गैस विनिमय एवं ग्लूकोज़ विखंडन के विभिन्न पथ (NCERT चित्र 5.8)",
        subtitle:
          "रक्त केशिकाओं से घिरी कूपिका में O₂ व CO₂ का विसरण देखें और पायरुवेट विखंडन के 3 NCERT पथों की तुलना करें",
        alvTitle: "A • कूपिका गैस विनिमय (कूपिका ↔ रक्त केशिका)",
        alvCtrlTitle: "गैस विसरण चुनें",
        alvModes: {
          both: { btn: "दोनों गैसें", pill: "O₂ अवशोषण व CO₂ मोचन" },
          o2: { btn: "O₂ → हीमोग्लोबिन", pill: "O₂ का RBC हीमोग्लोबिन में प्रवेश" },
          co2: { btn: "CO₂ → कूपिका", pill: "CO₂ का प्लाज़्मा से कूपिका में विसरण" },
        },
        alvCanvas: {
          title: "कूपिका एवं रक्त केशिका में गैस विनिमय",
          alveolus: "कूपिका वायुकोष (उच्च O₂)",
          capillary: "रक्त केशिका",
          o2Label: "O₂ → हीमोग्लोबिन से जुड़ती है",
          co2Label: "CO₂ → प्लाज़्मा में विलेय रूप से",
          hud: "O₂ कूपिका से RBC (हीमोग्लोबिन) में जाती है; CO₂ प्लाज़्मा से निकलकर कूपिका में आती है",
        },
        alvCard1: {
          tag: "विसरण प्रवणता • कूपिका",
          title: "O₂ रक्त में कैसे जाती है व CO₂ कैसे निकलती है",
          summary:
            "रुधिर शेष शरीर से कार्बन डाइऑक्साइड कूपिकाओं में छोड़ने के लिए लाता है और कूपिका वायु का ऑक्सीजन कूपिका रुधिर वाहिकाओं द्वारा शरीर की सभी कोशिकाओं तक ले जाया जाता है।",
          fact: "गैसें उच्च सांद्रता से निम्न सांद्रता की ओर पतली कूपिका भित्ति से विसरित होती हैं।",
        },
        alvCard2: {
          tag: "O₂ बनाम CO₂ का परिवहन",
          title: "हीमोग्लोबिन (O₂ हेतु) बनाम प्लाज़्मा (CO₂ हेतु)",
          summary:
            "• ऑक्सीजन (O₂): जल में कम विलेय होने के कारण मुख्यतः RBC के हीमोग्लोबिन द्वारा ले जाई जाती है।\n• कार्बन डाइऑक्साइड (CO₂): जल में अधिक विलेय होने के कारण हमारे रुधिर प्लाज़्मा में विलेय अवस्था में वहन होती है।",
          fact: "NCERT महत्वपूर्ण बिंदु: CO₂ का परिवहन मुख्यतः रुधिर में विलेय रूप से होता है।",
        },
        glucTitle: "B • भिन्न पथों द्वारा ग्लूकोज़ का विखंडन (NCERT चित्र 5.8)",
        glucCtrlTitle: "पायरुवेट विखंडन पथ चुनें",
        glucModes: {
          aerobic: { btn: "O₂ की उपस्थिति", pill: "O₂ की उपस्थिति (माइटोकॉन्ड्रिया)" },
          muscle: { btn: "O₂ का अभाव (पेशी)", pill: "O₂ का अभाव (मानव पेशी कोशिका)" },
          yeast: { btn: "O₂ की अनुपस्थिति (यीस्ट)", pill: "O₂ की अनुपस्थिति (यीस्ट किण्वन)" },
        },
        glucCanvas: {
          title: "भिन्न पथों द्वारा ग्लूकोज़ का विखंडन (NCERT चित्र 5.8)",
          glucose: "ग्लूकोज़ (6-कार्बन)",
          cytoplasm: "कोशिकाद्रव्य में",
          pyruvate: "पायरुवेट (3-कार्बन) + ऊर्जा",
          p1Title: "O₂ की अनुपस्थिति (यीस्ट)",
          p1Out: "इथेनॉल (2-C) + CO₂ + ऊर्जा",
          p2Title: "O₂ का अभाव (पेशी कोशिका)",
          p2Out: "लैक्टिक अम्ल (3-C) + ऊर्जा",
          p3Title: "O₂ की उपस्थिति (माइटोकॉन्ड्रिया)",
          p3Out: "CO₂ + जल + अधिक ऊर्जा (38 ATP)",
          hud: {
            aerobic: "वायवीय (माइटोकॉन्ड्रिया): पायरुवेट का पूर्ण विखंडन → CO₂ + जल + अधिक ऊर्जा",
            muscle: "O₂ का अभाव (पेशी): पायरुवेट → 3-कार्बन लैक्टिक अम्ल + ऊर्जा (पेशियों में क्रैंप)",
            yeast: "किण्वन (यीस्ट): पायरुवेट → 2-कार्बन इथेनॉल + CO₂ + ऊर्जा",
          },
        },
        glucCard1: {
          tag: "चरण 1 • सभी जीवों में समान",
          title: "कोशिकाद्रव्य में ग्लाइकोलाइसिस (ग्लूकोज़ → पायरुवेट)",
          summary:
            "सभी जीवों में प्रथम चरण ग्लूकोज़ (6-कार्बन अणु) का 3-कार्बन अणु पायरुवेट में विखंडन है। यह प्रक्रम कोशिकाद्रव्य (Cytoplasm) में होता है।",
          fact: "इसके पश्चात पायरुवेट का विखंडन ऑक्सीजन की उपस्थिति या अनुपस्थिति पर निर्भर करता है।",
        },
        glucCard2: {
          tag: "पायरुवेट के तीन पथ • NCERT चित्र 5.8",
          title: "माइटोकॉन्ड्रिया बनाम पेशी कोशिका बनाम यीस्ट",
          summary:
            "1. O₂ की उपस्थिति (माइटोकॉन्ड्रिया): पायरुवेट का विखंडन होकर CO₂ के 3 अणु + जल + अत्यधिक ऊर्जा बनती है।\n2. O₂ का अभाव (पेशी कोशिका): पायरुवेट लैक्टिक अम्ल (3-कार्बन) में बदलता है जिससे क्रैंप होता है।\n3. O₂ की अनुपस्थिति (यीस्ट): पायरुवेट इथेनॉल (2-कार्बन) + CO₂ में बदलता है।",
          fact: "वायवीय श्वसन में अवायवीय श्वसन की अपेक्षा बहुत अधिक ऊर्जा मुक्त होती है।",
        },
      },
      vaultSec: {
        eyebrow: "भाग 5 • पुनरावृत्ति एवं मूल्यांकन",
        heading: "तुलनात्मक सारणी, आधिकारिक NCERT प्रश्न-उत्तर एवं अध्याय मूल्यांकन",
        subtitle: "वायवीय व अवायवीय श्वसन तथा अंतःश्वसन व उच्छ्वसन की तुलना, पाठ्यपुस्तक प्रश्न-उत्तर और 8 प्रश्नों का मूल्यांकन",
        compHeading1: "1. वायवीय श्वसन बनाम अवायवीय श्वसन",
        compHeaders1: ["विशेषता", "वायवीय श्वसन (Aerobic)", "अवायवीय श्वसन (Anaerobic)"],
        compRows1: [
          ["ऑक्सीजन की उपस्थिति", "O₂ की उपस्थिति में होता है", "O₂ की अनुपस्थिति या अभाव में होता है"],
          ["कोशिका में स्थान", "कोशिकाद्रव्य में प्रारंभ होकर माइटोकॉन्ड्रिया में पूर्ण", "केवल कोशिकाद्रव्य (Cytoplasm) में होता है"],
          ["अंतिम उत्पाद", "कार्बन डाइऑक्साइड (CO₂) एवं जल (H₂O)", "इथेनॉल + CO₂ (यीस्ट) या लैक्टिक अम्ल (पेशी)"],
          ["ग्लूकोज़ का विखंडन", "पूर्ण ऑक्सीकरण", "अपूर्ण विखंडन"],
          ["मुक्त ऊर्जा", "अत्यधिक ऊर्जा (38 ATP)", "बहुत कम ऊर्जा (2 ATP)"],
        ],
        compHeading2: "2. श्वास क्रियाविधि: अंतःश्वसन बनाम उच्छ्वसन",
        compHeaders2: ["विशेषता", "अंतःश्वसन (Inhalation)", "उच्छ्वसन (Exhalation)"],
        compRows2: [
          ["पसलियों की गति", "पसलियाँ ऊपर और बाहर की ओर उठती हैं", "पसलियाँ नीचे और अंदर की ओर जाती हैं"],
          ["डायफ्राम का आकार", "संकुचित होकर चपटा हो जाता है", "शिथिल होकर पुनः गुंबदाकार हो जाता है"],
          ["वक्ष गुहा का आयतन", "बढ़ जाता है", "कम हो जाता है"],
          ["वायु प्रवाह", "बाहर से वायु कूपिकाओं में प्रवेश करती है", "कूपिकाओं से वायु बाहर निकलती है"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. श्वसन के लिए ऑक्सीजन प्राप्त करने की दिशा में एक जलीय जीव की अपेक्षा स्थलीय जीव किस प्रकार लाभप्रद है? (NCERT)",
            a: "स्थलीय जीव वायुमंडल से सीधे ऑक्सीजन लेते हैं जिसमें ~21% ऑक्सीजन है, जबकि जल में विलेय ऑक्सीजन बहुत कम होती है—इसलिए जलीय जीवों को बहुत तेज़ी से श्वास लेना पड़ता है।",
          },
          {
            q: "2. ग्लूकोज़ के ऑक्सीकरण से भिन्न जीवों में ऊर्जा प्राप्त करने के विभिन्न पथ क्या हैं? (NCERT)",
            a: "कोशिकाद्रव्य में ग्लूकोज़ पहले पायरुवेट बनाता है। फिर (1) O₂ की उपस्थिति (माइटोकॉन्ड्रिया) में CO₂ + जल + ऊर्जा, (2) O₂ के अभाव (पेशी) में लैक्टिक अम्ल + ऊर्जा, तथा (3) O₂ की अनुपस्थिति (यीस्ट) में इथेनॉल + CO₂ + ऊर्जा बनती है।",
          },
          {
            q: "3. मनुष्यों में ऑक्सीजन तथा कार्बन डाइऑक्साइड का परिवहन कैसे होता है? (NCERT)",
            a: "ऑक्सीजन लाल रक्त कणिकाओं के हीमोग्लोबिन से जुड़कर ऊतकों तक जाती है, जबकि कार्बन डाइऑक्साइड जल में अधिक विलेय होने के कारण रुधिर प्लाज़्मा में विलेय रूप से वहन होती है।",
          },
          {
            q: "4. गैसों के विनिमय के लिए मानव फुफ्फुस में अधिकतम क्षेत्रफल को कैसे अभिकल्पित किया है? (NCERT)",
            a: "फेफड़ों में श्वसनिकाएँ लाखों गुब्बारे जैसी कूपिकाओं में समाप्त होती हैं जिनकी पतली भित्ति लगभग 80 वर्ग मीटर सतह क्षेत्र प्रदान करती है और रक्त केशिकाओं से घिरी रहती है।",
          },
          {
            q: "5. श्वासनली की भित्ति कम वायु होने पर भी पिचकती क्यों नहीं? (NCERT)",
            a: "श्वासनली में C-आकार के उपास्थि वलय (Rings of Cartilage) होते हैं जो वायुमार्ग को सदैव खुला रखते हैं।",
          },
        ],
        quiz: {
          title: "NCERT अध्याय मूल्यांकन (8 प्रश्न)",
          correctMsg: "बिल्कुल सही! अवधारणा स्पष्ट है।",
          wrongMsg: "सही नहीं — नीचे स्पष्टीकरण पढ़ें।",
          nextBtn: "अगला प्रश्न",
          restartBtn: "पुनः प्रारंभ करें",
          scoreLabel: "स्कोर",
          questions: [
            {
              q: "पायरुवेट के विखंडन से यह कार्बन डाइऑक्साइड, जल तथा ऊर्जा देता है और यह क्रिया होती है:",
              options: ["कोशिकाद्रव्य में", "माइटोकॉन्ड्रिया में", "हरितलवक में", "केंद्रक में"],
              answer: 1,
              explain: "NCERT अभ्यास प्रश्न 2: पायरुवेट का वायवीय विखंडन माइटोकॉन्ड्रिया में होता है।",
            },
            {
              q: "कम वायु होने पर भी श्वासनली (Trachea) को पिचकने से कौन रोकता है?",
              options: ["कूपिकाएँ", "उपास्थि के वलय", "डायफ्राम", "दीर्घरोम"],
              answer: 1,
              explain: "उपास्थि के वलय (Rings of Cartilage) वायुमार्ग को निपातित नहीं होने देते।",
            },
            {
              q: "अचानक अत्यधिक व्यायाम के दौरान पेशी कोशिकाओं में O₂ के अभाव से पायरुवेट किसमें बदलता है?",
              options: ["इथेनॉल (2-कार्बन)", "लैक्टिक अम्ल (3-कार्बन)", "ग्लूकोज़", "यूरिया"],
              answer: 1,
              explain: "पेशियों में लैक्टिक अम्ल बनने के कारण ही क्रैंप (ऐंठन) होता है।",
            },
            {
              q: "मानव रुधिर में कार्बन डाइऑक्साइड (CO₂) का परिवहन मुख्यतः किस रूप में होता है?",
              options: ["प्लेटलेट्स से जुड़कर", "रुधिर प्लाज़्मा में विलेय अवस्था में", "केवल लसीका में", "ठोस कणों में"],
              answer: 1,
              explain: "CO₂ जल में अधिक विलेय होने के कारण प्लाज़्मा में घुलकर प्रवाहित होती है।",
            },
            {
              q: "अंतःश्वसन (Inhalation) के समय डायफ्राम और पसलियों में क्या परिवर्तन होता है?",
              options: [
                "डायफ्राम चपटा होता है और पसलियाँ ऊपर-बाहर उठती हैं",
                "डायफ्राम गुंबदाकार होता है और पसलियाँ नीचे जाती हैं",
                "कोई परिवर्तन नहीं होता",
                "फेफड़े सिकुड़ जाते हैं",
              ],
              answer: 0,
              explain: "इससे वक्ष गुहा का आयतन बढ़ता है और वायु फेफड़ों में प्रवेश करती है।",
            },
            {
              q: "फेफड़ों में सदैव वायु का अवशिष्ट आयतन (Residual Volume) क्यों रहता है?",
              options: [
                "छाती भारी रखने के लिए",
                "O₂ के अवशोषण व CO₂ के मोचन हेतु पर्याप्त समय देने के लिए",
                "रक्त प्रवाह रोकने के लिए",
                "पाचन के लिए",
              ],
              answer: 1,
              explain: "अवशिष्ट आयतन श्वास चक्र के बीच निरंतर गैस विनिमय सुनिश्चित करता है।",
            },
            {
              q: "यीस्ट में अवायवीय श्वसन (किण्वन) द्वारा पायरुवेट किसमें परिवर्तित होता है?",
              options: ["लैक्टिक अम्ल + जल", "इथेनॉल + CO₂ + ऊर्जा", "ग्लूकोज़ + O₂", "स्टार्च + जल"],
              answer: 1,
              explain: "यीस्ट पायरुवेट को इथेनॉल (2-कार्बन) और CO₂ में बदलता है।",
            },
            {
              q: "ATP की अंत्य फॉस्फेट सहलग्नता टूटने पर कितनी ऊर्जा मुक्त होती है?",
              options: ["3.05 kJ/mol", "30.5 kJ/mol", "305 kJ/mol", "0.35 kJ/mol"],
              answer: 1,
              explain: "NCERT कक्षा 10 अध्याय 5 के अनुसार 30.5 kJ/mol ऊर्जा मुक्त होती है।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৫ • সম্পূর্ণ NCERT",
      title: "মানব শ্বসনতন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "নবম–দশম শ্রেণির NCERT শ্বসন (চিত্র 5.9), 60fps প্রশ্বাস ও নিঃশ্বাস যান্ত্রিকতা, অ্যালভিওলার গ্যাস বিনিময়, গ্লুকোজ ভাঙনের বিভিন্ন পথ (চিত্র 5.8), তুলনামূলক সারণি ও মূল্যায়ন",
      jump: {
        guide: "১. মূল ধারণা",
        atlas: "২. শ্বসন অ্যাটলাস",
        breath: "৩. শ্বাসক্রিয়া",
        alveoli: "৪. অ্যালভিওলাই ও গ্লুকোজ পথ",
        vault: "৫. সারণি, প্রশ্নোত্তর ও মূল্যায়ন",
      },
      toggles: {
        pause: "থামান",
        play: "চালান",
        slowOn: "1× স্বাভাবিক",
        slowOff: "0.5× ধীর",
        fsEnter: "স্মার্টবোর্ড",
        fsExit: "বের হন",
      },
      panelTitle: "অংশ বাছুন (গ্লো)",
      guide: {
        eyebrow: "অংশ ১ • মূল ধারণা (NCERT দশম শ্রেণি অধ্যায় ৫)",
        heading: "মানবদেহে শ্বসন — শক্তি, শ্বাসনালী ও গ্যাস পরিবহন",
        intro:
          "শ্বসন হলো সেই জৈব-রাসায়নিক প্রক্রিয়া যার মাধ্যমে জীবকোষ গ্লুকোজ ভেঙে ATP রূপে শক্তি উৎপন্ন করে। মানব শ্বসনতন্ত্র ফুসফুসে অক্সিজেনযুক্ত বায়ু প্রবেশ করায় এবং কার্বন ডাই-অক্সাইড দেহ থেকে বের করে দেয়।",
        cards: [
          {
            tag: "ধারণা ১ • ATP শক্তির মুদ্রা",
            title: "30.5 kJ/mol শক্তি সঞ্চয়",
            body: "কোষীয় শ্বসনে মুক্ত শক্তি দিয়ে ADP ও অজৈব ফসফেট যুক্ত হয়ে ATP গঠিত হয়। জলের উপস্থিতিতে প্রান্তীয় ফসফেট বন্ধনী ভাঙলে 30.5 kJ/mol শক্তি মুক্ত হয়।",
          },
          {
            tag: "ধারণা ২ • জলজ বনাম স্থলজ প্রাণী",
            title: "মাছের শ্বাসহার অনেক দ্রুত কেন",
            body: "জলে দ্রবীভূত অক্সিজেনের পরিমাণ বাতাসের তুলনায় অনেক কম। তাই পর্যাপ্ত অক্সিজেন সংগ্রহের জন্য মাছের মতো জলজ প্রাণীরা স্থলজ প্রাণীদের চেয়ে অনেক দ্রুত শ্বাস নেয়।",
          },
          {
            tag: "ধারণা ৩ • অবশিষ্ট আয়তন (Residual Volume)",
            title: "ফুসফুসে সর্বদা বায়ু জমা থাকা",
            body: "শ্বাসচক্র চলাকালীন ফুসফুসে সর্বদা কিছু পরিমাণ অবশিষ্ট বায়ু থেকে যায়, যাতে অক্সিজেন শোষণ ও কার্বন ডাই-অক্সাইড ত্যাগের জন্য পর্যাপ্ত সময় পাওয়া যায়।",
          },
          {
            tag: "ধারণা ৪ • শ্বাসরঞ্জক হিমোগ্লোবিন",
            title: "শুধু ব্যাপন যথেষ্ট নয় কেন",
            body: "কেবল ব্যাপন প্রক্রিয়ায় ফুসফুস থেকে পায়ের আঙুলে অক্সিজেনের একটি অণু পৌঁছাতে প্রায় ৩ বছর সময় লাগত। লোহিত রক্তকণিকার হিমোগ্লোবিন দ্রুত অক্সিজেন পরিবহন করে।",
          },
        ],
      },
      atlasSec: {
        eyebrow: "অংশ ২ • NCERT চিত্র 5.9",
        heading: "মানব শ্বসনতন্ত্র — সিলেক্ট ও গ্লো অ্যানাটমিক্যাল অ্যাটলাস",
        subtitle:
          "বাঁ-পাশের প্যানেল থেকে যেকোনো শ্বসন অঙ্গ নির্বাচন করুন — সেটি গ্লো করবে, বায়ুপ্রবাহ দেখাবে ও তার NCERT কাজ সামনে আসবে",
        readerHeading: "NCERT বায়ুপ্রবাহের পথ (নাসারন্ধ্র → অ্যালভিওলাই)",
        hudDefault: "বাঁ-পাশের প্যানেল থেকে যেকোনো অংশ বাছুন — গ্লো করবে ও O₂ / CO₂ প্রবাহ দেখাবে",
        parts: {
          nasal: { name: "নাসাপথ", hud: "নাসাপথ: সূক্ষ্ম লোম ও শ্লেষ্মা ধূলিকণা ছেঁকে নেয় এবং বায়ুকে উষ্ণ ও আর্দ্র করে" },
          pharynx: { name: "গলবিল ও স্বরযন্ত্র", hud: "গলবিল ও স্বরযন্ত্র (Larynx): বায়ু চলাচলের সাধারণ পথ ও শব্দ উৎপাদনকারী তরুণাস্থি পেটিকা" },
          trachea: { name: "শ্বাসনালী (বলয়)", hud: "শ্বাসনালী (Trachea): C-আকৃতির তরুণাস্থি বলয় দ্বারা বেষ্টিত যাতে বায়ু কম থাকলেও নালী চুপসে না যায়" },
          bronchi: { name: "ক্লোমশাখা ও উপশাখা", hud: "ব্রঙ্কাই ও ব্রঙ্কিওল: ফুসফুসের ভেতরে সূক্ষ্ম নালিকায় বিভক্ত হয়ে বেলুনের মতো অ্যালভিওলাইয়ে শেষ হয়" },
          alveoli: { name: "অ্যালভিওলাই থলি", hud: "অ্যালভিওলাই (~80 m² ক্ষেত্রফল): পাতলা প্রাচীরযুক্ত বায়ুথলি যা ঘন রক্তকৈশিক জালিকায় ঘেরা" },
          lungs: { name: "ফুসফুস ও বক্ষপিঞ্জর", hud: "ফুসফুস ও বক্ষপিঞ্জর: অস্থিময় পাঁজরের খাঁচার ভেতরে সুরক্ষিত স্পঞ্জি ও স্থিতিস্থাপক ফুসফুস" },
          diaphragm: { name: "মধ্যচ্ছদা (ডায়াফ্রাম)", hud: "মধ্যচ্ছদা: বক্ষগহ্বরের নিচে পেশীবহুল গম্বুজাকৃতি পর্দা যা প্রশ্বাসের সময় চ্যাপ্টা হয়ে নিচে নামে" },
        },
        card1: {
          tag: "NCERT মূল তথ্য • তরুণাস্থি বলয়",
          title: "শ্বাসনালী (Trachea) চুপসে যায় না কেন",
          summary:
            "গলা ও শ্বাসনালীতে C-আকৃতির অসম্পূর্ণ তরুণাস্থি বলয় (Rings of Cartilage) থাকে। এই বলয়গুলো শ্বাসনালীকে সর্বদা খোলা রাখে এবং ভেতরে বায়ু কম থাকলেও চুপসে যেতে দেয় না।",
          fact: "NCERT প্রশ্ন: তরুণাস্থি বলয় শ্বাসনালীকে চুপসে যাওয়া থেকে রক্ষা করে।",
        },
        card2: {
          tag: "সর্বাধিক বিনিময় ক্ষেত্রফল",
          title: "লক্ষ লক্ষ বেলুন-আকৃতির অ্যালভিওলাই",
          summary:
            "ফুসফুসের ভেতরে শ্বাসনালী ক্রমশ সূক্ষ্ম নালিকায় (ব্রঙ্কিওল) বিভক্ত হয়ে বেলুনের মতো বায়ুথলি বা অ্যালভিওলাইয়ে শেষ হয়। অ্যালভিওলাইয়ের প্রাচীর ছড়িয়ে দিলে তা প্রায় ৮০ বর্গমিটার জায়গা জুড়ে থাকবে।",
          fact: "অ্যালভিওলাইয়ের প্রাচীর এক-কোষ পুরু এবং অসংখ্য রক্তকৈশিক দ্বারা বেষ্টিত।",
        },
        notes: [
          {
            title: "১. নাসারন্ধ্র ও নাসাপথ (পরিশোধন)",
            html: `<p>নাসারন্ধ্র দিয়ে বায়ু প্রবেশ করে, যেখানে সূক্ষ্ম লোম ও শ্লেষ্মা ধূলিকণা ও জীবাণু আটকে দেয়।</p>`,
          },
          {
            title: "২. গলবিল, স্বরযন্ত্র ও শ্বাসনালী",
            html: `<p>গলবিল ও স্বরযন্ত্র পেরিয়ে বায়ু <strong>শ্বাসনালীতে (Trachea)</strong> প্রবেশ করে, যা C-আকৃতির <strong>তরুণাস্থি বলয়</strong> দ্বারা সুরক্ষিত।</p>`,
          },
          {
            title: "৩. ব্রঙ্কাই → ব্রঙ্কিওল → অ্যালভিওলাই",
            html: `<p>ফুসফুসে শ্বাসনালী <strong>ব্রঙ্কাই</strong> ও সূক্ষ্ম <strong>ব্রঙ্কিওলে</strong> বিভক্ত হয়ে <strong>অ্যালভিওলাই</strong> বায়ুথলিতে শেষ হয়।</p>`,
          },
          {
            title: "৪. পাঁজর ও মধ্যচ্ছদার ভূমিকা",
            html: `<p><strong>পাঁজর</strong> ও গম্বুজাকৃতি <strong>মধ্যচ্ছদা</strong> বক্ষগহ্বরের আয়তন বাড়িয়ে বায়ু ভেতরে টানে এবং কমিয়ে বাইরে বের করে।</p>`,
          },
        ],
      },
      breathSec: {
        eyebrow: "অংশ ৩ • শ্বাসক্রিয়ার কৌশল",
        heading: "প্রশ্বাস ও নিঃশ্বাস — বক্ষপিঞ্জর, মধ্যচ্ছদা ও অবশিষ্ট আয়তন",
        subtitle:
          "প্রশ্বাসের সময় পাঁজরের ওপরে ওঠা ও মধ্যচ্ছদার চ্যাপ্টা হওয়া এবং নিঃশ্বাসের সময় পুনরায় গম্বুজাকৃতি হওয়ার যান্ত্রিকতা দেখুন",
        phaseTitle: "শ্বাস পর্যায় নিয়ন্ত্রণ",
        rateTitle: "শ্বাসহার (প্রতি মিনিটে শ্বাস)",
        modes: {
          auto: "স্বয়ংক্রিয় চক্র",
          inhale: "প্রশ্বাস (ভেতরে)",
          exhale: "নিঃশ্বাস (বাইরে)",
        },
        presets: {
          sleep: "ঘুম (12)",
          rest: "বিশ্রাম (15)",
          exercise: "ব্যায়াম (32)",
        },
        rateStates: {
          low: "গভীর বিশ্রাম",
          normal: "স্বাভাবিক বিশ্রাম",
          high: "দ্রুত ব্যায়াম",
        },
        canvasLabels: {
          inhaleBanner: "প্রশ্বাস • বক্ষগহ্বর প্রসারিত হয় (O₂ প্রবেশ)",
          exhaleBanner: "নিঃশ্বাস • বক্ষগহ্বর সংকুচিত হয় (CO₂ নির্গমন)",
          ribsUp: "পাঁজর ওপরে ও বাইরে ওঠে",
          ribsDown: "পাঁজর নিচে ও ভেতরে নামে",
          diaphFlat: "মধ্যচ্ছদা চ্যাপ্টা হয় ↓",
          diaphDome: "মধ্যচ্ছদা গম্বুজাকৃতি হয় ↑",
          resVol: "অবশিষ্ট আয়তন (সর্বদা জমা থাকে)",
          inhaleHud: "প্রশ্বাস: পাঁজর ওপরে ওঠে + মধ্যচ্ছদা চ্যাপ্টা হয় → বক্ষ আয়তন ↑ → বায়ু ফুসফুসে ঢোকে",
          exhaleHud: "নিঃশ্বাস: পাঁজর নিচে নামে + মধ্যচ্ছদা গম্বুজাকৃতি হয় → বক্ষ আয়তন ↓ → CO₂ বেরিয়ে যায়",
        },
        card1: {
          tag: "ধাপ ১ • প্রশ্বাস (বায়ু গ্রহণ)",
          title: "পাঁজর ওপরে ওঠে ও মধ্যচ্ছদা চ্যাপ্টা হয়",
          summary:
            "আমরা যখন শ্বাস গ্রহণ করি, পাঁজরের পেশী সংকুচিত হয়ে পাঁজরকে ওপরে ও বাইরের দিকে তোলে এবং গম্বুজাকৃতি মধ্যচ্ছদা চ্যাপ্টা হয়ে নিচে নামে। ফলে বক্ষগহ্বরের আয়তন বেড়ে যায় এবং বাইরের বায়ু ফুসফুসে প্রবেশ করে অ্যালভিওলাই পূর্ণ করে।",
          fact: "বক্ষগহ্বরের আয়তন বাড়ায় ফুসফুসের ভেতরে বায়ুচাপ কমে যায়।",
        },
        card2: {
          tag: "ধাপ ২ • নিঃশ্বাস ও অবশিষ্ট আয়তন",
          title: "ফুসফুস কখনোই সম্পূর্ণ খালি হয় না কেন",
          summary:
            "শ্বাস ত্যাগের সময় পাঁজর নিচে ও ভেতরে নামে এবং মধ্যচ্ছদা পুনরায় গম্বুজের আকার ধারণ করে বক্ষগহ্বরের আয়তন কমিয়ে বায়ু বাইরে বের করে দেয়। তবে ফুসফুসে সর্বদা কিছু অবশিষ্ট বায়ু (Residual Volume) থেকে যায় যাতে গ্যাস বিনিময় নিরবচ্ছিন্ন চলে।",
          fact: "সুস্থ প্রাপ্তবয়স্ক মানুষের স্বাভাবিক শ্বাসহার প্রতি মিনিটে ~১২–১৬ বার।",
        },
      },
      alvSec: {
        eyebrow: "অংশ ৪ • অ্যালভিওলাই ও কোষীয় শ্বসন",
        heading: "অ্যালভিওলার গ্যাস বিনিময় ও গ্লুকোজ ভাঙনের বিভিন্ন পথ (NCERT চিত্র 5.8)",
        subtitle:
          "রক্তকৈশিকায় ঘেরা অ্যালভিওলাসে O₂ ও CO₂-এর ব্যাপন দেখুন এবং পাইরুভেট ভাঙনের ৩টি NCERT পথের তুলনা করুন",
        alvTitle: "A • অ্যালভিওলার গ্যাস বিনিময় (অ্যালভিওলাস ↔ রক্তকৈশিক)",
        alvCtrlTitle: "গ্যাস ব্যাপন নির্বাচন করুন",
        alvModes: {
          both: { btn: "উভয় গ্যাস", pill: "O₂ গ্রহণ ও CO₂ ত্যাগ" },
          o2: { btn: "O₂ → হিমোগ্লোবিন", pill: "O₂-এর RBC হিমোগ্লোবিনে প্রবেশ" },
          co2: { btn: "CO₂ → অ্যালভিওলাস", pill: "CO₂-এর রক্তরস থেকে অ্যালভিওলাসে ব্যাপন" },
        },
        alvCanvas: {
          title: "অ্যালভিওলাস ও রক্তকৈশিকে গ্যাস বিনিময়",
          alveolus: "অ্যালভিওলাস বায়ুথলি (উচ্চ O₂)",
          capillary: "রক্তকৈশিক",
          o2Label: "O₂ → হিমোগ্লোবিনে যুক্ত হয়",
          co2Label: "CO₂ → রক্তরসে দ্রবীভূত রূপে",
          hud: "O₂ অ্যালভিওলাস থেকে RBC-তে (হিমোগ্লোবিন) যায়; CO₂ রক্তরস থেকে অ্যালভিওলাসে আসে",
        },
        alvCard1: {
          tag: "ব্যাপন নতিমাত্রা • অ্যালভিওলাই",
          title: "O₂ কীভাবে রক্তে ঢোকে ও CO₂ কীভাবে বেরোয়",
          summary:
            "রক্ত সারা দেহ থেকে কার্বন ডাই-অক্সাইড বহন করে অ্যালভিওলাইয়ে ছেড়ে দেওয়ার জন্য নিয়ে আসে, এবং অ্যালভিওলাসের বায়ু থেকে অক্সিজেন রক্তকৈশিকার রক্তে শোষিত হয়ে দেহের সমস্ত কোষে বাহিত হয়।",
          fact: "এক-কোষ পাতলা অ্যালভিওলার প্রাচীর ভেদ করে গ্যাস উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বে ব্যাপিত হয়।",
        },
        alvCard2: {
          tag: "O₂ বনাম CO₂ পরিবহন",
          title: "হিমোগ্লোবিন (O₂-এর জন্য) বনাম রক্তরস (CO₂-এর জন্য)",
          summary:
            "• অক্সিজেন (O₂): জলে কম দ্রবণীয় হওয়ায় প্রধানত লোহিত রক্তকণিকার হিমোগ্লোবিনের সাথে যুক্ত হয়ে পরিবাহিত হয়।\n• কার্বন ডাই-অক্সাইড (CO₂): জলে বেশি দ্রবণীয় হওয়ায় প্রধানত রক্তরসে (Plasma) দ্রবীভূত অবস্থায় পরিবাহিত হয়।",
          fact: "NCERT গুরুত্বপূর্ণ তথ্য: CO₂ প্রধানত রক্তরসে দ্রবীভূত অবস্থায় পরিবাহিত হয়।",
        },
        glucTitle: "B • বিভিন্ন পথে গ্লুকোজের ভাঙন (NCERT চিত্র 5.8)",
        glucCtrlTitle: "পাইরুভেট ভাঙনের পথ বাছুন",
        glucModes: {
          aerobic: { btn: "O₂-এর উপস্থিতি", pill: "O₂-এর উপস্থিতি (মাইটোকন্ড্রিয়া)" },
          muscle: { btn: "O₂-এর স্বল্পতা (পেশী)", pill: "O₂-এর স্বল্পতা (মানব পেশীকোষ)" },
          yeast: { btn: "O₂-এর অনুপস্থিতি (ইস্ট)", pill: "O₂-এর অনুপস্থিতি (ইস্ট সন্ধান)" },
        },
        glucCanvas: {
          title: "বিভিন্ন পথে গ্লুকোজের ভাঙন (NCERT চিত্র 5.8)",
          glucose: "গ্লুকোজ (৬-কার্বন)",
          cytoplasm: "সাইটোপ্লাজমে",
          pyruvate: "পাইরুভেট (৩-কার্বন) + শক্তি",
          p1Title: "O₂-এর অনুপস্থিতি (ইস্ট)",
          p1Out: "ইথানল (২-C) + CO₂ + শক্তি",
          p2Title: "O₂-এর স্বল্পতা (পেশীকোষ)",
          p2Out: "ল্যাকটিক অ্যাসিড (৩-C) + শক্তি",
          p3Title: "O₂-এর উপস্থিতি (মাইটোকন্ড্রিয়া)",
          p3Out: "CO₂ + জল + অধিক শক্তি (38 ATP)",
          hud: {
            aerobic: "সবাত শ্বসন (মাইটোকন্ড্রিয়া): পাইরুভেট সম্পূর্ণ ভেঙে CO₂ + জল + অধিক শক্তি উৎপন্ন হয়",
            muscle: "O₂-এর স্বল্পতা (পেশী): পাইরুভেট → ৩-কার্বন ল্যাকটিক অ্যাসিড + শক্তি (পেশীতে খিঁচুনি হয়)",
            yeast: "সন্ধান (ইস্ট): পাইরুভেট → ২-কার্বন ইথানল + CO₂ + শক্তি",
          },
        },
        glucCard1: {
          tag: "ধাপ ১ • সকল জীবের ক্ষেত্রে অভিন্ন",
          title: "সাইটোপ্লাজমে গ্লাইকোলাইসিস (গ্লুকোজ → পাইরুভেট)",
          summary:
            "সকল জীবের ক্ষেত্রে প্রথম ধাপে ৬-কার্বনযুক্ত গ্লুকোজ অণু ভেঙে ৩-কার্বনযুক্ত পাইরুভেট অণু এবং সামান্য শক্তি উৎপন্ন হয়। এই প্রক্রিয়াটি কোষের সাইটোপ্লাজমে ঘটে।",
          fact: "এরপর পাইরুভেট কীভাবে ভাঙবে তা অক্সিজেনের উপস্থিতি বা অনুপস্থিতির ওপর নির্ভর করে।",
        },
        glucCard2: {
          tag: "পাইরুভেটের তিনটি পথ • NCERT চিত্র 5.8",
          title: "মাইটোকন্ড্রিয়া বনাম পেশীকোষ বনাম ইস্ট",
          summary:
            "১. O₂-এর উপস্থিতি (মাইটোকন্ড্রিয়া): পাইরুভেট সম্পূর্ণ ভেঙে ৩ অণু CO₂ + জল + প্রচুর শক্তি উৎপন্ন হয়।\n২. O₂-এর স্বল্পতা (মানব পেশীকোষ): পাইরুভেট ল্যাকটিক অ্যাসিডে (৩-কার্বন) পরিণত হয়, যার ফলে পেশীতে খিঁচুনি ধরে।\n৩. O₂-এর অনুপস্থিতি (ইস্ট): পাইরুভেট ইথানল (২-কার্বন) + CO₂-এ পরিণত হয়।",
          fact: "সবাত শ্বসনে অবাত শ্বসনের তুলনায় অনেক বেশি শক্তি নির্গত হয়।",
        },
      },
      vaultSec: {
        eyebrow: "অংশ ৫ • পুনর্বিবেচনা ও মূল্যায়ন",
        heading: "তুলনামূলক সারণি, সরকারি NCERT প্রশ্নোত্তর ও অধ্যায় মূল্যায়ন",
        subtitle: "সবাত ও অবাত শ্বসন এবং প্রশ্বাস ও নিঃশ্বাসের তুলনা, পাঠ্যবইয়ের প্রশ্নোত্তর এবং ৮টি প্রশ্নের মূল্যায়ন",
        compHeading1: "১. সবাত শ্বসন বনাম অবাত শ্বসন",
        compHeaders1: ["বৈশিষ্ট্য", "সবাত শ্বসন (Aerobic)", "অবাত শ্বসন (Anaerobic)"],
        compRows1: [
          ["অক্সিজেনের উপস্থিতি", "O₂-এর উপস্থিতিতে ঘটে", "O₂-এর অনুপস্থিতি বা স্বল্পতায় ঘটে"],
          ["কোষীয় স্থান", "সাইটোপ্লাজমে শুরু হয়ে মাইটোকন্ড্রিয়ায় সম্পূর্ণ হয়", "সম্পূর্ণরূপে সাইটোপ্লাজমে (Cytoplasm) ঘটে"],
          ["চূড়ান্ত উৎপাদ", "কার্বন ডাই-অক্সাইড (CO₂) ও জল (H₂O)", "ইথানল + CO₂ (ইস্ট) বা ল্যাকটিক অ্যাসিড (পেশী)"],
          ["গ্লুকোজের ভাঙন", "গ্লুকোজের সম্পূর্ণ জারণ ঘটে", "গ্লুকোজের অসম্পূর্ণ ভাঙন ঘটে"],
          ["উৎপন্ন শক্তি", "অত্যধিক শক্তি (38 ATP)", "খুব সামান্য শক্তি (2 ATP)"],
        ],
        compHeading2: "২. শ্বাসক্রিয়া: প্রশ্বাস বনাম নিঃশ্বাস",
        compHeaders2: ["বৈশিষ্ট্য", "প্রশ্বাস (Inhalation)", "নিঃশ্বাস (Exhalation)"],
        compRows2: [
          ["পাঁজরের চলন", "পাঁজর ওপরে ও বাইরের দিকে ওঠে", "পাঁজর নিচে ও ভেতরের দিকে নামে"],
          ["মধ্যচ্ছদার আকৃতি", "সংকুচিত হয়ে চ্যাপ্টা হয়ে যায়", "প্রসারিত হয়ে পুনরায় গম্বুজাকৃতি হয়"],
          ["বক্ষগহ্বরের আয়তন", "বৃদ্ধি পায়", "হ্রাস পায়"],
          ["বায়ুপ্রবাহের দিক", "বাইরে থেকে বায়ু অ্যালভিওলাইয়ে প্রবেশ করে", "অ্যালভিওলাই থেকে বায়ু বাইরে বেরিয়ে যায়"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. শ্বসনের জন্য অক্সিজেন সংগ্রহের ক্ষেত্রে জলজ প্রাণীর তুলনায় স্থলজ প্রাণীর সুবিধা কী? (NCERT)",
            a: "স্থলজ প্রাণীরা বায়ুমণ্ডল থেকে সরাসরি অক্সিজেন নেয় যেখানে প্রায় ২১% অক্সিজেন থাকে, কিন্তু জলে দ্রবীভূত অক্সিজেনের পরিমাণ খুব কম হওয়ায় জলজ প্রাণীদের অনেক দ্রুত শ্বাস নিতে হয়।",
          },
          {
            q: "২. বিভিন্ন জীবে গ্লুকোজ জারিত হয়ে শক্তি উৎপাদনের বিভিন্ন পথগুলি কী কী? (NCERT)",
            a: "সাইটোপ্লাজমে গ্লুকোজ প্রথমে পাইরুভেট তৈরি করে। এরপর (১) O₂-এর উপস্থিতিতে (মাইটোকন্ড্রিয়া) CO₂ + জল + শক্তি, (২) O₂-এর স্বল্পতায় (পেশীকোষ) ল্যাকটিক অ্যাসিড + শক্তি, এবং (৩) O₂-এর অনুপস্থিতিতে (ইস্ট) ইথানল + CO₂ + শক্তি উৎপন্ন হয়।",
          },
          {
            q: "৩. মানবদেহে অক্সিজেন ও কার্বন ডাই-অক্সাইড কীভাবে পরিবাহিত হয়? (NCERT)",
            a: "অক্সিজেন লোহিত রক্তকণিকার হিমোগ্লোবিনের সাথে যুক্ত হয়ে কোষে পৌঁছায়, আর কার্বন ডাই-অক্সাইড জলে বেশি দ্রবণীয় হওয়ায় রক্তরসে দ্রবীভূত অবস্থায় পরিবাহিত হয়।",
          },
          {
            q: "৪. গ্যাসীয় বিনিময়ের ক্ষেত্রফল সর্বাধিক করার জন্য মানব ফুসফুস কীভাবে গঠিত হয়েছে? (NCERT)",
            a: "ফুসফুসের ভেতরে ব্রঙ্কিওলগুলো লক্ষ লক্ষ বেলুনের মতো অ্যালভিওলাইয়ে শেষ হয়, যাদের পাতলা প্রাচীর প্রায় ৮০ বর্গমিটার ক্ষেত্রফল দেয় এবং রক্তকৈশিক জালিকায় ঘেরা থাকে।",
          },
          {
            q: "৫. শ্বাসনালীতে বায়ু কম থাকলেও তা চুপসে যায় না কেন? (NCERT)",
            a: "শ্বাসনালীতে C-আকৃতির তরুণাস্থি বলয় (Rings of Cartilage) থাকায় বায়ুপথ সর্বদা খোলা থাকে।",
          },
        ],
        quiz: {
          title: "NCERT অধ্যায় মূল্যায়ন (৮টি প্রশ্ন)",
          correctMsg: "একদম সঠিক! ধারণাটি পরিষ্কার।",
          wrongMsg: "সঠিক নয় — নিচের ব্যাখ্যাটি দেখুন।",
          nextBtn: "পরবর্তী প্রশ্ন",
          restartBtn: "আবার শুরু করুন",
          scoreLabel: "স্কোর",
          questions: [
            {
              q: "পাইরুভেট ভেঙে কার্বন ডাই-অক্সাইড, জল ও শক্তি উৎপন্ন হওয়ার বিক্রিয়াটি ঘটে:",
              options: ["সাইটোপ্লাজমে", "মাইটোকন্ড্রিয়ায়", "ক্লোরোপ্লাস্টে", "নিউক্লিয়াসে"],
              answer: 1,
              explain: "NCERT অনুশীলনী প্রশ্ন ২: পাইরুভেটের সবাত ভাঙন মাইটোকন্ড্রিয়ায় ঘটে।",
            },
            {
              q: "ভেতরে বায়ু কম থাকলেও শ্বাসনালীকে (Trachea) চুপসে যাওয়া থেকে রক্ষা করে কোনটি?",
              options: ["অ্যালভিওলাই", "তরুণাস্থি বলয়", "মধ্যচ্ছদা", "ভিলাই"],
              answer: 1,
              explain: "তরুণাস্থি বলয় (Rings of Cartilage) শ্বাসনালীকে খোলা রাখে।",
            },
            {
              q: "হঠাৎ অতিরিক্ত ব্যায়ামের সময় মানব পেশীকোষে O₂-এর অভাবে পাইরুভেট কীসে পরিণত হয়?",
              options: ["ইথানল (২-কার্বন)", "ল্যাকটিক অ্যাসিড (৩-কার্বন)", "গ্লুকোজ", "ইউরিয়া"],
              answer: 1,
              explain: "পেশীতে ল্যাকটিক অ্যাসিড জমে যাওয়ার ফলেই পেশীতে খিঁচুনি হয়।",
            },
            {
              q: "মানব রক্তে কার্বন ডাই-অক্সাইড (CO₂) প্রধানত কোন রূপে পরিবাহিত হয়?",
              options: ["অণুচক্রিকার সাথে", "রক্তরসে (Plasma) দ্রবীভূত অবস্থায়", "শুধু লসিকায়", "কঠিন কেলাস রূপে"],
              answer: 1,
              explain: "CO₂ জলে বেশি দ্রবণীয় হওয়ায় রক্তরসে দ্রবীভূত অবস্থায় পরিবাহিত হয়।",
            },
            {
              q: "প্রশ্বাসের (Inhalation) সময় মধ্যচ্ছদা ও পাঁজরের কী পরিবর্তন ঘটে?",
              options: [
                "মধ্যচ্ছদা চ্যাপ্টা হয় এবং পাঁজর ওপরে-বাইরে ওঠে",
                "মধ্যচ্ছদা গম্বুজাকৃতি হয় এবং পাঁজর নিচে নামে",
                "কোনো পরিবর্তন হয় না",
                "ফুসফুস সংকুচিত হয়",
              ],
              answer: 0,
              explain: "এর ফলে বক্ষগহ্বরের আয়তন বাড়ে এবং বায়ু ফুসফুসে প্রবেশ করে।",
            },
            {
              q: "ফুসফুসে সর্বদা বায়ুর অবশিষ্ট আয়তন (Residual Volume) থেকে যায় কেন?",
              options: [
                "বক্ষ ভারী রাখার জন্য",
                "O₂ শোষণ ও CO₂ ত্যাগের জন্য পর্যাপ্ত সময় দেওয়ার জন্য",
                "রক্তপ্রবাহ বন্ধ করতে",
                "খাদ্য পরিপাকের জন্য",
              ],
              answer: 1,
              explain: "অবশিষ্ট আয়তন শ্বাসচক্রের মাঝেও নিরবচ্ছিন্ন গ্যাস বিনিময় বজায় রাখে।",
            },
            {
              q: "ইস্টে অবাত শ্বসন (সন্ধান) প্রক্রিয়ায় পাইরুভেট ভেঙে কী তৈরি হয়?",
              options: ["ল্যাকটিক অ্যাসিড + জল", "ইথানল + CO₂ + শক্তি", "গ্লুকোজ + O₂", "শ্বেতসার + জল"],
              answer: 1,
              explain: "ইস্ট ৩-কার্বন পাইরুভেটকে ২-কার্বন ইথানল ও CO₂-এ রূপান্তরিত করে।",
            },
            {
              q: "ATP-এর প্রান্তীয় ফসফেট বন্ধনী ভাঙলে কত পরিমাণ শক্তি নির্গত হয়?",
              options: ["3.05 kJ/mol", "30.5 kJ/mol", "305 kJ/mol", "0.35 kJ/mol"],
              answer: 1,
              explain: "NCERT দশম শ্রেণি অধ্যায় ৫ অনুযায়ী 30.5 kJ/mol শক্তি মুক্ত হয়।",
            },
          ],
        },
      },
    },
  };

  const ui = {
    atlasGlow: "alveoli",
    atlasPaused: false,

    breathMode: "auto", // "auto" | "inhale" | "exhale"
    breathRate: 15,
    breathPaused: false,
    breathSlow: false,

    alvMode: "both", // "both" | "o2" | "co2"
    alvPaused: false,

    glucPath: "aerobic", // "aerobic" | "muscle" | "yeast"
    glucPaused: false,

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getRD() {
    const lang = BL.getState().lang;
    return RESP_DICT[lang] || RESP_DICT.en;
  }

  // =========================================================
  // DRAWING HELPERS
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

  function drawArrow(ctx, x1, y1, x2, y2, color, headSize) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hs = headSize || 5.5;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.1;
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
    ctx.font = `700 ${fontSize || 8.2}px 'Plus Jakarta Sans', sans-serif`;
    const w = ctx.measureText(text).width + 12;
    const h = (fontSize || 8.2) + 7;
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.95)" : "rgba(8,16,30,0.92)";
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

  function samplePolyline(pts, t) {
    const clamped = Math.max(0, Math.min(0.9999, t));
    const segs = pts.length - 1;
    const scaled = clamped * segs;
    const idx = Math.floor(scaled);
    const localT = scaled - idx;
    const p0 = pts[idx];
    const p1 = pts[idx + 1];
    return [p0[0] + (p1[0] - p0[0]) * localT, p0[1] + (p1[1] - p0[1]) * localT];
  }

  // =========================================================
  // RENDER ALL 5 STRUCTURED NCERT SECTIONS
  // =========================================================
  function renderGuide() {
    const rd = getRD();
    const el = document.getElementById("guide-cards");
    if (!el) return;
    el.innerHTML = "";
    rd.guide.cards.forEach((c) => {
      const div = document.createElement("div");
      div.className = "guide-card glass-panel";
      div.innerHTML = `
        <span class="micro-label" style="color:var(--accent)">${c.tag}</span>
        <h3>${c.title}</h3>
        <p>${c.body}</p>
      `;
      el.appendChild(div);
    });
  }

  function renderDetailCard(elId, data, icon) {
    const el = document.getElementById(elId);
    if (!el || !data) return;
    el.innerHTML = `
      <span class="detail-type">${data.tag}</span>
      <h3 class="detail-title">${data.title}</h3>
      <p class="detail-summary" style="white-space:pre-line">${data.summary}</p>
      <div class="detail-fact">${icon || "📌"} ${data.fact}</div>
    `;
  }

  function renderAtlasPanel() {
    const panel = document.getElementById("atlas-label-panel");
    if (!panel) return;
    const rd = getRD();
    const pts = rd.atlasSec.parts;
    const items = [
      { key: "nasal", label: pts.nasal.name, dot: "#38bdf8" },
      { key: "pharynx", label: pts.pharynx.name, dot: "#a78bfa" },
      { key: "trachea", label: pts.trachea.name, dot: "#fbbf24" },
      { key: "bronchi", label: pts.bronchi.name, dot: "#56c99b" },
      { key: "alveoli", label: pts.alveoli.name, dot: "#fb7185" },
      { key: "lungs", label: pts.lungs.name, dot: "#38bdf8" },
      { key: "diaphragm", label: pts.diaphragm.name, dot: "#f59e0b" },
    ];

    panel.innerHTML = `<div class="label-panel-title">${rd.panelTitle}</div>`;
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `glow-sel-btn${ui.atlasGlow === it.key ? " active" : ""}`;
      btn.innerHTML = `<span class="sub-dot" style="background:${it.dot};"></span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        ui.atlasGlow = ui.atlasGlow === it.key ? null : it.key;
        renderAtlasPanel();
      });
      panel.appendChild(btn);
    });
  }

  function renderAtlasSection() {
    const rd = getRD();
    renderAtlasPanel();
    renderDetailCard("atlas-card-1", rd.atlasSec.card1, "🫁");
    renderDetailCard("atlas-card-2", rd.atlasSec.card2, "🫧");

    const reader = document.getElementById("atlas-reader-body");
    if (reader) {
      reader.innerHTML = `<h3 class="detail-title" style="margin-top:0">${rd.atlasSec.readerHeading}</h3>`;
      rd.atlasSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        reader.appendChild(div);
      });
    }
  }

  function renderBreathSection() {
    const rd = getRD();
    renderDetailCard("breath-card-1", rd.breathSec.card1, "⬆️");
    renderDetailCard("breath-card-2", rd.breathSec.card2, "⬇️");

    ["auto", "inhale", "exhale"].forEach((k) => {
      const lbl = document.getElementById(`lbl-br-${k}`);
      if (lbl) lbl.textContent = rd.breathSec.modes[k];
      const btn = document.getElementById(`btn-br-${k}`);
      if (btn) btn.classList.toggle("active", ui.breathMode === k);
    });

    const pPill = document.getElementById("breath-phase-pill");
    if (pPill) pPill.textContent = `${rd.breathSec.modes[ui.breathMode]} • ${ui.breathRate}/min`;

    const r = ui.breathRate;
    const stTxt =
      r <= 13
        ? rd.breathSec.rateStates.low
        : r <= 20
        ? rd.breathSec.rateStates.normal
        : rd.breathSec.rateStates.high;
    const rPill = document.getElementById("breath-rate-pill");
    if (rPill) rPill.textContent = `${stTxt} • ${r} / min`;

    const slider = document.getElementById("breath-rate-slider");
    if (slider && document.activeElement !== slider) slider.value = String(r);

    document.querySelectorAll("[data-brate]").forEach((btn) => {
      const v = Number(btn.getAttribute("data-brate"));
      btn.classList.toggle("active", Math.abs(v - r) <= 3);
    });
  }

  function renderAlvSection() {
    const rd = getRD();
    renderDetailCard("alv-card-1", rd.alvSec.alvCard1, "🫧");
    renderDetailCard("alv-card-2", rd.alvSec.alvCard2, "🩸");
    renderDetailCard("gluc-card-1", rd.alvSec.glucCard1, "⚡");
    renderDetailCard("gluc-card-2", rd.alvSec.glucCard2, "🧬");

    const alvPill = document.getElementById("alv-status-pill");
    if (alvPill) alvPill.textContent = rd.alvSec.alvModes[ui.alvMode].pill;

    ["both", "o2", "co2"].forEach((k) => {
      const lbl = document.getElementById(`lbl-alv-${k}`);
      if (lbl) lbl.textContent = rd.alvSec.alvModes[k].btn;
      const btn = document.getElementById(`btn-alv-${k}`);
      if (btn) btn.classList.toggle("active", ui.alvMode === k);
    });

    const gPill = document.getElementById("gluc-status-pill");
    if (gPill) gPill.textContent = rd.alvSec.glucModes[ui.glucPath].pill;

    ["aerobic", "muscle", "yeast"].forEach((k) => {
      const lbl = document.getElementById(`lbl-gp-${k}`);
      if (lbl) lbl.textContent = rd.alvSec.glucModes[k].btn;
      const btn = document.getElementById(`btn-gp-${k}`);
      if (btn) btn.classList.toggle("active", ui.glucPath === k);
    });
  }

  function renderVaultSection() {
    const rd = getRD();

    const t1 = document.getElementById("aerobic-comp-table");
    if (t1) {
      const h = rd.vaultSec.compHeaders1;
      const rows = rd.vaultSec.compRows1
        .map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`)
        .join("");
      t1.innerHTML = `
        <table class="ncert-table">
          <thead><tr><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    const t2 = document.getElementById("breathing-comp-table");
    if (t2) {
      const h = rd.vaultSec.compHeaders2;
      const rows = rd.vaultSec.compRows2
        .map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`)
        .join("");
      t2.innerHTML = `
        <table class="ncert-table">
          <thead><tr><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    const qaList = document.getElementById("ncert-qa-list");
    if (qaList) {
      qaList.innerHTML = "";
      rd.vaultSec.qas.forEach((item, idx) => {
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

    const qBoxEl = document.getElementById("resp-quiz-box");
    if (!qBoxEl) return;
    const quizObj = rd.vaultSec.quiz;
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
        <button id="btn-resp-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-resp-quiz-restart");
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
        <button id="btn-resp-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-resp-quiz-next");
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
    const rd = getRD();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? rd.toggles.fsExit : rd.toggles.fsEnter;
    });
  }

  function syncRespUI() {
    const rd = getRD();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("resp-chapter-badge", rd.chapterBadge);
    setText("resp-title", rd.title);
    setText("resp-subtitle", rd.subtitle);

    setText("jmp-guide", rd.jump.guide);
    setText("jmp-atlas", rd.jump.atlas);
    setText("jmp-breath", rd.jump.breath);
    setText("jmp-alveoli", rd.jump.alveoli);
    setText("jmp-vault", rd.jump.vault);

    setText("guide-eyebrow", rd.guide.eyebrow);
    setText("guide-heading", rd.guide.heading);
    setText("guide-intro", rd.guide.intro);

    setText("atlas-eyebrow", rd.atlasSec.eyebrow);
    setText("atlas-heading", rd.atlasSec.heading);
    setText("atlas-subtitle", rd.atlasSec.subtitle);

    setText("breath-eyebrow", rd.breathSec.eyebrow);
    setText("breath-heading", rd.breathSec.heading);
    setText("breath-subtitle", rd.breathSec.subtitle);
    setText("lbl-breath-phase-title", rd.breathSec.phaseTitle);
    setText("lbl-breath-rate-title", rd.breathSec.rateTitle);
    setText("preset-sleep", rd.breathSec.presets.sleep);
    setText("preset-rest", rd.breathSec.presets.rest);
    setText("preset-exercise", rd.breathSec.presets.exercise);

    const spdBtn = document.getElementById("btn-breath-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.breathSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.breathSlow));
    }
    setText("lbl-breath-speed", ui.breathSlow ? rd.toggles.slowOn : rd.toggles.slowOff);

    setText("alv-eyebrow", rd.alvSec.eyebrow);
    setText("alv-heading", rd.alvSec.heading);
    setText("alv-subtitle", rd.alvSec.subtitle);
    setText("lbl-alv-title", rd.alvSec.alvTitle);
    setText("lbl-alv-ctrl", rd.alvSec.alvCtrlTitle);
    setText("lbl-gluc-title", rd.alvSec.glucTitle);
    setText("lbl-gluc-ctrl", rd.alvSec.glucCtrlTitle);

    setText("vault-eyebrow", rd.vaultSec.eyebrow);
    setText("vault-heading", rd.vaultSec.heading);
    setText("vault-subtitle", rd.vaultSec.subtitle);
    setText("comp-heading-1", rd.vaultSec.compHeading1);
    setText("comp-heading-2", rd.vaultSec.compHeading2);
    setText("qa-heading", rd.vaultSec.qaHeading);

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${rd.toggles.play}</span>`
          : `⏸ <span>${rd.toggles.pause}</span>`;
      }
    };
    syncPause("btn-atlas-pause", ui.atlasPaused);
    syncPause("btn-breath-pause", ui.breathPaused);
    syncPause("btn-alv-pause", ui.alvPaused);
    syncPause("btn-gluc-pause", ui.glucPaused);

    syncFullscreenLabels();
    renderGuide();
    renderAtlasSection();
    renderBreathSection();
    renderAlvSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: HUMAN RESPIRATORY ATLAS (NCERT FIG. 5.9)
  //   - Nasal cavity, Pharynx/Larynx, Trachea with C-rings,
  //     Bronchi/Bronchioles, Alveolar sacs, Lungs & Diaphragm
  // =========================================================
  function startAtlasCanvas() {
    const canvas = document.getElementById("atlas-canvas");
    const box = document.getElementById("atlas-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 400;
    const LOG_H = 440;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(220, r.width || LOG_W);
      height = Math.max(240, r.height || LOG_H);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const AIR_LEFT = [[154, 62], [198, 66], [200, 114], [200, 174], [154, 212], [126, 256]];
    const AIR_RIGHT = [[154, 62], [198, 66], [200, 114], [200, 174], [246, 212], [274, 256]];

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.atlasPaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const rd = getRD();
        const g = ui.atlasGlow;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const rose = isLight ? "#c24b65" : "#fb7185";
        const gold = "#fbbf24";
        const mint = "#56c99b";
        const textCol = isLight ? "#162235" : "#e6effa";
        const glowPulse = 14 + Math.sin(elapsed * 7) * 5;
        const isG = (k) => g === k;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // 1. Head Profile & Torso Silhouette
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(104,184,230,0.07)";
        ctx.strokeStyle = isLight ? "rgba(15,23,42,0.28)" : "rgba(104,184,230,0.34)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(152, 62);
        ctx.quadraticCurveTo(156, 32, 198, 32);
        ctx.bezierCurveTo(234, 32, 238, 78, 218, 102);
        ctx.lineTo(218, 128);
        ctx.bezierCurveTo(276, 138, 304, 178, 298, 316);
        ctx.quadraticCurveTo(200, 336, 102, 316);
        ctx.bezierCurveTo(96, 178, 124, 138, 182, 128);
        ctx.lineTo(182, 100);
        ctx.quadraticCurveTo(154, 92, 152, 62);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 2. Nasal Passage
        ctx.save();
        if (isG("nasal")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("nasal") ? gold : blue;
        ctx.lineWidth = isG("nasal") ? 11 : 8;
        ctx.beginPath();
        ctx.moveTo(154, 62);
        ctx.quadraticCurveTo(178, 56, 198, 68);
        ctx.stroke();
        ctx.restore();

        // 3. Pharynx & Larynx
        ctx.save();
        if (isG("pharynx")) { ctx.shadowColor = "#c084fc"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("pharynx") ? gold : "#a78bfa";
        ctx.beginPath();
        ctx.roundRect(190, 74, 20, 32, 7);
        ctx.fill();
        ctx.restore();

        // 4. Lungs & Rib Cage
        ctx.save();
        if (isG("lungs")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        const lGrad = ctx.createRadialGradient(200, 218, 18, 200, 224, 106);
        lGrad.addColorStop(0, isG("lungs") ? "rgba(56,189,248,0.45)" : "rgba(224,99,125,0.28)");
        lGrad.addColorStop(1, isG("lungs") ? "rgba(56,189,248,0.22)" : "rgba(224,99,125,0.14)");
        ctx.fillStyle = lGrad;
        ctx.strokeStyle = isG("lungs") ? gold : rose;
        ctx.lineWidth = isG("lungs") ? 3 : 2;
        // Left Lung
        ctx.beginPath();
        ctx.moveTo(188, 152);
        ctx.bezierCurveTo(136, 158, 114, 218, 116, 286);
        ctx.quadraticCurveTo(154, 294, 188, 278);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Right Lung
        ctx.beginPath();
        ctx.moveTo(212, 152);
        ctx.bezierCurveTo(264, 158, 286, 218, 284, 286);
        ctx.quadraticCurveTo(246, 294, 212, 278);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 5. Trachea with C-Shaped Cartilage Rings
        ctx.save();
        if (isG("trachea")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("trachea") ? gold : "#cbd5e1";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(200, 106);
        ctx.lineTo(200, 174);
        ctx.stroke();
        ctx.strokeStyle = isG("trachea") ? "#713f12" : "#334155";
        ctx.lineWidth = 2;
        for (let ry = 112; ry <= 168; ry += 9) {
          ctx.beginPath();
          ctx.moveTo(194, ry);
          ctx.lineTo(206, ry);
          ctx.stroke();
        }
        ctx.restore();

        // 6. Bronchi & Bronchioles Tree
        ctx.save();
        if (isG("bronchi")) { ctx.shadowColor = mint; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("bronchi") ? gold : mint;
        ctx.lineWidth = isG("bronchi") ? 7 : 5;
        ctx.beginPath();
        ctx.moveTo(200, 174);
        ctx.lineTo(154, 212);
        ctx.moveTo(200, 174);
        ctx.lineTo(246, 212);
        ctx.stroke();
        ctx.lineWidth = isG("bronchi") ? 4 : 2.6;
        [
          [[154, 212], [126, 256]], [[154, 212], [164, 258]], [[154, 212], [142, 186]],
          [[246, 212], [274, 256]], [[246, 212], [236, 258]], [[246, 212], [258, 186]],
        ].forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        });
        ctx.restore();

        // 7. Grape-Like Alveolar Sacs
        ctx.save();
        if (isG("alveoli")) { ctx.shadowColor = rose; ctx.shadowBlur = glowPulse; }
        const alvPts = [
          [126, 256], [164, 258], [142, 186], [274, 256], [236, 258], [258, 186],
        ];
        alvPts.forEach(([ax, ay]) => {
          const r = isG("alveoli") ? 7 : 5;
          drawDot(ctx, ax - 4, ay, r, isG("alveoli") ? gold : rose, "#ffffff", 0.9);
          drawDot(ctx, ax + 4, ay, r, isG("alveoli") ? gold : rose, "#ffffff", 0.9);
          drawDot(ctx, ax, ay + 5, r, isG("alveoli") ? gold : rose, "#ffffff", 0.9);
        });
        ctx.restore();

        // 8. Dome-Shaped Muscular Diaphragm
        ctx.save();
        if (isG("diaphragm")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("diaphragm") ? gold : "#f59e0b";
        ctx.lineWidth = isG("diaphragm") ? 8 : 6;
        ctx.beginPath();
        ctx.moveTo(114, 298);
        ctx.quadraticCurveTo(200, 272, 286, 298);
        ctx.stroke();
        ctx.restore();

        // Animated O2 Airflow Particles
        for (let i = 0; i < 4; i++) {
          const t = (elapsed * 0.45 + i / 4) % 1;
          const [lx, ly] = samplePolyline(AIR_LEFT, t);
          const [rx, ry] = samplePolyline(AIR_RIGHT, t);
          drawDot(ctx, lx, ly, 3.2, blue, "#ffffff", 0.7);
          drawDot(ctx, rx, ry, 3.2, blue, "#ffffff", 0.7);
        }

        // Bottom HUD
        const hudTxt = g && rd.atlasSec.parts[g] ? rd.atlasSec.parts[g].hud : rd.atlasSec.hudDefault;
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = g ? gold : isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
        ctx.lineWidth = g ? 1.4 : 1;
        ctx.beginPath();
        ctx.roundRect(8, 384, 384, 46, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.1px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🫁 ${hudTxt}`, 200, 411);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: 60FPS BREATHING MECHANICS (INHALATION & EXHALATION)
  // =========================================================
  function startBreathCanvas() {
    const canvas = document.getElementById("breath-canvas");
    const box = document.getElementById("breath-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
    const LOG_H = 400;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(230, r.height || LOG_H);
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
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.breathPaused) {
          elapsed += dt * (ui.breathRate / 15) * (ui.breathSlow ? 0.45 : 1.0);
        }

        const isLight = BL.getState().theme === "light";
        const rd = getRD();
        const cl = rd.breathSec.canvasLabels;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const rose = isLight ? "#c24b65" : "#fb7185";
        const gold = "#fbbf24";
        const mint = "#56c99b";
        const textCol = isLight ? "#162235" : "#e6effa";

        // Expansion factor u in [0, 1] (0 = exhaled, 1 = inhaled)
        let u = (Math.sin(elapsed * 2.1) + 1) / 2;
        if (ui.breathMode === "inhale") u = 0.88 + Math.sin(elapsed * 3) * 0.08;
        if (ui.breathMode === "exhale") u = 0.12 + Math.sin(elapsed * 3) * 0.08;

        const isInhaling =
          ui.breathMode === "inhale" || (ui.breathMode === "auto" && Math.cos(elapsed * 2.1) >= 0);

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(
          ctx,
          196,
          22,
          isInhaling ? cl.inhaleBanner : cl.exhaleBanner,
          isInhaling ? blue : rose,
          isLight,
          7.8
        );

        // Trachea
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(240, 56);
        ctx.lineTo(240, 128);
        ctx.stroke();

        // Expanding / Contracting Lungs
        const expandW = u * 22;
        const expandH = u * 24;

        // Left Lung
        ctx.fillStyle = isInhaling ? "rgba(56,189,248,0.28)" : "rgba(224,99,125,0.24)";
        ctx.strokeStyle = isInhaling ? blue : rose;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(226, 114);
        ctx.bezierCurveTo(156 - expandW, 124, 124 - expandW, 196, 128 - expandW, 256 + expandH * 0.5);
        ctx.quadraticCurveTo(176, 266 + expandH * 0.5, 226, 248 + expandH * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Right Lung
        ctx.beginPath();
        ctx.moveTo(254, 114);
        ctx.bezierCurveTo(324 + expandW, 124, 356 + expandW, 196, 352 + expandW, 256 + expandH * 0.5);
        ctx.quadraticCurveTo(304, 266 + expandH * 0.5, 254, 248 + expandH * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Permanent Residual Volume Air Pocket at Base of Both Lungs (Never Empties!)
        ctx.fillStyle = "rgba(86,201,155,0.38)";
        ctx.beginPath();
        ctx.ellipse(176, 242 + expandH * 0.35, 34, 12, 0, 0, Math.PI * 2);
        ctx.ellipse(304, 242 + expandH * 0.35, 34, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        drawPillTag(ctx, 240, 232, cl.resVol, mint, isLight, 7.2);

        // Rib Cage Bars Lifting Up & Out (Inhalation) vs Moving Down & In (Exhalation)
        const ribLift = u * 12;
        ctx.strokeStyle = isLight ? "rgba(71,85,105,0.55)" : "rgba(226,232,240,0.45)";
        ctx.lineWidth = 4;
        for (let i = 0; i < 4; i++) {
          const ry = 136 + i * 26 - ribLift;
          const rw = 82 + i * 6 + expandW;
          ctx.beginPath();
          ctx.moveTo(226, ry);
          ctx.quadraticCurveTo(226 - rw * 0.6, ry - 6 - ribLift * 0.4, 226 - rw, ry + 10);
          ctx.moveTo(254, ry);
          ctx.quadraticCurveTo(254 + rw * 0.6, ry - 6 - ribLift * 0.4, 254 + rw, ry + 10);
          ctx.stroke();
        }

        // Muscular Diaphragm (Flattens Downward on Inhalation, Relaxes into Dome on Exhalation!)
        const diaphApexY = 252 + u * 36; // 252 (high dome) -> 288 (flattened)
        ctx.strokeStyle = gold;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(122 - expandW * 0.6, 286);
        ctx.quadraticCurveTo(240, diaphApexY, 358 + expandW * 0.6, 286);
        ctx.stroke();

        // Directional Air Particles in Trachea
        for (let i = 0; i < 4; i++) {
          const t = (elapsed * 0.8 + i / 4) % 1;
          const py = isInhaling ? 52 + t * 76 : 128 - t * 76;
          drawDot(ctx, 240, py, 3.8, isInhaling ? blue : rose, "#ffffff", 0.8);
        }

        drawPillTag(ctx, 96, 126, isInhaling ? cl.ribsUp : cl.ribsDown, blue, isLight, 7.3);
        drawPillTag(ctx, 378, 286, isInhaling ? cl.diaphFlat : cl.diaphDome, gold, isLight, 7.3);

        // Bottom HUD
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = isInhaling ? blue : rose;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(12, 334, 456, 50, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.7px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🫁 ${isInhaling ? cl.inhaleHud : cl.exhaleHud}`, 240, 363);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: ALVEOLAR GAS EXCHANGE (ALVEOLUS <-> CAPILLARY)
  // =========================================================
  function startAlveoliCanvas() {
    const canvas = document.getElementById("alv-canvas");
    const box = document.getElementById("alv-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
    const LOG_H = 370;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(220, r.height || LOG_H);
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
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.alvPaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const rd = getRD();
        const ac = rd.alvSec.alvCanvas;
        const mode = ui.alvMode;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const rose = isLight ? "#c24b65" : "#fb7185";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(ctx, 186, 22, ac.title, blue, isLight, 7.8);

        // 1. Balloon-Like Alveolus Sac (Top Center)
        const pulse = Math.sin(elapsed * 2.5) * 3;
        ctx.fillStyle = isLight ? "rgba(56,189,248,0.16)" : "rgba(56,189,248,0.14)";
        ctx.strokeStyle = blue;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(240, 134, 68 + pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawPillTag(ctx, 240, 88, ac.alveolus, blue, isLight, 7.5);

        // 2. Wrapping Blood Capillary Channel Below Alveolus
        ctx.fillStyle = isLight ? "rgba(224,99,125,0.14)" : "rgba(224,99,125,0.20)";
        ctx.strokeStyle = rose;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(36, 214, 408, 46, 20);
        ctx.fill();
        ctx.stroke();

        // Flowing RBCs turning from Deoxygenated Blue-Purple (Left) -> Oxygenated Bright Red (Right)!
        for (let i = 0; i < 6; i++) {
          const t = (elapsed * 0.25 + i / 6) % 1;
          const rx = 56 + t * 368;
          const col = t < 0.45 ? "#6366f1" : rose;
          ctx.fillStyle = col;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(rx, 237, 13, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // 3. O2 Diffusion Particles (Alveolus -> RBCs)
        if (mode === "both" || mode === "o2") {
          for (let i = 0; i < 4; i++) {
            const t = (elapsed * 0.65 + i / 4) % 1;
            drawDot(ctx, 276 + (i % 2) * 18, 166 + t * 66, 4.2, blue, "#ffffff", 0.8);
          }
          drawArrow(ctx, 286, 172, 286, 212, blue, 5.2);
          drawPillTag(ctx, 368, 186, ac.o2Label, blue, isLight, 7.3);
        }

        // 4. CO2 Diffusion Particles (Plasma -> Alveolus)
        if (mode === "both" || mode === "co2") {
          for (let i = 0; i < 4; i++) {
            const t = (elapsed * 0.65 + i / 4) % 1;
            drawDot(ctx, 186 + (i % 2) * 18, 224 - t * 66, 4.2, rose, "#ffffff", 0.8);
          }
          drawArrow(ctx, 194, 212, 194, 172, rose, 5.2);
          drawPillTag(ctx, 112, 186, ac.co2Label, rose, isLight, 7.3);
        }

        // Bottom HUD
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = blue;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(12, 300, 456, 52, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.6px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🫧 ${ac.hud}`, 240, 330);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 4: BREAKDOWN OF GLUCOSE BY VARIOUS PATHWAYS (NCERT FIG. 5.8)
  // =========================================================
  function startGlucoseCanvas() {
    const canvas = document.getElementById("gluc-canvas");
    const box = document.getElementById("gluc-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
    const LOG_H = 390;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(220, r.height || LOG_H);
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
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.glucPaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const rd = getRD();
        const gc = rd.alvSec.glucCanvas;
        const p = ui.glucPath;
        const mint = "#56c99b";
        const rose = "#fb7185";
        const gold = "#fbbf24";
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(ctx, 186, 22, gc.title, mint, isLight, 7.6);

        // Step 1: Glucose (6-C) -> Cytoplasm -> Pyruvate (3-C)
        drawPillTag(ctx, 76, 174, gc.glucose, blue, isLight, 7.5);
        drawArrow(ctx, 134, 174, 196, 174, blue, 5);
        ctx.font = "700 7.5px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = blue;
        ctx.textAlign = "center";
        ctx.fillText(gc.cytoplasm, 165, 160);
        drawPillTag(ctx, 250, 174, gc.pyruvate, "#e2e8f0", isLight, 7.3);

        // 3 Branching Pathways (NCERT Fig. 5.8)
        const branches = [
          { key: "yeast", y: 78, col: gold, title: gc.p1Title, out: gc.p1Out },
          { key: "muscle", y: 174, col: rose, title: gc.p2Title, out: gc.p2Out },
          { key: "aerobic", y: 270, col: mint, title: gc.p3Title, out: gc.p3Out },
        ];

        branches.forEach((b) => {
          const active = p === b.key;
          ctx.save();
          ctx.globalAlpha = active ? 1 : 0.34;
          drawArrow(ctx, 294, 174, 344, b.y, b.col, 5);

          ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(8,16,30,0.88)";
          ctx.strokeStyle = b.col;
          ctx.lineWidth = active ? 2.2 : 1.2;
          ctx.beginPath();
          ctx.roundRect(346, b.y - 26, 122, 52, 10);
          ctx.fill();
          ctx.stroke();

          ctx.font = "800 7.4px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = b.col;
          ctx.textAlign = "center";
          ctx.fillText(b.title, 407, b.y - 7);

          ctx.font = "700 7.1px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = textCol;
          ctx.fillText(b.out, 407, b.y + 11);

          if (active) {
            const t = (elapsed * 0.7) % 1;
            drawDot(ctx, 294 + t * 50, 174 + (b.y - 174) * t, 4, b.col, "#ffffff", 0.8);
          }
          ctx.restore();
        });

        // Bottom HUD
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = p === "aerobic" ? mint : p === "muscle" ? rose : gold;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(12, 322, 456, 52, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.6px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`⚡ ${gc.hud[p]}`, 240, 352);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // BOOTSTRAP & EVENT WIRING
  // =========================================================
  document.addEventListener("DOMContentLoaded", () => {
    const bindPause = (id, key) => {
      const b = document.getElementById(id);
      if (b) {
        b.addEventListener("click", () => {
          ui[key] = !ui[key];
          syncRespUI();
        });
      }
    };
    bindPause("btn-atlas-pause", "atlasPaused");
    bindPause("btn-breath-pause", "breathPaused");
    bindPause("btn-alv-pause", "alvPaused");
    bindPause("btn-gluc-pause", "glucPaused");

    const spdBtn = document.getElementById("btn-breath-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.breathSlow = !ui.breathSlow;
        syncRespUI();
      });
    }

    document.querySelectorAll("[data-bmode]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.breathMode = b.getAttribute("data-bmode") || "auto";
        renderBreathSection();
      });
    });

    const rSlider = document.getElementById("breath-rate-slider");
    if (rSlider) {
      rSlider.addEventListener("input", (e) => {
        ui.breathRate = Math.max(10, Math.min(36, Number(e.target.value) || 15));
        renderBreathSection();
      });
    }

    document.querySelectorAll("[data-brate]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.breathRate = Number(b.getAttribute("data-brate")) || 15;
        renderBreathSection();
      });
    });

    document.querySelectorAll("[data-alv]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.alvMode = b.getAttribute("data-alv") || "both";
        renderAlvSection();
      });
    });

    document.querySelectorAll("[data-gpath]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.glucPath = b.getAttribute("data-gpath") || "aerobic";
        renderAlvSection();
      });
    });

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
    bindFullscreen("btn-atlas-fs", "atlas-canvas-box");
    bindFullscreen("btn-breath-fs", "breath-canvas-box");
    bindFullscreen("btn-alv-fs", "alv-canvas-box");
    bindFullscreen("btn-gluc-fs", "gluc-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncRespUI();
    BL.subscribe(syncRespUI);

    startAtlasCanvas();
    startBreathCanvas();
    startAlveoliCanvas();
    startGlucoseCanvas();
  });
})();
