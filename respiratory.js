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
        "Class 9–10 NCERT Respiration (Fig. 5.9), 60fps Inhalation & Exhalation Mechanics, Alveolar Gas Exchange, Interactive Clickable Krebs Cycle (Citric Acid Cycle), Dedicated Aerobic vs. Anaerobic Segment & Assessment",
      jump: {
        guide: "1. Core Concepts",
        atlas: "2. Respiratory Atlas",
        breath: "3. Breathing Mechanics",
        alveoli: "4. Alveoli & Krebs Cycle",
        aerobic: "5. Aerobic vs. Anaerobic",
        vault: "6. Q&A & Assessment",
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
      krebsPanelTitle: "Tap Step (1–8)",
      guide: {
        eyebrow: "PART 1 • CORE CONCEPTS (NCERT CLASS 10 CH. 5)",
        heading: "Respiration in Human Beings — Energy, Airway & Gas Transport",
        intro:
          "Respiration is the biochemical process by which living cells break down food (such as glucose) to release energy in the form of ATP. In humans, a specialized respiratory system brings oxygen-rich air into the lungs and removes carbon dioxide efficiently.",
        cards: [
          {
            tag: "CONCEPT 1 • ATP ENERGY CURRENCY",
            title: "30.5 kJ/mol Energy Storage",
            body: "Energy released during cellular respiration is immediately used to synthesize ATP from ADP and inorganic phosphate. Breaking the terminal phosphate linkage in water releases 30.5 kJ/mol of energy to drive cellular work.",
          },
          {
            tag: "CONCEPT 2 • AQUATIC VS. TERRESTRIAL",
            title: "Why Fishes Breathe Much Faster",
            body: "Dissolved oxygen in water is fairly low compared to oxygen in air (~21%). Therefore, aquatic organisms like fishes breathe much faster than terrestrial animals to extract enough oxygen.",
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
        heading: "Human Respiratory System — Connected Anatomical Atlas",
        subtitle:
          "Select any structure on the left panel to glow it in place and trace continuous airflow from Nostril → Nasal Cavity → Pharynx → Larynx → Trachea → Bronchioles → Alveoli",
        readerHeading: "NCERT Pathway of Air (Nostrils → Alveoli)",
        hudDefault: "Tap any structure on the left to glow it & trace continuous O₂ airflow",
        parts: {
          nasal: {
            name: "Nasal Passage",
            hud: "Nostril & Nasal Cavity: Fine hairs & mucus filter dust, warm & moisten air into the Pharynx",
          },
          pharynx: {
            name: "Pharynx & Larynx",
            hud: "Pharynx & Larynx (Voice Box): Connects nasal cavity cleanly to the trachea; produces voice",
          },
          trachea: {
            name: "Trachea (Rings)",
            hud: "Trachea (Windpipe): Reinforced by C-shaped rings of cartilage so the airway does not collapse",
          },
          bronchi: {
            name: "Bronchi & Bronchioles",
            hud: "Bronchial Tree: Primary bronchi branch into secondary & tertiary bronchioles reaching every lobe",
          },
          alveoli: {
            name: "Alveolar Sacs",
            hud: "Alveoli (~80 m² surface area): Grape-like, 1-cell-thin air sacs wrapped in blood capillaries",
          },
          lungs: {
            name: "Lungs & Rib Cage",
            hud: "Lungs (Right 3-lobed, Left 2-lobed with cardiac notch): Protected by the bony rib cage",
          },
          diaphragm: {
            name: "Diaphragm",
            hud: "Diaphragm: Dome-shaped muscular floor of the chest cavity that flattens during inhalation",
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
            html: `<p>Air enters through the nostrils into the <strong>Nasal Cavity</strong>, where fine hairs and mucus filter dust and microbes while warming the air before it curves into the throat.</p>`,
          },
          {
            title: "2. Pharynx, Larynx & Trachea",
            html: `<p>From the nasal cavity, air flows continuously through the <strong>Pharynx</strong> and <strong>Larynx</strong> into the <strong>Trachea</strong>, supported by C-shaped <strong>rings of cartilage</strong>.</p>`,
          },
          {
            title: "3. Bronchi → Bronchioles → Alveoli",
            html: `<p>The trachea forks into left and right <strong>Primary Bronchi</strong>, which branch into <strong>Secondary &amp; Tertiary Bronchioles</strong> across all lung lobes, ending in <strong>Alveolar Sacs</strong>.</p>`,
          },
          {
            title: "4. Role of Ribs & Diaphragm",
            html: `<p>Muscles between the <strong>Ribs</strong> and the dome-shaped <strong>Diaphragm</strong> change chest cavity volume to draw air in and push air out.</p>`,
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
          resVol: "Residual Volume (Retained)",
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
            "When we breathe out, the ribs move downward and inward and the Diaphragm relaxes back into its dome shape, reducing chest volume and pushing air out. Crucially, the lungs retain a Residual Volume of air so gas exchange continues uninterrupted.",
          fact: "Typical adult resting breathing rate is ~12–16 breaths per minute, rising to 30+ during exercise.",
        },
      },
      alvSec: {
        eyebrow: "PART 4 • ALVEOLI & KREBS CYCLE",
        heading: "Alveolar Gas Exchange & Krebs Cycle (Citric Acid Cycle)",
        subtitle:
          "Zoom into a balloon-like Alveolus wrapped in blood capillaries, then click through all 8 glowing reaction steps of the Krebs Cycle inside the Mitochondrial Matrix",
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
          hud: "O₂ diffuses from Alveolus into RBCs (Oxyhemoglobin); CO₂ diffuses from Plasma into Alveolus",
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
        krebs: {
          title: "B • KREBS CYCLE (CITRIC ACID CYCLE) — CLICKABLE REACTION STEPS",
          ctrlTitle: "Step-by-Step Navigation (Click Diagram or Use Buttons)",
          prevBtn: "Prev Step",
          allBtn: "Show All Steps",
          nextBtn: "Next Step",
          allPill: "All 8 Steps Visible • Tap Any Step to Glow",
          centerTop: "Krebs Cycle",
          centerSub: "(Citric Acid Cycle)",
          centerLoc: "Mitochondrial Matrix",
          allHud: "Tap any reaction arrow or step button (1–8) to glow its exact pathway and energy output",
          overviewCard: {
            tag: "AEROBIC CELLULAR RESPIRATION • MITOCHONDRIAL MATRIX",
            title: "Krebs Cycle Overview (Citric Acid Cycle)",
            summary:
              "After Glycolysis splits 6-carbon Glucose into two 3-carbon Pyruvates in the cytoplasm, each Pyruvate converts to 2-carbon Acetyl-CoA and enters the Mitochondrial Matrix. There, the 8-step Krebs Cycle completely oxidizes the 2 carbons into 2 CO₂ while harvesting high-energy electron carriers (NADH, FADH₂) and GTP (= ATP).",
            fact: "Click any of the 8 reaction steps on the diagram or left panel to inspect it individually.",
          },
          yieldCard: {
            tag: "NET ENERGY YIELD • 1 TURN VS. 1 GLUCOSE",
            title: "Per Acetyl-CoA (1 Turn) & Per Glucose (2 Turns)",
            summary:
              "• Per 1 Acetyl-CoA (1 Turn): 3 NADH + H⁺ • 1 FADH₂ • 1 GTP (= 1 ATP) • 2 CO₂ released.\n• Per 1 Glucose (2 Turns): 6 NADH + H⁺ • 2 FADH₂ • 2 GTP (= 2 ATP) • 4 CO₂ released.",
            fact: "NADH and FADH₂ pass their electrons to the inner mitochondrial membrane to generate the bulk of ~38 ATP.",
          },
          steps: [
            {
              short: "1. Citrate Formation",
              pill: "Step 1 • Acetyl-CoA (2C) + OAA (4C) → Citrate (6C)",
              hud: "Step 1 (Condensation): Acetyl-CoA (2C) joins Oxaloacetate (4C) to form Citrate (6C)",
              title: "Step 1: Condensation — Citrate (6C) Formed",
              summary:
                "2-carbon Acetyl-CoA enters from Pyruvate oxidation and condenses with 4-carbon Oxaloacetate (OAA) to produce the first stable 6-carbon compound, Citrate (Citric Acid), releasing CoA-SH.",
              fact: "Carbon count: 2C + 4C → 6C. This is why it is also called the Citric Acid Cycle.",
            },
            {
              short: "2. Isocitrate Shift",
              pill: "Step 2 • Citrate (6C) → Isocitrate (6C)",
              hud: "Step 2 (Isomerization): Citrate (6C) rearranges into its isomer Isocitrate (6C)",
              title: "Step 2: Isomerization — Citrate → Isocitrate (6C)",
              summary:
                "Citrate (6C) is rearranged into its structural isomer Isocitrate (6C). This prepares the molecule for the first oxidative decarboxylation step that follows.",
              fact: "Carbon count stays 6C → 6C; no CO₂ or NADH is produced in this preparation step.",
            },
            {
              short: "3. 1st CO₂ & NADH",
              pill: "Step 3 • Isocitrate (6C) → α-Ketoglutarate (5C)",
              hud: "Step 3 (1st Oxidation): Isocitrate (6C) → α-Ketoglutarate (5C) + CO₂ + NADH + H⁺",
              title: "Step 3: 1st Oxidative Decarboxylation (6C → 5C)",
              summary:
                "Isocitrate (6C) is oxidized, losing 1 carbon atom as CO₂ to form 5-carbon α-Ketoglutarate. Simultaneously, NAD⁺ accepts electrons and hydrogen to form the 1st NADH + H⁺.",
              fact: "Outputs: 1 CO₂ released + 1st NADH + H⁺ generated (6C → 5C).",
            },
            {
              short: "4. 2nd CO₂ & NADH",
              pill: "Step 4 • α-Ketoglutarate (5C) → Succinyl-CoA (4C)",
              hud: "Step 4 (2nd Oxidation): α-Ketoglutarate (5C) → Succinyl-CoA (4C) + CO₂ + NADH + H⁺",
              title: "Step 4: 2nd Oxidative Decarboxylation (5C → 4C)",
              summary:
                "5-carbon α-Ketoglutarate loses another carbon as CO₂ and attaches to Coenzyme A to form 4-carbon Succinyl-CoA. NAD⁺ is reduced to the 2nd NADH + H⁺.",
              fact: "Outputs: 2nd CO₂ released + 2nd NADH + H⁺ generated (5C → 4C).",
            },
            {
              short: "5. Direct GTP (=ATP)",
              pill: "Step 5 • Succinyl-CoA (4C) → Succinate (4C) + GTP",
              hud: "Step 5 (Direct Energy): Succinyl-CoA (4C) → Succinate (4C) + GTP (= ATP) + CoA-SH",
              title: "Step 5: Substrate-Level Phosphorylation — GTP (= ATP)",
              summary:
                "CoA-SH is released from Succinyl-CoA (4C) to form Succinate (4C). The energy released directly phosphorylates GDP + Pi into GTP, which is energetically equivalent to 1 ATP.",
              fact: "This is the only step in the Krebs Cycle that directly produces ATP/GTP!",
            },
            {
              short: "6. FADH₂ Generated",
              pill: "Step 6 • Succinate (4C) → Fumarate (4C) + FADH₂",
              hud: "Step 6 (Oxidation): Succinate (4C) → Fumarate (4C), reducing FAD → FADH₂",
              title: "Step 6: Oxidation of Succinate — FADH₂ Produced",
              summary:
                "Succinate (4C) is oxidized to Fumarate (4C) by transferring two hydrogen atoms to FAD, generating 1 molecule of FADH₂.",
              fact: "Outputs: 1 FADH₂ electron carrier (4C → 4C).",
            },
            {
              short: "7. Hydration (+H₂O)",
              pill: "Step 7 • Fumarate (4C) + H₂O → Malate (4C)",
              hud: "Step 7 (Hydration): Water (H₂O) is added to Fumarate (4C) to form Malate (4C)",
              title: "Step 7: Hydration — Fumarate + H₂O → Malate (4C)",
              summary:
                "A water molecule (H₂O) is added across the double bond of Fumarate (4C), converting it into 4-carbon Malate.",
              fact: "Carbon count remains 4C → 4C; prepares Malate for final oxidation.",
            },
            {
              short: "8. 3rd NADH & OAA",
              pill: "Step 8 • Malate (4C) → Oxaloacetate (4C) + NADH",
              hud: "Step 8 (Regeneration): Malate (4C) → Oxaloacetate (4C) + 3rd NADH + H⁺ (Cycle Ready!)",
              title: "Step 8: Final Oxidation — Regenerating Oxaloacetate (4C)",
              summary:
                "Malate (4C) is oxidized back into 4-carbon Oxaloacetate (OAA), reducing NAD⁺ to the 3rd NADH + H⁺. Regenerated OAA is immediately ready to accept the next Acetyl-CoA (2C)!",
              fact: "Outputs: 3rd NADH + H⁺ generated and 4C Oxaloacetate regenerated to keep the cycle running.",
            },
          ],
        },
      },
      aerSec: {
        eyebrow: "PART 5 • AEROBIC VS. ANAEROBIC RESPIRATION",
        heading: "Aerobic & Anaerobic Respiration — Properties, Equations & Differentiation",
        subtitle:
          "Dedicated Class 9–10 NCERT breakdown of key properties, chemical equations, ATP yield, muscle cramps, yeast fermentation, and side-by-side comparison",
        card1: {
          tag: "AEROBIC RESPIRATION • HIGH ENERGY",
          title: "Complete Oxidation in Presence of Oxygen",
          eq: "Glucose (6-C) → [Cytoplasm] Pyruvate (3-C) → [Mitochondria, + O₂] 6 CO₂ + 6 H₂O + High Energy (~38 ATP)",
          points: [
            "Occurs strictly in the presence of sufficient Oxygen (O₂).",
            "Begins in the Cytoplasm and completes inside the Mitochondria (via the Krebs Cycle).",
            "Achieves complete breakdown of glucose with no toxic organic by-products.",
            "Releases a very large amount of energy (~38 ATP per glucose molecule).",
            "Standard pathway in humans, mammals, birds, and most plants.",
          ],
        },
        card2: {
          tag: "ANAEROBIC RESPIRATION • LOW ENERGY",
          title: "Incomplete Breakdown in Absence or Lack of Oxygen",
          eq: "• Yeast (No O₂): Pyruvate (3-C) → Ethanol (2-C) + CO₂ + Energy (2 ATP)\n• Muscle (Lack of O₂): Pyruvate (3-C) → Lactic Acid (3-C) + Energy (2 ATP)",
          points: [
            "Takes place when Oxygen is completely absent (Yeast) or temporarily scarce (Vigorous Muscle Exercise).",
            "Occurs entirely inside the Cytoplasm—Mitochondria are not involved.",
            "Results in incomplete breakdown of glucose, releasing very little energy (2 ATP).",
            "Yeast fermentation produces Ethanol & CO₂ (used in baking and brewing).",
            "Sudden lactic acid build-up in human muscles causes painful muscle cramps.",
          ],
        },
        compHeading1: "NCERT Differentiation: Aerobic Respiration vs. Anaerobic Respiration",
        compHeaders1: ["Property / Basis", "Aerobic Respiration", "Anaerobic Respiration"],
        compRows1: [
          ["Requirement of O₂", "Takes place in the presence of O₂", "Takes place in absence (Yeast) or lack (Muscle) of O₂"],
          ["Cellular Location", "Cytoplasm (step 1) + Mitochondria (step 2)", "Occurs entirely in the Cytoplasm"],
          ["Breakdown of Glucose", "Complete oxidation of glucose", "Incomplete breakdown of glucose"],
          ["End Products", "Carbon dioxide (CO₂) and Water (H₂O)", "Ethanol + CO₂ (Yeast) or Lactic Acid (Human Muscles)"],
          ["Energy Yield (ATP)", "Very high energy (~38 ATP per glucose)", "Very low energy (2 ATP per glucose)"],
          ["Examples", "Most plants and animals (including humans)", "Yeast, anaerobic bacteria, vigorously working human muscles"],
        ],
      },
      vaultSec: {
        eyebrow: "PART 6 • REVISION & ASSESSMENT",
        heading: "Breathing Comparison, Official NCERT Q&A & Chapter Assessment",
        subtitle:
          "Inhalation vs. Exhalation summary table, official NCERT textbook Q&A, and an 8-question chapter evaluation",
        compHeading2: "Mechanism of Breathing: Inhalation vs. Exhalation",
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
            a: "First, 6-carbon Glucose breaks down into 3-carbon Pyruvate in the cytoplasm. Then: (1) In presence of O₂ (Mitochondria / Krebs Cycle) → CO₂ + Water + High Energy. (2) In lack of O₂ (Human Muscles) → Lactic Acid + Energy. (3) In absence of O₂ (Yeast) → Ethanol + CO₂ + Energy.",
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
              explain: "NCERT Exercise Q.2: Aerobic breakdown of Pyruvate (via Krebs Cycle) occurs inside Mitochondria.",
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
              q: "In the Krebs Cycle, Acetyl-CoA (2C) combines with Oxaloacetate (4C) to form which 6-carbon compound?",
              options: ["Succinate", "Citrate (Citric Acid)", "Fumarate", "Malate"],
              answer: 1,
              explain: "2C Acetyl-CoA + 4C Oxaloacetate condense to form 6C Citrate in Step 1 of the Krebs Cycle.",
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
        "कक्षा 9–10 NCERT श्वसन (चित्र 5.9), 60fps अंतःश्वसन व उच्छ्वसन यांत्रिकी, कूपिका गैस विनिमय, क्लिकेबल क्रेब्स चक्र (सिट्रिक अम्ल चक्र), वायवीय बनाम अवायवीय श्वसन एवं मूल्यांकन",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        atlas: "2. श्वसन एटलस",
        breath: "3. श्वास क्रियाविधि",
        alveoli: "4. कूपिका व क्रेब्स चक्र",
        aerobic: "5. वायवीय बनाम अवायवीय",
        vault: "6. प्रश्न व मूल्यांकन",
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
      krebsPanelTitle: "चरण चुनें (1–8)",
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
            body: "जल में विलेय ऑक्सीजन की मात्रा वायु (~21%) की तुलना में बहुत कम होती है। इसलिए जलीय जीवों की श्वास दर स्थलीय जीवों की अपेक्षा कहीं अधिक तेज़ होती है।",
          },
          {
            tag: "अवधारणा 3 • अवशिष्ट आयतन",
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
        heading: "मानव श्वसन तंत्र — जुड़ा हुआ एटलस",
        subtitle:
          "बाएँ पैनल से किसी भी अंग को चुनें और नासाद्वार → नासामार्ग → ग्रसनी → कंठ → श्वासनली → श्वसनिका → कूपिका तक निरंतर वायु प्रवाह देखें",
        readerHeading: "NCERT वायु मार्ग (नासाद्वार → कूपिका)",
        hudDefault: "बाएँ पैनल से किसी भी भाग को चुनें — वह चमकने लगेगा और निरंतर O₂ प्रवाह दिखेगा",
        parts: {
          nasal: { name: "नासाद्वार व मार्ग", hud: "नासामार्ग: महीन बाल व श्लेष्मा वायु छानकर सीधे ग्रसनी (Pharynx) में भेजते हैं" },
          pharynx: { name: "ग्रसनी व कंठ", hud: "ग्रसनी व कंठ (Larynx): नासामार्ग को श्वासनली से जोड़ने वाला मार्ग एवं ध्वनि पेटिका" },
          trachea: { name: "श्वासनली (वलय)", hud: "श्वासनली (Trachea): C-आकार के उपास्थि वलय जो वायुमार्ग को पिचकने नहीं देते" },
          bronchi: { name: "श्वसनी व श्वसनिका", hud: "श्वसनी वृक्ष: प्राथमिक श्वसनी से द्वितीयक व तृतीयक श्वसनिकाएँ हर पालि तक जाती हैं" },
          alveoli: { name: "कूपिका कोष", hud: "कूपिकाएँ (~80 m² क्षेत्रफल): अंगूर के गुच्छे जैसी पतली भित्ति वाली वायुकोषिकाएँ" },
          lungs: { name: "फेफड़े व पसली पिंजर", hud: "फेफड़े (दायाँ 3-पालि, बायाँ 2-पालि व हृदय खाँच): पसली पिंजर में सुरक्षित" },
          diaphragm: { name: "मध्यपट (डायफ्राम)", hud: "डायफ्राम: वक्ष गुहा के नीचे गुंबदाकार पेशीय परत जो अंतःश्वसन में चपटी होती है" },
        },
        card1: {
          tag: "NCERT मुख्य बिंदु • उपास्थि वलय",
          title: "श्वासनली (Trachea) पिचकती क्यों नहीं",
          summary:
            "कंठ व श्वासनली में C-आकार के उपास्थि वलय (Rings of Cartilage) उपस्थित होते हैं। यह सुनिश्चित करते हैं कि वायु कम होने पर भी वायुमार्ग निपातित (पिचक) न हो।",
          fact: "NCERT प्रश्न: उपास्थि वलय वायुमार्ग को पिचकने से बचाते हैं।",
        },
        card2: {
          tag: "अधिकतम विनिमय सतह",
          title: "लाखों गुब्बारे जैसी कूपिकाएँ (Alveoli)",
          summary:
            "फेफड़ों के अंदर श्वसनिकाएँ अंत में गुब्बारे जैसी कूपिकाओं में समाप्त होती हैं। यदि कूपिकाओं की सतह को फैला दिया जाए तो यह लगभग 80 वर्ग मीटर क्षेत्र ढक लेगी।",
          fact: "कूपिका की भित्ति अत्यंत पतली होती है और रुधिर वाहिकाओं के जाल से घिरी रहती है।",
        },
        notes: [
          {
            title: "1. नासाद्वार एवं नासामार्ग (छानना)",
            html: `<p>नासाद्वार से वायु <strong>नासामार्ग</strong> में जाती है जहाँ महीन बाल और श्लेष्मा धूलकणों को छानते हैं।</p>`,
          },
          {
            title: "2. ग्रसनी, कंठ एवं श्वासनली",
            html: `<p>नासामार्ग से सीधे <strong>ग्रसनी</strong> और <strong>कंठ</strong> होकर वायु C-आकार के <strong>उपास्थि वलय</strong> वाली <strong>श्वासनली</strong> में जाती है।</p>`,
          },
          {
            title: "3. श्वसनी → श्वसनिका → कूपिका",
            html: `<p>श्वासनली दोनों फेफड़ों में <strong>श्वसनी</strong> व सूक्ष्म <strong>श्वसनिकाओं</strong> में बँटकर <strong>कूपिकाओं</strong> में समाप्त होती है।</p>`,
          },
          {
            title: "4. पसलियों व डायफ्राम की भूमिका",
            html: `<p><strong>पसलियाँ</strong> और <strong>डायफ्राम</strong> वक्ष गुहा का आयतन बदलकर श्वास अंदर-बाहर करते हैं।</p>`,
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
          resVol: "अवशिष्ट आयतन (शेष)",
          inhaleHud: "अंतःश्वसन: पसलियाँ ऊपर उठती हैं + डायफ्राम चपटा → वक्ष आयतन ↑ → वायु फेफड़ों में आती है",
          exhaleHud: "उच्छ्वसन: पसलियाँ नीचे जाती हैं + डायफ्राम गुंबदाकार → वक्ष आयतन ↓ → CO₂ बाहर निकलती है",
        },
        card1: {
          tag: "चरण 1 • अंतःश्वसन",
          title: "पसलियाँ ऊपर उठती हैं व डायफ्राम चपटा होता है",
          summary:
            "जब हम श्वास अंदर लेते हैं, हमारी पसलियाँ ऊपर उठती हैं और हमारा डायफ्राम चपटा हो जाता है, जिससे वक्ष गुहा बड़ी हो जाती है और वायु फेफड़ों के अंदर चूस ली जाती है।",
          fact: "वक्ष गुहा का आयतन बढ़ने से फेफड़ों के अंदर वायुदाब कम हो जाता है।",
        },
        card2: {
          tag: "चरण 2 • उच्छ्वसन एवं अवशिष्ट आयतन",
          title: "फेफड़े पूरी तरह खाली क्यों नहीं होते",
          summary:
            "श्वास छोड़ते समय पसलियाँ नीचे आती हैं और डायफ्राम पुनः गुंबदाकार हो जाता है। फेफड़े सदैव अवशिष्ट आयतन बनाए रखते हैं ताकि गैस विनिमय निरंतर चले।",
          fact: "सामान्य वयस्क श्वास दर ~12–16 प्रति मिनट होती है।",
        },
      },
      alvSec: {
        eyebrow: "भाग 4 • कूपिका एवं क्रेब्स चक्र",
        heading: "कूपिका गैस विनिमय एवं क्रेब्स चक्र (सिट्रिक अम्ल चक्र)",
        subtitle:
          "कूपिका में गैस विसरण देखें, फिर माइटोकॉन्ड्रिया आधात्री में क्रेब्स चक्र के सभी 8 चरणों पर क्लिक करके प्रत्येक अभिक्रिया को चमकते देखें",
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
          o2Label: "O₂ → हीमोग्लोबिन (RBC)",
          co2Label: "CO₂ → प्लाज़्मा में विलेय",
          hud: "O₂ कूपिका से RBC (हीमोग्लोबिन) में जाती है; CO₂ प्लाज़्मा से निकलकर कूपिका में आती है",
        },
        alvCard1: {
          tag: "विसरण प्रवणता • कूपिका",
          title: "O₂ रक्त में कैसे जाती है व CO₂ कैसे निकलती है",
          summary:
            "रुधिर शेष शरीर से CO₂ कूपिकाओं में छोड़ने के लिए लाता है और कूपिका वायु का O₂ कूपिका रुधिर वाहिकाओं द्वारा शरीर की सभी कोशिकाओं तक ले जाया जाता है।",
          fact: "गैसें उच्च सांद्रता से निम्न सांद्रता की ओर पतली कूपिका भित्ति से विसरित होती हैं।",
        },
        alvCard2: {
          tag: "O₂ बनाम CO₂ का परिवहन",
          title: "हीमोग्लोबिन (O₂ हेतु) बनाम प्लाज़्मा (CO₂ हेतु)",
          summary:
            "• ऑक्सीजन (O₂): मुख्यतः RBC के हीमोग्लोबिन द्वारा वहन होती है।\n• कार्बन डाइऑक्साइड (CO₂): जल में अधिक विलेय होने के कारण मुख्यतः रुधिर प्लाज़्मा में विलेय अवस्था में वहन होती है।",
          fact: "NCERT मुख्य बिंदु: CO₂ मुख्यतः रुधिर में विलेय रूप से वहन होती है।",
        },
        krebs: {
          title: "B • क्रेब्स चक्र (सिट्रिक अम्ल चक्र) — क्लिकेबल अभिक्रिया चरण",
          ctrlTitle: "चरण-दर-चरण नियंत्रण (चित्र पर क्लिक करें या बटन दबाएँ)",
          prevBtn: "पिछला चरण",
          allBtn: "सभी चरण देखें",
          nextBtn: "अगला चरण",
          allPill: "सभी 8 चरण दिख रहे हैं • ग्लो के लिए किसी चरण पर टैप करें",
          centerTop: "क्रेब्स चक्र",
          centerSub: "(सिट्रिक अम्ल चक्र)",
          centerLoc: "माइटोकॉन्ड्रिया आधात्री",
          allHud: "किसी भी अभिक्रिया तीर या बाएँ चरण (1–8) पर टैप करें — उसका पथ और ऊर्जा उत्पादन चमक उठेगा",
          overviewCard: {
            tag: "वायवीय कोशिकीय श्वसन • माइटोकॉन्ड्रिया आधात्री",
            title: "क्रेब्स चक्र का परिचय (सिट्रिक अम्ल चक्र)",
            summary:
              "कोशिकाद्रव्य में ग्लाइकोलाइसिस से बने पायरुवेट (3C) से एसिटाइल-CoA (2C) बनता है और माइटोकॉन्ड्रिया आधात्री में प्रवेश करता है। यहाँ 8-चरणीय क्रेब्स चक्र दोनों कार्बनों को 2 CO₂ में पूर्णतः ऑक्सीकृत करता है तथा NADH, FADH₂ और GTP (= ATP) उत्पन्न करता है।",
            fact: "प्रत्येक चरण को अलग से देखने के लिए चित्र या बाएँ पैनल पर किसी भी चरण को क्लिक करें।",
          },
          yieldCard: {
            tag: "शुद्ध ऊर्जा उत्पादन • 1 चक्र बनाम 1 ग्लूकोज़",
            title: "प्रति एसिटाइल-CoA (1 चक्र) एवं प्रति ग्लूकोज़ (2 चक्र)",
            summary:
              "• 1 एसिटाइल-CoA (1 चक्र): 3 NADH + H⁺ • 1 FADH₂ • 1 GTP (= 1 ATP) • 2 CO₂ मुक्त।\n• 1 ग्लूकोज़ (2 चक्र): 6 NADH + H⁺ • 2 FADH₂ • 2 GTP (= 2 ATP) • 4 CO₂ मुक्त।",
            fact: "NADH व FADH₂ माइटोकॉन्ड्रिया की आंतरिक झिल्ली में मिलकर कुल ~38 ATP बनाने में सहायता करते हैं।",
          },
          steps: [
            {
              short: "1. सिट्रेट निर्माण",
              pill: "चरण 1 • Acetyl-CoA (2C) + OAA (4C) → सिट्रेट (6C)",
              hud: "चरण 1 (संघनन): Acetyl-CoA (2C) + ऑक्सैलोएसिटेट (4C) मिलकर सिट्रेट (6C) बनाते हैं",
              title: "चरण 1: संघनन — सिट्रेट (6C) का निर्माण",
              summary:
                "2-कार्बन एसिटाइल-CoA, 4-कार्बन ऑक्सैलोएसिटेट (OAA) के साथ मिलकर पहला 6-कार्बन यौगिक सिट्रेट (सिट्रिक अम्ल) बनाता है और CoA-SH मुक्त होता है।",
              fact: "कार्बन संख्या: 2C + 4C → 6C। इसी कारण इसे सिट्रिक अम्ल चक्र भी कहते हैं।",
            },
            {
              short: "2. आइसोसिट्रेट",
              pill: "चरण 2 • सिट्रेट (6C) → आइसोसिट्रेट (6C)",
              hud: "चरण 2 (समावयवन): सिट्रेट (6C) अपने समावयवी आइसोसिट्रेट (6C) में परिवर्तित होता है",
              title: "चरण 2: समावयवन — सिट्रेट → आइसोसिट्रेट (6C)",
              summary:
                "सिट्रेट (6C) पुनर्व्यवस्थित होकर आइसोसिट्रेट (6C) बनाता है ताकि अगला ऑक्सीकरण चरण सरलता से हो सके।",
              fact: "कार्बन संख्या 6C → 6C ही रहती है।",
            },
            {
              short: "3. प्रथम CO₂ व NADH",
              pill: "चरण 3 • आइसोसिट्रेट (6C) → α-कीटोग्लुटारेट (5C)",
              hud: "चरण 3 (प्रथम ऑक्सीकरण): आइसोसिट्रेट (6C) → α-कीटोग्लुटारेट (5C) + CO₂ + NADH + H⁺",
              title: "चरण 3: प्रथम ऑक्सीकारी विकार्बोक्सिलीकरण (6C → 5C)",
              summary:
                "आइसोसिट्रेट (6C) से 1 कार्बन CO₂ के रूप में निकलता है और 5-कार्बन α-कीटोग्लुटारेट बनता है। साथ ही NAD⁺ से प्रथम NADH + H⁺ बनता है।",
              fact: "उत्पाद: 1 CO₂ मुक्त + प्रथम NADH + H⁺ निर्माण (6C → 5C)।",
            },
            {
              short: "4. द्वितीय CO₂ व NADH",
              pill: "चरण 4 • α-कीटोग्लुटारेट (5C) → सक्सिनाइल-CoA (4C)",
              hud: "चरण 4 (द्वितीय ऑक्सीकरण): α-कीटोग्लुटारेट (5C) → सक्सिनाइल-CoA (4C) + CO₂ + NADH + H⁺",
              title: "चरण 4: द्वितीय ऑक्सीकारी विकार्बोक्सिलीकरण (5C → 4C)",
              summary:
                "5-कार्बन α-कीटोग्लुटारेट से दूसरा CO₂ अणु निकलता है और 4-कार्बन सक्सिनाइल-CoA बनता है। साथ ही दूसरा NADH + H⁺ उत्पन्न होता है।",
              fact: "उत्पाद: द्वितीय CO₂ मुक्त + द्वितीय NADH + H⁺ (5C → 4C)।",
            },
            {
              short: "5. सीधा GTP (=ATP)",
              pill: "चरण 5 • सक्सिनाइल-CoA (4C) → सक्सिनेट (4C) + GTP",
              hud: "चरण 5 (सीधी ऊर्जा): सक्सिनाइल-CoA (4C) → सक्सिनेट (4C) + GTP (= ATP) + CoA-SH",
              title: "चरण 5: सबस्ट्रेट-स्तरीय फॉस्फोरिलीकरण — GTP (= ATP)",
              summary:
                "सक्सिनाइल-CoA से CoA-SH अलग होकर सक्सिनेट (4C) बनता है। मुक्त ऊर्जा सीधे GDP + Pi को GTP (= 1 ATP) में बदलती है।",
              fact: "क्रेब्स चक्र का यही एकमात्र चरण सीधे ATP/GTP बनाता है!",
            },
            {
              short: "6. FADH₂ निर्माण",
              pill: "चरण 6 • सक्सिनेट (4C) → फ्यूमरेट (4C) + FADH₂",
              hud: "चरण 6 (ऑक्सीकरण): सक्सिनेट (4C) → फ्यूमरेट (4C), जिससे FAD → FADH₂ बनता है",
              title: "चरण 6: सक्सिनेट का ऑक्सीकरण — FADH₂ उत्पादन",
              summary:
                "सक्सिनेट (4C) ऑक्सीकृत होकर फ्यूमरेट (4C) बनाता है और FAD को अपचयित करके 1 FADH₂ बनाता है।",
              fact: "उत्पाद: 1 FADH₂ इलेक्ट्रॉन वाहक (4C → 4C)।",
            },
            {
              short: "7. जलयोजन (+H₂O)",
              pill: "चरण 7 • फ्यूमरेट (4C) + H₂O → मैलेट (4C)",
              hud: "चरण 7 (जलयोजन): फ्यूमरेट (4C) में जल (H₂O) जुड़कर मैलेट (4C) बनता है",
              title: "चरण 7: जलयोजन — फ्यूमरेट + H₂O → मैलेट (4C)",
              summary:
                "फ्यूमरेट (4C) में एक जल (H₂O) अणु जुड़ने से 4-कार्बन मैलेट का निर्माण होता है।",
              fact: "कार्बन संख्या 4C → 4C ही रहती है।",
            },
            {
              short: "8. तृतीय NADH व OAA",
              pill: "चरण 8 • मैलेट (4C) → ऑक्सैलोएसिटेट (4C) + NADH",
              hud: "चरण 8 (पुनर्निर्माण): मैलेट (4C) → ऑक्सैलोएसिटेट (4C) + तृतीय NADH + H⁺ (चक्र तैयार!)",
              title: "चरण 8: अंतिम ऑक्सीकरण — ऑक्सैलोएसिटेट (4C) का पुनर्निर्माण",
              summary:
                "मैलेट (4C) पुनः 4-कार्बन ऑक्सैलोएसिटेट (OAA) में ऑक्सीकृत होता है और तृतीय NADH + H⁺ बनता है। OAA अगले एसिटाइल-CoA से जुड़ने के लिए तैयार हो जाता है।",
              fact: "उत्पाद: तृतीय NADH + H⁺ और चक्र जारी रखने हेतु 4C OAA की पुनः प्राप्ति।",
            },
          ],
        },
      },
      aerSec: {
        eyebrow: "भाग 5 • वायवीय बनाम अवायवीय श्वसन",
        heading: "वायवीय एवं अवायवीय श्वसन — गुण, समीकरण एवं अंतर",
        subtitle:
          "कक्षा 9–10 NCERT के अनुसार प्रमुख गुण, रासायनिक समीकरण, ATP उत्पादन, पेशी क्रैंप, यीस्ट किण्वन और तुलनात्मक अंतर",
        card1: {
          tag: "वायवीय श्वसन • उच्च ऊर्जा",
          title: "ऑक्सीजन की उपस्थिति में पूर्ण ऑक्सीकरण",
          eq: "ग्लूकोज़ (6-C) → [कोशिकाद्रव्य] पायरुवेट (3-C) → [माइटोकॉन्ड्रिया, + O₂] 6 CO₂ + 6 H₂O + अधिक ऊर्जा (~38 ATP)",
          points: [
            "पर्याप्त ऑक्सीजन (O₂) की उपस्थिति में होता है।",
            "कोशिकाद्रव्य में प्रारंभ होकर माइटोकॉन्ड्रिया (क्रेब्स चक्र द्वारा) में पूर्ण होता है।",
            "ग्लूकोज़ का पूर्ण ऑक्सीकरण होता है और कोई विषैला उप-उत्पाद नहीं बनता।",
            "अत्यधिक ऊर्जा (~38 ATP प्रति ग्लूकोज़ अणु) मुक्त होती है।",
            "मनुष्य, अधिकांश जंतुओं और पौधों में सामान्य श्वसन पथ है।",
          ],
        },
        card2: {
          tag: "अवायवीय श्वसन • निम्न ऊर्जा",
          title: "ऑक्सीजन की अनुपस्थिति या अभाव में अपूर्ण विखंडन",
          eq: "• यीस्ट (O₂ नहीं): पायरुवेट (3-C) → इथेनॉल (2-C) + CO₂ + ऊर्जा (2 ATP)\n• पेशी (O₂ कम): पायरुवेट (3-C) → लैक्टिक अम्ल (3-C) + ऊर्जा (2 ATP)",
          points: [
            "ऑक्सीजन की अनुपस्थिति (यीस्ट) या अस्थायी कमी (तेज़ व्यायाम में पेशियाँ) में होता है।",
            "संपूर्ण क्रिया केवल कोशिकाद्रव्य में होती है—माइटोकॉन्ड्रिया भाग नहीं लेता।",
            "ग्लूकोज़ का अपूर्ण विखंडन होता है जिससे बहुत कम ऊर्जा (2 ATP) मिलती है।",
            "यीस्ट किण्वन में इथेनॉल व CO₂ बनती है (बेकरी व उद्योगों में उपयोगी)।",
            "पेशियों में अचानक लैक्टिक अम्ल बनने से दर्दनाक क्रैंप (ऐंठन) होता है।",
          ],
        },
        compHeading1: "NCERT अंतर: वायवीय श्वसन बनाम अवायवीय श्वसन",
        compHeaders1: ["गुण / आधार", "वायवीय श्वसन (Aerobic)", "अवायवीय श्वसन (Anaerobic)"],
        compRows1: [
          ["ऑक्सीजन की आवश्यकता", "O₂ की उपस्थिति में होता है", "O₂ की अनुपस्थिति (यीस्ट) या अभाव (पेशी) में"],
          ["कोशिकीय स्थान", "कोशिकाद्रव्य + माइटोकॉन्ड्रिया", "केवल कोशिकाद्रव्य (Cytoplasm) में"],
          ["ग्लूकोज़ का विखंडन", "पूर्ण ऑक्सीकरण", "अपूर्ण विखंडन"],
          ["अंतिम उत्पाद", "कार्बन डाइऑक्साइड (CO₂) एवं जल (H₂O)", "इथेनॉल + CO₂ (यीस्ट) या लैक्टिक अम्ल (पेशी)"],
          ["ऊर्जा उत्पादन (ATP)", "अत्यधिक ऊर्जा (~38 ATP)", "बहुत कम ऊर्जा (2 ATP)"],
          ["उदाहरण", "अधिकांश पौधे व जंतु (मानव सहित)", "यीस्ट, अवायवीय जीवाणु, अत्यधिक कार्यरत मानव पेशियाँ"],
        ],
      },
      vaultSec: {
        eyebrow: "भाग 6 • पुनरावृत्ति एवं मूल्यांकन",
        heading: "श्वास तुलना, आधिकारिक NCERT प्रश्न-उत्तर एवं अध्याय मूल्यांकन",
        subtitle: "अंतःश्वसन व उच्छ्वसन सारणी, पाठ्यपुस्तक प्रश्न-उत्तर और 8 प्रश्नों का मूल्यांकन",
        compHeading2: "श्वास क्रियाविधि: अंतःश्वसन बनाम उच्छ्वसन",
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
            a: "कोशिकाद्रव्य में ग्लूकोज़ पहले पायरुवेट बनाता है। फिर (1) O₂ की उपस्थिति (माइटोकॉन्ड्रिया / क्रेब्स चक्र) में CO₂ + जल + ऊर्जा, (2) O₂ के अभाव (पेशी) में लैक्टिक अम्ल + ऊर्जा, तथा (3) O₂ की अनुपस्थिति (यीस्ट) में इथेनॉल + CO₂ + ऊर्जा बनती है।",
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
              explain: "NCERT अभ्यास प्रश्न 2: पायरुवेट का वायवीय विखंडन (क्रेब्स चक्र द्वारा) माइटोकॉन्ड्रिया में होता है।",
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
              q: "क्रेब्स चक्र में एसिटाइल-CoA (2C) व ऑक्सैलोएसिटेट (4C) मिलकर कौन-सा 6-कार्बन यौगिक बनाते हैं?",
              options: ["सक्सिनेट", "सिट्रेट (सिट्रिक अम्ल)", "फ्यूमरेट", "मैलेट"],
              answer: 1,
              explain: "चरण 1 में 2C एसिटाइल-CoA + 4C ऑक्सैलोएसिटेट मिलकर 6C सिट्रेट बनाते हैं।",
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
        "নবম–দশম শ্রেণির NCERT শ্বসন (চিত্র 5.9), 60fps প্রশ্বাস ও নিঃশ্বাস যান্ত্রিকতা, অ্যালভিওলার গ্যাস বিনিময়, ক্লিকেবল ক্রেবস চক্র (সাইট্রিক অ্যাসিড চক্র), সবাত বনাম অবাত শ্বসন ও মূল্যায়ন",
      jump: {
        guide: "১. মূল ধারণা",
        atlas: "২. শ্বসন অ্যাটলাস",
        breath: "৩. শ্বাসক্রিয়া",
        alveoli: "৪. অ্যালভিওলাই ও ক্রেবস চক্র",
        aerobic: "৫. সবাত বনাম অবাত শ্বসন",
        vault: "৬. প্রশ্নোত্তর ও মূল্যায়ন",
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
      krebsPanelTitle: "ধাপ বাছুন (১–৮)",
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
            body: "জলে দ্রবীভূত অক্সিজেনের পরিমাণ বাতাসের (~21%) তুলনায় অনেক কম। তাই পর্যাপ্ত অক্সিজেন সংগ্রহের জন্য মাছের মতো জলজ প্রাণীরা স্থলজ প্রাণীদের চেয়ে অনেক দ্রুত শ্বাস নেয়।",
          },
          {
            tag: "ধারণা ৩ • অবশিষ্ট আয়তন",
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
        heading: "মানব শ্বসনতন্ত্র — সংযুক্ত অ্যানাটমিক্যাল অ্যাটলাস",
        subtitle:
          "বাঁ-পাশের প্যানেল থেকে যেকোনো অঙ্গ বাছুন এবং নাসারন্ধ্র → নাসাপথ → গলবিল → স্বরযন্ত্র → শ্বাসনালী → ব্রঙ্কিওল → অ্যালভিওলাই পর্যন্ত অবিচ্ছিন্ন বায়ুপ্রবাহ দেখুন",
        readerHeading: "NCERT বায়ুপ্রবাহের পথ (নাসারন্ধ্র → অ্যালভিওলাই)",
        hudDefault: "বাঁ-পাশের প্যানেল থেকে যেকোনো অংশ বাছুন — গ্লো করবে ও অবিচ্ছিন্ন O₂ প্রবাহ দেখাবে",
        parts: {
          nasal: { name: "নাসাপথ ও নাসারন্ধ্র", hud: "নাসাপথ: সূক্ষ্ম লোম ও শ্লেষ্মা বায়ু ছেঁকে উষ্ণ করে সরাসরি গলবিলে পাঠায়" },
          pharynx: { name: "গলবিল ও স্বরযন্ত্র", hud: "গলবিল ও স্বরযন্ত্র (Larynx): নাসাপথকে শ্বাসনালীর সাথে যুক্ত করে ও স্বর সৃষ্টি করে" },
          trachea: { name: "শ্বাসনালী (বলয়)", hud: "শ্বাসনালী (Trachea): C-আকৃতির তরুণাস্থি বলয় যা বায়ু কম থাকলেও নালী চুপসে যেতে দেয় না" },
          bronchi: { name: "ক্লোমশাখা ও উপশাখা", hud: "ব্রঙ্কিয়াল বৃক্ষ: প্রাথমিক ব্রঙ্কাই থেকে মাধ্যমিক ও প্রান্তীয় ব্রঙ্কিওল প্রতিটি খণ্ডে ছড়িয়ে পড়ে" },
          alveoli: { name: "অ্যালভিওলাই থলি", hud: "অ্যালভিওলাই (~80 m² ক্ষেত্রফল): আঙুরের থোকার মতো এক-কোষ পাতলা বায়ুথলি" },
          lungs: { name: "ফুসফুস ও বক্ষপিঞ্জর", hud: "ফুসফুস (ডান ৩-খণ্ড, বাম ২-খণ্ড ও কার্ডিয়াক নচ): অস্থিময় পাঁজরে সুরক্ষিত" },
          diaphragm: { name: "মধ্যচ্ছদা (ডায়াফ্রাম)", hud: "মধ্যচ্ছদা: বক্ষগহ্বরের নিচে গম্বুজাকৃতি পেশী যা প্রশ্বাসের সময় চ্যাপ্টা হয়ে নিচে নামে" },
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
            "ফুসফুসের ভেতরে ব্রঙ্কিওলগুলো বেলুনের মতো অ্যালভিওলাইয়ে শেষ হয়। অ্যালভিওলাইয়ের প্রাচীর ছড়িয়ে দিলে তা প্রায় ৮০ বর্গমিটার ক্ষেত্রফল জুড়ে থাকবে।",
          fact: "অ্যালভিওলাইয়ের প্রাচীর এক-কোষ পুরু এবং অসংখ্য রক্তকৈশিক দ্বারা বেষ্টিত।",
        },
        notes: [
          {
            title: "১. নাসারন্ধ্র ও নাসাপথ (পরিশোধন)",
            html: `<p>নাসারন্ধ্র দিয়ে বায়ু <strong>নাসাপথে</strong> প্রবেশ করে, যেখানে সূক্ষ্ম লোম ও শ্লেষ্মা ধূলিকণা ছেঁকে নিয়ে বায়ুকে গলবিলের দিকে পাঠায়।</p>`,
          },
          {
            title: "২. গলবিল, স্বরযন্ত্র ও শ্বাসনালী",
            html: `<p>নাসাপথ থেকে অবিচ্ছিন্নভাবে <strong>গলবিল</strong> ও <strong>স্বরযন্ত্র</strong> পেরিয়ে বায়ু C-আকৃতির <strong>তরুণাস্থি বলয়যুক্ত শ্বাসনালীতে</strong> প্রবেশ করে।</p>`,
          },
          {
            title: "৩. ব্রঙ্কাই → ব্রঙ্কিওল → অ্যালভিওলাই",
            html: `<p>শ্বাসনালী উভয় ফুসফুসে <strong>ব্রঙ্কাই</strong> এবং সূক্ষ্ম <strong>ব্রঙ্কিওলে</strong> শাখাপ্রশাখায় বিভক্ত হয়ে <strong>অ্যালভিওলাইয়ে</strong> শেষ হয়।</p>`,
          },
          {
            title: "৪. পাঁজর ও মধ্যচ্ছদার ভূমিকা",
            html: `<p><strong>পাঁজর</strong> ও <strong>মধ্যচ্ছদা</strong> বক্ষগহ্বরের আয়তন পরিবর্তন করে প্রশ্বাস ও নিঃশ্বাস ঘটায়।</p>`,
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
          resVol: "অবশিষ্ট আয়তন (জমা থাকে)",
          inhaleHud: "প্রশ্বাস: পাঁজর ওপরে ওঠে + মধ্যচ্ছদা চ্যাপ্টা হয় → বক্ষ আয়তন ↑ → বায়ু ফুসফুসে ঢোকে",
          exhaleHud: "নিঃশ্বাস: পাঁজর নিচে নামে + মধ্যচ্ছদা গম্বুজাকৃতি হয় → বক্ষ আয়তন ↓ → CO₂ বেরিয়ে যায়",
        },
        card1: {
          tag: "ধাপ ১ • প্রশ্বাস",
          title: "পাঁজর ওপরে ওঠে ও মধ্যচ্ছদা চ্যাপ্টা হয়",
          summary:
            "শ্বাস নেওয়ার সময় পাঁজর ওপরে ও বাইরে ওঠে এবং মধ্যচ্ছদা চ্যাপ্টা হয়ে নিচে নামে। ফলে বক্ষগহ্বরের আয়তন বেড়ে গিয়ে বাইরের বায়ু ফুসফুসে প্রবেশ করে।",
          fact: "বক্ষগহ্বরের আয়তন বাড়ায় ফুসফুসের ভেতরে বায়ুচাপ কমে যায়।",
        },
        card2: {
          tag: "ধাপ ২ • নিঃশ্বাস ও অবশিষ্ট আয়তন",
          title: "ফুসফুস কখনোই সম্পূর্ণ খালি হয় না কেন",
          summary:
            "শ্বাস ত্যাগের সময় পাঁজর নিচে নামে ও মধ্যচ্ছদা গম্বুজাকৃতি হয়। ফুসফুসে সর্বদা অবশিষ্ট আয়তন (Residual Volume) থাকায় গ্যাস বিনিময় নিরবচ্ছিন্ন চলে।",
          fact: "সুস্থ প্রাপ্তবয়স্ক মানুষের স্বাভাবিক শ্বাসহার প্রতি মিনিটে ~১২–১৬ বার।",
        },
      },
      alvSec: {
        eyebrow: "অংশ ৪ • অ্যালভিওলাই ও ক্রেবস চক্র",
        heading: "অ্যালভিওলার গ্যাস বিনিময় ও ক্রেবস চক্র (সাইট্রিক অ্যাসিড চক্র)",
        subtitle:
          "অ্যালভিওলাসে গ্যাস ব্যাপন দেখুন, তারপর মাইটোকন্ড্রিয়া ম্যাট্রিক্সে ক্রেবস চক্রের ৮টি বিক্রিয়া ধাপে ক্লিক করে প্রতিটি পথ আলাদাভাবে গ্লো হতে দেখুন",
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
          o2Label: "O₂ → হিমোগ্লোবিন (RBC)",
          co2Label: "CO₂ → রক্তরসে দ্রবীভূত",
          hud: "O₂ অ্যালভিওলাস থেকে RBC-তে (হিমোগ্লোবিন) যায়; CO₂ রক্তরস থেকে অ্যালভিওলাসে আসে",
        },
        alvCard1: {
          tag: "ব্যাপন নতিমাত্রা • অ্যালভিওলাই",
          title: "O₂ কীভাবে রক্তে ঢোকে ও CO₂ কীভাবে বেরোয়",
          summary:
            "রক্ত সারা দেহ থেকে CO₂ অ্যালভিওলাইয়ে ছেড়ে দিতে নিয়ে আসে এবং অ্যালভিওলাসের O₂ রক্তকৈশিকার রক্তে শোষিত হয়ে দেহের সমস্ত কোষে বাহিত হয়।",
          fact: "এক-কোষ পাতলা অ্যালভিওলার প্রাচীর ভেদ করে গ্যাস উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বে ব্যাপিত হয়।",
        },
        alvCard2: {
          tag: "O₂ বনাম CO₂ পরিবহন",
          title: "হিমোগ্লোবিন (O₂-এর জন্য) বনাম রক্তরস (CO₂-এর জন্য)",
          summary:
            "• অক্সিজেন (O₂): প্রধানত লোহিত রক্তকণিকার হিমোগ্লোবিনের সাথে যুক্ত হয়ে পরিবাহিত হয়।\n• কার্বন ডাই-অক্সাইড (CO₂): জলে বেশি দ্রবণীয় হওয়ায় প্রধানত রক্তরসে (Plasma) দ্রবীভূত অবস্থায় পরিবাহিত হয়।",
          fact: "NCERT গুরুত্বপূর্ণ তথ্য: CO₂ প্রধানত রক্তরসে দ্রবীভূত অবস্থায় পরিবাহিত হয়।",
        },
        krebs: {
          title: "B • ক্রেবস চক্র (সাইট্রিক অ্যাসিড চক্র) — ক্লিকেবল বিক্রিয়া ধাপ",
          ctrlTitle: "ধাপে ধাপে নিয়ন্ত্রণ (চিত্রে ক্লিক করুন বা বাটন চাপুন)",
          prevBtn: "পূর্বের ধাপ",
          allBtn: "সব ধাপ দেখুন",
          nextBtn: "পরবর্তী ধাপ",
          allPill: "সব ৮টি ধাপ দৃশ্যমান • গ্লো করতে যেকোনো ধাপে ট্যাপ করুন",
          centerTop: "ক্রেবস চক্র",
          centerSub: "(সাইট্রিক অ্যাসিড চক্র)",
          centerLoc: "মাইটোকন্ড্রিয়া ম্যাট্রিক্স",
          allHud: "যেকোনো বিক্রিয়ার তীর বা বাঁ-পাশের ধাপে (১–৮) ট্যাপ করুন — পথটি রঙিন গ্লো করবে",
          overviewCard: {
            tag: "সবাত কোষীয় শ্বসন • মাইটোকন্ড্রিয়া ম্যাট্রিক্স",
            title: "ক্রেবস চক্রের পরিচিতি (সাইট্রিক অ্যাসিড চক্র)",
            summary:
              "সাইটোপ্লাজমে গ্লাইকোলাইসিসে উৎপন্ন পাইরুভেট (3C) থেকে অ্যাসিটাইল-CoA (2C) তৈরি হয়ে মাইটোকন্ড্রিয়ার ম্যাট্রিক্সে প্রবেশ করে। এখানে ৮টি ধাপে ২টি কার্বন সম্পূর্ণ জারিত হয়ে 2 CO₂ উৎপন্ন হয় এবং NADH, FADH₂ ও GTP (= ATP) তৈরি হয়।",
            fact: "প্রতিটি বিক্রিয়া আলাদাভাবে দেখতে চিত্রের ওপর বা বাঁ-পাশের প্যানেল থেকে যেকোনো ধাপে ক্লিক করুন।",
          },
          yieldCard: {
            tag: "মোট শক্তি উৎপাদন • ১ আবর্তন বনাম ১ গ্লুকোজ",
            title: "প্রতি অ্যাসিটাইল-CoA (১ চক্র) ও প্রতি গ্লুকোজ (২ চক্র)",
            summary:
              "• ১ অ্যাসিটাইল-CoA (১ চক্র): 3 NADH + H⁺ • 1 FADH₂ • 1 GTP (= 1 ATP) • 2 CO₂ নির্গত।\n• ১ গ্লুকোজ (২ চক্র): 6 NADH + H⁺ • 2 FADH₂ • 2 GTP (= 2 ATP) • 4 CO₂ নির্গত।",
            fact: "NADH ও FADH₂ মাইটোকন্ড্রিয়ার অন্তঃপর্দায় গিয়ে মোট ~38 ATP তৈরিতে মূল ভূমিকা নেয়।",
          },
          steps: [
            {
              short: "১. সাইট্রেট গঠন",
              pill: "ধাপ ১ • Acetyl-CoA (2C) + OAA (4C) → সাইট্রেট (6C)",
              hud: "ধাপ ১ (ঘনীভবন): Acetyl-CoA (2C) ও অক্সালোঅ্যাসিটেট (4C) যুক্ত হয়ে সাইট্রেট (6C) গঠন করে",
              title: "ধাপ ১: ঘনীভবন — সাইট্রেট (6C) গঠন",
              summary:
                "২-কার্বন অ্যাসিটাইল-CoA, ৪-কার্বন অক্সালোঅ্যাসিটেটের (OAA) সাথে যুক্ত হয়ে প্রথম ৬-কার্বন যৌগ সাইট্রেট (সাইট্রিক অ্যাসিড) গঠন করে এবং CoA-SH মুক্ত হয়।",
              fact: "কার্বন সংখ্যা: 2C + 4C → 6C। এজন্যই একে সাইট্রিক অ্যাসিড চক্র বলে।",
            },
            {
              short: "২. আইসোসাইট্রেট",
              pill: "ধাপ ২ • সাইট্রেট (6C) → আইসোসাইট্রেট (6C)",
              hud: "ধাপ ২ (সমাবয়বীকরণ): সাইট্রেট (6C) পুনর্বিন্যস্ত হয়ে আইসোসাইট্রেট (6C)-এ পরিণত হয়",
              title: "ধাপ ২: সমাবয়বীকরণ — সাইট্রেট → আইসোসাইট্রেট (6C)",
              summary:
                "সাইট্রেট (6C) তার সমাবয়বী যৌগ আইসোসাইট্রেটে (6C) রূপান্তরিত হয়, যা পরবর্তী জারণ ধাপের জন্য যৌগটিকে প্রস্তুত করে।",
              fact: "কার্বন সংখ্যা 6C → 6C অপরিবর্তিত থাকে।",
            },
            {
              short: "৩. ১ম CO₂ ও NADH",
              pill: "ধাপ ৩ • আইসোসাইট্রেট (6C) → α-কিটোগ্লুটারেট (5C)",
              hud: "ধাপ ৩ (১ম জারণ): আইসোসাইট্রেট (6C) → α-কিটোগ্লুটারেট (5C) + CO₂ + NADH + H⁺",
              title: "ধাপ ৩: প্রথম জারণ ও ডিকার্বক্সিলেশন (6C → 5C)",
              summary:
                "আইসোসাইট্রেট (6C) জারিত হয়ে ১ অণু CO₂ ত্যাগ করে ৫-কার্বন α-কিটোগ্লুটারেট গঠন করে এবং NAD⁺ বিজারিত হয়ে ১ম NADH + H⁺ তৈরি করে।",
              fact: "উৎপাদ: ১ম CO₂ নির্গত + ১ম NADH + H⁺ গঠন (6C → 5C)।",
            },
            {
              short: "৪. ২য় CO₂ ও NADH",
              pill: "ধাপ ৪ • α-কিটোগ্লুটারেট (5C) → সাক্সিনাইল-CoA (4C)",
              hud: "ধাপ ৪ (২য় জারণ): α-কিটোগ্লুটারেট (5C) → সাক্সিনাইল-CoA (4C) + CO₂ + NADH + H⁺",
              title: "ধাপ ৪: দ্বিতীয় জারণ ও ডিকার্বক্সিলেশন (5C → 4C)",
              summary:
                "৫-কার্বন α-কিটোগ্লুটারেট থেকে দ্বিতীয় CO₂ অণু বেরিয়ে গিয়ে ৪-কার্বন সাক্সিনাইল-CoA গঠিত হয় এবং ২য় NADH + H⁺ উৎপন্ন হয়।",
              fact: "উৎপাদ: ২য় CO₂ নির্গত + ২য় NADH + H⁺ (5C → 4C)।",
            },
            {
              short: "৫. সরাসরি GTP (=ATP)",
              pill: "ধাপ ৫ • সাক্সিনাইল-CoA (4C) → সাক্সিনেট (4C) + GTP",
              hud: "ধাপ ৫ (সরাসরি শক্তি): সাক্সিনাইল-CoA (4C) → সাক্সিনেট (4C) + GTP (= ATP) + CoA-SH",
              title: "ধাপ ৫: সাবস্ট্রেট-স্তরের ফসফোরাইলেশন — GTP (= ATP)",
              summary:
                "সাক্সিনাইল-CoA থেকে CoA-SH মুক্ত হয়ে সাক্সিনেট (4C) তৈরি হয়। নির্গত শক্তি সরাসরি GDP + Pi-কে GTP (= 1 ATP)-তে পরিণত করে।",
              fact: "ক্রেবস চক্রের একমাত্র এই ধাপেই সরাসরি ATP/GTP তৈরি হয়!",
            },
            {
              short: "৬. FADH₂ গঠন",
              pill: "ধাপ ৬ • সাক্সিনেট (4C) → ফিউমারেট (4C) + FADH₂",
              hud: "ধাপ ৬ (জারণ): সাক্সিনেট (4C) → ফিউমারেট (4C), ফলে FAD → FADH₂ উৎপন্ন হয়",
              title: "ধাপ ৬: সাক্সিনেটের জারণ — FADH₂ উৎপাদন",
              summary:
                "সাক্সিনেট (4C) জারিত হয়ে ফিউমারেট (4C) গঠন করে এবং FAD বিজারিত হয়ে ১ অণু FADH₂ তৈরি করে।",
              fact: "উৎপাদ: 1 FADH₂ ইলেকট্রন বাহক (4C → 4C)।",
            },
            {
              short: "৭. জলযোজন (+H₂O)",
              pill: "ধাপ ৭ • ফিউমারেট (4C) + H₂O → ম্যালেট (4C)",
              hud: "ধাপ ৭ (জলযোজন): ফিউমারেটের (4C) সাথে জল (H₂O) যুক্ত হয়ে ম্যালেট (4C) তৈরি হয়",
              title: "ধাপ ৭: জলযোজন — ফিউমারেট + H₂O → ম্যালেট (4C)",
              summary:
                "ফিউমারেটের (4C) সাথে ১ অণু জল (H₂O) যুক্ত হয়ে ৪-কার্বন ম্যালেট গঠিত হয়।",
              fact: "কার্বন সংখ্যা 4C → 4C অপরিবর্তিত থাকে।",
            },
            {
              short: "৮. ৩য় NADH ও OAA",
              pill: "ধাপ ৮ • ম্যালেট (4C) → অক্সালোঅ্যাসিটেট (4C) + NADH",
              hud: "ধাপ ৮ (পুনর্গঠন): ম্যালেট (4C) → অক্সালোঅ্যাসিটেট (4C) + ৩য় NADH + H⁺ (চক্র প্রস্তুত!)",
              title: "ধাপ ৮: চূড়ান্ত জারণ — অক্সালোঅ্যাসিটেট (4C) পুনর্গঠন",
              summary:
                "ম্যালেট (4C) জারিত হয়ে পুনরায় ৪-কার্বন অক্সালোঅ্যাসিটেট (OAA) তৈরি করে এবং ৩য় NADH + H⁺ উৎপন্ন হয়। OAA পরবর্তী অ্যাসিটাইল-CoA গ্রহণের জন্য প্রস্তুত হয়।",
              fact: "উৎপাদ: ৩য় NADH + H⁺ এবং চক্র সচল রাখতে 4C OAA পুনর্গঠন।",
            },
          ],
        },
      },
      aerSec: {
        eyebrow: "অংশ ৫ • সবাত বনাম অবাত শ্বসন",
        heading: "সবাত ও অবাত শ্বসন — বৈশিষ্ট্য, সমীকরণ ও তুলনামূলক পার্থক্য",
        subtitle:
          "নবম–দশম শ্রেণির NCERT অনুযায়ী সবাত ও অবাত শ্বসনের মূল বৈশিষ্ট্য, রাসায়নিক সমীকরণ, ATP উৎপাদন, পেশীতে খিঁচুনি ও ইস্ট সন্ধানের বিস্তারিত বিশ্লেষণ",
        card1: {
          tag: "সবাত শ্বসন (AEROBIC) • উচ্চ শক্তি",
          title: "অক্সিজেনের উপস্থিতিতে সম্পূর্ণ জারণ",
          eq: "গ্লুকোজ (6-C) → [সাইটোপ্লাজম] পাইরুভেট (3-C) → [মাইটোকন্ড্রিয়া, + O₂] 6 CO₂ + 6 H₂O + বিপুল শক্তি (~38 ATP)",
          points: [
            "পর্যাপ্ত অক্সিজেনের (O₂) উপস্থিতিতে ঘটে।",
            "সাইটোপ্লাজমে শুরু হয়ে মাইটোকন্ড্রিয়ায় (ক্রেবস চক্রের মাধ্যমে) সম্পূর্ণ হয়।",
            "গ্লুকোজের সম্পূর্ণ জারণ ঘটে এবং কোনো ক্ষতিকর জৈব উপজাত তৈরি হয় না।",
            "অত্যধিক শক্তি (~38 ATP প্রতি গ্লুকোজ অণু) নির্গত হয়।",
            "মানুষসহ অধিকাংশ প্রাণী ও উদ্ভিদের স্বাভাবিক শ্বসন প্রক্রিয়া।",
          ],
        },
        card2: {
          tag: "অবাত শ্বসন (ANAEROBIC) • নিম্ন শক্তি",
          title: "অক্সিজেনের অনুপস্থিতি বা স্বল্পতায় অসম্পূর্ণ ভাঙন",
          eq: "• ইস্ট (O₂ নেই): পাইরুভেট (3-C) → ইথানল (2-C) + CO₂ + শক্তি (2 ATP)\n• পেশী (O₂ কম): পাইরুভেট (3-C) → ল্যাকটিক অ্যাসিড (3-C) + শক্তি (2 ATP)",
          points: [
            "অক্সিজেনের সম্পূর্ণ অনুপস্থিতি (ইস্ট) বা সাময়িক ঘাটতিতে (দ্রুত ব্যায়ামে পেশী) ঘটে।",
            "সম্পূর্ণ প্রক্রিয়াটি কেবল সাইটোপ্লাজমেই ঘটে—মাইটোকন্ড্রিয়ার প্রয়োজন হয় না।",
            "গ্লুকোজের অসম্পূর্ণ ভাঙন হয়, তাই খুব কম শক্তি (2 ATP) উৎপন্ন হয়।",
            "ইস্টের সন্ধানে ইথানল ও CO₂ তৈরি হয় (বেকারি ও শিল্পক্ষেত্রে ব্যবহৃত)।",
            "পেশীতে হঠাৎ ল্যাকটিক অ্যাসিড জমে গেলে পেশীতে ব্যথা ও খিঁচুনি (Cramps) হয়।",
          ],
        },
        compHeading1: "NCERT পার্থক্য: সবাত শ্বসন বনাম অবাত শ্বসন",
        compHeaders1: ["বৈশিষ্ট্য / ভিত্তি", "সবাত শ্বসন (Aerobic)", "অবাত শ্বসন (Anaerobic)"],
        compRows1: [
          ["অক্সিজেনের প্রয়োজন", "O₂-এর উপস্থিতিতে ঘটে", "O₂-এর অনুপস্থিতি (ইস্ট) বা স্বল্পতায় (পেশী) ঘটে"],
          ["কোষীয় স্থান", "সাইটোপ্লাজম + মাইটোকন্ড্রিয়া", "সম্পূর্ণরূপে সাইটোপ্লাজমে (Cytoplasm) ঘটে"],
          ["গ্লুকোজের ভাঙন", "সম্পূর্ণ জারণ ঘটে", "অসম্পূর্ণ ভাঙন ঘটে"],
          ["চূড়ান্ত উৎপাদ", "কার্বন ডাই-অক্সাইড (CO₂) ও জল (H₂O)", "ইথানল + CO₂ (ইস্ট) বা ল্যাকটিক অ্যাসিড (পেশী)"],
          ["শক্তি উৎপাদন (ATP)", "অত্যধিক শক্তি (~38 ATP)", "খুব সামান্য শক্তি (2 ATP)"],
          ["উদাহরণ", "অধিকাংশ উদ্ভিদ ও প্রাণী (মানুষসহ)", "ইস্ট, অবায়ব ব্যাকটেরিয়া, অতিরিক্ত পরিশ্রমরত পেশীকোষ"],
        ],
      },
      vaultSec: {
        eyebrow: "অংশ ৬ • পুনর্বিবেচনা ও মূল্যায়ন",
        heading: "শ্বাসক্রিয়ার তুলনা, সরকারি NCERT প্রশ্নোত্তর ও অধ্যায় মূল্যায়ন",
        subtitle: "প্রশ্বাস ও নিঃশ্বাসের সারণি, পাঠ্যবইয়ের প্রশ্নোত্তর এবং ৮টি প্রশ্নের মূল্যায়ন",
        compHeading2: "শ্বাসক্রিয়া: প্রশ্বাস বনাম নিঃশ্বাস",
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
            a: "সাইটোপ্লাজমে গ্লুকোজ প্রথমে পাইরুভেট তৈরি করে। এরপর (১) O₂-এর উপস্থিতিতে (মাইটোকন্ড্রিয়া / ক্রেবস চক্র) CO₂ + জল + শক্তি, (২) O₂-এর স্বল্পতায় (পেশীকোষ) ল্যাকটিক অ্যাসিড + শক্তি, এবং (৩) O₂-এর অনুপস্থিতিতে (ইস্ট) ইথানল + CO₂ + শক্তি উৎপন্ন হয়।",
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
              explain: "NCERT অনুশীলনী প্রশ্ন ২: পাইরুভেটের সবাত ভাঙন (ক্রেবস চক্র) মাইটোকন্ড্রিয়ায় ঘটে।",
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
              q: "ক্রেবস চক্রে অ্যাসিটাইল-CoA (2C) ও অক্সালোঅ্যাসিটেট (4C) যুক্ত হয়ে কোন ৬-কার্বন যৌগ গঠন করে?",
              options: ["সাক্সিনেট", "সাইট্রেট (সাইট্রিক অ্যাসিড)", "ফিউমারেট", "ম্যালেট"],
              answer: 1,
              explain: "ধাপ ১-এ 2C অ্যাসিটাইল-CoA + 4C অক্সালোঅ্যাসিটেট মিলে 6C সাইট্রেট গঠন করে।",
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

  // Distinct glow color for each of the 8 Krebs Cycle reaction steps
  const KREBS_COLORS = [
    "#38bdf8", // Step 1: Acetyl-CoA + OAA -> Citrate
    "#a78bfa", // Step 2: Citrate -> Isocitrate
    "#56c99b", // Step 3: Isocitrate -> alpha-KG (CO2 + NADH)
    "#2dd4bf", // Step 4: alpha-KG -> Succinyl-CoA (CO2 + NADH)
    "#fbbf24", // Step 5: Succinyl-CoA -> Succinate (GTP = ATP)
    "#fb923c", // Step 6: Succinate -> Fumarate (FADH2)
    "#60a5fa", // Step 7: Fumarate + H2O -> Malate
    "#f472b6", // Step 8: Malate -> OAA (NADH)
  ];

  const ui = {
    atlasGlow: "nasal",
    atlasPaused: false,

    breathMode: "auto",
    breathRate: 15,
    breathPaused: false,
    breathSlow: false,

    alvMode: "both",
    alvPaused: false,

    krebsStep: null, // null = Show All, 0..7 = Selected Glowing Reaction Step

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  let redrawKrebs = () => {};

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

  function drawArrow(ctx, x1, y1, x2, y2, color, headSize, lineW) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hs = headSize || 5.5;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineW || 2.1;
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

  function drawCurvedArrow(ctx, x1, y1, cx, cy, x2, y2, color, lineW, headSize) {
    const ang = Math.atan2(y2 - cy, x2 - cx);
    const hs = headSize || 6.5;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineW || 2.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hs * Math.cos(ang - 0.48), y2 - hs * Math.sin(ang - 0.48));
    ctx.lineTo(x2 - hs * Math.cos(ang + 0.48), y2 - hs * Math.sin(ang + 0.48));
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
  // RENDER ALL 6 STRUCTURED NCERT SECTIONS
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

  function renderKrebsSection() {
    const rd = getRD();
    const kb = rd.alvSec.krebs;
    const st = ui.krebsStep;

    const panel = document.getElementById("krebs-step-panel");
    if (panel) {
      panel.innerHTML = `<div class="label-panel-title">${rd.krebsPanelTitle}</div>`;
      kb.steps.forEach((stepObj, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `glow-sel-btn${st === idx ? " active" : ""}`;
        btn.innerHTML = `<span class="sub-dot" style="background:${KREBS_COLORS[idx]};"></span><span>${stepObj.short}</span>`;
        btn.addEventListener("click", () => {
          ui.krebsStep = ui.krebsStep === idx ? null : idx;
          renderKrebsSection();
        });
        panel.appendChild(btn);
      });
    }

    const kPill = document.getElementById("krebs-status-pill");
    if (kPill) {
      kPill.textContent = st === null ? kb.allPill : kb.steps[st].pill;
    }

    const allBtn = document.getElementById("btn-krebs-all");
    if (allBtn) allBtn.classList.toggle("active", st === null);

    if (st === null) {
      renderDetailCard("krebs-card-1", kb.overviewCard, "♻️");
    } else {
      const cur = kb.steps[st];
      renderDetailCard(
        "krebs-card-1",
        { tag: cur.pill, title: cur.title, summary: cur.summary, fact: cur.fact },
        "✨"
      );
    }
    renderDetailCard("krebs-card-2", kb.yieldCard, "⚡");

    redrawKrebs();
  }

  function renderAlvSection() {
    const rd = getRD();
    renderDetailCard("alv-card-1", rd.alvSec.alvCard1, "🫧");
    renderDetailCard("alv-card-2", rd.alvSec.alvCard2, "🩸");

    const alvPill = document.getElementById("alv-status-pill");
    if (alvPill) alvPill.textContent = rd.alvSec.alvModes[ui.alvMode].pill;

    ["both", "o2", "co2"].forEach((k) => {
      const lbl = document.getElementById(`lbl-alv-${k}`);
      if (lbl) lbl.textContent = rd.alvSec.alvModes[k].btn;
      const btn = document.getElementById(`btn-alv-${k}`);
      if (btn) btn.classList.toggle("active", ui.alvMode === k);
    });

    renderKrebsSection();
  }

  function renderAerobicSection() {
    const rd = getRD();
    const c1 = rd.aerSec.card1;
    const c2 = rd.aerSec.card2;

    const el1 = document.getElementById("aer-prop-card-1");
    if (el1) {
      el1.innerHTML = `
        <span class="detail-type" style="color:#56c99b">${c1.tag}</span>
        <h3 class="detail-title">${c1.title}</h3>
        <div class="eq-box" style="white-space:pre-line">${c1.eq}</div>
        <ul class="prop-list">${c1.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
      `;
    }

    const el2 = document.getElementById("aer-prop-card-2");
    if (el2) {
      el2.innerHTML = `
        <span class="detail-type" style="color:#fb7185">${c2.tag}</span>
        <h3 class="detail-title">${c2.title}</h3>
        <div class="eq-box anaerobic" style="white-space:pre-line">${c2.eq}</div>
        <ul class="prop-list">${c2.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
      `;
    }

    const t1 = document.getElementById("aerobic-comp-table");
    if (t1) {
      const h = rd.aerSec.compHeaders1;
      const rows = rd.aerSec.compRows1
        .map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`)
        .join("");
      t1.innerHTML = `
        <table class="ncert-table">
          <thead><tr><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }
  }

  function renderVaultSection() {
    const rd = getRD();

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
    setText("jmp-aerobic", rd.jump.aerobic);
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

    setText("lbl-krebs-title", rd.alvSec.krebs.title);
    setText("lbl-krebs-ctrl", rd.alvSec.krebs.ctrlTitle);
    setText("lbl-krebs-prev", rd.alvSec.krebs.prevBtn);
    setText("lbl-krebs-all", rd.alvSec.krebs.allBtn);
    setText("lbl-krebs-next", rd.alvSec.krebs.nextBtn);

    setText("aer-eyebrow", rd.aerSec.eyebrow);
    setText("aer-heading", rd.aerSec.heading);
    setText("aer-subtitle", rd.aerSec.subtitle);
    setText("comp-heading-1", rd.aerSec.compHeading1);

    setText("vault-eyebrow", rd.vaultSec.eyebrow);
    setText("vault-heading", rd.vaultSec.heading);
    setText("vault-subtitle", rd.vaultSec.subtitle);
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

    syncFullscreenLabels();
    renderGuide();
    renderAtlasSection();
    renderBreathSection();
    renderAlvSection();
    renderAerobicSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: CONNECTED HUMAN RESPIRATORY ATLAS (NCERT FIG. 5.9)
  // =========================================================
  function startAtlasCanvas() {
    const canvas = document.getElementById("atlas-canvas");
    const box = document.getElementById("atlas-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 400;
    const LOG_H = 450;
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

    const AIR_PATHS = [
      [[146, 62], [174, 54], [200, 62], [200, 94], [200, 174], [158, 206], [134, 240], [122, 272]],
      [[146, 62], [174, 54], [200, 62], [200, 94], [200, 174], [158, 206], [146, 184], [132, 176]],
      [[146, 62], [174, 54], [200, 62], [200, 94], [200, 174], [242, 206], [266, 240], [278, 272]],
      [[146, 62], [174, 54], [200, 62], [200, 94], [200, 174], [242, 206], [254, 184], [268, 176]],
    ];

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

        // 1. Head Profile & Thoracic Outline
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(104,184,230,0.06)";
        ctx.strokeStyle = isLight ? "rgba(15,23,42,0.28)" : "rgba(104,184,230,0.34)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(148, 56);
        ctx.lineTo(140, 64);
        ctx.lineTo(148, 68);
        ctx.lineTo(148, 84);
        ctx.quadraticCurveTo(154, 98, 178, 102);
        ctx.lineTo(178, 128);
        ctx.bezierCurveTo(116, 138, 92, 182, 98, 326);
        ctx.quadraticCurveTo(200, 346, 302, 326);
        ctx.bezierCurveTo(308, 182, 284, 138, 222, 128);
        ctx.lineTo(222, 100);
        ctx.bezierCurveTo(240, 74, 236, 28, 194, 28);
        ctx.quadraticCurveTo(156, 28, 148, 56);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 2. Nasal Cavity -> Pharynx -> Larynx (Continuously Connected)
        ctx.save();
        if (isG("nasal")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("nasal") ? "rgba(251,191,36,0.45)" : "rgba(56,189,248,0.28)";
        ctx.strokeStyle = isG("nasal") ? gold : blue;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(144, 64);
        ctx.quadraticCurveTo(166, 42, 206, 52);
        ctx.lineTo(206, 72);
        ctx.quadraticCurveTo(174, 62, 144, 66);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.save();
        if (isG("pharynx")) { ctx.shadowColor = "#c084fc"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("pharynx") ? "rgba(251,191,36,0.52)" : "rgba(167,139,250,0.42)";
        ctx.strokeStyle = isG("pharynx") ? gold : "#c084fc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(192, 58);
        ctx.lineTo(208, 58);
        ctx.lineTo(210, 92);
        ctx.lineTo(212, 108);
        ctx.lineTo(188, 108);
        ctx.lineTo(190, 92);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,0.55)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(192, 92);
        ctx.lineTo(208, 92);
        ctx.stroke();
        ctx.restore();

        // 3. Lungs (3-Lobe Right, 2-Lobe Left + Cardiac Notch) & Rib Cage Arcs
        ctx.save();
        if (isG("lungs")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        const lGrad = ctx.createRadialGradient(200, 224, 18, 200, 230, 114);
        lGrad.addColorStop(0, isG("lungs") ? "rgba(56,189,248,0.42)" : "rgba(224,99,125,0.28)");
        lGrad.addColorStop(1, isG("lungs") ? "rgba(56,189,248,0.18)" : "rgba(224,99,125,0.12)");
        ctx.fillStyle = lGrad;
        ctx.strokeStyle = isG("lungs") ? gold : rose;
        ctx.lineWidth = isG("lungs") ? 2.8 : 2;

        ctx.beginPath();
        ctx.moveTo(188, 152);
        ctx.bezierCurveTo(132, 156, 108, 222, 112, 294);
        ctx.quadraticCurveTo(152, 304, 188, 286);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(122, 214);
        ctx.lineTo(184, 218);
        ctx.moveTo(128, 256);
        ctx.lineTo(184, 238);
        ctx.stroke();

        ctx.strokeStyle = isG("lungs") ? gold : rose;
        ctx.lineWidth = isG("lungs") ? 2.8 : 2;
        ctx.beginPath();
        ctx.moveTo(212, 152);
        ctx.bezierCurveTo(268, 156, 292, 222, 288, 294);
        ctx.quadraticCurveTo(254, 304, 226, 288);
        ctx.quadraticCurveTo(212, 266, 224, 246);
        ctx.lineTo(212, 222);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(274, 228);
        ctx.lineTo(220, 250);
        ctx.stroke();

        ctx.strokeStyle = isG("lungs") ? "rgba(251,191,36,0.48)" : "rgba(148,163,184,0.24)";
        ctx.lineWidth = 2.2;
        for (let r = 0; r < 4; r++) {
          const ry = 172 + r * 30;
          ctx.beginPath();
          ctx.moveTo(106, ry);
          ctx.quadraticCurveTo(102, ry + 12, 114, ry + 18);
          ctx.moveTo(294, ry);
          ctx.quadraticCurveTo(298, ry + 12, 286, ry + 18);
          ctx.stroke();
        }
        ctx.restore();

        // 4. Trachea with C-Shaped Cartilage Rings
        ctx.save();
        if (isG("trachea")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("trachea") ? "rgba(251,191,36,0.52)" : "rgba(203,213,225,0.34)";
        ctx.strokeStyle = isG("trachea") ? gold : "#cbd5e1";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(191, 106, 18, 70, 4);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = isG("trachea") ? "#fef08a" : "#e2e8f0";
        ctx.lineWidth = 2.4;
        for (let ry = 113; ry <= 169; ry += 8) {
          ctx.beginPath();
          ctx.moveTo(192, ry);
          ctx.quadraticCurveTo(200, ry + 2.2, 208, ry);
          ctx.stroke();
        }
        ctx.restore();

        // 5. Primary, Secondary & Tertiary Bronchioles
        ctx.save();
        if (isG("bronchi")) { ctx.shadowColor = mint; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("bronchi") ? gold : mint;
        ctx.lineWidth = isG("bronchi") ? 7 : 5.5;
        ctx.beginPath();
        ctx.moveTo(200, 174);
        ctx.lineTo(158, 206);
        ctx.moveTo(200, 174);
        ctx.lineTo(242, 206);
        ctx.stroke();
        ctx.lineWidth = isG("bronchi") ? 4.2 : 3.2;
        [
          [[158, 206], [146, 184]], [[158, 206], [134, 240]], [[158, 206], [166, 250]],
          [[242, 206], [254, 184]], [[242, 206], [266, 240]], [[242, 206], [240, 252]],
        ].forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        });
        ctx.lineWidth = isG("bronchi") ? 2.4 : 1.7;
        [
          [[146, 184], [132, 176]], [[146, 184], [156, 170]],
          [[134, 240], [122, 272]], [[134, 240], [122, 232]],
          [[166, 250], [156, 278]], [[166, 250], [176, 272]],
          [[254, 184], [268, 176]], [[254, 184], [244, 170]],
          [[266, 240], [278, 272]], [[266, 240], [278, 232]],
          [[240, 252], [250, 278]], [[240, 252], [230, 272]],
        ].forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        });
        ctx.restore();

        // 6. Alveolar Sacs
        ctx.save();
        if (isG("alveoli")) { ctx.shadowColor = rose; ctx.shadowBlur = glowPulse; }
        [
          [132, 176], [156, 170], [122, 232], [122, 272], [156, 278], [176, 272],
          [268, 176], [244, 170], [278, 232], [278, 272], [250, 278], [230, 272],
        ].forEach(([ax, ay]) => {
          const r = isG("alveoli") ? 5.2 : 3.6;
          const fill = isG("alveoli") ? gold : rose;
          drawDot(ctx, ax - 3, ay, r, fill, "#ffffff", 0.7);
          drawDot(ctx, ax + 3, ay, r, fill, "#ffffff", 0.7);
          drawDot(ctx, ax, ay + 3.5, r, fill, "#ffffff", 0.7);
        });
        ctx.restore();

        // 7. Diaphragm
        ctx.save();
        if (isG("diaphragm")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("diaphragm") ? gold : "#f59e0b";
        ctx.lineWidth = isG("diaphragm") ? 8 : 6;
        ctx.beginPath();
        ctx.moveTo(110, 310);
        ctx.quadraticCurveTo(200, 282, 290, 310);
        ctx.stroke();
        ctx.restore();

        // 8. Animated O2 Airflow Particles
        AIR_PATHS.forEach((pts, idx) => {
          for (let i = 0; i < 2; i++) {
            const t = (elapsed * 0.36 + i * 0.5 + idx * 0.14) % 1;
            const [px, py] = samplePolyline(pts, t);
            drawDot(ctx, px, py, 3, blue, "#ffffff", 0.7);
          }
        });

        const hudTxt = g && rd.atlasSec.parts[g] ? rd.atlasSec.parts[g].hud : rd.atlasSec.hudDefault;
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = g ? gold : isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
        ctx.lineWidth = g ? 1.4 : 1;
        ctx.beginPath();
        ctx.roundRect(8, 392, 384, 48, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🫁 ${hudTxt}`, 200, 420);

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

        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(240, 56);
        ctx.lineTo(240, 128);
        ctx.stroke();

        const expandW = u * 22;
        const expandH = u * 24;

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

        ctx.beginPath();
        ctx.moveTo(254, 114);
        ctx.bezierCurveTo(324 + expandW, 124, 356 + expandW, 196, 352 + expandW, 256 + expandH * 0.5);
        ctx.quadraticCurveTo(304, 266 + expandH * 0.5, 254, 248 + expandH * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "rgba(86,201,155,0.38)";
        ctx.beginPath();
        ctx.ellipse(176, 242 + expandH * 0.35, 34, 12, 0, 0, Math.PI * 2);
        ctx.ellipse(304, 242 + expandH * 0.35, 34, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        drawPillTag(ctx, 240, 232, cl.resVol, mint, isLight, 7.2);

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

        const diaphApexY = 252 + u * 36;
        ctx.strokeStyle = gold;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(122 - expandW * 0.6, 286);
        ctx.quadraticCurveTo(240, diaphApexY, 358 + expandW * 0.6, 286);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
          const t = (elapsed * 0.8 + i / 4) % 1;
          const py = isInhaling ? 52 + t * 76 : 128 - t * 76;
          drawDot(ctx, 240, py, 3.8, isInhaling ? blue : rose, "#ffffff", 0.8);
        }

        drawPillTag(ctx, 96, 126, isInhaling ? cl.ribsUp : cl.ribsDown, blue, isLight, 7.3);
        drawPillTag(ctx, 378, 286, isInhaling ? cl.diaphFlat : cl.diaphDome, gold, isLight, 7.3);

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

        const pulse = Math.sin(elapsed * 2.5) * 3;
        ctx.fillStyle = isLight ? "rgba(56,189,248,0.16)" : "rgba(56,189,248,0.14)";
        ctx.strokeStyle = blue;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(240, 134, 68 + pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawPillTag(ctx, 240, 88, ac.alveolus, blue, isLight, 7.5);

        ctx.fillStyle = isLight ? "rgba(224,99,125,0.14)" : "rgba(224,99,125,0.20)";
        ctx.strokeStyle = rose;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(36, 214, 408, 46, 20);
        ctx.fill();
        ctx.stroke();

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

        if (mode === "both" || mode === "o2") {
          for (let i = 0; i < 4; i++) {
            const t = (elapsed * 0.65 + i / 4) % 1;
            drawDot(ctx, 276 + (i % 2) * 18, 166 + t * 66, 4.2, blue, "#ffffff", 0.8);
          }
          drawArrow(ctx, 286, 172, 286, 212, blue, 5.2);
          drawPillTag(ctx, 368, 186, ac.o2Label, blue, isLight, 7.3);
        }

        if (mode === "both" || mode === "co2") {
          for (let i = 0; i < 4; i++) {
            const t = (elapsed * 0.65 + i / 4) % 1;
            drawDot(ctx, 186 + (i % 2) * 18, 224 - t * 66, 4.2, rose, "#ffffff", 0.8);
          }
          drawArrow(ctx, 194, 212, 194, 172, rose, 5.2);
          drawPillTag(ctx, 112, 186, ac.co2Label, rose, isLight, 7.3);
        }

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
  // CANVAS 4: STATIC, CLICKABLE, COLOR-CODED GLOWING KREBS CYCLE
  //   - Zero animation loop (crisp static redraw on click / state change)
  //   - All 8 intermediates symmetrically arranged around Mitochondrial Matrix
  //   - Click any reaction arrow or step node directly on canvas to glow it
  // =========================================================
  function startKrebsCanvas() {
    const canvas = document.getElementById("krebs-canvas");
    const box = document.getElementById("krebs-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 560;
    const LOG_H = 460;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 8 Symmetrical Intermediates on ellipse (cx=280, cy=224, rx=136, ry=106)
    // Index 0 = Citrate (top-right), clockwise to Index 7 = Oxaloacetate (top-left)
    const NODES = [
      { name: "Citrate", c: "(6C)", x: 332, y: 126, w: 74, h: 32 },           // 0
      { name: "Isocitrate", c: "(6C)", x: 406, y: 184, w: 82, h: 32 },        // 1
      { name: "α-Ketoglutarate", c: "(5C)", x: 406, y: 266, w: 98, h: 32 },   // 2
      { name: "Succinyl-CoA", c: "(4C)", x: 336, y: 326, w: 88, h: 32 },      // 3
      { name: "Succinate", c: "(4C)", x: 224, y: 326, w: 82, h: 32 },         // 4
      { name: "Fumarate", c: "(4C)", x: 154, y: 266, w: 80, h: 32 },          // 5
      { name: "Malate", c: "(4C)", x: 154, y: 184, w: 72, h: 32 },            // 6
      { name: "Oxaloacetate", c: "(4C)", x: 224, y: 126, w: 88, h: 32 },      // 7
    ];

    // 8 Reaction Steps: Step i converts fromNode -> toNode
    // Step 0: OAA(7) + Acetyl-CoA -> Citrate(0)
    // Step 1: Citrate(0) -> Isocitrate(1)
    // ...
    // Step 7: Malate(6) -> OAA(7)
    const STEPS = [
      { from: 7, to: 0, sx: 268, sy: 122, cx: 280, cy: 112, ex: 294, ey: 122, hitX: 280, hitY: 96 },  // Step 1
      { from: 0, to: 1, sx: 368, sy: 136, cx: 386, cy: 148, ex: 396, ey: 166, hitX: 384, hitY: 150 }, // Step 2
      { from: 1, to: 2, sx: 416, sy: 202, cx: 424, cy: 225, ex: 416, ey: 248, hitX: 432, hitY: 225 }, // Step 3
      { from: 2, to: 3, sx: 394, sy: 284, cx: 382, cy: 304, ex: 366, ey: 314, hitX: 392, hitY: 302 }, // Step 4
      { from: 3, to: 4, sx: 291, sy: 330, cx: 280, cy: 342, ex: 266, ey: 330, hitX: 280, hitY: 356 }, // Step 5
      { from: 4, to: 5, sx: 192, sy: 314, cx: 174, cy: 304, ex: 164, ey: 284, hitX: 166, hitY: 302 }, // Step 6
      { from: 5, to: 6, sx: 144, sy: 248, cx: 136, cy: 225, ex: 144, ey: 202, hitX: 126, hitY: 225 }, // Step 7
      { from: 6, to: 7, sx: 164, sy: 166, cx: 176, cy: 146, ex: 194, ey: 136, hitX: 168, hitY: 148 }, // Step 8
    ];

    function drawCompoundBox(x, y, w, h, line1, line2, active, col, isLight, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      if (active) {
        ctx.shadowColor = col;
        ctx.shadowBlur = 16;
      }
      ctx.fillStyle = isLight ? "#ffffff" : "rgba(10,22,40,0.95)";
      ctx.strokeStyle = active ? col : isLight ? "rgba(15,23,42,0.34)" : "rgba(148,163,184,0.45)";
      ctx.lineWidth = active ? 2.4 : 1.3;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, 9);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "800 8.6px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = active ? col : isLight ? "#0f172a" : "#f1f5f9";
      ctx.fillText(line1, x, y - 5.2);

      ctx.font = "700 7.6px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
      ctx.fillText(line2, x, y + 6.8);
      ctx.restore();
    }

    function drawSidePill(x, y, text, col, active, isLight, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      if (active) {
        ctx.shadowColor = col;
        ctx.shadowBlur = 12;
      }
      drawPillTag(ctx, x, y, text, active ? col : isLight ? "#475569" : "#cbd5e1", isLight, 7.2);
      ctx.restore();
    }

    function draw() {
      const isLight = BL.getState().theme === "light";
      const rd = getRD();
      const kb = rd.alvSec.krebs;
      const sel = ui.krebsStep; // null or 0..7
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Center Circle Badge: Krebs Cycle (Citric Acid Cycle)
      ctx.save();
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.04)" : "rgba(104,184,230,0.07)";
      ctx.strokeStyle =
        sel !== null ? KREBS_COLORS[sel] : isLight ? "rgba(15,23,42,0.22)" : "rgba(104,184,230,0.34)";
      ctx.lineWidth = sel !== null ? 2 : 1.5;
      if (sel !== null) {
        ctx.shadowColor = KREBS_COLORS[sel];
        ctx.shadowBlur = 14;
      }
      ctx.beginPath();
      ctx.arc(280, 224, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "800 11px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = sel !== null ? KREBS_COLORS[sel] : textCol;
      ctx.fillText(kb.centerTop, 280, 210);
      ctx.font = "700 8px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
      ctx.fillText(kb.centerSub, 280, 225);
      ctx.font = "700 7.2px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
      ctx.fillText(kb.centerLoc, 280, 240);
      ctx.restore();

      // 2. Top Entry: Acetyl-CoA (2C) -> Step 1 Condensation Junction
      const s0Active = sel === 0;
      const s0Alpha = sel === null ? 1 : s0Active ? 1 : 0.28;
      drawCompoundBox(280, 44, 92, 32, "Acetyl-CoA", "(2C)", s0Active, KREBS_COLORS[0], isLight, s0Alpha);
      ctx.save();
      ctx.globalAlpha = s0Alpha;
      if (s0Active) {
        ctx.shadowColor = KREBS_COLORS[0];
        ctx.shadowBlur = 12;
      }
      drawArrow(ctx, 280, 62, 280, 111, s0Active ? KREBS_COLORS[0] : "#94a3b8", 6, s0Active ? 2.8 : 2);
      ctx.restore();

      // 3. Draw All 8 Curved Reaction Arcs + Side Cofactor Arrows
      STEPS.forEach((s, idx) => {
        const active = sel === idx;
        const alpha = sel === null ? 1 : active ? 1 : 0.24;
        const col = KREBS_COLORS[idx];
        const strokeCol = active ? col : sel === null ? col : "#64748b";

        ctx.save();
        ctx.globalAlpha = alpha;
        if (active) {
          ctx.shadowColor = col;
          ctx.shadowBlur = 14;
        }
        drawCurvedArrow(ctx, s.sx, s.sy, s.cx, s.cy, s.ex, s.ey, strokeCol, active ? 3.4 : 2.2, active ? 7.5 : 6);

        // Small Step Number Badge along arc
        drawDot(ctx, s.cx, s.cy, 7.5, active ? col : isLight ? "#e2e8f0" : "#1e293b", strokeCol, 1.2);
        ctx.shadowBlur = 0;
        ctx.font = "800 7.5px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = active ? "#071120" : textCol;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(idx + 1), s.cx, s.cy + 0.5);
        ctx.restore();

        // Exact Side-Reaction Cofactor Arrows & Pills for Each Step
        if (idx === 2) {
          // Step 3 (Isocitrate -> a-KG): NAD+ IN -> NADH+H+ & CO2 OUT
          ctx.save();
          ctx.globalAlpha = alpha;
          drawCurvedArrow(ctx, 474, 200, 444, 212, 424, 224, active ? col : "#94a3b8", 1.5, 4.5);
          drawCurvedArrow(ctx, 424, 226, 448, 228, 470, 226, active ? col : "#94a3b8", 1.5, 4.5);
          drawCurvedArrow(ctx, 424, 228, 446, 242, 474, 248, active ? col : "#94a3b8", 1.5, 4.5);
          ctx.restore();
          drawSidePill(498, 198, "NAD⁺", col, active, isLight, alpha);
          drawSidePill(506, 225, "NADH + H⁺", col, active, isLight, alpha);
          drawSidePill(496, 250, "CO₂", col, active, isLight, alpha);
        } else if (idx === 3) {
          // Step 4 (a-KG -> Succinyl-CoA): NAD+ IN -> NADH+H+ & CO2 OUT
          ctx.save();
          ctx.globalAlpha = alpha;
          drawCurvedArrow(ctx, 456, 294, 424, 300, 386, 304, active ? col : "#94a3b8", 1.5, 4.5);
          drawCurvedArrow(ctx, 386, 304, 422, 314, 452, 318, active ? col : "#94a3b8", 1.5, 4.5);
          drawCurvedArrow(ctx, 386, 306, 418, 330, 456, 342, active ? col : "#94a3b8", 1.5, 4.5);
          ctx.restore();
          drawSidePill(480, 292, "NAD⁺", col, active, isLight, alpha);
          drawSidePill(490, 318, "NADH + H⁺", col, active, isLight, alpha);
          drawSidePill(480, 342, "CO₂", col, active, isLight, alpha);
        } else if (idx === 4) {
          // Step 5 (Succinyl-CoA -> Succinate): GDP+Pi IN -> GTP (=ATP) & CoA-SH OUT
          ctx.save();
          ctx.globalAlpha = alpha;
          drawCurvedArrow(ctx, 228, 368, 258, 356, 280, 344, active ? col : "#94a3b8", 1.6, 4.5);
          drawArrow(ctx, 280, 344, 280, 370, active ? col : "#94a3b8", 5.5, 2);
          drawCurvedArrow(ctx, 304, 342, 326, 360, 348, 368, active ? col : "#94a3b8", 1.5, 4.5);
          ctx.restore();
          drawSidePill(200, 372, "GDP + Pi", col, active, isLight, alpha);
          drawSidePill(280, 382, "⚡ GTP (= ATP)", col, active, isLight, alpha);
          drawSidePill(378, 372, "CoA-SH", col, active, isLight, alpha);
        } else if (idx === 5) {
          // Step 6 (Succinate -> Fumarate): FAD IN -> FADH2 OUT
          ctx.save();
          ctx.globalAlpha = alpha;
          drawCurvedArrow(ctx, 108, 332, 144, 322, 174, 306, active ? col : "#94a3b8", 1.5, 4.5);
          drawCurvedArrow(ctx, 174, 304, 140, 300, 108, 298, active ? col : "#94a3b8", 1.5, 4.5);
          ctx.restore();
          drawSidePill(84, 334, "FAD", col, active, isLight, alpha);
          drawSidePill(80, 298, "FADH₂", col, active, isLight, alpha);
        } else if (idx === 6) {
          // Step 7 (Fumarate -> Malate): H2O IN
          ctx.save();
          ctx.globalAlpha = alpha;
          drawCurvedArrow(ctx, 84, 226, 112, 226, 134, 225, active ? col : "#94a3b8", 1.7, 5);
          ctx.restore();
          drawSidePill(62, 226, "H₂O", col, active, isLight, alpha);
        } else if (idx === 7) {
          // Step 8 (Malate -> Oxaloacetate): NAD+ IN -> NADH+H+ OUT (Direction Corrected!)
          ctx.save();
          ctx.globalAlpha = alpha;
          drawCurvedArrow(ctx, 108, 158, 144, 154, 174, 146, active ? col : "#94a3b8", 1.5, 4.5);
          drawCurvedArrow(ctx, 174, 144, 140, 132, 108, 126, active ? col : "#94a3b8", 1.5, 4.5);
          ctx.restore();
          drawSidePill(84, 158, "NAD⁺", col, active, isLight, alpha);
          drawSidePill(72, 124, "NADH + H⁺", col, active, isLight, alpha);
        }
      });

      // 4. Draw All 8 Compound Boxes (Highlighting Substrate & Product of Active Step)
      NODES.forEach((n, idx) => {
        let active = false;
        let col = "#38bdf8";
        let alpha = 1;
        if (sel !== null) {
          const step = STEPS[sel];
          if (idx === step.from || idx === step.to) {
            active = true;
            col = KREBS_COLORS[sel];
            alpha = 1;
          } else {
            alpha = 0.28;
          }
        }
        drawCompoundBox(n.x, n.y, n.w, n.h, n.name, n.c, active, col, isLight, alpha);
      });

      // 5. Bottom Step Info HUD
      const hudTxt = sel === null ? kb.allHud : kb.steps[sel].hud;
      const hudCol = sel === null ? "#38bdf8" : KREBS_COLORS[sel];
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.90)";
      ctx.strokeStyle = hudCol;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(12, 404, 536, 46, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 8.8px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`♻️ ${hudTxt}`, 280, 427);

      ctx.restore();
    }

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(260, r.height || LOG_H);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // Direct Click Hit-Testing on Canvas: tap any reaction step arrow or target node!
    canvas.addEventListener("click", (ev) => {
      const rect = canvas.getBoundingClientRect();
      const lx = ((ev.clientX - rect.left) / rect.width) * LOG_W;
      const ly = ((ev.clientY - rect.top) / rect.height) * LOG_H;

      let bestIdx = -1;
      let bestDist = 48;
      STEPS.forEach((s, idx) => {
        const dArc = Math.hypot(lx - s.hitX, ly - s.hitY);
        const prod = NODES[s.to];
        const dNode = Math.hypot(lx - prod.x, ly - prod.y);
        const d = Math.min(dArc, dNode);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });

      // Clicking Acetyl-CoA at top selects Step 1 (index 0)
      if (Math.hypot(lx - 280, ly - 44) < 42) {
        bestIdx = 0;
      }

      if (bestIdx !== -1) {
        ui.krebsStep = ui.krebsStep === bestIdx ? null : bestIdx;
        renderKrebsSection();
      } else if (Math.hypot(lx - 280, ly - 224) < 56) {
        ui.krebsStep = null;
        renderKrebsSection();
      }
    });

    redrawKrebs = draw;
    draw();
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

    const kPrev = document.getElementById("btn-krebs-prev");
    if (kPrev) {
      kPrev.addEventListener("click", () => {
        ui.krebsStep = ui.krebsStep === null ? 7 : (ui.krebsStep + 7) % 8;
        renderKrebsSection();
      });
    }

    const kAll = document.getElementById("btn-krebs-all");
    if (kAll) {
      kAll.addEventListener("click", () => {
        ui.krebsStep = null;
        renderKrebsSection();
      });
    }

    const kNext = document.getElementById("btn-krebs-next");
    if (kNext) {
      kNext.addEventListener("click", () => {
        ui.krebsStep = ui.krebsStep === null ? 0 : (ui.krebsStep + 1) % 8;
        renderKrebsSection();
      });
    }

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
    bindFullscreen("btn-krebs-fs", "krebs-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    startKrebsCanvas();
    syncRespUI();
    BL.subscribe(syncRespUI);

    startAtlasCanvas();
    startBreathCanvas();
    startAlveoliCanvas();
  });
})();
