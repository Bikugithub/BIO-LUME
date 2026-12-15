(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT HUMAN DIGESTION DICTIONARY
  // =========================================================
  const DIG_DICT = {
    en: {
      chapterBadge: "Chapter 04 • NCERT Complete",
      title: "Human Digestive System — Guided NCERT Chapter",
      subtitle:
        "Sequential single-meal journey (NCERT Fig. 5.6), live pH spectrum, Enzyme fixation lab, Villi capillary mesh absorption & Bile emulsification",
      jump: {
        guide: "1. Chapter Guide",
        canal: "2. Alimentary Canal",
        enzymes: "3. Enzymes & pH",
        villi: "4. Villi, Bile & Caries",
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
        diaphragm: "Diaphragm",
        bileArrow: "Bile",
        pancDuct: "Pancreatic Duct",
        appendix: "Appendix",
        rectum: "Rectum",
        stageBadges: {
          mouth: "1. Mouth: Chewing + Saliva",
          mouthCarbs: "1. Mouth: Amylase Splits Starch!",
          oesophagus: "2. Oesophagus: Peristalsis Wave",
          stomach: "3. Stomach: HCl + Pepsin Reaction",
          stomachNoBreak: "3. Stomach: Acidic Churn (No Breakdown)",
          smallInt: "4. Small Intestine: Complete Breakdown",
          largeInt: "5. Large Intestine: Water Absorbed → Stool",
        },
        legCarbs: "Carbs → Glucose",
        legProt: "Proteins → Amino Acids",
        legFats: "Fats → Fatty Acids + Glycerol",
        enzPhases: {
          enter: "1. Substrate Entering Active Site...",
          react: "2. Enzyme–Substrate Complex (Reaction Pause)",
          release: "3. Bonds Broken → Absorbable Monomers Released",
          reset: "Ready for Next Cycle",
        },
        enzSites: [
          {
            top: "MOUTH (BUCCAL CAVITY) • pH 6.8",
            sub: "Complex Starch",
            cat: "Salivary Amylase",
            prod: "Simple Sugars",
            hud: "Starch binds to Salivary Amylase, pauses to react, then splits into Maltose!",
          },
          {
            top: "STOMACH (GASTRIC GLANDS) • pH 1.8",
            sub: "Complex Proteins",
            cat: "HCl + Pepsin",
            prod: "Peptides",
            hud: "HCl activates Pepsin • Pepsin binds proteins, reacts, and cleaves them into peptides!",
          },
          {
            top: "SMALL INTESTINE • pH 8.0 (Alkaline)",
            sub: "Polymers (All 3)",
            cat: "Trypsin · Lipase · Intestinal",
            prod: "Glucose · AA · Fatty Acids",
            hud: "Complete digestion: every polymer splits into tiny absorbable monomers!",
          },
        ],
        villiLumen: "INTESTINAL LUMEN (Digested Food)",
        villiCellWall: "1-Cell Wall",
        villiArteriole: "Arteriole",
        villiVenule: "Venule",
        villiCapMesh: "Capillary Mesh",
        villiLac: "Lacteal",
        villiGluArrow: "Glucose → Blood",
        villiAaArrow: "Amino Acids → Blood",
        villiFatArrow: "Fatty Acids + Glycerol ↓ Lacteal",
        villiVein: "Hepatic Portal Vein (Bloodstream)",
        villiLymph: "Lymph Duct",
        villiGluAa: "Glucose & Amino Acids → Cross 1-Cell Wall → Capillary Mesh → Bloodstream",
        villiFat: "Fatty Acids & Glycerol → Enter Central Lacteal → Lymph Duct",
        bileStage1: "1. Large Fat",
        bileStage2: "2. Emulsification",
        bileStage3: "3. Lipase Action",
        bileSalts: "Bile Salts",
        lipaseEnz: "Lipase",
        bileProd: "Fatty Acids + Glycerol",
        bileHud: "Bile has NO enzymes — it emulsifies large fats to boost surface area for Lipase!",
      },
      guide: {
        eyebrow: "STEP 1 • CHAPTER GUIDE",
        heading: "How Human Digestion Works (5 Steps of Holozoic Nutrition)",
        intro:
          "Humans follow Holozoic Nutrition: we take in complex solid food, break it down into tiny water-soluble molecules using bio-catalysts called Enzymes, absorb them into blood, and remove undigested waste.",
        cards: [
          {
            tag: "STEP 1 • INGESTION",
            title: "Taking Food In",
            body: "Teeth crush and chew food into smaller pieces while the tongue mixes it with saliva (Salivary Amylase) so it becomes soft and wet for swallowing.",
          },
          {
            tag: "STEP 2 • DIGESTION",
            title: "Complex → Simple Molecules",
            body: "Digestive enzymes break Carbohydrates → Glucose, Proteins → Amino Acids, and Fats → Fatty Acids + Glycerol along the ~9-metre Alimentary Canal.",
          },
          {
            tag: "STEP 3 • ABSORPTION",
            title: "Villi → Blood & Lymph",
            body: "Millions of finger-like Villi lining the Small Intestine absorb digested nutrients into blood capillary meshes and lacteals; the Large Intestine absorbs excess water.",
          },
          {
            tag: "STEPS 4 & 5 • ASSIMILATION & EGESTION",
            title: "Use for Energy & Remove Waste",
            body: "Blood carries nutrients to cells for energy and growth (Assimilation). Undigested solid waste condenses into stool and exits via the Anus (Egestion).",
          },
        ],
      },
      canalSec: {
        eyebrow: "STEP 2 • HUMAN ALIMENTARY CANAL (NCERT FIG. 5.6)",
        heading: "One Meal's Complete Journey — Peristalsis, Enzymes, Breakdown & Egestion",
        subtitle:
          "Watch one meal travel step by step from Mouth → Peristalsis → Stomach Enzymes → Small Intestine Breakdown → Large Intestine Stool Formation",
        nutFilterTitle: "Focus Macro-Nutrient Along the Journey",
        nutLabels: {
          all: "All",
          carbs: "Carbohydrates",
          proteins: "Proteins",
          fats: "Fats",
        },
        nutPills: {
          all: "Tracking: All Macro-Nutrients",
          carbs: "Carbs: Starts in Mouth (Amylase) → Finishes in Small Intestine",
          proteins: "Proteins: Starts in Stomach (Acidic) → Finishes in Small Intestine",
          fats: "Fats: Emulsified by Bile & Digested by Lipase in Small Intestine",
        },
        phBarTitle: "Live Organ pH Spectrum",
        phAcid: "1 • Acidic",
        phNeut: "7 • Neutral",
        phAlk: "14 • Alkaline",
        metrics: {
          ph: "Local pH",
          medium: "Medium",
          enzyme: "Key Secretion",
          product: "Digests",
        },
        readerHeading: "NCERT Organ-by-Organ Guide",
        readerHint: "Selected organ is highlighted first. Scroll down to read every organ cleanly separated:",
        organs: {
          mouth: {
            name: "Mouth & Salivary Glands",
            en: "Buccal Cavity",
            role: "Digestion Starts Here!",
            ph: "6.8",
            medium: "Neutral",
            enzyme: "Salivary Amylase",
            digests: "Starch → Sugar",
            summary:
              "Teeth mechanically crush food into uniform small particles. Lobulated Salivary Glands secrete saliva via ducts containing Salivary Amylase, which breaks complex Starch into simple Sugars (Maltose) right inside the mouth.",
            keyFact: "NCERT Activity 5.3: Chewed rice/bread loses its blue-black iodine test color because Salivary Amylase converts starch into sugar!",
          },
          oesophagus: {
            name: "Oesophagus (Food Pipe)",
            en: "Peristaltic Tube",
            role: "Mouth → Stomach",
            ph: "7.0",
            medium: "Neutral",
            enzyme: "None (Mucus)",
            digests: "Transport Only",
            summary:
              "A muscular tube carrying chewed food (bolus) from the pharynx to the stomach. Rhythmic wave-like contractions of the muscular lining—called Peristalsis—push food smoothly downward.",
            keyFact: "Peristaltic movements occur all along the entire gut, even if you eat while lying down!",
          },
          stomach: {
            name: "Stomach",
            en: "J-Shaped Muscular Organ",
            role: "Acidic Protein Digestion",
            ph: "1.8",
            medium: "Acidic",
            enzyme: "HCl + Pepsin + Mucus",
            digests: "Proteins",
            summary:
              "A large muscular organ that expands when food enters and churns it with Gastric Juice from gastric glands: (1) HCl creates an acidic medium for Pepsin and kills germs, (2) Pepsin digests proteins, and (3) Mucus protects the inner stomach lining from acid.",
            keyFact: "Exit of food from the stomach into the small intestine is regulated in small amounts by the Pyloric Sphincter muscle.",
          },
          liver: {
            name: "Liver & Gallbladder",
            en: "Largest Gland • Bile",
            role: "Alkaline Medium + Emulsification",
            ph: "8.0",
            medium: "Alkaline",
            enzyme: "Bile Juice (No Enzymes)",
            digests: "Emulsifies Fats",
            summary:
              "The Liver produces greenish-yellow Bile Juice, stored in the Gallbladder and released via the Bile Duct into the Duodenum. Bile makes acidic stomach food alkaline for pancreatic enzymes and breaks large fat globules into tiny droplets (Emulsification).",
            keyFact: "Exam Favorite: Bile contains NO digestive enzymes, yet it is essential for efficient fat digestion!",
          },
          pancreas: {
            name: "Pancreas",
            en: "Lobulated Leaf-Shaped Gland",
            role: "Trypsin & Lipase Supplier",
            ph: "8.0",
            medium: "Alkaline",
            enzyme: "Trypsin + Lipase",
            digests: "Proteins & Fats",
            summary:
              "Nestled in the C-curve of the duodenum just below the stomach, the Pancreas secretes Pancreatic Juice through its branching Pancreatic Duct. It contains Trypsin (digests proteins in alkaline medium) and Lipase (breaks down emulsified fats).",
            keyFact: "Pancreatic enzymes can only work after Bile neutralizes the stomach's HCl acid!",
          },
          smallIntestine: {
            name: "Small Intestine",
            en: "Site of Complete Digestion",
            role: "Longest Part (~6.5 m Coiled)",
            ph: "8.0",
            medium: "Alkaline",
            enzyme: "Intestinal Juice",
            digests: "All Nutrients",
            summary:
              "The longest, tightly coiled part of the alimentary canal. It receives Bile (Liver), Pancreatic Juice (Pancreas), and its own Intestinal Juice to complete digestion: Proteins → Amino Acids, Carbohydrates → Glucose, and Fats → Fatty Acids + Glycerol. Millions of Villi absorb these nutrients.",
            keyFact: "Herbivores (cow/deer) have a LONGER small intestine to digest tough cellulose; Carnivores (tiger) have a SHORTER one because meat is easier to digest!",
          },
          largeIntestine: {
            name: "Large Intestine, Rectum & Anus",
            en: "Water Absorption & Egestion",
            role: "Final Stage of Gut",
            ph: "7.2",
            medium: "Neutral",
            enzyme: "None",
            digests: "Absorbs Water",
            summary:
              "Unabsorbed food passes into the wider Large Intestine where its walls absorb remaining excess water, condensing the residue into semi-solid stool stored in the Rectum and expelled via the Anus (Anal Sphincter).",
            keyFact: "Removing undigested solid food is Egestion—distinct from cellular Excretion (kidneys).",
          },
        },
      },
      enzSec: {
        eyebrow: "STEP 3 • CHEMICAL DIGESTION & ENZYMES",
        heading: "Bio-Catalysts in Action — Binding, Reaction Pause & Release",
        subtitle: "Watch each enzyme dock with its substrate, pause during chemical reaction, and release absorbable monomers",
        siteTitle: "Select Digestion Site & pH Environment",
        sites: [
          {
            btn: "1. Mouth (Amylase)",
            pill: "Mouth • pH 6.8",
            role: "Buccal Cavity • Salivary Glands",
            title: "1. Mouth — Starch Breakdown by Salivary Amylase",
            summary:
              "Salivary Amylase (Ptyalin) acts at nearly neutral pH (~6.8) to bind complex insoluble Starch chains and break them into sweet, soluble simple sugars (Maltose).",
            fact: "That is why chewing plain roti or rice for 30 seconds makes it taste slightly sweet!",
          },
          {
            btn: "2. Stomach (HCl + Pepsin)",
            pill: "Stomach • pH 1.8",
            role: "Gastric Glands • Strongly Acidic",
            title: "2. Stomach — Protein Digestion by Pepsin in Acidic Medium",
            summary:
              "Gastric glands release Hydrochloric Acid (HCl) to activate Pepsin and kill bacteria; Pepsin binds complex proteins and cleaves them into peptides; Mucus coats the stomach wall to prevent self-digestion.",
            fact: "Without HCl, Pepsin remains inactive and proteins cannot begin digesting in the stomach.",
          },
          {
            btn: "3. Small Intestine (Complete)",
            pill: "Small Intestine • pH 8.0",
            role: "Duodenum & Ileum • Alkaline Medium",
            title: "3. Small Intestine — Complete Digestion of Carbs, Proteins & Fats",
            summary:
              "Bile turns acidic chyme alkaline so Pancreatic Juice (Trypsin, Lipase) and Intestinal Juice finish converting every nutrient into absorbable monomers: Glucose, Amino Acids, Fatty Acids, and Glycerol.",
            fact: "NCERT Key Line: The Small Intestine is the site of the COMPLETE digestion of carbohydrates, proteins, and fats.",
          },
        ],
        notes: [
          {
            title: "1. Why Does pH Flip From Acidic (1.8) to Alkaline (8.0)?",
            html: `<p>• <strong>Stomach (pH ~1.8):</strong> <strong>Pepsin</strong> only works in an acidic medium created by HCl.<br/>
            • <strong>Small Intestine (pH ~8.0):</strong> Pancreatic enzymes (<strong>Trypsin</strong> &amp; <strong>Lipase</strong>) require an alkaline medium—provided by <strong>Bile Juice</strong> from the liver.</p>`,
          },
          {
            title: "2. NCERT Comparison: Herbivore vs. Carnivore Small Intestine",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>Herbivores (e.g., Cow, Deer):</strong> Need a <strong>longer</strong> small intestine because plant cell walls contain tough <strong>cellulose</strong>, which takes much longer to digest.<br/><strong>Carnivores (e.g., Tiger, Lion):</strong> Have a <strong>shorter</strong> small intestine because meat is rich in protein and fat, which digest much faster.</div>`,
          },
          {
            title: "3. Final Absorbable End-Products (Board Exam Must-Know)",
            html: `<p>• <strong>Carbohydrates</strong> ──► <strong>Glucose</strong><br/>
            • <strong>Proteins</strong> ──► <strong>Amino Acids</strong><br/>
            • <strong>Fats</strong> ──► <strong>Fatty Acids + Glycerol</strong></p>`,
          },
        ],
      },
      villiSec: {
        eyebrow: "STEP 4 • MICROSCOPIC ABSORPTION & BILE ACTION",
        heading: "Intestinal Villi Capillary Mesh & Bile Fat Emulsification",
        subtitle:
          "Dedicated full-width labs — inspect nutrients entering the Villi blood capillary network, followed by Bile Emulsification & NCERT Dental Caries",
        villiBoxTitle: "LAB A • INTESTINAL VILLI & BLOOD CAPILLARY NETWORK",
        bileBoxTitle: "LAB B • BILE DUCT, FAT EMULSIFICATION & LIPASE",
        triggerBileBtn: "Release Fresh Bile Burst (Speed Up Emulsification)",
        villiDetail: {
          tag: "NCERT KEY STRUCTURE • VILLI & CAPILLARY MESH",
          title: "How Digested Food Enters the Bloodstream",
          summary:
            "The inner lining of the small intestine has millions of finger-like Villi with 1-cell-thin epithelial walls. Inside each villus, blood arrives via an Arteriole, flows through a rounded-arch Blood Capillary Mesh wrapping around a central Lacteal, and exits via a Venule into the Hepatic Portal Vein. Glucose and Amino Acids cross the thin wall into the capillary mesh, while Fatty Acids and Glycerol enter the central Lacteal.",
          fact: "Blood delivers these absorbed nutrients to every body cell for energy, tissue repair, and building new tissues (Assimilation).",
        },
        cariesBox: {
          tag: "NCERT 'MORE TO KNOW' • DENTAL CARIES",
          title: "Dental Caries (Tooth Decay) & Plaque",
          summary:
            "Bacteria acting on sugary food particles in the mouth produce acids that gradually soften and demineralize hard tooth enamel and dentine, forming cavities. Masses of bacterial cells + food particles stick to teeth as Dental Plaque—preventing saliva from neutralizing the acid.",
          fact: "Prevention: Brushing teeth after meals removes plaque before bacteria can produce enamel-destroying acids!",
        },
      },
      vaultSec: {
        eyebrow: "STEP 5 • NCERT EXAM VAULT",
        heading: "Complete Enzyme Master Table, Official NCERT Q&A & Chapter Quiz",
        subtitle: "Every NCERT digestive gland, enzyme, substrate, final product, and board-exam question cleanly separated",
        compHeading: "NCERT Digestive Glands, Enzymes & Final Products",
        compHeaders: ["Organ / Gland", "Secretion & Medium", "Enzyme / Agent", "Action (Substrate → Product)"],
        compRows: [
          ["Mouth (Salivary Glands)", "Saliva (pH ~6.8)", "Salivary Amylase", "Starch → Simple Sugars (Maltose)"],
          ["Stomach (Gastric Glands)", "Gastric Juice (Acidic, pH ~1.8)", "HCl · Pepsin · Mucus", "HCl kills germs & activates Pepsin; Pepsin: Proteins → Peptides; Mucus protects lining"],
          ["Liver & Gallbladder", "Bile Juice (Alkaline, pH ~8.0)", "Bile Salts (NO Enzymes)", "Neutralizes HCl + Emulsifies Large Fat Globules → Small Fat Droplets"],
          ["Pancreas", "Pancreatic Juice (Alkaline)", "Trypsin · Lipase", "Trypsin: Proteins → Peptides; Lipase: Emulsified Fats → Fatty Acids + Glycerol"],
          ["Small Intestine", "Intestinal Juice (Alkaline)", "Intestinal Enzymes", "Final conversion: Carbs → Glucose · Proteins → Amino Acids · Fats → Fatty Acids + Glycerol"],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. What is the role of the acid (HCl) in our stomach? (NCERT In-Text)",
            a: "(1) HCl creates an acidic medium (pH ~1.8) which is necessary for activating the protein-digesting enzyme Pepsin. (2) It kills harmful bacteria and germs that enter along with food.",
          },
          {
            q: "2. What is the function of digestive enzymes? (NCERT In-Text)",
            a: "Digestive enzymes act as biological catalysts that break down large, complex, insoluble food molecules (carbohydrates, proteins, fats) into tiny, simple, water-soluble molecules (glucose, amino acids, fatty acids, glycerol) so they can be easily absorbed into the bloodstream.",
          },
          {
            q: "3. How is the small intestine designed to absorb digested food? (NCERT In-Text)",
            a: "The inner lining of the small intestine has millions of finger-like projections called Villi which enormously increase the surface area for absorption. Each villus has a 1-cell-thin wall richly supplied with a dense blood capillary mesh and a lacteal to transport absorbed nutrients rapidly to every cell.",
          },
          {
            q: "4. How are fats digested in our bodies? Where does this process take place? (NCERT Exercise)",
            a: "Fat digestion takes place in the Small Intestine. First, Bile Juice from the liver makes the medium alkaline and emulsifies large fat globules into tiny droplets (increasing surface area). Then, Pancreatic Lipase and intestinal enzymes break these emulsified droplets into Fatty Acids and Glycerol.",
          },
          {
            q: "5. What is the role of saliva in the digestion of food? (NCERT Exercise)",
            a: "(1) Saliva moistens and softens chewed food so it slides easily down the oesophagus. (2) It contains the enzyme Salivary Amylase, which begins chemical digestion in the mouth by breaking complex Starch into simple Sugars.",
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
              q: "Which enzyme in human saliva starts the digestion of starch right inside the mouth?",
              options: ["Pepsin", "Trypsin", "Salivary Amylase", "Lipase"],
              answer: 2,
              explain: "Salivary Amylase converts complex starch into simple sugars in the buccal cavity.",
            },
            {
              q: "Which secretion protects the inner lining of the stomach from its own corrosive HCl acid?",
              options: ["Bile", "Mucus", "Lipase", "Insulin"],
              answer: 1,
              explain: "Mucus forms a protective coat over the stomach's inner wall against HCl and Pepsin.",
            },
            {
              q: "Which statement about Bile Juice (produced by the Liver) is TRUE?",
              options: [
                "It contains Pepsin to digest proteins",
                "It has NO enzymes, but makes food alkaline and emulsifies fats",
                "It is strongly acidic (pH 1.8)",
                "It is produced by the Stomach",
              ],
              answer: 1,
              explain: "Bile contains bile salts (no enzymes) that neutralize stomach acid and emulsify large fat globules.",
            },
            {
              q: "Where does the COMPLETE digestion of carbohydrates, proteins, and fats occur in humans?",
              options: ["Stomach", "Oesophagus", "Small Intestine", "Large Intestine"],
              answer: 2,
              explain: "The Small Intestine receives bile, pancreatic juice, and intestinal juice to complete digestion of all nutrients.",
            },
            {
              q: "Why do herbivores like cows have a much longer small intestine than carnivores like tigers?",
              options: [
                "To store more water",
                "Because plant cellulose takes much longer to digest than meat",
                "Because they lack a stomach",
                "To digest fats faster",
              ],
              answer: 1,
              explain: "Cellulose in grass/plants is tough to break down and needs a longer small intestine.",
            },
            {
              q: "What are the final absorbable end-products of Proteins and Fats respectively?",
              options: [
                "Glucose and Starch",
                "Amino Acids and (Fatty Acids + Glycerol)",
                "Pepsin and Bile",
                "Urea and Water",
              ],
              answer: 1,
              explain: "Proteins break down into Amino Acids; Fats break down into Fatty Acids + Glycerol.",
            },
            {
              q: "Which structures line the inner wall of the small intestine to multiply absorption surface area?",
              options: ["Alveoli", "Nephrons", "Villi", "Neurons"],
              answer: 2,
              explain: "Finger-like Villi richly supplied with blood capillary meshes and lacteals maximize nutrient absorption.",
            },
            {
              q: "What causes Dental Caries (tooth decay) according to NCERT?",
              options: [
                "Excess saliva neutralizing the mouth",
                "Acids produced by bacteria acting on sugary food trapped in dental plaque",
                "Drinking cold water",
                "Chewing with molar teeth",
              ],
              answer: 1,
              explain: "Bacteria in dental plaque convert sugars into acids that demineralize enamel and dentine.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 04 • संपूर्ण NCERT",
      title: "मानव पाचन तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "एक भोजन की पूर्ण यात्रा (NCERT चित्र 5.6), लाइव pH स्पेक्ट्रम, एंजाइम बंधन लैब, दीर्घरोम रक्तजालिका अवशोषण व पित्त पायसीकरण",
      jump: {
        guide: "1. अध्याय गाइड",
        canal: "2. आहारनाल",
        enzymes: "3. एंजाइम व pH",
        villi: "4. दीर्घरोम, पित्त व दंतक्षरण",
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
        diaphragm: "डायाफ्राम",
        bileArrow: "पित्त रस",
        pancDuct: "अग्न्याशय नली",
        appendix: "अपेंडिक्स",
        rectum: "मलाशय",
        stageBadges: {
          mouth: "1. मुख: चबाना + लार",
          mouthCarbs: "1. मुख: एमाइलेस मंड तोड़ता है!",
          oesophagus: "2. ग्रसिका: क्रमाकुंचन तरंग",
          stomach: "3. आमाशय: HCl + पेप्सिन क्रिया",
          stomachNoBreak: "3. आमाशय: अम्लीय मंथन (पाचन नहीं)",
          smallInt: "4. क्षुद्रांत्र: पूर्ण विखंडन",
          largeInt: "5. बृहदांत्र: जल अवशोषण → मल",
        },
        legCarbs: "कार्बोहाइड्रेट → ग्लूकोज़",
        legProt: "प्रोटीन → अमीनो अम्ल",
        legFats: "वसा → वसा अम्ल + ग्लिसरॉल",
        enzPhases: {
          enter: "1. सब्सट्रेट सक्रिय स्थल में प्रवेश...",
          react: "2. एंजाइम–सब्सट्रेट बंधन (क्रिया विराम)",
          release: "3. बंध टूटे → सरल अणु मुक्त हुए",
          reset: "अगले चक्र के लिए तैयार",
        },
        enzSites: [
          {
            top: "मुखगुहा (लार ग्रंथि) • pH 6.8",
            sub: "जटिल मंड (Starch)",
            cat: "लार एमाइलेस",
            prod: "सरल शर्करा",
            hud: "मंड लार एमाइलेस से जुड़कर, क्रिया के लिए रुककर, सरल शर्करा में टूटता है!",
          },
          {
            top: "आमाशय (जठर ग्रंथियाँ) • pH 1.8",
            sub: "जटिल प्रोटीन",
            cat: "HCl + पेप्सिन",
            prod: "पेप्टाइड्स",
            hud: "HCl पेप्सिन को सक्रिय करता है • पेप्सिन प्रोटीन से जुड़कर उसे पेप्टाइड में तोड़ता है!",
          },
          {
            top: "क्षुद्रांत्र • pH 8.0 (क्षारीय)",
            sub: "जटिल अणु (तीनों)",
            cat: "ट्रिप्सिन · लाइपेस · आंत्र",
            prod: "ग्लूकोज़ · अमीनो अम्ल · वसा अम्ल",
            hud: "पूर्ण पाचन: हर जटिल अणु सरल अवशोषण योग्य अणु में टूटता है!",
          },
        ],
        villiLumen: "आंत्र गुहा (पचे हुए पोषक तत्व)",
        villiCellWall: "एक-कोशिकीय भित्ति",
        villiArteriole: "धमनिका",
        villiVenule: "शिरिका",
        villiCapMesh: "रक्त केशिका जालिका",
        villiLac: "लैक्टियल",
        villiGluArrow: "ग्लूकोज़ → रक्त",
        villiAaArrow: "अमीनो अम्ल → रक्त",
        villiFatArrow: "वसा अम्ल + ग्लिसरॉल ↓ लैक्टियल",
        villiVein: "यकृत निवाहिका शिरा (रक्तधारा)",
        villiLymph: "लसीका नली",
        villiGluAa: "ग्लूकोज़ व अमीनो अम्ल → रक्त केशिका जालिका → रक्तधारा",
        villiFat: "वसा अम्ल व ग्लिसरॉल → केंद्रीय लैक्टियल → लसीका नली",
        bileStage1: "1. बड़ी वसा",
        bileStage2: "2. पायसीकरण",
        bileStage3: "3. लाइपेस क्रिया",
        bileSalts: "पित्त लवण",
        lipaseEnz: "लाइपेस",
        bileProd: "वसा अम्ल + ग्लिसरॉल",
        bileHud: "पित्त में कोई एंजाइम नहीं — यह बड़ी वसा को तोड़कर लाइपेस के लिए सतह बढ़ाता है!",
      },
      guide: {
        eyebrow: "चरण 1 • अध्याय गाइड",
        heading: "मानव पाचन कैसे काम करता है (प्राणीसम पोषण के 5 चरण)",
        intro:
          "मनुष्य में प्राणीसम पोषण (Holozoic Nutrition) होता है: हम जटिल ठोस भोजन ग्रहण करते हैं, जैव-उत्प्रेरक एंजाइमों से उसे सरल घुलनशील अणुओं में तोड़ते हैं, रक्त में अवशोषित करते हैं और अपचित भाग बाहर निकालते हैं।",
        cards: [
          {
            tag: "चरण 1 • अंतर्ग्रहण (Ingestion)",
            title: "भोजन ग्रहण व चबाना",
            body: "दाँत भोजन को छोटे टुकड़ों में पीसते हैं और जीभ उसमें लार (लार एमाइलेस) मिलाकर नरम बनाती है।",
          },
          {
            tag: "चरण 2 • पाचन (Digestion)",
            title: "जटिल → सरल अणु",
            body: "लगभग 9 मीटर लंबी आहारनाल में एंजाइम कार्बोहाइड्रेट → ग्लूकोज़, प्रोटीन → अमीनो अम्ल और वसा → वसा अम्ल + ग्लिसरॉल में बदलते हैं।",
          },
          {
            tag: "चरण 3 • अवशोषण (Absorption)",
            title: "दीर्घरोम → रक्त व लसीका",
            body: "क्षुद्रांत्र के लाखों दीर्घरोम (Villi) पचे पोषक तत्वों को रक्त केशिका जालिका व लैक्टियल में सोखते हैं; बृहदांत्र अतिरिक्त जल सोखती है।",
          },
          {
            tag: "चरण 4 व 5 • स्वांगीकरण व बहिःक्षेपण",
            title: "ऊर्जा उपयोग व अपशिष्ट त्याग",
            body: "रक्त पोषक तत्वों को कोशिकाओं तक ले जाता है। अपचित ठोस भाग मल बनकर गुदा द्वारा बाहर निकलता है।",
          },
        ],
      },
      canalSec: {
        eyebrow: "चरण 2 • मानव आहारनाल (NCERT चित्र 5.6)",
        heading: "एक भोजन की पूर्ण यात्रा — क्रमाकुंचन, एंजाइम, विखंडन व बहिःक्षेपण",
        subtitle:
          "देखें एक भोजन कैसे क्रमशः मुख → क्रमाकुंचन → आमाशय एंजाइम → क्षुद्रांत्र विखंडन → बृहदांत्र मल निर्माण से गुजरता है",
        nutFilterTitle: "यात्रा में किसी एक पोषक तत्व पर फ़ोकस करें",
        nutLabels: {
          all: "सभी",
          carbs: "कार्बोहाइड्रेट",
          proteins: "प्रोटीन",
          fats: "वसा (Fats)",
        },
        nutPills: {
          all: "ट्रैकिंग: सभी पोषक तत्व",
          carbs: "कार्बोहाइड्रेट: मुख (एमाइलेस) से शुरू → क्षुद्रांत्र में पूर्ण",
          proteins: "प्रोटीन: आमाशय (अम्लीय) से शुरू → क्षुद्रांत्र में पूर्ण",
          fats: "वसा: क्षुद्रांत्र में पित्त से पायसीकरण व लाइपेस से पाचन",
        },
        phBarTitle: "लाइव अंग pH स्पेक्ट्रम",
        phAcid: "1 • अम्लीय",
        phNeut: "7 • उदासीन",
        phAlk: "14 • क्षारीय",
        metrics: {
          ph: "स्थानीय pH",
          medium: "माध्यम",
          enzyme: "प्रमुख स्राव",
          product: "पाचन",
        },
        readerHeading: "NCERT अंग-दर-अंग विवरण",
        readerHint: "चुना गया अंग ऊपर हाइलाइट है। सभी अंग स्पष्ट रूप से अलग-अलग नीचे पढ़ें:",
        organs: {
          mouth: {
            name: "मुख व लार ग्रंथियाँ",
            en: "Mouth & Salivary Glands",
            role: "पाचन यहीं से शुरू!",
            ph: "6.8",
            medium: "उदासीन",
            enzyme: "लार एमाइलेस",
            digests: "मंड → शर्करा",
            summary:
              "दाँत भोजन को छोटे कणों में चबाते हैं। लार ग्रंथियों से निकलने वाला लार एमाइलेस जटिल मंड (Starch) को सरल शर्करा में तोड़ता है।",
            keyFact: "NCERT क्रियाकलाप 5.3: लार मिलाने पर मंड शर्करा में बदल जाता है, इसलिए आयोडीन से नीला-काला रंग नहीं आता।",
          },
          oesophagus: {
            name: "ग्रसिका (भोजन नली)",
            en: "Oesophagus",
            role: "मुख → आमाशय",
            ph: "7.0",
            medium: "उदासीन",
            enzyme: "कोई नहीं (श्लेष्मा)",
            digests: "केवल परिवहन",
            summary:
              "पेशीय नली जो क्रमाकुंचक गति (Peristalsis — लयबद्ध संकुचन) द्वारा भोजन को नियमित रूप से आमाशय तक नीचे धकेलती है।",
            keyFact: "क्रमाकुंचक गति संपूर्ण पाचन नली में होती है।",
          },
          stomach: {
            name: "आमाशय (Stomach)",
            en: "Stomach",
            role: "अम्लीय प्रोटीन पाचन",
            ph: "1.8",
            medium: "अम्लीय",
            enzyme: "HCl + पेप्सिन + श्लेष्मा",
            digests: "प्रोटीन",
            summary:
              "जठर ग्रंथियाँ तीन पदार्थ छोड़ती हैं: HCl अम्लीय माध्यम बनाकर पेप्सिन सक्रिय करता व कीटाणु मारता है, पेप्सिन प्रोटीन पचाता है, और श्लेष्मा आमाशय की आंतरिक दीवार को अम्ल से बचाता है।",
            keyFact: "आमाशय से भोजन का क्षुद्रांत्र में निकास अवरोधिनी पेशी (Sphincter) द्वारा थोड़ी-थोड़ी मात्रा में नियंत्रित होता है।",
          },
          liver: {
            name: "यकृत व पित्ताशय",
            en: "Liver & Gallbladder",
            role: "क्षारीय माध्यम + पायसीकरण",
            ph: "8.0",
            medium: "क्षारीय",
            enzyme: "पित्त रस (एंजाइम रहित)",
            digests: "वसा का पायसीकरण",
            summary:
              "यकृत पित्त रस बनाता है (पित्ताशय में संचित)। यह आमाशय से आए अम्लीय भोजन को क्षारीय बनाता है तथा बड़ी वसा गोलिकाओं को छोटी गोलिकाओं में तोड़ता है (Emulsification)।",
            keyFact: "पित्त में कोई पाचक एंजाइम नहीं होता, फिर भी वसा पाचन के लिए अत्यंत आवश्यक है।",
          },
          pancreas: {
            name: "अग्न्याशय (Pancreas)",
            en: "Pancreas",
            role: "ट्रिप्सिन व लाइपेस स्राव",
            ph: "8.0",
            medium: "क्षारीय",
            enzyme: "ट्रिप्सिन + लाइपेस",
            digests: "प्रोटीन व वसा",
            summary:
              "अग्न्याशय रस में ट्रिप्सिन (प्रोटीन पाचन) और लाइपेस (इमल्सीकृत वसा का पाचन) एंजाइम होते हैं जो क्षारीय माध्यम में काम करते हैं।",
            keyFact: "पित्त द्वारा माध्यम क्षारीय बनाने के बाद ही अग्न्याशय एंजाइम सक्रिय होते हैं।",
          },
          smallIntestine: {
            name: "क्षुद्रांत्र (Small Intestine)",
            en: "Small Intestine",
            role: "पूर्ण पाचन का स्थल (~6.5 मी.)",
            ph: "8.0",
            medium: "क्षारीय",
            enzyme: "आंत्र रस",
            digests: "सभी पोषक तत्व",
            summary:
              "आहारनाल का सबसे लंबा कुंडलित भाग जहाँ कार्बोहाइड्रेट → ग्लूकोज़, प्रोटीन → अमीनो अम्ल और वसा → वसा अम्ल + ग्लिसरॉल में पूर्णतः पचकर दीर्घरोम (Villi) द्वारा अवशोषित होते हैं।",
            keyFact: "घास खाने वाले शाकाहारियों (गाय) में सेलुलोज़ पचाने के लिए लंबी क्षुद्रांत्र होती है, जबकि मांसाहारियों (बाघ) में छोटी होती है।",
          },
          largeIntestine: {
            name: "बृहदांत्र, मलाशय व गुदा",
            en: "Large Intestine & Anus",
            role: "जल अवशोषण व बहिःक्षेपण",
            ph: "7.2",
            medium: "उदासीन",
            enzyme: "कोई नहीं",
            digests: "जल अवशोषण",
            summary:
              "बिना पचे भोजन से अतिरिक्त जल बृहदांत्र की भित्ति द्वारा अवशोषित हो जाता है और शेष ठोस भाग मल बनकर गुदा अवरोधिनी द्वारा बाहर निकाल दिया जाता है।",
            keyFact: "यह बहिःक्षेपण (Egestion) कहलाता है।",
          },
        },
      },
      enzSec: {
        eyebrow: "चरण 3 • रासायनिक पाचन व एंजाइम",
        heading: "जैव-उत्प्रेरक एंजाइम — बंधन, क्रिया विराम व विमुक्ति",
        subtitle: "देखें कि प्रत्येक एंजाइम सब्सट्रेट से जुड़कर, क्रिया के लिए रुककर कैसे सरल अणु मुक्त करता है",
        siteTitle: "पाचन स्थल और pH माध्यम चुनें",
        sites: [
          {
            btn: "1. मुख (एमाइलेस)",
            pill: "मुख • pH 6.8",
            role: "मुखगुहा • लार ग्रंथि",
            title: "1. मुख — लार एमाइलेस द्वारा मंड का पाचन",
            summary: "लार एमाइलेस लगभग उदासीन pH (~6.8) पर जटिल मंड को मीठी सरल शर्करा (माल्टोज़) में तोड़ता है।",
            fact: "इसी कारण रोटी को देर तक चबाने पर वह मीठी लगने लगती है।",
          },
          {
            btn: "2. आमाशय (HCl + पेप्सिन)",
            pill: "आमाशय • pH 1.8",
            role: "जठर ग्रंथियाँ • अम्लीय माध्यम",
            title: "2. आमाशय — अम्लीय माध्यम में पेप्सिन द्वारा प्रोटीन पाचन",
            summary: "HCl अम्लीय माध्यम बनाकर पेप्सिन को सक्रिय करता है और जीवाणु नष्ट करता है, जबकि श्लेष्मा आमाशय की दीवार को अम्ल से बचाता है।",
            fact: "HCl के बिना पेप्सिन प्रोटीन नहीं पचा सकता।",
          },
          {
            btn: "3. क्षुद्रांत्र (पूर्ण पाचन)",
            pill: "क्षुद्रांत्र • pH 8.0",
            role: "ग्रहणी व क्षुद्रांत्र • क्षारीय माध्यम",
            title: "3. क्षुद्रांत्र — सभी पोषक तत्वों का पूर्ण पाचन",
            summary: "पित्त भोजन को क्षारीय बनाता है ताकि ट्रिप्सिन, लाइपेस और आंत्र रस भोजन को ग्लूकोज़, अमीनो अम्ल और वसा अम्ल + ग्लिसरॉल में बदल दें।",
            fact: "NCERT मुख्य पंक्ति: क्षुद्रांत्र कार्बोहाइड्रेट, प्रोटीन तथा वसा के पूर्ण पाचन का स्थल है।",
          },
        ],
        notes: [
          {
            title: "1. माध्यम अम्लीय (1.8) से क्षारीय (8.0) क्यों बदलता है?",
            html: `<p>• <strong>आमाशय (pH ~1.8):</strong> <strong>पेप्सिन</strong> केवल अम्लीय माध्यम में काम करता है।<br/>
            • <strong>क्षुद्रांत्र (pH ~8.0):</strong> <strong>ट्रिप्सिन</strong> व <strong>लाइपेस</strong> के लिए <strong>पित्त रस</strong> क्षारीय माध्यम बनाता है।</p>`,
          },
          {
            title: "2. NCERT तुलना: शाकाहारी बनाम मांसाहारी क्षुद्रांत्र",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>शाकाहारी (गाय, हिरण):</strong> सेलुलोज़ पचाने के लिए <strong>लंबी</strong> क्षुद्रांत्र।<br/><strong>मांसाहारी (बाघ, शेर):</strong> मांस सरलता से पचता है, इसलिए <strong>छोटी</strong> क्षुद्रांत्र।</div>`,
          },
          {
            title: "3. अंतिम अवशोषण योग्य उत्पाद",
            html: `<p>• <strong>कार्बोहाइड्रेट</strong> ──► <strong>ग्लूकोज़</strong><br/>• <strong>प्रोटीन</strong> ──► <strong>अमीनो अम्ल</strong><br/>• <strong>वसा</strong> ──► <strong>वसा अम्ल + ग्लिसरॉल</strong></p>`,
          },
        ],
      },
      villiSec: {
        eyebrow: "चरण 4 • सूक्ष्म अवशोषण व पित्त क्रिया",
        heading: "दीर्घरोम (Villi) रक्तजालिका और पित्त पायसीकरण",
        subtitle: "अलग-अलग पूर्ण-चौड़ाई वाले लैब — रक्त केशिका जालिका में अवशोषण, उसके नीचे पित्त पायसीकरण व दंतक्षरण देखें",
        villiBoxTitle: "लैब A • दीर्घरोम (VILLI) व रक्त केशिका जालिका",
        bileBoxTitle: "लैब B • पित्त नली, वसा पायसीकरण व लाइपेस",
        triggerBileBtn: "ताज़ा पित्त छोड़ें (पायसीकरण तेज़ करें)",
        villiDetail: {
          tag: "NCERT मुख्य संरचना • दीर्घरोम व रक्तजालिका",
          title: "पचा हुआ भोजन रक्त में कैसे प्रवेश करता है",
          summary:
            "क्षुद्रांत्र के आंतरिक अस्तर पर अंगुली जैसे लाखों दीर्घरोम (Villi) होते हैं। प्रत्येक दीर्घरोम के भीतर धमनिका से आया रक्त घनी रक्त केशिका जालिका (Capillary Mesh) से होकर शिरिका द्वारा रक्तधारा में जाता है। ग्लूकोज़ व अमीनो अम्ल पतली भित्ति पार कर रक्तजालिका में मिल जाते हैं, जबकि वसा अम्ल केंद्रीय लैक्टियल में जाते हैं।",
          fact: "अवशोषित पोषक तत्व रक्तधारा द्वारा प्रत्येक कोशिका तक ऊर्जा और ऊतक निर्माण हेतु पहुँचाए जाते हैं।",
        },
        cariesBox: {
          tag: "NCERT 'यह भी जानिए' • दंतक्षरण (Dental Caries)",
          title: "दंतक्षरण और दंत प्लाक",
          summary:
            "मुख में शर्करा पर जीवाणु क्रिया कर अम्ल बनाते हैं जो दाँतों के कठोर इनेमल व डेंटीन को नरम कर देते हैं। जीवाणु व भोजन कण चिपककर दंत प्लाक (Dental Plaque) बनाते हैं जिससे लार अम्ल को उदासीन नहीं कर पाती।",
          fact: "बचाव: भोजन के बाद ब्रश करने से प्लाक हट जाता है और दाँत सुरक्षित रहते हैं।",
        },
      },
      vaultSec: {
        eyebrow: "चरण 5 • NCERT परीक्षा कोष",
        heading: "संपूर्ण एंजाइम तालिका, आधिकारिक NCERT प्रश्न-उत्तर व क्विज़",
        subtitle: "त्वरित रिवीजन के लिए हर ग्रंथि, एंजाइम, उत्पाद और बोर्ड परीक्षा प्रश्न अलग-अलग",
        compHeading: "NCERT पाचक ग्रंथियाँ, एंजाइम और अंतिम उत्पाद",
        compHeaders: ["अंग / ग्रंथि", "स्राव व माध्यम", "एंजाइम / कारक", "कार्य (सब्सट्रेट → उत्पाद)"],
        compRows: [
          ["मुख (लार ग्रंथि)", "लार (pH ~6.8)", "लार एमाइलेस", "मंड (Starch) → सरल शर्करा"],
          ["आमाशय (जठर ग्रंथि)", "जठर रस (अम्लीय, pH ~1.8)", "HCl · पेप्सिन · श्लेष्मा", "HCl पेप्सिन सक्रिय करता व जीवाणु मारता है; पेप्सिन: प्रोटीन → पेप्टाइड; श्लेष्मा सुरक्षा"],
          ["यकृत व पित्ताशय", "पित्त रस (क्षारीय, pH ~8.0)", "पित्त लवण (एंजाइम नहीं)", "माध्यम क्षारीय बनाना + बड़ी वसा गोलिकाओं का पायसीकरण"],
          ["अग्न्याशय", "अग्न्याशय रस (क्षारीय)", "ट्रिप्सिन · लाइपेस", "ट्रिप्सिन: प्रोटीन पाचन; लाइपेस: इमल्सीकृत वसा → वसा अम्ल + ग्लिसरॉल"],
          ["क्षुद्रांत्र", "आंत्र रस (क्षारीय)", "आंत्र एंजाइम", "पूर्ण रूपांतरण: कार्ब → ग्लूकोज़ · प्रोटीन → अमीनो अम्ल · वसा → वसा अम्ल + ग्लिसरॉल"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. हमारे आमाशय में अम्ल (HCl) की भूमिका क्या है? (NCERT)",
            a: "(1) यह अम्लीय माध्यम तैयार करता है जो पेप्सिन एंजाइम की क्रिया में सहायक है। (2) यह भोजन के साथ आए हानिकारक जीवाणुओं को नष्ट करता है।",
          },
          {
            q: "2. पाचक एंजाइमों का क्या कार्य है? (NCERT)",
            a: "पाचक एंजाइम जैव-उत्प्रेरक हैं जो जटिल अघुलनशील भोजन (कार्बोहाइड्रेट, प्रोटीन, वसा) को सरल घुलनशील अणुओं (ग्लूकोज़, अमीनो अम्ल, वसा अम्ल) में तोड़ते हैं ताकि रक्त उन्हें अवशोषित कर सके।",
          },
          {
            q: "3. पचे हुए भोजन को अवशोषित करने के लिए क्षुद्रांत्र को कैसे अभिकल्पित किया गया है? (NCERT)",
            a: "क्षुद्रांत्र के आंतरिक अस्तर पर अंगुली जैसे लाखों दीर्घरोम (Villi) होते हैं जो अवशोषण का सतही क्षेत्रफल अत्यधिक बढ़ा देते हैं और रक्त केशिका जालिका से भरपूर होते हैं।",
          },
          {
            q: "4. हमारे शरीर में वसा का पाचन कैसे और कहाँ होता है? (NCERT अभ्यास)",
            a: "वसा का पाचन क्षुद्रांत्र में होता है। पहले पित्त लवण बड़ी वसा गोलिकाओं को छोटी गोलिकाओं में तोड़ते हैं (पायसीकरण), फिर अग्न्याशय का लाइपेस और आंत्र रस उन्हें वसा अम्ल व ग्लिसरॉल में बदल देते हैं।",
          },
          {
            q: "5. भोजन के पाचन में लार की क्या भूमिका है? (NCERT अभ्यास)",
            a: "लार भोजन को गीला व मुलायम बनाती है और इसमें उपस्थित लार एमाइलेस मुख में ही जटिल मंड को सरल शर्करा में तोड़ देता है।",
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
              q: "मानव लार में कौन-सा एंजाइम मुख में ही मंड (Starch) का पाचन शुरू करता है?",
              options: ["पेप्सिन", "ट्रिप्सिन", "लार एमाइलेस", "लाइपेस"],
              answer: 2,
              explain: "लार एमाइलेस मंड को सरल शर्करा में तोड़ता है।",
            },
            {
              q: "आमाशय के आंतरिक अस्तर को HCl अम्ल से कौन बचाता है?",
              options: ["पित्त", "श्लेष्मा (Mucus)", "लाइपेस", "इंसुलिन"],
              answer: 1,
              explain: "श्लेष्मा आमाशय की भीतरी दीवार पर सुरक्षा कवच बनाता है।",
            },
            {
              q: "यकृत द्वारा स्रावित पित्त रस (Bile) के बारे में कौन-सा कथन सही है?",
              options: [
                "इसमें पेप्सिन होता है",
                "इसमें कोई एंजाइम नहीं होता, पर यह माध्यम क्षारीय बनाता और वसा का पायसीकरण करता है",
                "यह अत्यंत अम्लीय होता है",
                "यह आमाशय में बनता है",
              ],
              answer: 1,
              explain: "पित्त लवण वसा की बड़ी गोलिकाओं को छोटा करते हैं और अम्ल उदासीन करते हैं।",
            },
            {
              q: "कार्बोहाइड्रेट, प्रोटीन और वसा का पूर्ण पाचन कहाँ होता है?",
              options: ["आमाशय", "ग्रसिका", "क्षुद्रांत्र (Small Intestine)", "बृहदांत्र"],
              answer: 2,
              explain: "क्षुद्रांत्र पूर्ण पाचन और अवशोषण का मुख्य स्थल है।",
            },
            {
              q: "शाकाहारी (गाय) में मांसाहारी (बाघ) की तुलना में लंबी क्षुद्रांत्र क्यों होती है?",
              options: ["जल संचय हेतु", "सेलुलोज़ को पचाने में अधिक समय लगता है", "आमाशय नहीं होता", "वसा पाचन हेतु"],
              answer: 1,
              explain: "पौधों का सेलुलोज़ पचाने के लिए अधिक लंबी क्षुद्रांत्र चाहिए।",
            },
            {
              q: "प्रोटीन और वसा के अंतिम पाचन उत्पाद क्रमशः क्या हैं?",
              options: ["ग्लूकोज़ व मंड", "अमीनो अम्ल और (वसा अम्ल + ग्लिसरॉल)", "पेप्सिन व पित्त", "यूरिया व जल"],
              answer: 1,
              explain: "प्रोटीन → अमीनो अम्ल और वसा → वसा अम्ल + ग्लिसरॉल।",
            },
            {
              q: "क्षुद्रांत्र की भीतरी सतह पर अवशोषण क्षेत्र बढ़ाने वाली अंगुली जैसी संरचनाएँ कौन-सी हैं?",
              options: ["कूपिका", "नेफ्रॉन", "दीर्घरोम (Villi)", "न्यूरॉन"],
              answer: 2,
              explain: "दीर्घरोम (Villi) अवशोषण क्षेत्र को कई गुना बढ़ाते हैं।",
            },
            {
              q: "NCERT के अनुसार दंतक्षरण (Dental Caries) का मुख्य कारण क्या है?",
              options: ["अधिक लार", "दंत प्लाक में जीवाणु द्वारा शर्करा से बनाया गया अम्ल", "ठंडा पानी", "दाँतों से चबाना"],
              answer: 1,
              explain: "जीवाणु शर्करा से अम्ल बनाकर इनेमल को गलाते हैं।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৪ • সম্পূর্ণ NCERT",
      title: "মানব পরিপাক তন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "একটি খাবারের সম্পূর্ণ যাত্রা (NCERT চিত্র 5.6), লাইভ pH স্পেকট্রাম, উৎসেচক ফিক্সেশন ল্যাব, ভিলাই রক্তজালিকা শোষণ ও পিত্ত ইমালসিফিকেশন",
      jump: {
        guide: "১. অধ্যায় গাইড",
        canal: "২. পৌষ্টিকনালী",
        enzymes: "৩. উৎসেচক ও pH",
        villi: "৪. ভিলাই, পিত্ত ও দন্তক্ষয়",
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
        diaphragm: "মধ্যচ্ছদা",
        bileArrow: "পিত্তরস",
        pancDuct: "অগ্ন্যাশয় নালী",
        appendix: "অ্যাপেনডিক্স",
        rectum: "মলাশয়",
        stageBadges: {
          mouth: "১. মুখ: চর্বণ + লালা",
          mouthCarbs: "১. মুখ: অ্যামাইলেজ শ্বেতসার ভাঙছে!",
          oesophagus: "২. গ্রাসনালী: পেরিস্ট্যালসিস তরঙ্গ",
          stomach: "৩. পাকস্থলী: HCl + পেপসিন বিক্রিয়া",
          stomachNoBreak: "৩. পাকস্থলী: অ্যাসিডিক মন্থন (ভাঙন নেই)",
          smallInt: "৪. ক্ষুদ্রান্ত্র: সম্পূর্ণ ভাঙন",
          largeInt: "৫. বৃহদন্ত্র: জল শোষণ → মল গঠন",
        },
        legCarbs: "শর্করা → গ্লুকোজ",
        legProt: "প্রোটিন → অ্যামিনো অ্যাসিড",
        legFats: "ফ্যাট → ফ্যাটি অ্যাসিড + গ্লিসারল",
        enzPhases: {
          enter: "১. সাবস্ট্রেট সক্রিয় স্থানে প্রবেশ...",
          react: "২. উৎসেচক–সাবস্ট্রেট বন্ধন (বিক্রিয়া বিরতি)",
          release: "৩. বন্ধন ভাঙল → সরল অণু মুক্ত হলো",
          reset: "পরবর্তী চক্রের জন্য প্রস্তুত",
        },
        enzSites: [
          {
            top: "মুখগহ্বর (লালাগ্রন্থি) • pH 6.8",
            sub: "জটিল শ্বেতসার",
            cat: "লালা অ্যামাইলেজ",
            prod: "সরল শর্করা",
            hud: "শ্বেতসার লালা অ্যামাইলেজে যুক্ত হয়ে, বিক্রিয়ায় থেমে, সরল শর্করায় ভাঙে!",
          },
          {
            top: "পাকস্থলী (গ্যাস্ট্রিক গ্রন্থি) • pH 1.8",
            sub: "জটিল প্রোটিন",
            cat: "HCl + পেপসিন",
            prod: "পেপটাইড",
            hud: "HCl পেপসিন সক্রিয় করে • পেপসিন প্রোটিনকে ধরে বিক্রিয়া করে পেপটাইডে ভাঙে!",
          },
          {
            top: "ক্ষুদ্রান্ত্র • pH 8.0 (ক্ষারীয়)",
            sub: "জটিল অণু (তিনটিই)",
            cat: "ট্রিপসিন · লাইপেজ · আন্ত্রিক",
            prod: "গ্লুকোজ · অ্যামিনো · ফ্যাটি অ্যাসিড",
            hud: "সম্পূর্ণ পরিপাক: প্রতিটি জটিল অণু সরল শোষণযোগ্য অণুতে পরিণত হয়!",
          },
        ],
        villiLumen: "আন্ত্রিক গহ্বর (পাচিত পুষ্টি উপাদান)",
        villiCellWall: "এক-কোষ প্রাচীর",
        villiArteriole: "রক্তধমনিকা",
        villiVenule: "রক্তশিরিকা",
        villiCapMesh: "রক্তজালিকা",
        villiLac: "ল্যাকটিয়াল",
        villiGluArrow: "গ্লুকোজ → রক্তে",
        villiAaArrow: "অ্যামিনো অ্যাসিড → রক্তে",
        villiFatArrow: "ফ্যাটি অ্যাসিড + গ্লিসারল ↓ ল্যাকটিয়ালে",
        villiVein: "হেপাটিক পোর্টাল শিরা (রক্তস্রোত)",
        villiLymph: "লসিকা নালী",
        villiGluAa: "গ্লুকোজ ও অ্যামিনো অ্যাসিড → রক্তজালিকায় প্রবেশ → রক্তস্রোত",
        villiFat: "ফ্যাটি অ্যাসিড ও গ্লিসারল → কেন্দ্রীয় ল্যাকটিয়াল → লসিকা নালী",
        bileStage1: "১. বড় ফ্যাট",
        bileStage2: "২. ইমালসিফিকেশন",
        bileStage3: "৩. লাইপেজ ক্রিয়া",
        bileSalts: "পিত্ত লবণ",
        lipaseEnz: "লাইপেজ",
        bileProd: "ফ্যাটি অ্যাসিড + গ্লিসারল",
        bileHud: "পিত্তরসে কোনো উৎসেচক নেই — এটি বড় ফ্যাট ভেঙে লাইপেজের কাজের পৃষ্ঠতল বাড়ায়!",
      },
      guide: {
        eyebrow: "ধাপ ১ • অধ্যায় গাইড",
        heading: "মানব পরিপাক কীভাবে কাজ করে (হলোজোয়িক পুষ্টির ৫টি ধাপ)",
        intro:
          "মানুষের পুষ্টি হলোজোয়িক প্রকৃতির: আমরা জটিল কঠিন খাদ্য গ্রহণ করি, উৎসেচক (Enzymes) নামক জৈব-অনুঘটকের সাহায্যে তাকে সরল দ্রবণীয় অণুতে ভাঙি, রক্তে শোষণ করি এবং অপাচ্য অংশ দেহ থেকে বের করে দিই।",
        cards: [
          {
            tag: "ধাপ ১ • খাদ্যগ্রহণ (Ingestion)",
            title: "মুখগহ্বরে চর্বণ ও লালা মেশানো",
            body: "দাঁত খাবার ভেঙে ছোট করে আর জিহ্বা লালারস (লালা অ্যামাইলেজ) মিশিয়ে নরম খাদ্যমণ্ডে পরিণত করে।",
          },
          {
            tag: "ধাপ ২ • পরিপাক (Digestion)",
            title: "জটিল → সরল অণু",
            body: "প্রায় ৯ মিটার দীর্ঘ পৌষ্টিকনালীতে উৎসেচক শর্করা → গ্লুকোজ, প্রোটিন → অ্যামিনো অ্যাসিড এবং ফ্যাট → ফ্যাটি অ্যাসিড + গ্লিসারলে ভাঙে।",
          },
          {
            tag: "ধাপ ৩ • শোষণ (Absorption)",
            title: "ভিলাই → রক্তজালিকা ও লসিকা",
            body: "ক্ষুদ্রান্ত্রের লক্ষ লক্ষ ভিলাই পাচিত খাদ্যরস রক্তজালিকা ও ল্যাকটিয়ালে শোষণ করে; বৃহদন্ত্র বাড়তি জল শুষে নেয়।",
          },
          {
            tag: "ধাপ ৪ ও ৫ • আত্তীকরণ ও বহিষ্করণ",
            title: "শক্তি উৎপাদন ও বর্জ্য ত্যাগ",
            body: "রক্ত পুষ্টি উপাদান কোষে পৌঁছে দেয় (আত্তীকরণ)। অপাচ্য অংশ মল রূপে পায়ু স্ফিঙ্কটারের নিয়ন্ত্রণে বেরিয়ে যায় (বহিষ্করণ)।",
          },
        ],
      },
      canalSec: {
        eyebrow: "ধাপ ২ • মানব পৌষ্টিকনালী (NCERT চিত্র 5.6)",
        heading: "একটি খাবারের সম্পূর্ণ যাত্রা — পেরিস্ট্যালসিস, উৎসেচক, ভাঙন ও বহিষ্করণ",
        subtitle:
          "ধাপে ধাপে দেখুন একটি খাবার কীভাবে মুখ → পেরিস্ট্যালসিস → পাকস্থলীর উৎসেচক → ক্ষুদ্রান্ত্রে ভাঙন → বৃহদন্ত্রে মল গঠন পেরোয়",
        nutFilterTitle: "যাত্রাপথে নির্দিষ্ট পুষ্টি উপাদানে ফোকাস করুন",
        nutLabels: {
          all: "সবকটি",
          carbs: "শর্করা",
          proteins: "প্রোটিন",
          fats: "ফ্যাট",
        },
        nutPills: {
          all: "ট্র্যাকিং: সব পুষ্টি উপাদান",
          carbs: "শর্করা: মুখেই (অ্যামাইলেজ) শুরু → ক্ষুদ্রান্ত্রে সম্পূর্ণ",
          proteins: "প্রোটিন: পাকস্থলীতে (অ্যাসিডিক) শুরু → ক্ষুদ্রান্ত্রে সম্পূর্ণ",
          fats: "ফ্যাট: ক্ষুদ্রান্ত্রে পিত্তে ইমালসিফিকেশন ও লাইপেজে পরিপাক",
        },
        phBarTitle: "লাইভ অঙ্গ pH স্পেকট্রাম",
        phAcid: "1 • অ্যাসিডিক",
        phNeut: "7 • প্রশম",
        phAlk: "14 • ক্ষারীয়",
        metrics: {
          ph: "স্থানীয় pH",
          medium: "মাধ্যম",
          enzyme: "প্রধান ক্ষরণ",
          product: "পরিপাক করে",
        },
        readerHeading: "NCERT অঙ্গ-ভিত্তিক স্পষ্ট বিবরণ",
        readerHint: "নির্বাচিত অঙ্গটি সবার ওপরে রয়েছে। প্রতিটি অঙ্গ আলাদাভাবে নিচে পড়ুন:",
        organs: {
          mouth: {
            name: "মুখগহ্বর ও লালাগ্রন্থি",
            en: "Mouth & Salivary Glands",
            role: "পরিপাক এখান থেকেই শুরু!",
            ph: "6.8",
            medium: "প্রশম",
            enzyme: "লালা অ্যামাইলেজ",
            digests: "শ্বেতসার → শর্করা",
            summary:
              "দাঁত খাবার ভেঙে ছোট কণায় পরিণত করে। লালাগ্রন্থি থেকে নিঃসৃত লালা অ্যামাইলেজ জটিল শ্বেতসারকে (Starch) সরল শর্করায় রূপান্তরিত করে।",
            keyFact: "NCERT পরীক্ষা 5.3: লালা মেশালে শ্বেতসার শর্করায় বদলে যায় বলে আয়োডিন পরীক্ষায় নীল-কালো রঙ হয় না।",
          },
          oesophagus: {
            name: "গ্রাসনালী (Oesophagus)",
            en: "Oesophagus",
            role: "মুখ → পাকস্থলী",
            ph: "7.0",
            medium: "প্রশম",
            enzyme: "নেই (মিউকাস)",
            digests: "শুধু পরিবহন",
            summary:
              "পেশীবহুল নালী যা ছন্দময় পেশী সংকোচন বা পেরিস্ট্যালসিসের (Peristalsis) মাধ্যমে খাদ্যমণ্ডকে মসৃণভাবে পাকস্থলীতে নামিয়ে আনে।",
            keyFact: "পেরিস্ট্যালসিস পুরো পৌষ্টিকনালী জুড়েই ঘটে।",
          },
          stomach: {
            name: "পাকস্থলী (Stomach)",
            en: "Stomach",
            role: "অ্যাসিডিক প্রোটিন পরিপাক",
            ph: "1.8",
            medium: "অ্যাসিডিক",
            enzyme: "HCl + পেপসিন + মিউকাস",
            digests: "প্রোটিন",
            summary:
              "গ্যাস্ট্রিক গ্রন্থি ৩টি পদার্থ ক্ষরণ করে: HCl অ্যাসিডিক মাধ্যম তৈরি করে পেপসিন সক্রিয় করে ও জীবাণু মারে; পেপসিন প্রোটিন ভাঙে; মিউকাস পাকস্থলীর ভেতরের প্রাচীরকে অ্যাসিড থেকে রক্ষা করে।",
            keyFact: "পাকস্থলী থেকে ক্ষুদ্রান্ত্রে খাবার অল্প অল্প করে ছাড়া হয় পাইলোরিক স্ফিঙ্কটার পেশীর নিয়ন্ত্রণে।",
          },
          liver: {
            name: "যকৃত ও পিত্তথলি",
            en: "Liver & Gallbladder",
            role: "ক্ষারীয় মাধ্যম + ইমালসিফিকেশন",
            ph: "8.0",
            medium: "ক্ষারীয়",
            enzyme: "পিত্তরস (উৎসেচকহীন)",
            digests: "ফ্যাট ইমালসিফিকেশন",
            summary:
              "যকৃত পিত্তরস তৈরি করে (পিত্তথলিতে জমা থাকে)। এটি পাকস্থলীর অ্যাসিডিক খাবারকে ক্ষারীয় করে এবং বড় ফ্যাট কণা ভেঙে ছোট ফোঁটায় পরিণত করে (Emulsification)।",
            keyFact: "পরীক্ষার গুরুত্বপূর্ণ তথ্য: পিত্তরসে কোনো উৎসেচক থাকে না, তবু ফ্যাট পরিপাকের জন্য এটি অপরিহার্য!",
          },
          pancreas: {
            name: "অগ্ন্যাশয় (Pancreas)",
            en: "Pancreas",
            role: "ট্রিপসিন ও লাইপেজ সরবরাহকারী",
            ph: "8.0",
            medium: "ক্ষারীয়",
            enzyme: "ট্রিপসিন + লাইপেজ",
            digests: "প্রোটিন ও ফ্যাট",
            summary:
              "অগ্ন্যাশয় রসে থাকে ট্রিপসিন (প্রোটিন পরিপাক) এবং লাইপেজ (ইমালসিফাইড ফ্যাট পরিপাক), যা ক্ষারীয় মাধ্যমে কাজ করে।",
            keyFact: "পিত্তরস মাধ্যম ক্ষারীয় করার পরেই অগ্ন্যাশয়ের উৎসেচকগুলো কাজ করতে পারে।",
          },
          smallIntestine: {
            name: "ক্ষুদ্রান্ত্র (Small Intestine)",
            en: "Small Intestine",
            role: "সম্পূর্ণ পরিপাকের স্থান (~৬.৫ মি.)",
            ph: "8.0",
            medium: "ক্ষারীয়",
            enzyme: "আন্ত্রিক রস",
            digests: "সব পুষ্টি উপাদান",
            summary:
              "পৌষ্টিকনালীর দীর্ঘতম কুণ্ডলীকৃত অংশ, যেখানে শর্করা → গ্লুকোজ, প্রোটিন → অ্যামিনো অ্যাসিড এবং ফ্যাট → ফ্যাটি অ্যাসিড + গ্লিসারলে সম্পূর্ণ পাচিত হয়ে ভিলাই দ্বারা শোষিত হয়।",
            keyFact: "তৃণভোজী প্রাণীর (গরু) সেলুলোজ হজম করতে ক্ষুদ্রান্ত্র লম্বা হয়, আর মাংসাশী প্রাণীর (বাঘ) ক্ষুদ্রান্ত্র ছোট হয়।",
          },
          largeIntestine: {
            name: "বৃহদন্ত্র, মলাশয় ও পায়ু",
            en: "Large Intestine & Anus",
            role: "জল শোষণ ও বহিষ্করণ",
            ph: "7.2",
            medium: "প্রশম",
            enzyme: "নেই",
            digests: "জল শোষণ",
            summary:
              "অপাচ্য খাদ্য থেকে বাড়তি জল বৃহদন্ত্রের প্রাচীর শুষে নেয় এবং অবশিষ্ট অংশ মল রূপে জমাট বেঁধে পায়ু স্ফিঙ্কটারের নিয়ন্ত্রণে দেহ থেকে বেরিয়ে যায়।",
            keyFact: "একে বহিষ্করণ (Egestion) বলে।",
          },
        },
      },
      enzSec: {
        eyebrow: "ধাপ ৩ • রাসায়নিক পরিপাক ও উৎসেচক",
        heading: "জৈব-অনুঘটক উৎসেচক — বন্ধন, বিক্রিয়া বিরতি ও মুক্তি",
        subtitle: "দেখুন প্রতিটি উৎসেচক সাবস্ট্রেটকে ধরে কিছুক্ষণ বিক্রিয়া করে কীভাবে সরল অণু মুক্ত করে",
        siteTitle: "পরিপাকের স্থান ও pH মাধ্যম বেছে নিন",
        sites: [
          {
            btn: "১. মুখ (অ্যামাইলেজ)",
            pill: "মুখ • pH 6.8",
            role: "মুখগহ্বর • লালাগ্রন্থি",
            title: "১. মুখগহ্বর — লালা অ্যামাইলেজ দ্বারা শ্বেতসার পরিপাক",
            summary: "লালা অ্যামাইলেজ প্রায় প্রশম মাধ্যমে (~6.8) জটিল শ্বেতসারকে মিষ্টি সরল শর্করায় (মল্টোজ) ভাঙে।",
            fact: "তাই রুটি বা ভাত বেশিক্ষণ চিবোলে হালকা মিষ্টি লাগে!",
          },
          {
            btn: "২. পাকস্থলী (HCl + পেপসিন)",
            pill: "পাকস্থলী • pH 1.8",
            role: "গ্যাস্ট্রিক গ্রন্থি • তীব্র অ্যাসিডিক",
            title: "২. পাকস্থলী — অ্যাসিডিক মাধ্যমে পেপসিন দ্বারা প্রোটিন পরিপাক",
            summary: "HCl অ্যাসিডিক মাধ্যম তৈরি করে পেপসিন সক্রিয় করে ও জীবাণু ধ্বংস করে, আর মিউকাস পাকস্থলীর প্রাচীরকে অ্যাসিড থেকে বাঁচায়।",
            fact: "HCl ছাড়া পেপসিন নিষ্ক্রিয় থাকে এবং প্রোটিন ভাঙতে পারে না।",
          },
          {
            btn: "৩. ক্ষুদ্রান্ত্র (সম্পূর্ণ)",
            pill: "ক্ষুদ্রান্ত্র • pH 8.0",
            role: "ডিওডেনাম ও ইলিয়াম • ক্ষারীয় মাধ্যম",
            title: "৩. ক্ষুদ্রান্ত্র — শর্করা, প্রোটিন ও ফ্যাটের সম্পূর্ণ পরিপাক",
            summary: "পিত্তরস খাবারকে ক্ষারীয় করে তোলে যাতে ট্রিপসিন, লাইপেজ ও আন্ত্রিক রস সব খাদ্যকে গ্লুকোজ, অ্যামিনো অ্যাসিড ও ফ্যাটি অ্যাসিড + গ্লিসারলে রূপান্তরিত করে।",
            fact: "NCERT মূল লাইন: ক্ষুদ্রান্ত্রই হলো শর্করা, প্রোটিন ও ফ্যাটের সম্পূর্ণ পরিপাকের স্থান।",
          },
        ],
        notes: [
          {
            title: "১. pH কেন অ্যাসিডিক (1.8) থেকে ক্ষারীয় (8.0) হয়?",
            html: `<p>• <strong>পাকস্থলী (pH ~1.8):</strong> <strong>পেপসিন</strong> শুধু অ্যাসিডিক মাধ্যমেই কাজ করে।<br/>
            • <strong>ক্ষুদ্রান্ত্র (pH ~8.0):</strong> <strong>ট্রিপসিন</strong> ও <strong>লাইপেজের</strong> কাজের জন্য <strong>পিত্তরস</strong> ক্ষারীয় মাধ্যম তৈরি করে।</p>`,
          },
          {
            title: "২. NCERT তুলনা: তৃণভোজী বনাম মাংসাশী ক্ষুদ্রান্ত্র",
            html: `<div class="detail-fact" style="margin-top:4px"><strong>তৃণভোজী (গরু, হরিণ):</strong> উদ্ভিদের শক্ত <strong>সেলুলোজ</strong> হজম করতে <strong>লম্বা</strong> ক্ষুদ্রান্ত্র লাগে।<br/><strong>মাংসাশী (বাঘ, সিংহ):</strong> মাংস সহজে হজম হয় বলে <strong>ছোট</strong> ক্ষুদ্রান্ত্র থাকে।</div>`,
          },
          {
            title: "৩. চূড়ান্ত শোষণযোগ্য অন্তিম উপাদান",
            html: `<p>• <strong>শর্করা</strong> ──► <strong>গ্লুকোজ</strong><br/>• <strong>প্রোটিন</strong> ──► <strong>অ্যামিনো অ্যাসিড</strong><br/>• <strong>ফ্যাট</strong> ──► <strong>ফ্যাটি অ্যাসিড + গ্লিসারল</strong></p>`,
          },
        ],
      },
      villiSec: {
        eyebrow: "ধাপ ৪ • অণুবীক্ষণিক শোষণ ও পিত্তের ক্রিয়া",
        heading: "আন্ত্রিক ভিলাই রক্তজালিকা ও পিত্তের ইমালসিফিকেশন",
        subtitle: "আলাদা পূর্ণ-প্রস্থের ল্যাব — ভিলাইয়ের রক্তজালিকায় পুষ্টি শোষণ, এবং তার নিচে পিত্তের ইমালসিফিকেশন ও দন্তক্ষয় দেখুন",
        villiBoxTitle: "ল্যাব A • আন্ত্রিক ভিলাই (VILLI) ও রক্তজালিকা",
        bileBoxTitle: "ল্যাব B • পিত্তনালী, ফ্যাট ইমালসিফিকেশন ও লাইপেজ",
        triggerBileBtn: "তাজা পিত্ত ছাড়ুন (ইমালসিফিকেশন দ্রুত করুন)",
        villiDetail: {
          tag: "NCERT মূল গঠন • ভিলাই ও রক্তজালিকা",
          title: "পাচিত খাদ্য কীভাবে রক্তে প্রবেশ করে",
          summary:
            "ক্ষুদ্রান্ত্রের ভেতরের প্রাচীরে আঙুলের মতো লক্ষ লক্ষ ভিলাই (Villi) থাকে। প্রতিটি ভিলাইয়ের ভেতরে রক্তধমনিকা থেকে রক্ত মসৃণ বাঁকানো রক্তজালিকা (Capillary Mesh) হয়ে রক্তশিরিকা পথে হেপাটিক পোর্টাল শিরায় মেশে। গ্লুকোজ ও অ্যামিনো অ্যাসিড পাতলা প্রাচীর ভেদ করে সরাসরি রক্তজালিকায় ঢোকে, আর ফ্যাটি অ্যাসিড ও গ্লিসারল কেন্দ্রীয় ল্যাকটিয়ালে প্রবেশ করে।",
          fact: "শোষিত পুষ্টি রক্তের মাধ্যমে প্রতিটি কোষে শক্তি উৎপাদন ও নতুন কলা গঠনের জন্য পৌঁছায়।",
        },
        cariesBox: {
          tag: "NCERT 'আরও জানো' • দন্তক্ষয় (Dental Caries)",
          title: "দন্তক্ষয় ও ডেন্টাল প্লাক",
          summary:
            "মুখে লেগে থাকা শর্করা জাতীয় খাবারের ওপর ব্যাকটেরিয়া ক্রিয়া করে অ্যাসিড তৈরি করে, যা দাঁতের শক্ত এনামেল ও ডেন্টিন ক্ষয় করে। ব্যাকটেরিয়া ও খাদ্যকণা মিলে দাঁতে ডেন্টাল প্লাক (Plaque) তৈরি করে, ফলে লালা অ্যাসিডকে প্রশমিত করতে পারে না।",
          fact: "প্রতিরোধ: খাওয়ার পর নিয়মিত দাঁত মাজলে প্লাক দূর হয় এবং দাঁত সুস্থ থাকে।",
        },
      },
      vaultSec: {
        eyebrow: "ধাপ ৫ • NCERT পরীক্ষার ভাণ্ডার",
        heading: "সম্পূর্ণ উৎসেচক তালিকা, NCERT প্রশ্নোত্তর ও কুইজ",
        subtitle: "দ্রুত রিভিশনের জন্য প্রতিটি গ্রন্থি, উৎসেচক, অন্তিম উপাদান ও বোর্ড পরীক্ষার প্রশ্ন আলাদাভাবে",
        compHeading: "NCERT পাচক গ্রন্থি, উৎসেচক ও অন্তিম উপাদান",
        compHeaders: ["অঙ্গ / গ্রন্থি", "ক্ষরণ ও মাধ্যম", "উৎসেচক / উপাদান", "কাজ (সাবস্ট্রেট → উপাদান)"],
        compRows: [
          ["মুখ (লালাগ্রন্থি)", "লালারস (pH ~6.8)", "লালা অ্যামাইলেজ", "শ্বেতসার (Starch) → সরল শর্করা"],
          ["পাকস্থলী (গ্যাস্ট্রিক গ্রন্থি)", "পাচকরস (অ্যাসিডিক, pH ~1.8)", "HCl · পেপসিন · মিউকাস", "HCl পেপসিন সক্রিয় করে ও জীবাণু মারে; পেপসিন: প্রোটিন → পেপটাইড; মিউকাস সুরক্ষা"],
          ["যকৃত ও পিত্তথলি", "পিত্তরস (ক্ষারীয়, pH ~8.0)", "পিত্ত লবণ (উৎসেচক নেই)", "অ্যাসিড প্রশমন + বড় ফ্যাট কণার ইমালসিফিকেশন"],
          ["অগ্ন্যাশয়", "অগ্ন্যাশয় রস (ক্ষারীয়)", "ট্রিপসিন · লাইপেজ", "ট্রিপসিন: প্রোটিন পরিপাক; লাইপেজ: ইমালসিফাইড ফ্যাট → ফ্যাটি অ্যাসিড + গ্লিসারল"],
          ["ক্ষুদ্রান্ত্র", "আন্ত্রিক রস (ক্ষারীয়)", "আন্ত্রিক উৎসেচক", "চূড়ান্ত রূপান্তর: শর্করা → গ্লুকোজ · প্রোটিন → অ্যামিনো অ্যাসিড · ফ্যাট → ফ্যাটি অ্যাসিড + গ্লিসারল"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. আমাদের পাকস্থলীতে অ্যাসিডের (HCl) ভূমিকা কী? (NCERT)",
            a: "(১) এটি অ্যাসিডিক মাধ্যম তৈরি করে যা প্রোটিন-পাচক উৎসেচক পেপসিনকে সক্রিয় করে। (২) খাবারের সাথে ঢোকা ক্ষতিকর জীবাণু ধ্বংস করে।",
          },
          {
            q: "২. পাচক উৎসেচকের কাজ কী? (NCERT)",
            a: "পাচক উৎসেচক জৈব-অনুঘটক হিসেবে জটিল অদ্রবণীয় খাদ্য (শর্করা, প্রোটিন, ফ্যাট) ভেঙে সরল দ্রবণীয় অণুতে (গ্লুকোজ, অ্যামিনো অ্যাসিড, ফ্যাটি অ্যাসিড) পরিণত করে যাতে রক্তে শোষিত হতে পারে।",
          },
          {
            q: "৩. পাচিত খাদ্য শোষণের জন্য ক্ষুদ্রান্ত্র কীভাবে গঠিত? (NCERT)",
            a: "ক্ষুদ্রান্ত্রের ভেতরের প্রাচীরে আঙুলের মতো লক্ষ লক্ষ ভিলাই (Villi) থাকে যা শোষণের পৃষ্ঠতল বহুগুণ বাড়ায় এবং ঘন রক্তজালিকা ও ল্যাকটিয়াল যুক্ত থাকে।",
          },
          {
            q: "৪. মানবদেহে ফ্যাট কীভাবে ও কোথায় পাচিত হয়? (NCERT অনুশীলনী)",
            a: "ক্ষুদ্রান্ত্রে। প্রথমে যকৃতের পিত্তরস মাধ্যম ক্ষারীয় করে ও বড় ফ্যাট কণাকে ছোট ফোঁটায় ভাঙে (ইমালসিফিকেশন)। এরপর অগ্ন্যাশয়ের লাইপেজ ও আন্ত্রিক রস ফ্যাটকে ফ্যাটি অ্যাসিড ও গ্লিসারলে পরিণত করে।",
          },
          {
            q: "৫. খাদ্য পরিপাকে লালারসের ভূমিকা কী? (NCERT অনুশীলনী)",
            a: "লালা খাবারকে নরম ও পিচ্ছিল করে এবং এতে থাকা লালা অ্যামাইলেজ মুখেই শ্বেতসারকে সরল শর্করায় ভাঙতে শুরু করে।",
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
              q: "মানব লালার কোন উৎসেচক মুখগহ্বরেই শ্বেতসারের (Starch) পরিপাক শুরু করে?",
              options: ["পেপসিন", "ট্রিপসিন", "লালা অ্যামাইলেজ", "লাইপেজ"],
              answer: 2,
              explain: "লালা অ্যামাইলেজ মুখগহ্বরেই শ্বেতসারকে সরল শর্করায় রূপান্তরিত করে।",
            },
            {
              q: "কোন ক্ষরণ পাকস্থলীর ভেতরের প্রাচীরকে HCl অ্যাসিডের ক্ষতি থেকে রক্ষা করে?",
              options: ["পিত্তরস", "মিউকাস (Mucus)", "লাইপেজ", "ইনসুলিন"],
              answer: 1,
              explain: "মিউকাস পাকস্থলীর ভেতরে সুরক্ষা স্তর তৈরি করে।",
            },
            {
              q: "যকৃত থেকে নিঃসৃত পিত্তরস সম্পর্কে কোন তথ্যটি সঠিক?",
              options: [
                "এতে পেপসিন থাকে",
                "এতে কোনো উৎসেচক নেই, কিন্তু এটি মাধ্যম ক্ষারীয় করে ও ফ্যাট ইমালসিফাই করে",
                "এটি তীব্র অ্যাসিডিক",
                "এটি পাকস্থলীতে তৈরি হয়",
              ],
              answer: 1,
              explain: "পিত্ত লবণ অ্যাসিড প্রশমিত করে এবং বড় ফ্যাট কণাকে ছোট ফোঁটায় ভাঙে।",
            },
            {
              q: "শর্করা, প্রোটিন ও ফ্যাটের সম্পূর্ণ পরিপাক কোথায় ঘটে?",
              options: ["পাকস্থলী", "গ্রাসনালী", "ক্ষুদ্রান্ত্র (Small Intestine)", "বৃহদন্ত্র"],
              answer: 2,
              explain: "ক্ষুদ্রান্ত্র সম্পূর্ণ পরিপাক ও শোষণের প্রধান স্থান।",
            },
            {
              q: "তৃণভোজী প্রাণীর (গরু) ক্ষুদ্রান্ত্র মাংসাশী প্রাণীর (বাঘ) চেয়ে লম্বা হয় কেন?",
              options: ["জল জমানোর জন্য", "উদ্ভিদের সেলুলোজ হজম করতে বেশি সময় লাগে", "পাকস্থলী নেই বলে", "ফ্যাট দ্রুত ভাঙতে"],
              answer: 1,
              explain: "সেলুলোজ জটিল শর্করা হওয়ায় হজম করতে লম্বা ক্ষুদ্রান্ত্র প্রয়োজন।",
            },
            {
              q: "প্রোটিন ও ফ্যাটের পরিপাকের অন্তিম উপাদান যথাক্রমে কী?",
              options: ["গ্লুকোজ ও শ্বেতসার", "অ্যামিনো অ্যাসিড এবং (ফ্যাটি অ্যাসিড + গ্লিসারল)", "পেপসিন ও পিত্ত", "ইউরিয়া ও জল"],
              answer: 1,
              explain: "প্রোটিন → অ্যামিনো অ্যাসিড এবং ফ্যাট → ফ্যাটি অ্যাসিড + গ্লিসারল।",
            },
            {
              q: "ক্ষুদ্রান্ত্রের ভেতরের প্রাচীরে শোষণের পৃষ্ঠতল বাড়ানো আঙুলের মতো গঠন কোনটি?",
              options: ["অ্যালভিওলাই", "নেফ্রন", "ভিলাই (Villi)", "নিউরন"],
              answer: 2,
              explain: "ভিলাই শোষণের পৃষ্ঠতল বহুগুণ বাড়িয়ে দেয়।",
            },
            {
              q: "NCERT অনুযায়ী দন্তক্ষয়ের (Dental Caries) প্রধান কারণ কী?",
              options: ["বেশি লালা", "ডেন্টাল প্লাকে ব্যাকটেরিয়া দ্বারা শর্করা থেকে তৈরি অ্যাসিড", "ঠান্ডা জল", "খাবার চিবানো"],
              answer: 1,
              explain: "ব্যাকটেরিয়া শর্করা থেকে অ্যাসিড তৈরি করে দাঁতের এনামেল ক্ষয় করে।",
            },
          ],
        },
      },
    },
  };

  // Well-spaced Hotspot Pins on the 440x480 Alimentary Canal Stage
  const CANAL_PINS = [
    { id: "mouth", x: 40.0, y: 12.5, tone: "electric" },
    { id: "oesophagus", x: 54.0, y: 25.0, tone: "venous" },
    { id: "liver", x: 24.0, y: 39.5, tone: "arterial" },
    { id: "stomach", x: 75.0, y: 41.5, tone: "arterial" },
    { id: "pancreas", x: 76.0, y: 55.5, tone: "electric" },
    { id: "smallIntestine", x: 50.0, y: 70.0, tone: "electric" },
    { id: "largeIntestine", x: 21.0, y: 69.0, tone: "venous" },
  ];

  const ui = {
    selectedOrgan: "stomach",
    canalPaused: false,
    canalSlow: false,
    showPins: true,
    nutrient: "all", // "all" | "carbs" | "proteins" | "fats"

    enzPaused: false,
    enzSite: 0,

    villiPaused: false,
    bilePaused: false,
    bileBoost: 0,

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getDD() {
    const lang = BL.getState().lang;
    return DIG_DICT[lang] || DIG_DICT.en;
  }

  // =========================================================
  // MATH & DRAWING HELPERS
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

  function buildCubicLUT(segments, stepsPerSeg) {
    const pts = [];
    const n = stepsPerSeg || 22;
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
    const pA = lut.pts[lo];
    const pB = lut.pts[hi];
    return [
      pA[0] + (pB[0] - pA[0]) * frac,
      pA[1] + (pB[1] - pA[1]) * frac,
      Math.atan2(pB[1] - pA[1], pB[0] - pA[0]),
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
    ctx.lineWidth = 2;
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
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.94)" : "rgba(8,16,30,0.90)";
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

  // =========================================================
  // RENDER ALL 5 STRUCTURED NCERT SECTIONS
  // =========================================================
  function renderGuide() {
    const dd = getDD();
    const el = document.getElementById("guide-cards");
    if (!el) return;
    el.innerHTML = "";
    dd.guide.cards.forEach((c) => {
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

  function renderCanalPins() {
    const layer = document.getElementById("canal-pins-layer");
    if (!layer) return;
    const dd = getDD();
    layer.classList.toggle("hidden", !ui.showPins);
    layer.innerHTML = "";

    CANAL_PINS.forEach((pin) => {
      const data = dd.canalSec.organs[pin.id];
      if (!data) return;
      const isSel = ui.selectedOrgan === pin.id;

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
        ui.selectedOrgan = pin.id;
        syncDigUI();
      });

      layer.appendChild(btn);
    });
  }

  function renderOrgansReader() {
    const el = document.getElementById("dig-organs-reader");
    if (!el) return;
    const dd = getDD();
    const map = dd.canalSec.organs;
    const sel = ui.selectedOrgan;

    el.innerHTML = `
      <h3 class="detail-title" style="margin-top:0">${dd.canalSec.readerHeading}</h3>
      <p class="heart-subtitle">${dd.canalSec.readerHint}</p>
    `;

    const pillsWrap = document.createElement("div");
    pillsWrap.className = "part-pills";
    Object.keys(map).forEach((id) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `part-pill${sel === id ? " active" : ""}`;
      btn.textContent = map[id].name;
      btn.addEventListener("click", () => {
        ui.selectedOrgan = id;
        syncDigUI();
      });
      pillsWrap.appendChild(btn);
    });
    el.appendChild(pillsWrap);

    const cur = map[sel] || map.stomach;
    const focusBox = document.createElement("div");
    focusBox.className = "detail-box";
    focusBox.style.marginBottom = "16px";
    focusBox.innerHTML = `
      <span class="detail-type">${cur.role} • pH ${cur.ph}</span>
      <h4 class="detail-title">${BL.term(cur)}</h4>
      <p class="detail-summary">${cur.summary}</p>
      <div class="detail-fact">💡 ${cur.keyFact}</div>
    `;
    el.appendChild(focusBox);

    Object.keys(map).forEach((id) => {
      if (id === sel) return;
      const item = map[id];
      const sec = document.createElement("div");
      sec.className = "chapter-sec";
      sec.innerHTML = `
        <h3>${BL.term(item)} <span class="micro-label" style="margin-left:6px;color:var(--accent)">• pH ${item.ph}</span></h3>
        <p style="margin-top:5px;font-size:13.5px;line-height:1.65">${item.summary}</p>
      `;
      el.appendChild(sec);
    });
  }

  function renderEnzymesSection() {
    const dd = getDD();
    const site = dd.enzSec.sites[ui.enzSite] || dd.enzSec.sites[0];

    const pill = document.getElementById("enz-site-pill");
    if (pill) pill.textContent = site.pill;

    dd.enzSec.sites.forEach((s, idx) => {
      const b = document.getElementById(`btn-esite-${idx}`);
      if (b) {
        b.textContent = s.btn;
        b.classList.toggle("active", idx === ui.enzSite);
      }
    });

    const activeCard = document.getElementById("enz-active-card");
    if (activeCard) {
      activeCard.innerHTML = `
        <span class="detail-type">${site.role}</span>
        <h3 class="detail-title">${site.title}</h3>
        <p class="detail-summary">${site.summary}</p>
        <div class="detail-fact">📌 ${site.fact}</div>
      `;
    }

    const notesEl = document.getElementById("enz-notes-body");
    if (notesEl) {
      notesEl.innerHTML = "";
      dd.enzSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        notesEl.appendChild(div);
      });
    }
  }

  function renderVilliBileSection() {
    const dd = getDD();
    const vBox = document.getElementById("villi-detail-box");
    if (vBox) {
      const vd = dd.villiSec.villiDetail;
      vBox.innerHTML = `
        <span class="detail-type">${vd.tag}</span>
        <h3 class="detail-title">${vd.title}</h3>
        <p class="detail-summary">${vd.summary}</p>
        <div class="detail-fact">💡 ${vd.fact}</div>
      `;
    }

    const cBox = document.getElementById("dental-caries-box");
    if (cBox) {
      const cd = dd.villiSec.cariesBox;
      cBox.innerHTML = `
        <span class="detail-type">${cd.tag}</span>
        <h3 class="detail-title">${cd.title}</h3>
        <p class="detail-summary">${cd.summary}</p>
        <div class="detail-fact">🪥 ${cd.fact}</div>
      `;
    }
  }

  function renderVaultSection() {
    const dd = getDD();

    const tblWrap = document.getElementById("enzyme-master-table");
    if (tblWrap) {
      const h = dd.vaultSec.compHeaders;
      const rowsHtml = dd.vaultSec.compRows
        .map(
          (r) =>
            `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`
        )
        .join("");
      tblWrap.innerHTML = `
        <table class="ncert-table">
          <thead><tr><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th><th>${h[3]}</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
    }

    const qaList = document.getElementById("ncert-qa-list");
    if (qaList) {
      qaList.innerHTML = "";
      dd.vaultSec.qas.forEach((item, idx) => {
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

    const qBoxEl = document.getElementById("dig-quiz-box");
    if (!qBoxEl) return;
    const quizObj = dd.vaultSec.quiz;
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
        <button id="btn-dig-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-dig-quiz-restart");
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
        <button id="btn-dig-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-dig-quiz-next");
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
    const dd = getDD();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? dd.toggles.fsExit : dd.toggles.fsEnter;
    });
  }

  function syncDigUI() {
    const dd = getDD();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("dig-chapter-badge", dd.chapterBadge);
    setText("dig-title", dd.title);
    setText("dig-subtitle", dd.subtitle);

    setText("jmp-guide", dd.jump.guide);
    setText("jmp-canal", dd.jump.canal);
    setText("jmp-enzymes", dd.jump.enzymes);
    setText("jmp-villi", dd.jump.villi);
    setText("jmp-vault", dd.jump.vault);

    setText("guide-eyebrow", dd.guide.eyebrow);
    setText("guide-heading", dd.guide.heading);
    setText("guide-intro", dd.guide.intro);

    setText("canal-eyebrow", dd.canalSec.eyebrow);
    setText("canal-heading", dd.canalSec.heading);
    setText("canal-subtitle", dd.canalSec.subtitle);
    setText("lbl-canal-pins", dd.toggles.pins);
    setText("lbl-nut-filter-title", dd.canalSec.nutFilterTitle);
    setText("nut-filter-pill", dd.canalSec.nutPills[ui.nutrient]);

    ["all", "carbs", "proteins", "fats"].forEach((k) => {
      setText(`lbl-nut-${k}`, dd.canalSec.nutLabels[k]);
      const btn = document.getElementById(`btn-nut-${k}`);
      if (btn) btn.classList.toggle("active", ui.nutrient === k);
    });

    const spdBtn = document.getElementById("btn-canal-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.canalSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.canalSlow));
    }
    setText("lbl-canal-speed", ui.canalSlow ? dd.toggles.slowOn : dd.toggles.slowOff);

    const curOrg = dd.canalSec.organs[ui.selectedOrgan] || dd.canalSec.organs.stomach;
    setText("lbl-ph-bar-title", dd.canalSec.phBarTitle);
    setText("lbl-ph-acid", dd.canalSec.phAcid);
    setText("lbl-ph-neut", dd.canalSec.phNeut);
    setText("lbl-ph-alk", dd.canalSec.phAlk);
    setText("ph-live-pill", `${curOrg.name} • pH ${curOrg.ph} (${curOrg.medium})`);

    const phPtr = document.getElementById("ph-pointer");
    if (phPtr) {
      const phNum = Math.max(1, Math.min(14, parseFloat(curOrg.ph) || 7));
      const pct = ((phNum - 1) / 13) * 100;
      phPtr.style.left = `${pct}%`;
    }

    setText("lbl-m-ph", dd.canalSec.metrics.ph);
    setText("lbl-m-medium", dd.canalSec.metrics.medium);
    setText("lbl-m-enzyme", dd.canalSec.metrics.enzyme);
    setText("lbl-m-product", dd.canalSec.metrics.product);
    setText("metric-ph", curOrg.ph);
    setText("metric-medium", curOrg.medium);
    setText("metric-enzyme", curOrg.enzyme);
    setText("metric-product", curOrg.digests);

    setText("enz-eyebrow", dd.enzSec.eyebrow);
    setText("enz-heading", dd.enzSec.heading);
    setText("enz-subtitle", dd.enzSec.subtitle);
    setText("lbl-enz-site-title", dd.enzSec.siteTitle);

    setText("villi-eyebrow", dd.villiSec.eyebrow);
    setText("villi-heading", dd.villiSec.heading);
    setText("villi-subtitle", dd.villiSec.subtitle);
    setText("lbl-villi-box-title", dd.villiSec.villiBoxTitle);
    setText("lbl-bile-box-title", dd.villiSec.bileBoxTitle);
    setText("lbl-trigger-bile", dd.villiSec.triggerBileBtn);

    setText("vault-eyebrow", dd.vaultSec.eyebrow);
    setText("vault-heading", dd.vaultSec.heading);
    setText("vault-subtitle", dd.vaultSec.subtitle);
    setText("comp-heading", dd.vaultSec.compHeading);
    setText("qa-heading", dd.vaultSec.qaHeading);

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${dd.toggles.play}</span>`
          : `⏸ <span>${dd.toggles.pause}</span>`;
      }
    };
    syncPause("btn-canal-pause", ui.canalPaused);
    syncPause("btn-enz-pause", ui.enzPaused);
    syncPause("btn-villi-pause", ui.villiPaused);
    syncPause("btn-bile-pause", ui.bilePaused);

    const pinsBtn = document.getElementById("btn-canal-pins");
    if (pinsBtn) {
      pinsBtn.classList.toggle("active-accent", ui.showPins);
      pinsBtn.setAttribute("aria-pressed", String(ui.showPins));
    }

    syncFullscreenLabels();
    renderGuide();
    renderCanalPins();
    renderOrgansReader();
    renderEnzymesSection();
    renderVilliBileSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: REFINED TEXTBOOK ALIMENTARY CANAL (FIG 5.6)
  //   - Seamless Oral Cavity + Pharynx -> Oesophagus + Lobulated Salivary Glands
  //   - Nutrient-Accurate Digestion: Carbs split in Mouth! Proteins in Stomach! Fats in Duodenum!
  //   - Coral-Rose Stomach (never turns yellow) + Lobulated Lavender-Peach Pancreas & Violet Duct
  // =========================================================
  function startCanalCanvas() {
    const canvas = document.getElementById("canal-canvas");
    const box = document.getElementById("canal-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 440;
    const LOG_H = 480;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(290, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const CANAL_SEGS = [
      [[182, 56], [202, 56], [218, 58], [220, 76]],   // 0: Oral Cavity -> Pharynx
      [[220, 76], [220, 108], [220, 146], [220, 174]], // 1: Oesophagus
      [[220, 174], [234, 184], [278, 190], [280, 214]], // 2: Stomach upper
      [[280, 214], [282, 238], [244, 244], [220, 240]], // 3: Stomach lower -> Pylorus
      [[220, 240], [198, 240], [192, 260], [204, 276]], // 4: C-shaped Duodenum
      [[204, 276], [232, 280], [268, 282], [254, 298]], // 5: Small Intestine coil 1
      [[254, 298], [234, 308], [176, 304], [178, 322]], // 6: Small Intestine coil 2
      [[178, 322], [182, 338], [264, 332], [258, 350]], // 7: Small Intestine coil 3
      [[258, 350], [250, 364], [194, 362], [174, 368]], // 8: Small Intestine -> Caecum
      [[174, 368], [142, 370], [140, 334], [142, 282]], // 9: Ascending Colon
      [[142, 282], [144, 262], [296, 262], [298, 284]], // 10: Transverse Colon
      [[298, 284], [300, 334], [298, 372], [262, 376]], // 11: Descending -> Sigmoid Colon
      [[262, 376], [226, 378], [220, 392], [220, 412]], // 12: Rectum -> Anus
    ];
    const FULL_CANAL_LUT = buildCubicLUT(CANAL_SEGS, 20);

    const BILE_DUCT_SEG = [[[172, 212], [188, 224], [194, 240], [198, 254]]];
    const PANC_DUCT_SEG = [[[282, 262], [250, 260], [224, 258], [202, 258]]];
    const BILE_LUT = buildCubicLUT(BILE_DUCT_SEG, 16);
    const PANC_LUT = buildCubicLUT(PANC_DUCT_SEG, 16);

    let lastTime = performance.now();
    let elapsed = 0;

    function drawLobulatedSalivaryGland(ctx, cx, cy, scale, isLight) {
      const col = isLight ? "rgba(56,189,248,0.42)" : "rgba(125,211,252,0.34)";
      const stroke = "#38bdf8";
      const lobes = [
        [-4, -3, 3.8], [2, -4, 3.6], [5, 1, 3.4], [0, 4, 3.6], [-4, 3, 3.3],
      ];
      lobes.forEach(([lx, ly, r]) => {
        drawDot(ctx, cx + lx * scale, cy + ly * scale, r * scale, col, stroke, 0.9);
      });
    }

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.canalPaused) {
        elapsed += dt * (ui.canalSlow ? 0.45 : 1.0);
      }

      const isLight = BL.getState().theme === "light";
      const cv = getDD().canvas;
      const sel = ui.selectedOrgan;
      const nut = ui.nutrient;

      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const pink = "#f472b6";
      const violet = "#c084fc";
      const textCol = isLight ? "#162235" : "#e6effa";

      // 18-second sequential single-meal journey
      const cycle = (elapsed / 18) % 1;
      let mealT = 0;
      let stageKey = "mouth";
      let inOesophagus = false;
      let inStomachChurn = false;
      let stomachChurnPhase = 0;

      if (cycle < 0.09) {
        // 1. Mouth (longer when Carbs selected so Salivary Amylase action is clearly visible!)
        mealT = (cycle / 0.09) * 0.035;
        stageKey = "mouth";
      } else if (cycle < 0.22) {
        mealT = 0.035 + ((cycle - 0.09) / 0.13) * 0.115;
        stageKey = "oesophagus";
        inOesophagus = true;
      } else if (cycle < 0.38) {
        stomachChurnPhase = (cycle - 0.22) / 0.16;
        mealT = 0.15 + stomachChurnPhase * 0.13;
        stageKey = "stomach";
        inStomachChurn = true;
      } else if (cycle < 0.70) {
        mealT = 0.28 + ((cycle - 0.38) / 0.32) * 0.38;
        stageKey = "smallInt";
      } else {
        mealT = 0.66 + ((cycle - 0.70) / 0.30) * 0.34;
        stageKey = "largeInt";
      }

      const [mx, my, mAng] = sampleLUT(FULL_CANAL_LUT, mealT);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Mobile-safe Top-Left Stage Banner Pill (never clips left, never overlaps Smartboard btn)
      let badgeTxt = cv.stageBadges[stageKey];
      if (stageKey === "mouth" && nut === "carbs") badgeTxt = cv.stageBadges.mouthCarbs;
      if (stageKey === "stomach" && (nut === "carbs" || nut === "fats")) badgeTxt = cv.stageBadges.stomachNoBreak;
      drawPillTag(ctx, 178, 19, badgeTxt, gold, isLight, 7.8);

      // 1. SEAMLESS ANATOMICAL ORAL CAVITY + PHARYNX -> OESOPHAGUS (Zero boxy rectangle or seam!)
      ctx.fillStyle = sel === "mouth" ? "rgba(224,99,125,0.34)" : "rgba(224,99,125,0.24)";
      ctx.strokeStyle = sel === "mouth" ? gold : rose;
      ctx.lineWidth = sel === "mouth" ? 2.6 : 1.9;
      ctx.beginPath();
      // Upper lip & arched hard/soft palate curving smoothly into posterior pharynx wall
      ctx.moveTo(166, 48);
      ctx.bezierCurveTo(176, 36, 212, 36, 226, 48);
      ctx.quadraticCurveTo(232, 58, 227, 76);
      // Connects cleanly into Oesophagus top right (226.5, 76)
      ctx.lineTo(213.5, 76);
      // Floor of mouth & lower lip
      ctx.quadraticCurveTo(212, 68, 200, 68);
      ctx.bezierCurveTo(182, 70, 172, 66, 166, 62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle Teeth Row (Upper & Lower)
      ctx.fillStyle = isLight ? "rgba(255,255,255,0.9)" : "rgba(241,245,249,0.8)";
      ctx.fillRect(172, 46, 11, 3.2);
      ctx.fillRect(172, 60, 11, 3.2);

      // Curved Muscular Tongue inside oral cavity
      ctx.fillStyle = "rgba(244,114,182,0.52)";
      ctx.beginPath();
      ctx.ellipse(194, 62, 15, 5.2, -0.06, 0, Math.PI * 2);
      ctx.fill();

      // Lobulated Salivary Glands (Parotid & Submandibular) + Thin Salivary Ducts into Mouth!
      drawLobulatedSalivaryGland(ctx, 240, 44, 0.95, isLight);
      drawLobulatedSalivaryGland(ctx, 198, 78, 0.78, isLight);

      ctx.strokeStyle = cyan;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(234, 46);
      ctx.quadraticCurveTo(220, 48, 208, 52);
      ctx.moveTo(198, 74);
      ctx.lineTo(196, 66);
      ctx.stroke();

      // Approved Salivary Duct Arrow (glows when Carbs active or food in mouth)
      if (stageKey === "mouth" || nut === "carbs") {
        drawArrow(ctx, 226, 47, 209, 52, cyan, 4.4);
      }

      // 2. OESOPHAGUS WITH REAL DYNAMIC PERISTALSIS WALL WAVE (Seamless from y=75..174)
      ctx.fillStyle = sel === "oesophagus" ? "rgba(224,99,125,0.44)" : "rgba(224,99,125,0.34)";
      ctx.strokeStyle = sel === "oesophagus" ? gold : rose;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let y = 75; y <= 174; y += 3) {
        let halfW = 6.5;
        if (inOesophagus) {
          const distToBolus = y - my;
          const bulge = Math.exp(-(distToBolus * distToBolus) / 90) * 4.5;
          const squeeze = Math.exp(-((distToBolus + 14) * (distToBolus + 14)) / 65) * 3.8;
          halfW = 6.5 + bulge - squeeze;
        }
        if (y === 75) ctx.moveTo(220 - halfW, y);
        else ctx.lineTo(220 - halfW, y);
      }
      for (let y = 174; y >= 75; y -= 3) {
        let halfW = 6.5;
        if (inOesophagus) {
          const distToBolus = y - my;
          const bulge = Math.exp(-(distToBolus * distToBolus) / 90) * 4.5;
          const squeeze = Math.exp(-((distToBolus + 14) * (distToBolus + 14)) / 65) * 3.8;
          halfW = 6.5 + bulge - squeeze;
        }
        ctx.lineTo(220 + halfW, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Approved Peristalsis Arrow alongside Oesophagus
      const arrowY = inOesophagus ? Math.max(88, Math.min(156, my)) : 120;
      drawArrow(ctx, 238, arrowY - 12, 238, arrowY + 10, gold, 5);

      // 3. DIAPHRAGM ARCH
      ctx.strokeStyle = isLight ? "rgba(71,85,105,0.35)" : "rgba(148,163,184,0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(118, 172);
      ctx.quadraticCurveTo(220, 146, 322, 172);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4. HAUSTRA-SEGMENTED LARGE INTESTINE (COLON) + APPENDIX + RECTUM
      const colonSegs = CANAL_SEGS.slice(9, 13);
      ctx.strokeStyle = sel === "largeIntestine" ? gold : isLight ? "rgba(100,116,139,0.52)" : "rgba(148,163,184,0.44)";
      ctx.lineWidth = 22;
      strokeCubicChain(ctx, colonSegs);

      ctx.strokeStyle = isLight ? "rgba(255,255,255,0.58)" : "rgba(10,18,32,0.55)";
      ctx.lineWidth = 11;
      strokeCubicChain(ctx, colonSegs);

      ctx.strokeStyle = isLight ? "rgba(71,85,105,0.35)" : "rgba(226,232,240,0.22)";
      ctx.lineWidth = 1.3;
      for (let y = 286; y <= 354; y += 16) {
        ctx.beginPath();
        ctx.moveTo(132, y);
        ctx.lineTo(152, y);
        ctx.moveTo(288, y);
        ctx.lineTo(308, y);
        ctx.stroke();
      }
      for (let x = 166; x <= 274; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 256);
        ctx.lineTo(x, 274);
        ctx.stroke();
      }

      ctx.strokeStyle = sel === "largeIntestine" ? gold : "rgba(148,163,184,0.7)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(148, 372);
      ctx.quadraticCurveTo(136, 392, 152, 398);
      ctx.stroke();

      // 5. COILED SMALL INTESTINE
      const smallSegs = CANAL_SEGS.slice(4, 9);
      ctx.strokeStyle = sel === "smallIntestine" ? gold : isLight ? "rgba(217,119,6,0.54)" : "rgba(251,146,60,0.52)";
      ctx.lineWidth = 14;
      strokeCubicChain(ctx, smallSegs);

      ctx.strokeStyle = isLight ? "rgba(255,250,240,0.62)" : "rgba(18,16,12,0.55)";
      ctx.lineWidth = 7;
      strokeCubicChain(ctx, smallSegs);

      // 6. DETAILED LOBULATED LEAF-SHAPED PANCREAS (Lavender-Peach + Violet Branching Duct — distinct from Stomach!)
      ctx.save();
      ctx.fillStyle = isLight ? "rgba(192,132,252,0.26)" : "rgba(216,180,254,0.28)";
      ctx.strokeStyle = sel === "pancreas" ? gold : violet;
      ctx.lineWidth = sel === "pancreas" ? 2.8 : 1.9;
      ctx.beginPath();
      // Scalloped lobulated leaf contour nestled inside duodenum C-loop
      ctx.moveTo(208, 255);
      ctx.bezierCurveTo(218, 246, 232, 249, 244, 248);
      ctx.bezierCurveTo(258, 247, 274, 250, 294, 258);
      ctx.bezierCurveTo(304, 262, 296, 270, 282, 271);
      ctx.bezierCurveTo(266, 274, 248, 271, 232, 272);
      ctx.bezierCurveTo(218, 273, 206, 266, 208, 255);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Main Branching Pancreatic Duct (Crisp Violet — clearly separated from Green Bile & Coral Stomach!)
      ctx.strokeStyle = violet;
      ctx.lineWidth = 2.8;
      strokeCubicChain(ctx, PANC_DUCT_SEG);

      // Tiny lobule side-branches off main pancreatic duct
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(234, 259);
      ctx.lineTo(240, 252);
      ctx.moveTo(254, 260);
      ctx.lineTo(260, 267);
      ctx.moveTo(270, 261);
      ctx.lineTo(276, 254);
      ctx.stroke();
      ctx.restore();

      // 7. BI-LOBED LIVER + GALLBLADDER + BILE DUCT
      const liverGrad = ctx.createRadialGradient(154, 190, 6, 160, 194, 58);
      liverGrad.addColorStop(0, isLight ? "rgba(180,68,78,0.75)" : "rgba(196,76,94,0.82)");
      liverGrad.addColorStop(1, isLight ? "rgba(128,38,48,0.85)" : "rgba(136,42,60,0.88)");
      ctx.fillStyle = liverGrad;
      ctx.strokeStyle = sel === "liver" ? gold : "#fda4af";
      ctx.lineWidth = sel === "liver" ? 2.8 : 1.8;
      ctx.beginPath();
      ctx.moveTo(122, 212);
      ctx.bezierCurveTo(118, 168, 174, 158, 218, 174);
      ctx.bezierCurveTo(212, 198, 178, 206, 122, 212);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(34,197,94,0.78)";
      ctx.strokeStyle = "#86efac";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(166, 210, 12, 8, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 3.2;
      strokeCubicChain(ctx, BILE_DUCT_SEG);

      // Animated Bile (Green) & Pancreatic Juice (Violet) droplets + Approved Duodenum Junction Arrows
      for (let i = 0; i < 2; i++) {
        const bt = (elapsed * 0.55 + i * 0.5) % 1;
        const [bx, by] = sampleLUT(BILE_LUT, bt);
        drawDot(ctx, bx, by, 2.5, "#86efac");

        const pt = (elapsed * 0.55 + i * 0.5 + 0.25) % 1;
        const [px, py] = sampleLUT(PANC_LUT, pt);
        drawDot(ctx, px, py, 2.5, violet);
      }
      drawArrow(ctx, 184, 232, 196, 250, "#4ade80", 4.6);
      drawArrow(ctx, 224, 258, 204, 258, violet, 4.6);

      // 8. J-SHAPED STOMACH (Always Keeps Fleshy Coral-Rose Color + Outer Glow When Selected!)
      const sScale = inStomachChurn ? 1 + Math.sin(elapsed * 9) * 0.03 : 1 + Math.sin(elapsed * 2.5) * 0.01;
      ctx.save();
      ctx.translate(256, 210);
      ctx.scale(sScale, sScale);
      ctx.translate(-256, -210);

      if (sel === "stomach") {
        ctx.strokeStyle = "rgba(251,191,36,0.45)";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(222, 174);
        ctx.bezierCurveTo(266, 160, 304, 192, 290, 228);
        ctx.bezierCurveTo(278, 250, 234, 248, 216, 236);
        ctx.quadraticCurveTo(240, 222, 222, 174);
        ctx.closePath();
        ctx.stroke();
      }

      ctx.fillStyle = isLight ? "rgba(224,99,125,0.36)" : "rgba(224,99,125,0.38)";
      ctx.strokeStyle = rose;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(222, 174);
      ctx.bezierCurveTo(266, 160, 304, 192, 290, 228);
      ctx.bezierCurveTo(278, 250, 234, 248, 216, 236);
      ctx.quadraticCurveTo(240, 222, 222, 174);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner Protective Mucus Lining cleanly tucked inside Stomach (never overlaps Pancreas!)
      ctx.strokeStyle = mint;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(228, 179);
      ctx.bezierCurveTo(260, 168, 292, 194, 282, 223);
      ctx.bezierCurveTo(273, 241, 240, 240, 225, 231);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 9. NUTRIENT-SPECIFIC SINGLE-MEAL TRANSFORMATION!
      const mealCol = nut === "carbs" ? cyan : nut === "proteins" ? pink : nut === "fats" ? gold : "#fb923c";

      if (stageKey === "mouth") {
        if (nut === "carbs") {
          // CARBOHYDRATES: Digestion starts RIGHT IN THE MOUTH via Salivary Amylase!
          const mProg = cycle / 0.09;
          // Saliva amylase droplets falling onto starch
          drawDot(ctx, mx + 8 - mProg * 8, my - 6 + mProg * 6, 2.3, "#7dd3fc");
          if (mProg < 0.45) {
            // Intact starch chain entering
            drawDot(ctx, mx - 4, my, 3.6, cyan, "#ffffff", 0.7);
            drawDot(ctx, mx + 4, my, 3.6, cyan, "#ffffff", 0.7);
          } else {
            // Splitting right inside mouth into smaller Maltose pieces!
            drawDot(ctx, mx - 5, my - 2, 2.8, cyan, "#ffffff", 0.6);
            drawDot(ctx, mx + 1, my + 2.5, 2.8, cyan, "#ffffff", 0.6);
            drawDot(ctx, mx + 6, my - 1.5, 2.8, cyan, "#ffffff", 0.6);
          }
        } else {
          // Proteins, Fats & All: Mechanical chewing only (stays intact bolus)
          drawDot(ctx, mx, my, 5.8, mealCol, "#ffffff", 1.1);
        }
      } else if (stageKey === "oesophagus") {
        if (nut === "carbs") {
          // Already partially broken maltose pieces sliding down via peristalsis
          drawDot(ctx, mx - 2.5, my - 2, 2.8, cyan, "#ffffff", 0.6);
          drawDot(ctx, mx + 2.5, my + 2, 2.8, cyan, "#ffffff", 0.6);
        } else {
          drawDot(ctx, mx, my, 6.0, mealCol, "#ffffff", 1.1);
        }
      } else if (stageKey === "stomach") {
        const jx = Math.sin(elapsed * 12) * 3;
        const jy = Math.cos(elapsed * 10) * 2.5;
        // Color shifts toward acidic chyme when proteins/all react with HCl & Pepsin!
        const chymeCol =
          nut === "proteins"
            ? "#ec4899"
            : nut === "all"
            ? "#f97316"
            : mealCol;

        if (nut === "proteins" || nut === "all") {
          // Active gastric enzyme particles converging from stomach walls onto food
          const enzymeOrigins = [
            [248, 178], [280, 194], [282, 222], [254, 236], [234, 200],
          ];
          enzymeOrigins.forEach(([ex, ey], idx) => {
            const et = (stomachChurnPhase * 2.5 + idx * 0.2) % 1;
            drawDot(ctx, ex + (mx + jx - ex) * et, ey + (my + jy - ey) * et, 2.6, idx % 2 === 0 ? pink : "#f87171", "#ffffff", 0.5);
          });
          if (stomachChurnPhase > 0.55) {
            // Partially broken peptides/chyme
            drawDot(ctx, mx + jx - 3, my + jy - 1.5, 3.6, chymeCol, "#ffffff", 0.7);
            drawDot(ctx, mx + jx + 3.5, my + jy + 1.5, 3.6, chymeCol, "#ffffff", 0.7);
          } else {
            drawDot(ctx, mx + jx, my + jy, 6.5, chymeCol, "#ffffff", 1.1);
          }
        } else if (nut === "carbs") {
          // Carbs: No new breakdown in acidic stomach
          drawDot(ctx, mx + jx - 2.5, my + jy, 2.8, cyan, "#ffffff", 0.6);
          drawDot(ctx, mx + jx + 2.5, my + jy + 1.5, 2.8, cyan, "#ffffff", 0.6);
        } else {
          // Fats: Still large intact globule in stomach
          drawDot(ctx, mx + jx, my + jy, 6.4, gold, "#713f12", 1);
        }
      } else if (stageKey === "smallInt") {
        // Complete breakdown into many tiny absorbable nutrient particles along the coils!
        const offsets = [-0.032, -0.022, -0.012, -0.004, 0.004, 0.012, 0.022, 0.032];
        const cols = nut === "all" ? [cyan, pink, gold, cyan, pink, gold, cyan, pink] : Array(8).fill(mealCol);
        offsets.forEach((off, idx) => {
          const ptT = Math.max(0.28, Math.min(0.66, mealT + off));
          const [px, py] = sampleLUT(FULL_CANAL_LUT, ptT);
          const jitterY = Math.sin(idx * 2.3 + elapsed * 4) * 2.2;
          drawDot(ctx, px, py + jitterY, 2.7, cols[idx], "#ffffff", 0.5);
        });
      } else {
        // Large Intestine: Water absorbs outward & residue condenses into an elongated realistic brown stool bolus!
        const colonProg = Math.max(0, Math.min(1, (mealT - 0.66) / 0.34));
        const len = 8 + colonProg * 16;
        const thick = 4.6 + colonProg * 1.4;

        if (colonProg < 0.65) {
          const wt = (elapsed * 1.4) % 1;
          drawDot(ctx, mx - Math.sin(mAng) * (10 + wt * 10), my + Math.cos(mAng) * (10 + wt * 10), 2.3, cyan);
        }

        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(mAng);
        ctx.fillStyle = colonProg < 0.3 ? "#b45309" : "#78350f";
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(-len / 2, -thick / 2, len, thick, thick / 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Clean Subtle Diagram Callouts
      ctx.font = "700 8px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
      ctx.textAlign = "right";
      ctx.fillText(cv.diaphragm, 114, 174);
      ctx.fillStyle = "#4ade80";
      ctx.fillText(cv.bileArrow, 176, 236);
      ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
      ctx.fillText(cv.appendix, 132, 398);
      ctx.textAlign = "left";
      ctx.fillText(cv.rectum, 236, 404);

      // True Color-Coded Legend Bar (Bottom)
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 426, 420, 44, 10);
      ctx.fill();
      ctx.stroke();

      const leg = [
        { col: cyan, txt: cv.legCarbs, x: 22, y: 443 },
        { col: pink, txt: cv.legProt, x: 224, y: 443 },
        { col: gold, txt: cv.legFats, x: 22, y: 460 },
      ];
      ctx.font = "700 8.8px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "left";
      leg.forEach((item) => {
        drawDot(ctx, item.x, item.y - 3, 4, item.col);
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
  // CANVAS 2: ENZYME LOCK-AND-KEY FIXATION LAB (WITH PAUSE!)
  // =========================================================
  function startEnzCanvas() {
    const canvas = document.getElementById("enz-canvas");
    const box = document.getElementById("enz-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 460;
    const LOG_H = 310;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(190, r.height);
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
      if (!ui.enzPaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const cv = getDD().canvas;
      const siteInfo = cv.enzSites[ui.enzSite] || cv.enzSites[0];
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const pink = "#f472b6";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const textCol = isLight ? "#162235" : "#e6effa";
      const mainCol = ui.enzSite === 0 ? cyan : ui.enzSite === 1 ? pink : mint;

      const cyc = (elapsed / 6.5) % 1;
      let phaseLabel = cv.enzPhases.enter;
      let reacting = false;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      drawPillTag(ctx, 184, 24, siteInfo.top, mainCol, isLight, 8.2);

      const enzCx = 230;
      const enzCy = 148;
      if (cyc >= 0.28 && cyc < 0.60) {
        reacting = true;
        phaseLabel = cv.enzPhases.react;
        const glowR = 40 + Math.sin(elapsed * 14) * 5;
        const rg = ctx.createRadialGradient(enzCx, enzCy, 10, enzCx, enzCy, glowR);
        rg.addColorStop(0, "rgba(251,191,36,0.42)");
        rg.addColorStop(1, "rgba(251,191,36,0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(enzCx, enzCy, glowR, 0, Math.PI * 2);
        ctx.fill();
      } else if (cyc >= 0.60 && cyc < 0.88) {
        phaseLabel = cv.enzPhases.release;
      } else if (cyc >= 0.88) {
        phaseLabel = cv.enzPhases.reset;
      }

      ctx.fillStyle = reacting ? "rgba(251,191,36,0.34)" : "rgba(251,191,36,0.20)";
      ctx.strokeStyle = gold;
      ctx.lineWidth = reacting ? 3 : 2.2;
      ctx.beginPath();
      ctx.arc(enzCx, enzCy, 30, 0.22 * Math.PI, 1.78 * Math.PI);
      ctx.lineTo(enzCx - 4, enzCy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const monCols = ui.enzSite === 2 ? [cyan, pink, gold, mint] : [mainCol, mainCol, mainCol, mainCol];
      if (cyc < 0.28) {
        const p = cyc / 0.28;
        const startX = 42 + p * 158;
        ctx.strokeStyle = mainCol;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(startX, enzCy);
        ctx.lineTo(startX + 54, enzCy);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
          drawDot(ctx, startX + i * 18, enzCy, 7.5, mainCol, "#ffffff", 1.2);
        }
      } else if (cyc < 0.60) {
        const vib = Math.sin(elapsed * 26) * 1.2;
        const startX = 200;
        ctx.strokeStyle = gold;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(startX, enzCy + vib);
        ctx.lineTo(startX + 54, enzCy - vib);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 4; i++) {
          drawDot(ctx, startX + i * 18, enzCy + (i % 2 === 0 ? vib : -vib), 7.8, mainCol, "#ffffff", 1.3);
        }
      } else if (cyc < 0.88) {
        const p = (cyc - 0.60) / 0.28;
        for (let i = 0; i < 4; i++) {
          const mx = 248 + p * 142 + (i % 2) * 20;
          const targetY = 104 + i * 28;
          const my = enzCy + (targetY - enzCy) * Math.min(1, p * 1.4);
          drawDot(ctx, mx, my, 6.8, monCols[i], "#ffffff", 1.1);
        }
      }

      drawPillTag(ctx, 84, 78, siteInfo.sub, mainCol, isLight, 8);
      drawPillTag(ctx, 230, 202, siteInfo.cat, gold, isLight, 8);
      drawPillTag(ctx, 376, 78, siteInfo.prod, mint, isLight, 8);
      drawPillTag(ctx, 230, 56, phaseLabel, reacting ? gold : cyan, isLight, 8);

      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.82)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(14, 254, 432, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.4px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`⚗️ ${siteInfo.hud}`, 230, 279);
      ctx.restore();

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: HERO MAGNIFIED VILLUS LAB
  //   - 1 Crystal-Clear Hero Villus + 2 Subtle Flanking Villi
  //   - Smooth Rounded-Rectangular Capillary Arch (ZERO square path!)
  //   - Fully Connected Arteriole, Venule -> Portal Vein, & Lacteal -> Lymph Duct
  //   - Clear Beginner-Friendly Bifurcated Labels on Every Arrow & Vessel
  // =========================================================
  function startVilliCanvas() {
    const canvas = document.getElementById("villi-canvas");
    const box = document.getElementById("villi-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 540;
    const LOG_H = 380;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(220, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // Smooth Rounded-Rectangular Capillary Arch LUT for Hero Villus (center x=270)
    const HERO_BLOOD_SEGS = [
      [[60, 266], [140, 266], [218, 266], [228, 248]], // Incoming Red Arteriole -> Hero base left
      [[228, 248], [232, 210], [232, 160], [234, 118]], // Left ascending capillary
      [[234, 118], [236, 90], [304, 90], [306, 118]],   // Smooth Rounded-Rectangular Top Arch!
      [[306, 118], [308, 160], [308, 210], [312, 248]], // Right descending venule
      [[312, 248], [322, 266], [400, 266], [492, 266]], // Outgoing Blue Venule -> Hepatic Portal Vein!
    ];
    const HERO_BLOOD_LUT = buildCubicLUT(HERO_BLOOD_SEGS, 24);

    // Glucose absorption path: Lumen Left -> Crosses 1-Cell Wall -> Enters Capillary Mesh -> Exits in Portal Vein!
    const GLU_ABS_LUT = buildCubicLUT([
      [[154, 152], [182, 152], [206, 152], [232, 152]],
      [[232, 152], [256, 144], [284, 144], [308, 154]],
      [[308, 154], [308, 198], [310, 236], [314, 256]],
      [[314, 256], [338, 266], [412, 266], [490, 266]],
    ], 16);

    // Amino Acid absorption path: Lumen Right -> Crosses 1-Cell Wall -> Enters Venule -> Exits in Portal Vein!
    const AA_ABS_LUT = buildCubicLUT([
      [[386, 184], [358, 184], [334, 184], [308, 184]],
      [[308, 184], [308, 216], [310, 244], [316, 258]],
      [[316, 258], [342, 266], [414, 266], [490, 266]],
    ], 16);

    // Fatty Acid + Glycerol path: Lumen Top -> Enters Central Lacteal -> Drains into Lymph Duct!
    const FAT_ABS_LUT = buildCubicLUT([
      [[270, 56], [270, 74], [270, 92], [270, 112]],
      [[270, 112], [270, 168], [270, 224], [270, 282]],
      [[270, 282], [280, 288], [380, 288], [490, 288]],
    ], 16);

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.villiPaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const cv = getDD().canvas;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const pink = "#f472b6";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Top Lumen Banner (left of Smartboard btn)
      drawPillTag(ctx, 184, 20, cv.villiLumen, gold, isLight, 8.2);

      // 1. TWO SUBTLE FLANKING CONTEXT VILLI (Left x=76, Right x=464)
      [76, 464].forEach((fx) => {
        ctx.fillStyle = isLight ? "rgba(251,146,60,0.08)" : "rgba(251,146,60,0.09)";
        ctx.strokeStyle = "rgba(251,146,60,0.34)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(fx - 34, 258);
        ctx.lineTo(fx - 30, 144);
        ctx.bezierCurveTo(fx - 28, 96, fx + 28, 96, fx + 30, 144);
        ctx.lineTo(fx + 34, 258);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // 2. HERO MAGNIFIED VILLUS (Center x=270, spacious & crystal clear!)
      const hx = 270;
      ctx.fillStyle = isLight ? "rgba(251,146,60,0.14)" : "rgba(251,146,60,0.16)";
      ctx.strokeStyle = "#fb923c";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(hx - 68, 258);
      ctx.lineTo(hx - 62, 124);
      ctx.bezierCurveTo(hx - 60, 62, hx + 60, 62, hx + 62, 124);
      ctx.lineTo(hx + 68, 258);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Microvilli Brush Border
      ctx.strokeStyle = "rgba(251,191,36,0.52)";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(hx - 71, 252);
      ctx.lineTo(hx - 65, 122);
      ctx.bezierCurveTo(hx - 63, 56, hx + 63, 56, hx + 65, 122);
      ctx.lineTo(hx + 71, 252);
      ctx.stroke();
      ctx.setLineDash([]);

      // 1-Cell Epithelial Nuclei Dots along Hero Villus Wall
      for (let y = 132; y <= 232; y += 24) {
        drawDot(ctx, hx - 58, y, 2.2, "rgba(251,146,60,0.75)");
        drawDot(ctx, hx + 58, y, 2.2, "rgba(251,146,60,0.75)");
      }

      // 3. CENTRAL LACTEAL CONNECTED DIRECTLY TO BOTTOM LYMPH DUCT!
      ctx.fillStyle = "rgba(86,201,155,0.28)";
      ctx.strokeStyle = mint;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(hx - 9, 108, 18, 180, 9);
      ctx.fill();
      ctx.stroke();

      // Bottom Horizontal Lymph Duct (Connected seamlessly to Lacteal!)
      ctx.strokeStyle = mint;
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(40, 288);
      ctx.lineTo(500, 288);
      ctx.stroke();

      // 4. CONNECTED ARTERIOLE (RED) -> ROUNDED-RECTANGULAR CAPILLARY MESH -> VENULE (BLUE) -> PORTAL VEIN!
      // Arterial half (Left + left half of rounded top arch)
      ctx.strokeStyle = rose;
      ctx.lineWidth = 6;
      strokeCubicChain(ctx, [HERO_BLOOD_SEGS[0], HERO_BLOOD_SEGS[1]]);

      // Rounded top arch gradient (Red -> Blue)
      const archGrad = ctx.createLinearGradient(234, 100, 306, 100);
      archGrad.addColorStop(0, rose);
      archGrad.addColorStop(1, cyan);
      ctx.strokeStyle = archGrad;
      ctx.lineWidth = 5.5;
      strokeCubicChain(ctx, [HERO_BLOOD_SEGS[2]]);

      // Venous half (Right descending + outgoing Portal Vein)
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 6.5;
      strokeCubicChain(ctx, [HERO_BLOOD_SEGS[3], HERO_BLOOD_SEGS[4]]);

      // Organic Curved Interconnecting Capillary Mesh Rungs
      const rungs = [132, 160, 188, 216];
      rungs.forEach((ry, rIdx) => {
        const g = ctx.createLinearGradient(232, ry, 308, ry);
        g.addColorStop(0, rose);
        g.addColorStop(1, cyan);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(232, ry);
        ctx.quadraticCurveTo(hx, ry + (rIdx % 2 === 0 ? -10 : 10), 308, ry);
        ctx.stroke();
      });

      // Smooth Blood Cells flowing strictly along the Rounded-Rectangular Arch LUT!
      for (let b = 0; b < 7; b++) {
        const bt = (elapsed * 0.22 + b / 7) % 1;
        const [bx, by] = sampleLUT(HERO_BLOOD_LUT, bt);
        drawDot(ctx, bx, by, 3.0, bt < 0.48 ? rose : cyan, "#ffffff", 0.6);
      }

      // 5. APPROVED LABELED ARROWS & ABSORBED NUTRIENT FLOW!
      // A) Left: Glucose -> Blood Capillary Mesh
      drawArrow(ctx, 164, 152, 224, 152, cyan, 5.2);
      drawPillTag(ctx, 128, 134, cv.villiGluArrow, cyan, isLight, 7.8);
      for (let i = 0; i < 2; i++) {
        const [gx, gy] = sampleLUT(GLU_ABS_LUT, (elapsed * 0.26 + i * 0.5) % 1);
        drawDot(ctx, gx, gy, 3.8, cyan, "#ffffff", 0.7);
      }

      // B) Right: Amino Acids -> Blood Venule
      drawArrow(ctx, 376, 184, 316, 184, pink, 5.2);
      drawPillTag(ctx, 412, 166, cv.villiAaArrow, pink, isLight, 7.8);
      for (let i = 0; i < 2; i++) {
        const [ax, ay] = sampleLUT(AA_ABS_LUT, (elapsed * 0.26 + i * 0.5 + 0.25) % 1);
        drawDot(ctx, ax, ay, 3.8, pink, "#ffffff", 0.7);
      }

      // C) Top: Fatty Acids + Glycerol -> Central Lacteal
      drawArrow(ctx, hx, 62, hx, 104, gold, 5.4);
      drawPillTag(ctx, hx, 44, cv.villiFatArrow, gold, isLight, 7.8);
      for (let i = 0; i < 2; i++) {
        const [fx, fy] = sampleLUT(FAT_ABS_LUT, (elapsed * 0.24 + i * 0.5) % 1);
        drawDot(ctx, fx, fy, 3.8, gold, "#422006", 0.7);
      }

      // D) Bloodstream Direction Arrow on Hepatic Portal Vein
      drawArrow(ctx, 420, 266, 466, 266, "#ffffff", 4.6);

      // Clear Beginner-Friendly Anatomical Labels
      drawPillTag(ctx, 132, 250, cv.villiArteriole, rose, isLight, 7.6);
      drawPillTag(ctx, 416, 250, cv.villiVein, cyan, isLight, 7.6);
      drawPillTag(ctx, 416, 304, cv.villiLymph, mint, isLight, 7.6);
      drawPillTag(ctx, 146, 206, cv.villiCellWall, "#fb923c", isLight, 7.5);
      drawPillTag(ctx, hx, 232, cv.villiLac, mint, isLight, 7.5);

      // True Color-Coded Legend Bar (Bottom)
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 322, 520, 46, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 8.6px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "left";
      drawDot(ctx, 24, 338, 4, cyan);
      drawDot(ctx, 34, 338, 4, pink);
      ctx.fillStyle = textCol;
      ctx.fillText(cv.villiGluAa, 44, 341);

      drawDot(ctx, 24, 356, 4, gold);
      ctx.fillStyle = textCol;
      ctx.fillText(cv.villiFat, 34, 359);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 4: FULL-WIDTH BILE EMULSIFICATION & LIPASE LAB
  // =========================================================
  function startBileCanvas() {
    const canvas = document.getElementById("bile-canvas");
    const box = document.getElementById("bile-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
    const LOG_H = 330;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(200, r.height);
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
      if (!ui.bilePaused) {
        const mul = 1 + ui.bileBoost * 1.8;
        elapsed += dt * mul;
        ui.bileBoost = Math.max(0, ui.bileBoost - dt * 0.45);
      }

      const isLight = BL.getState().theme === "light";
      const cv = getDD().canvas;
      const gold = "#fbbf24";
      const green = "#4ade80";
      const purple = "#c084fc";
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      drawPillTag(ctx, 80, 44, cv.bileStage1, gold, isLight, 8);
      drawPillTag(ctx, 240, 44, cv.bileStage2, green, isLight, 8);
      drawPillTag(ctx, 400, 44, cv.bileStage3, purple, isLight, 8);

      const globR = 34 + Math.sin(elapsed * 3) * 2.4;
      const gg = ctx.createRadialGradient(74, 144, 6, 80, 152, globR);
      gg.addColorStop(0, "#fef08a");
      gg.addColorStop(1, "#d97706");
      drawDot(ctx, 80, 152, globR, gg, "#fde047", 2);

      drawArrow(ctx, 126, 152, 166, 152, green, 6);
      drawPillTag(ctx, 146, 124, cv.bileSalts, green, isLight, 7.6);

      const dropOffsets = [
        [-22, -22], [20, -24], [-26, 16], [22, 20], [0, 0],
      ];
      const splitWave = (Math.sin(elapsed * 2.8) + 1) / 2;
      dropOffsets.forEach(([ox, oy], idx) => {
        const dx = 240 + ox * (0.85 + splitWave * 0.25);
        const dy = 152 + oy * (0.85 + splitWave * 0.25);
        drawDot(ctx, dx, dy, 10, gold, "#fef08a", 1.2);
        for (let s = 0; s < 3; s++) {
          const ang = elapsed * 2.2 + idx + (s * Math.PI * 2) / 3;
          drawDot(ctx, dx + Math.cos(ang) * 14, dy + Math.sin(ang) * 14, 2.8, green);
        }
      });

      drawArrow(ctx, 308, 152, 346, 152, purple, 6);
      drawPillTag(ctx, 327, 124, cv.lipaseEnz, purple, isLight, 7.6);

      const lipY = 114 + Math.sin(elapsed * 4.5) * 8;
      ctx.fillStyle = "rgba(192,132,252,0.28)";
      ctx.strokeStyle = purple;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(400, lipY, 15, 0.25 * Math.PI, 1.75 * Math.PI);
      ctx.lineTo(400, lipY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const ft = (elapsed * 0.42 + i / 6) % 1;
        const fx = 364 + (i % 3) * 26 + Math.sin(elapsed * 3 + i) * 5;
        const fy = 144 + ft * 76;
        drawDot(ctx, fx, fy, 4, gold, "#ffffff", 0.6);
        drawDot(ctx, fx + 9, fy + 4, 3.4, cyan);
      }

      drawPillTag(ctx, 400, 242, cv.bileProd, cyan, isLight, 7.8);

      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 272, 460, 44, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`🧪 ${cv.bileHud}`, 240, 298);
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
    const bindPause = (id, key) => {
      const b = document.getElementById(id);
      if (b) {
        b.addEventListener("click", () => {
          ui[key] = !ui[key];
          syncDigUI();
        });
      }
    };
    bindPause("btn-canal-pause", "canalPaused");
    bindPause("btn-enz-pause", "enzPaused");
    bindPause("btn-villi-pause", "villiPaused");
    bindPause("btn-bile-pause", "bilePaused");

    const spdBtn = document.getElementById("btn-canal-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.canalSlow = !ui.canalSlow;
        syncDigUI();
      });
    }

    const pinsBtn = document.getElementById("btn-canal-pins");
    if (pinsBtn) {
      pinsBtn.addEventListener("click", () => {
        ui.showPins = !ui.showPins;
        syncDigUI();
      });
    }

    document.querySelectorAll("[data-nut]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.nutrient = b.getAttribute("data-nut") || "all";
        syncDigUI();
      });
    });

    document.querySelectorAll("[data-esite]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.enzSite = Number(b.getAttribute("data-esite")) || 0;
        renderEnzymesSection();
      });
    });

    const bileBtn = document.getElementById("btn-trigger-bile");
    if (bileBtn) {
      bileBtn.addEventListener("click", () => {
        ui.bilePaused = false;
        ui.bileBoost = 1.0;
        syncDigUI();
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
    bindFullscreen("btn-canal-fs", "canal-canvas-box");
    bindFullscreen("btn-enz-fs", "enz-canvas-box");
    bindFullscreen("btn-villi-fs", "villi-canvas-box");
    bindFullscreen("btn-bile-fs", "bile-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncDigUI();
    BL.subscribe(syncDigUI);

    startCanalCanvas();
    startEnzCanvas();
    startVilliCanvas();
    startBileCanvas();
  });
})();
