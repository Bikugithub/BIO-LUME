(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT MUSCULAR SYSTEM DICTIONARY
  // (Class 9–10 Academic Standard • English, Hindi & Bengali)
  // =========================================================
  const MUS_DICT = {
    en: {
      chapterBadge: "Chapter 06 • NCERT Complete",
      title: "Human Muscular System — Guided NCERT Chapter",
      subtitle:
        "Class 9–10 NCERT Muscular Tissue (Fig. 6.11), Coordinated Muscle Pairs, Contractile Proteins, Lactic Acid Fatigue, and Exam Preparation",
      jump: {
        guide: "1. Core Concepts",
        tissues: "2. Muscle Tissues",
        pair: "3. Biceps & Triceps",
        mechanism: "4. Contraction & Fatigue",
        vault: "5. Table, Q&A & Assessment",
      },
      toggles: {
        pause: "Pause",
        play: "Resume",
        slowOn: "1× Normal",
        slowOff: "0.5× Slow",
        fsEnter: "Smartboard",
        fsExit: "Exit Full",
      },
      canvas: {
        striatedTitle: "STRIATED (SKELETAL) MUSCLE • NCERT FIG. 6.11(a)",
        striatedLabels: {
          bands: "Light & Dark Bands",
          nuclei: "Peripheral Nuclei (Many)",
          fiber: "Cylindrical Unbranched Fiber",
        },
        striatedHud: "Long, cylindrical, unbranched, multinucleate fibers • Voluntary movement",

        smoothTitle: "SMOOTH (UNSTRIATED) MUSCLE • NCERT FIG. 6.11(b)",
        smoothLabels: {
          spindle: "Spindle-Shaped Cell",
          nucleus: "Single Central Nucleus",
          noBands: "No Striations (Smooth)",
        },
        smoothHud: "Spindle-shaped, uninucleate cells with tapering ends • Involuntary slow wave",

        cardiacTitle: "CARDIAC (HEART) MUSCLE • NCERT FIG. 6.11(c)",
        cardiacLabels: {
          branch: "Branched Cylindrical Fiber",
          disc: "Intercalated Disc",
          nucleus: "Single Central Nucleus",
          signal: "Rhythmic Signal",
        },
        cardiacHud: "Branched, cylindrical, uninucleate fibers • Tireless involuntary pumping",

        pairLabels: {
          humerus: "Humerus",
          biceps: "Biceps",
          triceps: "Triceps",
          tendon: "Tendon",
          radiusUlna: "Radius & Ulna",
          elbow: "Elbow Joint",
          pull: "Pulls Bone",
          flexion: "Flexion (Biceps Contracts • Triceps Relaxes)",
          extension: "Extension (Triceps Contracts • Biceps Relaxes)",
          neutral: "Balanced Position (Half Bent)",
        },

        mechLabels: {
          zLine: "Z-Line",
          actin: "Actin (Thin Filament)",
          myosin: "Myosin (Thick Filament)",
          slide: "Filaments Slide Inward",
          normalTop: "ADEQUATE OXYGEN • AEROBIC RESPIRATION",
          crampTop: "LACK OF OXYGEN • LACTIC ACID ACCUMULATION",
          lacticTag: "Lactic Acid Crystals (Cramp!)",
          normalHud: "Contractile proteins (Actin & Myosin) slide smoothly using cellular energy (ATP)",
          crampHud: "Glucose → Lactic Acid + Less Energy • Muscle fibers stiffen and cramp!",
        },
      },
      guide: {
        eyebrow: "PART 1 • CORE CONCEPTS",
        heading: "Understanding Muscular Tissue & Movement",
        intro:
          "Muscular tissue consists of elongated cells called muscle fibers. These specialized cells are responsible for every movement in our body—from walking and lifting objects to pumping blood and moving food through the digestive tract.",
        cards: [
          {
            tag: "CONCEPT 1 • CONTRACTILE PROTEINS",
            title: "How Muscles Create Movement",
            body: "Muscle cells contain special proteins called contractile proteins. When triggered by a nerve impulse, these proteins contract and relax to produce movement.",
          },
          {
            tag: "CONCEPT 2 • VOLUNTARY CONTROL",
            title: "Voluntary Muscles (Conscious Control)",
            body: "Muscles present in our limbs move when we want them to and stop when we decide. They are attached to bones and help in body locomotion.",
          },
          {
            tag: "CONCEPT 3 • INVOLUNTARY CONTROL",
            title: "Involuntary Muscles (Automatic Action)",
            body: "Movements like food passing through the alimentary canal, blood vessels contracting, or the heart beating happen automatically without our conscious will.",
          },
          {
            tag: "CONCEPT 4 • TENDONS & PULLING RULE",
            title: "Tendons Connect Muscle to Bone",
            body: "Fibrous connective tissue called a Tendon anchors skeletal muscle to bone. Because a muscle can only pull (contract) and never push, muscles work in opposing pairs.",
          },
        ],
      },
      tissuesSec: {
        eyebrow: "PART 2 • NCERT FIG. 6.11",
        heading: "Three Types of Muscular Tissue — Microscopic Structure & Action",
        subtitle:
          "Select Striated, Smooth, or Cardiac muscle to observe its textbook cellular structure, nucleus arrangement, and rhythmic movement",
        selTitle: "Select Muscular Tissue Type",
        readerHeading: "NCERT Detailed Classification of Muscular Tissue",
        items: {
          striated: {
            btn: "Striated (Skeletal)",
            pill: "Striated • Voluntary",
            card1: {
              tag: "CELLULAR STRUCTURE",
              title: "Cylindrical, Unbranched & Multinucleate",
              summary:
                "Under a microscope, these fibers show alternate light and dark bands (striations). The cells are long, cylindrical, unbranched, and contain many nuclei located near the periphery.",
              fact: "Also known as Skeletal Muscles because they are mostly attached to bones.",
            },
            card2: {
              tag: "LOCATION & FUNCTION",
              title: "Voluntary Body Movement",
              summary:
                "Found in arms, legs, neck, face, and tongue. They contract rapidly under our conscious will to help us walk, write, lift objects, and maintain posture, though they fatigue after prolonged work.",
              fact: "Connected to bones via strong, inelastic white fibrous tissue called Tendons.",
            },
          },
          smooth: {
            btn: "Smooth (Unstriated)",
            pill: "Smooth • Involuntary",
            card1: {
              tag: "CELLULAR STRUCTURE",
              title: "Spindle-Shaped & Uninucleate",
              summary:
                "The cells are long with pointed, tapering ends (spindle-shaped) and contain a single centrally located nucleus. They do not show alternate light and dark bands, hence called Unstriated.",
              fact: "Tightly packed in sheets so organs can squeeze smoothly in slow waves.",
            },
            card2: {
              tag: "LOCATION & FUNCTION",
              title: "Automatic Internal Organ Action",
              summary:
                "Found in the walls of the alimentary canal, blood vessels, iris of the eye, ureters, and bronchi of the lungs. They work slowly and involuntarily without tiring easily.",
              fact: "Peristalsis in the food pipe is driven by involuntary smooth muscle contractions.",
            },
          },
          cardiac: {
            btn: "Cardiac (Heart)",
            pill: "Cardiac • Involuntary",
            card1: {
              tag: "CELLULAR STRUCTURE",
              title: "Branched, Cylindrical & Uninucleate",
              summary:
                "Cardiac muscle cells are cylindrical, branched, and uninucleate (one central nucleus). They show faint striations and are joined end-to-end by specialized Intercalated Discs.",
              fact: "Branching and intercalated discs let electrical impulses spread rapidly across the heart.",
            },
            card2: {
              tag: "LOCATION & FUNCTION",
              title: "Rhythmic Tireless Pumping",
              summary:
                "Found exclusively in the walls of the heart. These involuntary muscles show continuous rhythmic contraction and relaxation throughout life without ever getting fatigued.",
              fact: "Richly supplied with blood and mitochondria to sustain nonstop lifelong beating.",
            },
          },
        },
        notes: [
          {
            title: "1. Striated (Skeletal / Voluntary) Muscle",
            html: `<p>Attached to bones and controlled by our conscious will. Fibers are <strong>long, cylindrical, unbranched, and multinucleate</strong> with distinct alternate light and dark bands (striations). Found in limbs and body wall.</p>`,
          },
          {
            title: "2. Smooth (Unstriated / Involuntary) Muscle",
            html: `<p>Works automatically without conscious control. Cells are <strong>spindle-shaped (pointed ends) and uninucleate</strong> with no striations. Found in the iris of the eye, ureters, bronchi of the lungs, and walls of the alimentary canal and blood vessels.</p>`,
          },
          {
            title: "3. Cardiac Muscle (Heart Wall)",
            html: `<p>Exclusive to the heart. Cells are <strong>cylindrical, branched, and uninucleate</strong> with faint striations. They perform rhythmic contraction and relaxation throughout life without fatigue.</p>`,
          },
        ],
      },
      pairSec: {
        eyebrow: "PART 3 • COORDINATED MOVEMENT",
        heading: "Antagonistic Muscle Pair — Biceps & Triceps in Action",
        subtitle:
          "Observe how muscles work in opposite pairs attached to bones by tendons: one contracts and pulls while the other relaxes",
        controlTitle: "Forearm Movement Control",
        presets: {
          flex: "Bend Arm (Flex)",
          mid: "Half Bent",
          ext: "Straighten (Extend)",
          auto: "Auto Motion",
        },
        states: {
          flex: "Flexion",
          mid: "Half Bent",
          ext: "Extension",
        },
        card1: {
          tag: "KEY PRINCIPLE 1 • PULLING ONLY",
          title: "Why Muscles Always Work in Pairs",
          summary:
            "A skeletal muscle can only generate force by contracting (shortening) to pull a bone—it cannot actively push a bone back. Therefore, at every movable joint, two opposing (antagonistic) muscles work together.",
          fact: "When you bend your elbow (Flexion), the Biceps contracts and bulges while the Triceps relaxes and lengthens.",
        },
        card2: {
          tag: "KEY PRINCIPLE 2 • TENDON & JOINT LEVERAGE",
          title: "Role of Tendons and the Elbow Joint",
          summary:
            "Strong fibrous Tendons anchor the Biceps and Triceps across the hinge-like Elbow Joint to the Radius and Ulna bones. When the Triceps contracts (Extension), it pulls the forearm straight while the Biceps relaxes.",
          fact: "Tendons connect Muscle to Bone, whereas Ligaments connect Bone to Bone.",
        },
      },
      mechSec: {
        eyebrow: "PART 4 • CONTRACTION & RESPIRATION IN MUSCLES",
        heading: "Contractile Proteins & Lactic Acid Muscle Fatigue",
        subtitle:
          "See how Actin and Myosin filaments slide to shorten a muscle fiber — and why lack of oxygen during vigorous exercise causes muscle cramps",
        modeTitle: "Oxygen Availability in Muscle Cells",
        modes: {
          normal: "Normal Activity (Adequate O₂)",
          cramp: "Vigorous Exercise (Lactic Acid Cramp)",
        },
        pills: {
          normal: "Adequate O₂ • Smooth Contraction",
          cramp: "Low O₂ • Lactic Acid Cramp!",
        },
        card1: {
          tag: "MECHANISM • CONTRACTILE PROTEINS",
          title: "How Muscle Fibers Shorten (Sliding Action)",
          summary:
            "Inside every muscle fiber, overlapping thin (Actin) and thick (Myosin) contractile proteins slide inward past each other when stimulated by a nerve impulse. This shortens the distance between Z-lines and makes the whole muscle contract.",
          fact: "NCERT Class 10 (Control & Coordination): Muscle cells change their shape by rearranging special contractile proteins.",
        },
        card2: {
          tag: "NCERT CLASS 10 • LACTIC ACID & CRAMPS",
          title: "Why Vigorous Exercise Causes Muscle Cramps",
          summary:
            "During sudden heavy exercise, muscle cells run short of oxygen. Instead of complete aerobic respiration, pyruvate is converted into Lactic Acid (a 3-carbon molecule) in muscle cells. Sudden build-up of Lactic Acid causes painful muscle cramps.",
          fact: "Glucose (6C) → Pyruvate (3C) → Lactic Acid (3C) + Energy (in lack of oxygen inside human muscle cells).",
        },
      },
      vaultSec: {
        eyebrow: "PART 5 • REVISION & ASSESSMENT",
        heading: "Comparative Overview, Official NCERT Q&A & Chapter Assessment",
        subtitle:
          "Clear tabular comparison of all three muscle tissues, textbook questions, and an 8-question chapter evaluation",
        compHeading: "Comparative Overview of Striated, Smooth, and Cardiac Muscles",
        compHeaders: ["Feature", "Striated (Skeletal)", "Smooth (Unstriated)", "Cardiac (Heart)"],
        compRows: [
          ["Shape of Cells", "Long, cylindrical, unbranched", "Spindle-shaped (tapering ends), unbranched", "Cylindrical and branched"],
          ["Nucleus", "Multinucleate (many, peripheral)", "Uninucleate (single, central)", "Uninucleate (single, central)"],
          ["Striations (Bands)", "Distinct alternate light & dark bands", "Absent (no bands)", "Faint striations + Intercalated discs"],
          ["Control", "Voluntary (conscious will)", "Involuntary (automatic)", "Involuntary (automatic)"],
          ["Fatigue", "Gets fatigued after prolonged work", "Does not fatigue easily", "Never fatigues (works lifelong)"],
          ["Location", "Limbs, neck, face, tongue (bones)", "Alimentary canal, blood vessels, iris, ureters, bronchi", "Walls of the Heart only"],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. Differentiate between striated, unstriated, and cardiac muscles on the basis of their structure and site/location in the body. (NCERT Class 9 Exercise)",
            a: "Striated: Long, cylindrical, unbranched, multinucleate with light/dark bands; found in limbs attached to bones. Unstriated (Smooth): Spindle-shaped with tapering ends, uninucleate, no bands; found in alimentary canal, iris, ureters, and bronchi. Cardiac: Cylindrical, branched, uninucleate with faint bands; found only in heart walls.",
          },
          {
            q: "2. What is the specific function of the cardiac muscle? (NCERT Class 9 Exercise)",
            a: "Cardiac muscles are involuntary muscles found exclusively in the heart wall. Their specific function is to perform continuous, rhythmic contraction and relaxation throughout life to pump blood across the entire body without ever getting fatigued.",
          },
          {
            q: "3. How do muscle cells change their shape to produce movement? (NCERT Class 10 Concept)",
            a: "Muscle cells contain special contractile proteins that change both their shape and arrangement inside the cell in response to nervous electrical impulses. This rearrangement makes the muscle cells shorter, producing contraction and movement.",
          },
          {
            q: "4. Why do athletes sometimes experience painful muscle cramps during vigorous running? (NCERT Class 10 Life Processes)",
            a: "During sudden vigorous exercise, oxygen supply to muscle cells falls short. Muscle cells then break down pyruvate into Lactic Acid (a 3-carbon molecule) in the lack of oxygen. The sudden accumulation of Lactic Acid in muscles causes cramps.",
          },
          {
            q: "5. What is the difference between a Tendon and a Ligament? (NCERT Class 9 Tissues)",
            a: "A Tendon is a fibrous connective tissue with great strength and limited flexibility that connects Muscles to Bones. A Ligament is a very elastic connective tissue with considerable strength that connects Bones to Bones.",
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
              q: "Which muscular tissue consists of long, cylindrical, unbranched, and multinucleate fibers?",
              options: ["Smooth muscle", "Striated (Skeletal) muscle", "Cardiac muscle", "Connective tissue"],
              answer: 1,
              explain: "Striated (skeletal) muscle fibers are long, cylindrical, unbranched, and have multiple peripheral nuclei.",
            },
            {
              q: "Which type of muscle is found in the iris of the eye, ureters, and bronchi of the lungs? (NCERT Class 9)",
              options: ["Striated muscle", "Smooth (Unstriated) muscle", "Cardiac muscle", "Voluntary muscle"],
              answer: 1,
              explain: "NCERT specifically lists the iris of the eye, ureters, and bronchi of the lungs as locations of smooth (unstriated) muscle.",
            },
            {
              q: "Which of the following is a unique structural feature of Cardiac muscle cells?",
              options: [
                "Spindle-shaped with pointed ends",
                "Multinucleate and unbranched",
                "Cylindrical, branched, and uninucleate",
                "Completely voluntary",
              ],
              answer: 2,
              explain: "Cardiac muscle cells are cylindrical, branched, and uninucleate, working tirelessly throughout life.",
            },
            {
              q: "Which connective tissue anchors skeletal muscles to bones?",
              options: ["Ligament", "Cartilage", "Tendon", "Areolar tissue"],
              answer: 2,
              explain: "Tendons connect muscles to bones; ligaments connect bones to bones.",
            },
            {
              q: "When you bend your forearm upward at the elbow (Flexion), what happens to the Biceps and Triceps?",
              options: [
                "Both Biceps and Triceps contract",
                "Biceps contracts while Triceps relaxes",
                "Triceps contracts while Biceps relaxes",
                "Both Biceps and Triceps relax",
              ],
              answer: 1,
              explain: "Biceps and Triceps form an opposing pair: bending the arm requires Biceps contraction and Triceps relaxation.",
            },
            {
              q: "Which special proteins inside muscle cells cause contraction and relaxation?",
              options: ["Digestive enzymes", "Contractile proteins", "Antibodies", "Hemoglobin"],
              answer: 1,
              explain: "Muscle cells contain contractile proteins (Actin & Myosin) that contract and relax to cause movement.",
            },
            {
              q: "Lack of oxygen in human muscle cells during sudden vigorous exercise leads to the formation of:",
              options: ["Ethanol and CO₂", "Lactic Acid (3-carbon molecule)", "Urea", "Starch"],
              answer: 1,
              explain: "In lack of oxygen, pyruvate breaks down into Lactic Acid inside muscle cells, causing muscle cramps.",
            },
            {
              q: "Which of the following muscles NEVER gets fatigued during a normal human lifetime?",
              options: ["Biceps muscle", "Thigh muscle", "Cardiac muscle", "Tongue muscle"],
              answer: 2,
              explain: "Cardiac muscle in the heart contracts and relaxes rhythmically throughout life without fatigue.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 06 • संपूर्ण NCERT",
      title: "मानव पेशी तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "कक्षा 9–10 NCERT पेशीय ऊतक (चित्र 6.11), पेशी युग्मों का समन्वय, संकुचनशील प्रोटीन, लैक्टिक अम्ल थकान एवं परीक्षा तैयारी",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        tissues: "2. पेशीय ऊतक",
        pair: "3. बाइसेप्स व ट्राइसेप्स",
        mechanism: "4. संकुचन व थकान",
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
      canvas: {
        striatedTitle: "रेखित (कंकाल) पेशी • NCERT चित्र 6.11(a)",
        striatedLabels: {
          bands: "हल्की व गहरी धारियाँ",
          nuclei: "अनेक केंद्रक (परिधि पर)",
          fiber: "बेलनाकार, शाखारहित रेशा",
        },
        striatedHud: "लंबी, बेलनाकार, शाखारहित व बहुकेंद्रकीय कोशिकाएँ • ऐच्छिक गति",

        smoothTitle: "चिकनी (अरेखित) पेशी • NCERT चित्र 6.11(b)",
        smoothLabels: {
          spindle: "तर्कु-आकार कोशिका",
          nucleus: "एक केंद्रीय केंद्रक",
          noBands: "धारियाँ अनुपस्थित",
        },
        smoothHud: "नुकीले सिरों वाली तर्कु-आकार, एककेंद्रकीय कोशिकाएँ • अनैच्छिक धीमी गति",

        cardiacTitle: "हृदय (कार्डियक) पेशी • NCERT चित्र 6.11(c)",
        cardiacLabels: {
          branch: "शाखित बेलनाकार रेशा",
          disc: "अंतर्विष्ट डिस्क",
          nucleus: "एक केंद्रीय केंद्रक",
          signal: "लयबद्ध संकेत",
        },
        cardiacHud: "शाखित, बेलनाकार, एककेंद्रकीय कोशिकाएँ • जीवन भर बिना थके लयबद्ध संकुचन",

        pairLabels: {
          humerus: "ह्यूमरस अस्थि",
          biceps: "बाइसेप्स",
          triceps: "ट्राइसेप्स",
          tendon: "कंडरा (Tendon)",
          radiusUlna: "रेडियस व अल्ना",
          elbow: "कोहनी संधि",
          pull: "अस्थि को खींचती है",
          flexion: "हाथ मोड़ना (बाइसेप्स संकुचित • ट्राइसेप्स शिथिल)",
          extension: "हाथ सीधा करना (ट्राइसेप्स संकुचित • बाइसेप्स शिथिल)",
          neutral: "संतुलित स्थिति (अर्ध मुड़ा)",
        },

        mechLabels: {
          zLine: "Z-रेखा",
          actin: "एक्टिन (पतला तंतु)",
          myosin: "मायोसिन (मोटा तंतु)",
          slide: "तंतु भीतर की ओर खिसकते हैं",
          normalTop: "पर्याप्त ऑक्सीजन • वायवीय श्वसन",
          crampTop: "ऑक्सीजन का अभाव • लैक्टिक अम्ल संचय",
          lacticTag: "लैक्टिक अम्ल (ऐंठन / Cramp!)",
          normalHud: "कोशिकीय ऊर्जा (ATP) से संकुचनशील प्रोटीन सुचारु रूप से खिसकते हैं",
          crampHud: "ग्लूकोज़ → लैक्टिक अम्ल + कम ऊर्जा • पेशियों में जकड़न व ऐंठन होती है!",
        },
      },
      guide: {
        eyebrow: "भाग 1 • मूल अवधारणाएँ",
        heading: "पेशीय ऊतक और शरीर की गति को समझना",
        intro:
          "पेशीय ऊतक लंबी कोशिकाओं से बना होता है जिन्हें पेशीय रेशे (Muscle Fibers) कहते हैं। ये हमारे शरीर की प्रत्येक गति—चलने-फिरने से लेकर हृदय के धड़कने और आहारनाल में भोजन के आगे बढ़ने—के लिए उत्तरदायी हैं।",
        cards: [
          {
            tag: "अवधारणा 1 • संकुचनशील प्रोटीन",
            title: "पेशियाँ गति कैसे उत्पन्न करती हैं",
            body: "पेशियों में एक विशेष प्रकार का प्रोटीन होता है जिसे सिकुड़ने वाला (संकुचनशील) प्रोटीन कहते हैं, जिसके संकुचन एवं प्रसार के कारण गति होती है।",
          },
          {
            tag: "अवधारणा 2 • ऐच्छिक नियंत्रण",
            title: "ऐच्छिक (कंकाल) पेशियाँ",
            body: "हाथ-पैरों में विद्यमान पेशियाँ हमारी इच्छानुसार गति करती हैं और रुकती हैं। ये अस्थियों से जुड़ी रहती हैं तथा शारीरिक गति में सहायक हैं।",
          },
          {
            tag: "अवधारणा 3 • अनैच्छिक नियंत्रण",
            title: "अनैच्छिक पेशियाँ",
            body: "आहारनाल में भोजन का प्रवाह, रक्त नलिकाओं का संकुचन या हृदय की धड़कन हमारी इच्छा के बिना स्वतः चलती रहती हैं।",
          },
          {
            tag: "अवधारणा 4 • कंडरा व खींचने का नियम",
            title: "कंडरा (Tendon) पेशी को अस्थि से जोड़ती है",
            body: "कंडरा पेशियों को अस्थियों से जोड़ती है। चूँकि पेशी केवल खींच (संकुचित हो) सकती है, धकेल नहीं सकती, इसलिए पेशियाँ सदैव जोड़े में कार्य करती हैं।",
          },
        ],
      },
      tissuesSec: {
        eyebrow: "भाग 2 • NCERT चित्र 6.11",
        heading: "पेशीय ऊतक के तीन प्रकार — सूक्ष्म संरचना एवं कार्य",
        subtitle:
          "रेखित, चिकनी या हृदय पेशी चुनकर उसकी पाठ्यपुस्तक-आधारित कोशिकीय संरचना, केंद्रक व्यवस्था और गति देखें",
        selTitle: "पेशीय ऊतक का प्रकार चुनें",
        readerHeading: "NCERT पेशीय ऊतक का विस्तृत वर्गीकरण",
        items: {
          striated: {
            btn: "रेखित (कंकाल)",
            pill: "रेखित • ऐच्छिक",
            card1: {
              tag: "कोशिकीय संरचना",
              title: "बेलनाकार, शाखारहित व बहुकेंद्रकीय",
              summary:
                "सूक्ष्मदर्शी से देखने पर इनमें हल्के तथा गहरे रंग की एकांतर धारियाँ दिखाई देती हैं। कोशिकाएँ लंबी, बेलनाकार, शाखारहित तथा बहुकेंद्रकीय होती हैं।",
              fact: "अस्थियों से जुड़े होने के कारण इन्हें कंकाल पेशी भी कहते हैं।",
            },
            card2: {
              tag: "स्थान एवं कार्य",
              title: "ऐच्छिक शारीरिक गति",
              summary:
                "हाथ, पैर, गर्दन, चेहरे और जीभ में पाई जाती हैं। ये हमारी इच्छा के अनुसार तेज़ी से संकुचित होकर चलने, लिखने व भार उठाने में सहायता करती हैं, पर अधिक कार्य से थक जाती हैं।",
              fact: "मज़बूत रेशेदार ऊतक 'कंडरा (Tendon)' द्वारा अस्थियों से जुड़ी रहती हैं।",
            },
          },
          smooth: {
            btn: "चिकनी (अरेखित)",
            pill: "चिकनी • अनैच्छिक",
            card1: {
              tag: "कोशिकीय संरचना",
              title: "तर्कु-आकार व एककेंद्रकीय",
              summary:
                "इनकी कोशिकाएँ लंबी और सिरों से नुकीली (तर्कु-आकार) होती हैं तथा प्रत्येक में एक केंद्रीय केंद्रक होता है। इनमें हल्की-गहरी धारियाँ नहीं होतीं, इसलिए इन्हें अरेखित कहते हैं।",
              fact: "परतों में सजी होने से आंतरिक अंगों में धीमा व क्रमिक संकुचन होता है।",
            },
            card2: {
              tag: "स्थान एवं कार्य",
              title: "आंतरिक अंगों की स्वतः क्रिया",
              summary:
                "आँख की पलक (आइरिस), मूत्रवाहिनी, फेफड़ों की श्वसनी, आहारनाल और रक्त नलिकाओं की भित्ति में पाई जाती हैं। ये अनैच्छिक रूप से कार्य करती हैं।",
              fact: "ग्रसिका में भोजन की क्रमाकुंचन गति चिकनी पेशियों से होती है।",
            },
          },
          cardiac: {
            btn: "हृदय (कार्डियक)",
            pill: "हृदय • अनैच्छिक",
            card1: {
              tag: "कोशिकीय संरचना",
              title: "शाखित, बेलनाकार व एककेंद्रकीय",
              summary:
                "हृदय पेशी की कोशिकाएँ बेलनाकार, शाखाओं वाली और एककेंद्रकीय होती हैं। इनमें हल्की धारियाँ तथा कोशिकाओं को जोड़ने वाली अंतर्विष्ट डिस्क होती हैं।",
              fact: "शाखित संरचना पूरे हृदय में संकुचन का संकेत एक साथ पहुँचाती है।",
            },
            card2: {
              tag: "स्थान एवं कार्य",
              title: "जीवन भर लयबद्ध संकुचन",
              summary:
                "केवल हृदय की भित्ति में पाई जाती हैं। ये अनैच्छिक पेशियाँ जीवन भर बिना थके लयबद्ध होकर प्रसार व संकुचन करती रहती हैं।",
              fact: "निरंतर रक्त पंप करने के लिए इनमें प्रचुर माइटोकॉन्ड्रिया होते हैं।",
            },
          },
        },
        notes: [
          {
            title: "1. रेखित (कंकाल / ऐच्छिक) पेशी",
            html: `<p>अस्थियों से जुड़ी व हमारी इच्छा के अधीन होती हैं। कोशिकाएँ <strong>लंबी, बेलनाकार, शाखारहित और बहुकेंद्रकीय</strong> होती हैं जिनमें स्पष्ट हल्की-गहरी धारियाँ होती हैं।</p>`,
          },
          {
            title: "2. चिकनी (अरेखित / अनैच्छिक) पेशी",
            html: `<p>स्वतः कार्य करती हैं। कोशिकाएँ <strong>नुकीले सिरों वाली (तर्कु-आकार) व एककेंद्रकीय</strong> होती हैं। आँख की आइरिस, मूत्रवाहिनी, फेफड़ों की श्वसनी व आहारनाल में पाई जाती हैं।</p>`,
          },
          {
            title: "3. हृदय (कार्डियक) पेशी",
            html: `<p>केवल हृदय में पाई जाती हैं। कोशिकाएँ <strong>बेलनाकार, शाखित और एककेंद्रकीय</strong> होती हैं जो जीवन भर बिना थके लयबद्ध संकुचन-प्रसार करती हैं।</p>`,
          },
        ],
      },
      pairSec: {
        eyebrow: "भाग 3 • समन्वित गति",
        heading: "विपरीत पेशी युग्म — बाइसेप्स व ट्राइसेप्स की क्रियाविधि",
        subtitle:
          "देखें कि कंडरा द्वारा अस्थियों से जुड़ी पेशियाँ जोड़े में कैसे काम करती हैं: एक संकुचित होकर खींचती है तो दूसरी शिथिल होती है",
        controlTitle: "अग्रबाहु गति नियंत्रण",
        presets: {
          flex: "हाथ मोड़ें",
          mid: "अर्ध मुड़ा",
          ext: "हाथ सीधा करें",
          auto: "स्वतः गति",
        },
        states: {
          flex: "हाथ मुड़ना",
          mid: "अर्ध मुड़ा",
          ext: "हाथ सीधा होना",
        },
        card1: {
          tag: "मुख्य सिद्धांत 1 • केवल खींचने की क्षमता",
          title: "पेशियाँ सदैव जोड़े में क्यों कार्य करती हैं",
          summary:
            "कोई भी कंकाल पेशी केवल संकुचित होकर अस्थि को खींच सकती है—वह अस्थि को वापस धकेल नहीं सकती। इसलिए प्रत्येक संधि पर दो विपरीत पेशियाँ मिलकर कार्य करती हैं।",
          fact: "हाथ मोड़ते समय बाइसेप्स संकुचित होकर फूलती है जबकि ट्राइसेप्स शिथिल होकर लंबी हो जाती है।",
        },
        card2: {
          tag: "मुख्य सिद्धांत 2 • कंडरा व कोहनी संधि",
          title: "कंडरा (Tendon) और अस्थि संधि की भूमिका",
          summary:
            "मज़बूत कंडरा बाइसेप्स व ट्राइसेप्स को कोहनी संधि के पार रेडियस व अल्ना अस्थियों से जोड़ती हैं। हाथ सीधा करते समय ट्राइसेप्स संकुचित होती है और बाइसेप्स शिथिल हो जाती है।",
          fact: "कंडरा (Tendon) पेशी को अस्थि से तथा स्नायु (Ligament) अस्थि को अस्थि से जोड़ता है।",
        },
      },
      mechSec: {
        eyebrow: "भाग 4 • संकुचन एवं पेशी श्वसन",
        heading: "संकुचनशील प्रोटीन तथा लैक्टिक अम्ल से पेशी थकान",
        subtitle:
          "देखें कि एक्टिन व मायोसिन तंतु कैसे खिसककर पेशी को छोटा करते हैं — और अत्यधिक व्यायाम में ऑक्सीजन की कमी से ऐंठन क्यों होती है",
        modeTitle: "पेशी कोशिकाओं में ऑक्सीजन की उपलब्धता",
        modes: {
          normal: "सामान्य गतिविधि (पर्याप्त O₂)",
          cramp: "अत्यधिक व्यायाम (लैक्टिक अम्ल ऐंठन)",
        },
        pills: {
          normal: "पर्याप्त O₂ • सुचारु संकुचन",
          cramp: "कम O₂ • लैक्टिक अम्ल ऐंठन!",
        },
        card1: {
          tag: "क्रियाविधि • संकुचनशील प्रोटीन",
          title: "पेशीय रेशे छोटे कैसे होते हैं",
          summary:
            "तंत्रिका आवेग मिलने पर पेशी कोशिकाओं के भीतर पतले (एक्टिन) और मोटे (मायोसिन) संकुचनशील प्रोटीन एक-दूसरे पर भीतर की ओर खिसकते हैं, जिससे पेशी छोटी व संकुचित हो जाती है।",
          fact: "NCERT कक्षा 10: तंत्रिका आवेग के प्रति अनुक्रिया में पेशी कोशिकाएँ अपने विशेष प्रोटीन की व्यवस्था बदलकर आकार छोटा कर लेती हैं।",
        },
        card2: {
          tag: "NCERT कक्षा 10 • लैक्टिक अम्ल व ऐंठन",
          title: "तेज़ व्यायाम से पेशियों में ऐंठन (Cramp) क्यों होती है",
          summary:
            "अचानक अत्यधिक व्यायाम करने पर पेशी कोशिकाओं में ऑक्सीजन का अभाव हो जाता है। तब पायरुवेट तीन-कार्बन वाले अणु 'लैक्टिक अम्ल' में बदल जाता है। अचानक लैक्टिक अम्ल जमा होने से पेशियों में दर्दनाक ऐंठन होती है।",
          fact: "ग्लूकोज़ (6C) → पायरुवेट (3C) → लैक्टिक अम्ल (3C) + ऊर्जा (ऑक्सीजन के अभाव में)।",
        },
      },
      vaultSec: {
        eyebrow: "भाग 5 • पुनरावृत्ति एवं मूल्यांकन",
        heading: "तुलनात्मक सारणी, आधिकारिक NCERT प्रश्न-उत्तर व अध्याय मूल्यांकन",
        subtitle: "तीनों पेशीय ऊतकों की स्पष्ट तुलना, पाठ्यपुस्तक प्रश्न-उत्तर और 8 प्रश्नों का मूल्यांकन",
        compHeading: "रेखित, चिकनी और हृदय पेशियों की तुलनात्मक सारणी",
        compHeaders: ["विशेषता", "रेखित (कंकाल)", "चिकनी (अरेखित)", "हृदय (कार्डियक)"],
        compRows: [
          ["कोशिका का आकार", "लंबी, बेलनाकार, शाखारहित", "तर्कु-आकार (नुकीले सिरे), शाखारहित", "बेलनाकार तथा शाखित"],
          ["केंद्रक", "बहुकेंद्रकीय (परिधि पर)", "एककेंद्रकीय (केंद्रीय)", "एककेंद्रकीय (केंद्रीय)"],
          ["धारियाँ", "स्पष्ट हल्की व गहरी धारियाँ", "अनुपस्थित", "हल्की धारियाँ + अंतर्विष्ट डिस्क"],
          ["नियंत्रण", "ऐच्छिक (इच्छानुसार)", "अनैच्छिक (स्वतः)", "अनैच्छिक (स्वतः)"],
          ["थकान", "अधिक कार्य से थक जाती हैं", "जल्दी नहीं थकतीं", "कभी नहीं थकतीं (जीवन भर)"],
          ["स्थान", "हाथ-पैर, गर्दन, चेहरा (अस्थियाँ)", "आहारनाल, रक्त नलिका, आइरिस, मूत्रवाहिनी, श्वसनी", "केवल हृदय की भित्ति"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. रेखित, अरेखित तथा कार्डियक (हृदयक) पेशियों में शरीर में स्थित कार्य और स्थान के आधार पर अंतर स्पष्ट करें। (NCERT कक्षा 9)",
            a: "रेखित: लंबी, बेलनाकार, शाखारहित, बहुकेंद्रकीय व धारियों युक्त; हाथ-पैरों की अस्थियों से जुड़ी। अरेखित (चिकनी): नुकीले सिरों वाली तर्कु-आकार, एककेंद्रकीय, धारियाँ नहीं; आहारनाल, आइरिस, मूत्रवाहिनी व श्वसनी में। हृदय पेशी: बेलनाकार, शाखित, एककेंद्रकीय व हल्की धारियों युक्त; केवल हृदय की भित्ति में।",
          },
          {
            q: "2. कार्डियक (हृदयक) पेशी का विशेष कार्य क्या है? (NCERT कक्षा 9)",
            a: "हृदय पेशी अनैच्छिक होती है और केवल हृदय में पाई जाती है। इसका विशेष कार्य जीवन भर बिना थके लयबद्ध रूप से प्रसार व संकुचन करते हुए पूरे शरीर में रक्त पंप करना है।",
          },
          {
            q: "3. पेशी कोशिकाएँ गति करने के लिए अपना आकार कैसे बदलती हैं? (NCERT कक्षा 10)",
            a: "पेशी कोशिकाओं में विशेष संकुचनशील प्रोटीन होते हैं जो तंत्रिका आवेग मिलने पर कोशिका के भीतर अपनी व्यवस्था बदल लेते हैं, जिससे कोशिका छोटी होकर संकुचित हो जाती है।",
          },
          {
            q: "4. अचानक अत्यधिक व्यायाम के दौरान पेशियों में ऐंठन (Cramp) क्यों हो जाती है? (NCERT कक्षा 10)",
            a: "ऑक्सीजन के अभाव में पेशी कोशिकाओं के भीतर पायरुवेट लैक्टिक अम्ल में परिवर्तित हो जाता है। अचानक लैक्टिक अम्ल के निर्माण व संचय के कारण पेशियों में ऐंठन होती है।",
          },
          {
            q: "5. कंडरा (Tendon) और स्नायु (Ligament) में क्या अंतर है? (NCERT कक्षा 9)",
            a: "कंडरा (Tendon) मज़बूत रेशेदार ऊतक है जो पेशियों को अस्थियों से जोड़ता है, जबकि स्नायु (Ligament) अत्यंत लचीला ऊतक है जो दो अस्थियों को आपस में जोड़ता है।",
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
              q: "किस पेशीय ऊतक की कोशिकाएँ लंबी, बेलनाकार, शाखारहित और बहुकेंद्रकीय होती हैं?",
              options: ["चिकनी पेशी", "रेखित (कंकाल) पेशी", "हृदय पेशी", "संयोजी ऊतक"],
              answer: 1,
              explain: "रेखित (कंकाल) पेशी के रेशे लंबे, बेलनाकार, शाखारहित और बहुकेंद्रकीय होते हैं।",
            },
            {
              q: "आँख की आइरिस, मूत्रवाहिनी तथा फेफड़ों की श्वसनी में कौन-सी पेशी पाई जाती है? (NCERT)",
              options: ["रेखित पेशी", "चिकनी (अरेखित) पेशी", "हृदय पेशी", "ऐच्छिक पेशी"],
              answer: 1,
              explain: "NCERT के अनुसार आइरिस, मूत्रवाहिनी व श्वसनी में चिकनी (अरेखित) पेशी पाई जाती है।",
            },
            {
              q: "हृदय (कार्डियक) पेशी की विशिष्ट संरचनात्मक पहचान क्या है?",
              options: ["तर्कु-आकार", "बहुकेंद्रकीय व शाखारहित", "बेलनाकार, शाखित और एककेंद्रकीय", "पूर्णतः ऐच्छिक"],
              answer: 2,
              explain: "हृदय पेशी की कोशिकाएँ बेलनाकार, शाखित और एककेंद्रकीय होती हैं।",
            },
            {
              q: "कौन-सा संयोजी ऊतक पेशियों को अस्थियों से जोड़ता है?",
              options: ["स्नायु (Ligament)", "उपास्थि", "कंडरा (Tendon)", "एरिओलर ऊतक"],
              answer: 2,
              explain: "कंडरा (Tendon) पेशी को अस्थि से जोड़ती है।",
            },
            {
              q: "कोहनी से हाथ ऊपर मोड़ते समय बाइसेप्स व ट्राइसेप्स में क्या होता है?",
              options: [
                "दोनों संकुचित होती हैं",
                "बाइसेप्स संकुचित और ट्राइसेप्स शिथिल होती है",
                "ट्राइसेप्स संकुचित और बाइसेप्स शिथिल होती है",
                "दोनों शिथिल रहती हैं",
              ],
              answer: 1,
              explain: "बाइसेप्स और ट्राइसेप्स विपरीत जोड़े में काम करती हैं।",
            },
            {
              q: "पेशी कोशिकाओं के भीतर कौन-सा विशेष प्रोटीन संकुचन व प्रसार कराता है?",
              options: ["पाचक एंजाइम", "संकुचनशील प्रोटीन", "प्रतिरक्षी", "हीमोग्लोबिन"],
              answer: 1,
              explain: "संकुचनशील प्रोटीन (एक्टिन व मायोसिन) पेशी में संकुचन उत्पन्न करते हैं।",
            },
            {
              q: "अत्यधिक व्यायाम के समय ऑक्सीजन के अभाव में पेशी कोशिकाओं में क्या बनता है?",
              options: ["एथेनॉल व CO₂", "लैक्टिक अम्ल (3-कार्बन अणु)", "यूरिया", "मंड"],
              answer: 1,
              explain: "ऑक्सीजन की कमी से लैक्टिक अम्ल बनता है जिससे पेशियों में ऐंठन होती है।",
            },
            {
              q: "निम्नलिखित में से कौन-सी पेशी जीवन भर कभी नहीं थकती?",
              options: ["बाइसेप्स पेशी", "जांघ की पेशी", "हृदय पेशी", "जीभ की पेशी"],
              answer: 2,
              explain: "हृदय पेशी जीवन भर बिना थके लयबद्ध कार्य करती रहती है।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৬ • সম্পূর্ণ NCERT",
      title: "মানব পেশীতন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "নবম–দশম শ্রেণির NCERT পেশী কলা (চিত্র 6.11), পেশীর যুগ্ম কার্যপদ্ধতি, সংকোচনশীল প্রোটিন, ল্যাকটিক অ্যাসিড ও পরীক্ষার প্রস্তুতি",
      jump: {
        guide: "১. মূল ধারণা",
        tissues: "২. পেশী কলা",
        pair: "৩. বাইসেপস ও ট্রাইসেপস",
        mechanism: "৪. সংকোচন ও ক্লান্তি",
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
      canvas: {
        striatedTitle: "রেখিত (কঙ্কাল) পেশী • NCERT চিত্র 6.11(a)",
        striatedLabels: {
          bands: "হালকা ও গাঢ় ডোরা",
          nuclei: "একাধিক নিউক্লিয়াস (প্রান্তীয়)",
          fiber: "চোঙাকৃতি, শাখাবিহীন তন্তু",
        },
        striatedHud: "লম্বা, চোঙাকৃতি, শাখাবিহীন ও বহু-নিউক্লিয়াসযুক্ত তন্তু • ঐচ্ছিক চলন",

        smoothTitle: "মসৃণ (অরেখিত) পেশী • NCERT চিত্র 6.11(b)",
        smoothLabels: {
          spindle: "মাকু-আকৃতির কোষ",
          nucleus: "একটি কেন্দ্রীয় নিউক্লিয়াস",
          noBands: "ডোরা অনুপস্থিত",
        },
        smoothHud: "দু'প্রান্ত সরু মাকু-আকৃতির, এক-নিউক্লিয়াসযুক্ত কোষ • অনৈচ্ছিক ধীর সংকোচন",

        cardiacTitle: "হৃৎপেশী (কার্ডিয়াক) • NCERT চিত্র 6.11(c)",
        cardiacLabels: {
          branch: "শাখান্বিত চোঙাকৃতি তন্তু",
          disc: "ইন্টারক্যালেটেড ডিস্ক",
          nucleus: "একটি কেন্দ্রীয় নিউক্লিয়াস",
          signal: "ছন্দময় সংকেত",
        },
        cardiacHud: "শাখান্বিত, চোঙাকৃতি, এক-নিউক্লিয়াসযুক্ত তন্তু • সারাজীবন ক্লান্তিহীন ছন্দময় সংকোচন",

        pairLabels: {
          humerus: "হিউমেরাস অস্থি",
          biceps: "বাইসেপস",
          triceps: "ট্রাইসেপস",
          tendon: "টেন্ডন (কণ্ডরা)",
          radiusUlna: "রেডিয়াস ও আলনা",
          elbow: "কনুই সন্ধি",
          pull: "অস্থিকে টানে",
          flexion: "হাত ভাঁজ করা (বাইসেপস সংকুচিত • ট্রাইসেপস শিথিল)",
          extension: "হাত সোজা করা (ট্রাইসেপস সংকুচিত • বাইসেপস শিথিল)",
          neutral: "ভারসাম্য অবস্থা (অর্ধ ভাঁজ)",
        },

        mechLabels: {
          zLine: "Z-রেখা",
          actin: "অ্যাকটিন (সরু তন্তু)",
          myosin: "মায়োসিন (মোটা তন্তু)",
          slide: "তন্তু ভেতরের দিকে সরে আসে",
          normalTop: "পর্যাপ্ত অক্সিজেন • সবাত শ্বসন",
          crampTop: "অক্সিজেনের অভাব • ল্যাকটিক অ্যাসিড সঞ্চয়",
          lacticTag: "ল্যাকটিক অ্যাসিড (পেশীতে টান / Cramp!)",
          normalHud: "কোষীয় শক্তির (ATP) সাহায্যে সংকোচনশীল প্রোটিন মসৃণভাবে সরে এসে সংকোচন ঘটায়",
          crampHud: "গ্লুকোজ → ল্যাকটিক অ্যাসিড + কম শক্তি • পেশী শক্ত হয়ে টান ধরে!",
        },
      },
      guide: {
        eyebrow: "অংশ ১ • মূল ধারণা",
        heading: "পেশী কলা ও দেহের চলন বোঝার মূল সূত্র",
        intro:
          "পেশী কলা লম্বাটে কোষ দিয়ে গঠিত, যাদের পেশীতন্তু (Muscle Fibers) বলে। হাঁটাচলা বা কোনো বস্তু তোলা থেকে শুরু করে হৃৎপিণ্ডের স্পন্দন ও পৌষ্টিকনালীতে খাদ্যের চলন—আমাদের দেহের প্রতিটি নড়াচড়ার জন্য এই পেশী কলাই দায়ী।",
        cards: [
          {
            tag: "ধারণা ১ • সংকোচনশীল প্রোটিন",
            title: "পেশী কীভাবে চলন সৃষ্টি করে",
            body: "পেশীকোষের ভেতরে বিশেষ ধরনের সংকোচনশীল প্রোটিন (Contractile Proteins) থাকে। স্নায়ু সংকেত পেলে এই প্রোটিনগুলো সংকুচিত ও প্রসারিত হয়ে দেহে চলন ঘটায়।",
          },
          {
            tag: "ধারণা ২ • ঐচ্ছিক নিয়ন্ত্রণ",
            title: "ঐচ্ছিক (কঙ্কাল) পেশী",
            body: "আমাদের হাত ও পায়ের পেশীগুলো আমাদের ইচ্ছানুসারে সংকুচিত হয় এবং ইচ্ছামতো থামে। এরা অস্থির সাথে যুক্ত থেকে দেহের গমনে সাহায্য করে।",
          },
          {
            tag: "ধারণা ৩ • অনৈচ্ছিক নিয়ন্ত্রণ",
            title: "অনৈচ্ছিক পেশী",
            body: "পৌষ্টিকনালীতে খাদ্যের অগ্রগতি, রক্তনালীর সংকোচন কিংবা হৃৎপিণ্ডের স্পন্দন আমাদের ইচ্ছা ছাড়াই স্বয়ংক্রিয়ভাবে চলতে থাকে।",
          },
          {
            tag: "ধারণা ৪ • টেন্ডন ও টানার নিয়ম",
            title: "টেন্ডন পেশীকে অস্থির সাথে যুক্ত করে",
            body: "দৃঢ় তন্তুময় যোগকলা টেন্ডন (Tendon) পেশীকে অস্থির সাথে বেঁধে রাখে। যেহেতু পেশী কেবল টানতে (সংকুচিত হতে) পারে, ঠেলতে পারে না, তাই পেশী সর্বদা জোড়ায় কাজ করে।",
          },
        ],
      },
      tissuesSec: {
        eyebrow: "অংশ ২ • NCERT চিত্র 6.11",
        heading: "পেশী কলার শ্রেণিবিভাগ — অণুবীক্ষণিক গঠন ও কার্যপদ্ধতি",
        subtitle:
          "রেখিত, মসৃণ অথবা হৃৎপেশী নির্বাচন করে তাদের পাঠ্যবইসম্মত কোষীয় গঠন, নিউক্লিয়াসের অবস্থান এবং ছন্দময় সংকোচন পর্যবেক্ষণ করুন",
        selTitle: "পেশী কলার ধরন নির্বাচন করুন",
        readerHeading: "NCERT অনুযায়ী পেশী কলার বিস্তারিত শ্রেণিবিভাগ",
        items: {
          striated: {
            btn: "রেখিত (কঙ্কাল)",
            pill: "রেখিত • ঐচ্ছিক",
            card1: {
              tag: "কোষীয় গঠন",
              title: "চোঙাকৃতি, শাখাবিহীন ও বহু-নিউক্লিয়াসযুক্ত",
              summary:
                "অণুবীক্ষণ যন্ত্রে এদের গায়ে পর্যায়ক্রমে হালকা ও গাঢ় আড়াআড়ি ডোরা (Striations) দেখা যায়। কোষগুলো লম্বা, চোঙাকৃতি, শাখাবিহীন এবং প্রান্তের দিকে একাধিক নিউক্লিয়াসযুক্ত হয়।",
              fact: "অস্থির সাথে যুক্ত থাকে বলে এদের কঙ্কাল পেশীও বলা হয়।",
            },
            card2: {
              tag: "অবস্থান ও কাজ",
              title: "ঐচ্ছিক দেহ সঞ্চালন",
              summary:
                "হাত, পা, ঘাড়, মুখমণ্ডল ও জিহ্বায় অবস্থিত। আমাদের ইচ্ছানুসারে দ্রুত সংকুচিত হয়ে হাঁটা, লেখা, ভারী বস্তু তোলা ও দেহভঙ্গি বজায় রাখতে সাহায্য করে; তবে দীর্ঘক্ষণ কাজে এরা ক্লান্ত হয়।",
              fact: "দৃঢ় ও অস্থিতিস্থাপক শ্বেত তন্তুময় টেন্ডন (Tendon) দ্বারা অস্থির সাথে যুক্ত থাকে।",
            },
          },
          smooth: {
            btn: "মসৃণ (অরেখিত)",
            pill: "মসৃণ • অনৈচ্ছিক",
            card1: {
              tag: "কোষীয় গঠন",
              title: "মাকু-আকৃতির ও এক-নিউক্লিয়াসযুক্ত",
              summary:
                "কোষগুলো লম্বাটে ও দু'প্রান্ত সরু (মাকু-আকৃতির) এবং প্রতিটির কেন্দ্রে একটি করে নিউক্লিয়াস থাকে। এদের গায়ে হালকা-গাঢ় ডোরা থাকে না বলে এদের অরেখিত পেশী বলা হয়।",
              fact: "স্তরবদ্ধভাবে সাজানো থাকায় অভ্যন্তরীণ অঙ্গে ধীর ও মসৃণ ঢেউয়ের মতো সংকোচন ঘটায়।",
            },
            card2: {
              tag: "অবস্থান ও কাজ",
              title: "অভ্যন্তরীণ অঙ্গের স্বয়ংক্রিয় ক্রিয়া",
              summary:
                "চোখের আইরিস, গবিনী (Ureter), ফুসফুসের শ্বাসনালী (Bronchi), পৌষ্টিকনালী ও রক্তনালীর প্রাচীরে থাকে। এরা অনৈচ্ছিকভাবে কাজ করে এবং সহজে ক্লান্ত হয় না।",
              fact: "গ্রাসনালীতে খাদ্যের পেরিস্ট্যালসিস চলন মসৃণ পেশীর দ্বারাই ঘটে।",
            },
          },
          cardiac: {
            btn: "হৃৎপেশী (কার্ডিয়াক)",
            pill: "হৃৎপেশী • অনৈচ্ছিক",
            card1: {
              tag: "কোষীয় গঠন",
              title: "শাখান্বিত, চোঙাকৃতি ও এক-নিউক্লিয়াসযুক্ত",
              summary:
                "হৃৎপেশীর কোষগুলো চোঙাকৃতি, শাখান্বিত এবং একটি কেন্দ্রীয় নিউক্লিয়াসযুক্ত। এদের গায়ে হালকা ডোরা এবং কোষগুলোর সংযোগস্থলে বিশেষ ইন্টারক্যালেটেড ডিস্ক থাকে।",
              fact: "শাখান্বিত গঠন ও ডিস্কের মাধ্যমে বৈদ্যুতিক সংকেত মুহূর্তেই পুরো হৃৎপিণ্ডে ছড়িয়ে পড়ে।",
            },
            card2: {
              tag: "অবস্থান ও কাজ",
              title: "সারাজীবন ক্লান্তিহীন ছন্দময় সংকোচন",
              summary:
                "একমাত্র হৃৎপিণ্ডের প্রাচীরেই এদের দেখা যায়। এই অনৈচ্ছিক পেশীগুলো জন্ম থেকে মৃত্যু পর্যন্ত কোনো ক্লান্তি ছাড়াই ছন্দময়ভাবে সংকুচিত ও প্রসারিত হয়।",
              fact: "বিরামহীন রক্ত পাম্প করার জন্য এদের কোষে প্রচুর মাইটোকন্ড্রিয়া থাকে।",
            },
          },
        },
        notes: [
          {
            title: "১. রেখিত (কঙ্কাল বা ঐচ্ছিক) পেশী",
            html: `<p>অস্থির সাথে যুক্ত এবং আমাদের ইচ্ছার অধীন। কোষগুলো <strong>লম্বা, চোঙাকৃতি, শাখাবিহীন ও বহু-নিউক্লিয়াসযুক্ত</strong> এবং স্পষ্ট হালকা ও গাঢ় ডোরাকাটা দাগযুক্ত। হাত, পা ও দেহপ্রাচীরে থাকে।</p>`,
          },
          {
            title: "২. মসৃণ (অরেখিত বা অনৈচ্ছিক) পেশী",
            html: `<p>স্বয়ংক্রিয়ভাবে কাজ করে। কোষগুলো <strong>মাকু-আকৃতির (দু'প্রান্ত সরু) ও এক-নিউক্লিয়াসযুক্ত</strong>; কোনো ডোরা নেই। চোখের আইরিস, গবিনী, ফুসফুসের শ্বাসনালী ও পৌষ্টিকনালীর প্রাচীরে থাকে।</p>`,
          },
          {
            title: "৩. হৃৎপেশী (কার্ডিয়াক পেশী)",
            html: `<p>একমাত্র হৃৎপিণ্ডের প্রাচীরে অবস্থিত। কোষগুলো <strong>চোঙাকৃতি, শাখান্বিত ও এক-নিউক্লিয়াসযুক্ত</strong>। এরা সারাজীবন ক্লান্তিহীনভাবে ছন্দময় সংকোচন ও প্রসারণ ঘটায়।</p>`,
          },
        ],
      },
      pairSec: {
        eyebrow: "অংশ ৩ • সমন্বিত চলন",
        heading: "পেশীর যুগ্ম কার্যপদ্ধতি — বাইসেপস ও ট্রাইসেপস",
        subtitle:
          "পর্যবেক্ষণ করুন কীভাবে টেন্ডন দ্বারা অস্থির সাথে যুক্ত একজোড়া পেশী বিপরীতভাবে কাজ করে: একটি সংকুচিত হয়ে টানে, অন্যটি শিথিল হয়",
        controlTitle: "বাহুর সঞ্চালন নিয়ন্ত্রণ",
        presets: {
          flex: "হাত ভাঁজ করুন",
          mid: "অর্ধ ভাঁজ",
          ext: "হাত সোজা করুন",
          auto: "স্বয়ংক্রিয় গতি",
        },
        states: {
          flex: "হাত ভাঁজ",
          mid: "অর্ধ ভাঁজ",
          ext: "হাত প্রসারণ",
        },
        card1: {
          tag: "মূল নীতি ১ • কেবল টানার ক্ষমতা",
          title: "পেশী সর্বদা জোড়ায় কাজ করে কেন",
          summary:
            "একটি কঙ্কাল পেশী কেবল সংকুচিত হয়ে অস্থিকে নিজের দিকে টানতে পারে—অস্থিকে ঠেলে আগের অবস্থানে ফিরিয়ে দিতে পারে না। তাই প্রতিটি সচল অস্থিসন্ধিতে বিপরীতমুখী একজোড়া পেশী সমন্বিতভাবে কাজ করে।",
          fact: "কনুই ভাঁজ করার সময় বাইসেপস সংকুচিত হয়ে ফুলে ওঠে এবং ট্রাইসেপস শিথিল হয়ে লম্বা হয়।",
        },
        card2: {
          tag: "মূল নীতি ২ • টেন্ডন ও কনুই অস্থিসন্ধি",
          title: "টেন্ডন ও অস্থিসন্ধির ভূমিকা",
          summary:
            "দৃঢ় তন্তুময় টেন্ডন বাইসেপস ও ট্রাইসেপসকে কনুই সন্ধি পেরিয়ে রেডিয়াস ও আলনা অস্থির সাথে যুক্ত রাখে। হাত সোজা করার সময় ট্রাইসেপস সংকুচিত হয়ে বাহুকে টেনে সোজা করে এবং বাইসেপস শিথিল হয়।",
          fact: "টেন্ডন (Tendon) পেশীকে অস্থির সাথে এবং লিগামেন্ট (Ligament) অস্থিকে অস্থির সাথে যুক্ত করে।",
        },
      },
      mechSec: {
        eyebrow: "অংশ ৪ • সংকোচন ও পেশী শ্বসন",
        heading: "সংকোচনশীল প্রোটিন ও ল্যাকটিক অ্যাসিডজনিত পেশীর ক্লান্তি",
        subtitle:
          "দেখুন কীভাবে অ্যাকটিন ও মায়োসিন তন্তু সরে এসে পেশী সংকুচিত করে — এবং অতিরিক্ত ব্যায়ামে অক্সিজেনের অভাবে কেন পেশীতে টান ধরে",
        modeTitle: "পেশীকোষে অক্সিজেনের পর্যাপ্ততা",
        modes: {
          normal: "স্বাভাবিক কাজ (পর্যাপ্ত অক্সিজেন)",
          cramp: "অতিরিক্ত ব্যায়াম (ল্যাকটিক অ্যাসিডে টান)",
        },
        pills: {
          normal: "পর্যাপ্ত O₂ • মসৃণ সংকোচন",
          cramp: "কম O₂ • ল্যাকটিক অ্যাসিডে টান!",
        },
        card1: {
          tag: "কার্যপদ্ধতি • সংকোচনশীল প্রোটিন",
          title: "পেশীতন্তু কীভাবে দৈর্ঘ্যে ছোট হয়",
          summary:
            "স্নায়ু সংকেত পৌঁছালে পেশীকোষের ভেতরের সরু (অ্যাকটিন) ও মোটা (মায়োসিন) সংকোচনশীল প্রোটিনগুলো একে অপরের ওপর দিয়ে ভেতরের দিকে সরে আসে। এর ফলে দুটি Z-রেখার দূরত্ব কমে এবং পুরো পেশী সংকুচিত হয়।",
          fact: "NCERT দশম শ্রেণি: স্নায়বিক বৈদ্যুতিক সংকেতের প্রভাবে পেশীকোষের বিশেষ প্রোটিনগুলোর বিন্যাস বদলে কোষটি ছোট হয়ে যায়।",
        },
        card2: {
          tag: "NCERT দশম শ্রেণি • ল্যাকটিক অ্যাসিড ও টান",
          title: "অতিরিক্ত ব্যায়ামে পেশীতে টান (Cramp) ধরে কেন",
          summary:
            "হঠাৎ কঠিন শারীরিক পরিশ্রম বা দৌড়ানোর সময় পেশীকোষে অক্সিজেনের ঘাটতি দেখা দেয়। তখন পাইরুভেট অক্সিজেনের অভাবে তিন-কার্বনযুক্ত ল্যাকটিক অ্যাসিডে পরিণত হয়। পেশীতে হঠাৎ ল্যাকটিক অ্যাসিড জমে যাওয়ায় ব্যথাযুক্ত টান ধরে।",
          fact: "গ্লুকোজ (6C) → পাইরুভেট (3C) → ল্যাকটিক অ্যাসিড (3C) + শক্তি (অক্সিজেনের অভাবে মানব পেশীকোষে)।",
        },
      },
      vaultSec: {
        eyebrow: "অংশ ৫ • পুনর্বিবেচনা ও মূল্যায়ন",
        heading: "তুলনামূলক সারণি, সরকারি NCERT প্রশ্নোত্তর ও অধ্যায় মূল্যায়ন",
        subtitle: "তিন ধরনের পেশী কলার স্পষ্ট তুলনামূলক ছক, পাঠ্যবইয়ের প্রশ্নোত্তর এবং ৮টি প্রশ্নের মূল্যায়ন",
        compHeading: "রেখিত, মসৃণ ও হৃৎপেশীর তুলনামূলক সারণি",
        compHeaders: ["বৈশিষ্ট্য", "রেখিত (কঙ্কাল)", "মসৃণ (অরেখিত)", "হৃৎপেশী (কার্ডিয়াক)"],
        compRows: [
          ["কোষের আকৃতি", "লম্বা, চোঙাকৃতি, শাখাবিহীন", "মাকু-আকৃতির (দু'প্রান্ত সরু), শাখাবিহীন", "চোঙাকৃতি ও শাখান্বিত"],
          ["নিউক্লিয়াস", "বহু-নিউক্লিয়াসযুক্ত (প্রান্তীয়)", "এক-নিউক্লিয়াসযুক্ত (কেন্দ্রীয়)", "এক-নিউক্লিয়াসযুক্ত (কেন্দ্রীয়)"],
          ["আড়াআড়ি ডোরা", "স্পষ্ট হালকা ও গাঢ় ডোরা", "অনুপস্থিত", "হালকা ডোরা + ইন্টারক্যালেটেড ডিস্ক"],
          ["নিয়ন্ত্রণ", "ঐচ্ছিক (ইচ্ছাধীন)", "অনৈচ্ছিক (স্বয়ংক্রিয়)", "অনৈচ্ছিক (স্বয়ংক্রিয়)"],
          ["ক্লান্তি", "দীর্ঘ কাজে ক্লান্ত হয়", "সহজে ক্লান্ত হয় না", "কখনো ক্লান্ত হয় না (সারাজীবন)"],
          ["অবস্থান", "হাত, পা, ঘাড়, মুখমণ্ডল (অস্থি)", "পৌষ্টিকনালী, রক্তনালী, আইরিস, গবিনী, শ্বাসনালী", "একমাত্র হৃৎপিণ্ডের প্রাচীর"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. গঠন ও দেহে অবস্থানের ভিত্তিতে রেখিত, অরেখিত ও হৃৎপেশীর পার্থক্য লেখো। (NCERT নবম শ্রেণি)",
            a: "রেখিত: লম্বা, চোঙাকৃতি, শাখাবিহীন, বহু-নিউক্লিয়াসযুক্ত ও ডোরাকাটা; হাত-পায়ের অস্থির সাথে যুক্ত। অরেখিত (মসৃণ): মাকু-আকৃতির, এক-নিউক্লিয়াসযুক্ত, ডোরাহীন; পৌষ্টিকনালী, আইরিস, গবিনী ও শ্বাসনালীতে থাকে। হৃৎপেশী: চোঙাকৃতি, শাখান্বিত, এক-নিউক্লিয়াসযুক্ত ও হালকা ডোরাযুক্ত; কেবল হৃৎপিণ্ডের প্রাচীরে থাকে।",
          },
          {
            q: "২. হৃৎপেশীর (Cardiac Muscle) নির্দিষ্ট কাজ কী? (NCERT নবম শ্রেণি)",
            a: "হৃৎপেশী অনৈচ্ছিক এবং একমাত্র হৃৎপিণ্ডের প্রাচীরে থাকে। এর মূল কাজ হলো সারাজীবন কোনো ক্লান্তি ছাড়াই ছন্দময়ভাবে সংকুচিত ও প্রসারিত হয়ে সারা দেহে রক্ত সঞ্চালন করা।",
          },
          {
            q: "৩. পেশীকোষ কীভাবে আকৃতি পরিবর্তন করে চলন সৃষ্টি করে? (NCERT দশম শ্রেণি)",
            a: "পেশীকোষে বিশেষ সংকোচনশীল প্রোটিন থাকে যা স্নায়ু সংকেতের প্রভাবে কোষের ভেতরে তাদের বিন্যাস পরিবর্তন করে, ফলে কোষটি দৈর্ঘ্যে ছোট হয়ে সংকুচিত হয়।",
          },
          {
            q: "৪. অতিরিক্ত দৌড়ানো বা ব্যায়ামের সময় পেশীতে টান (Cramp) ধরে কেন? (NCERT দশম শ্রেণি)",
            a: "হঠাৎ অতিরিক্ত পরিশ্রমে পেশীকোষে অক্সিজেনের অভাব হয়। তখন পাইরুভেট ল্যাকটিক অ্যাসিডে রূপান্তরিত হয়ে পেশীতে জমে যায়, যার ফলে ব্যথাযুক্ত টান ধরে।",
          },
          {
            q: "৫. টেন্ডন (Tendon) এবং লিগামেন্ট (Ligament)-এর মধ্যে পার্থক্য কী? (NCERT নবম শ্রেণি)",
            a: "টেন্ডন হলো দৃঢ় তন্তুময় যোগকলা যা পেশীকে অস্থির সাথে যুক্ত করে; অন্যদিকে লিগামেন্ট হলো অত্যন্ত স্থিতিস্থাপক যোগকলা যা দুটি অস্থিকে পরস্পরের সাথে যুক্ত করে।",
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
              q: "কোন পেশী কলার তন্তুগুলো লম্বা, চোঙাকৃতি, শাখাবিহীন এবং বহু-নিউক্লিয়াসযুক্ত হয়?",
              options: ["মসৃণ পেশী", "রেখিত (কঙ্কাল) পেশী", "হৃৎপেশী", "যোগকলা"],
              answer: 1,
              explain: "রেখিত (কঙ্কাল) পেশীতন্তু লম্বা, চোঙাকৃতি, শাখাবিহীন ও বহু-নিউক্লিয়াসযুক্ত।",
            },
            {
              q: "চোখের আইরিস, গবিনী এবং ফুসফুসের শ্বাসনালীতে কোন ধরনের পেশী থাকে? (NCERT)",
              options: ["রেখিত পেশী", "মসৃণ (অরেখিত) পেশী", "হৃৎপেশী", "ঐচ্ছিক পেশী"],
              answer: 1,
              explain: "NCERT অনুযায়ী চোখের আইরিস, গবিনী ও শ্বাসনালীতে মসৃণ (অরেখিত) পেশী থাকে।",
            },
            {
              q: "হৃৎপেশীর (Cardiac Muscle) অনন্য গঠনগত বৈশিষ্ট্য কোনটি?",
              options: ["মাকু-আকৃতির", "বহু-নিউক্লিয়াসযুক্ত ও শাখাবিহীন", "চোঙাকৃতি, শাখান্বিত ও এক-নিউক্লিয়াসযুক্ত", "সম্পূর্ণ ঐচ্ছিক"],
              answer: 2,
              explain: "হৃৎপেশীর কোষগুলো চোঙাকৃতি, শাখান্বিত এবং এক-নিউক্লিয়াসযুক্ত।",
            },
            {
              q: "কোন যোগকলা কঙ্কাল পেশীকে অস্থির সাথে যুক্ত করে?",
              options: ["লিগামেন্ট", "তরুণাস্থি", "টেন্ডন (Tendon)", "অ্যারিওলার কলা"],
              answer: 2,
              explain: "টেন্ডন পেশীকে অস্থির সাথে এবং লিগামেন্ট অস্থিকে অস্থির সাথে যুক্ত করে।",
            },
            {
              q: "কনুই থেকে হাত ওপরের দিকে ভাঁজ করলে বাইসেপস ও ট্রাইসেপসের কী ঘটে?",
              options: [
                "উভয়ই সংকুচিত হয়",
                "বাইসেপস সংকুচিত হয় এবং ট্রাইসেপস শিথিল হয়",
                "ট্রাইসেপস সংকুচিত হয় এবং বাইসেপস শিথিল হয়",
                "উভয়ই শিথিল থাকে",
              ],
              answer: 1,
              explain: "বাইসেপস ও ট্রাইসেপস বিপরীত জোড়ায় কাজ করে।",
            },
            {
              q: "পেশীকোষের ভেতরে কোন বিশেষ প্রোটিন সংকোচন ও প্রসারণ ঘটায়?",
              options: ["পাচক উৎসেচক", "সংকোচনশীল প্রোটিন", "অ্যান্টিবডি", "হিমোগ্লোবিন"],
              answer: 1,
              explain: "সংকোচনশীল প্রোটিন (অ্যাকটিন ও মায়োসিন) পেশীর সংকোচন ঘটায়।",
            },
            {
              q: "অতিরিক্ত ব্যায়ামের সময় অক্সিজেনের অভাবে মানব পেশীকোষে কী উৎপন্ন হয়?",
              options: ["ইথানল ও CO₂", "ল্যাকটিক অ্যাসিড (৩-কার্বন অণু)", "ইউরিয়া", "শ্বেতসার"],
              answer: 1,
              explain: "অক্সিজেনের অভাবে পাইরুভেট ল্যাকটিক অ্যাসিডে পরিণত হয়ে পেশীতে টান সৃষ্টি করে।",
            },
            {
              q: "নিচের কোন পেশীটি সারাজীবনে কখনো ক্লান্ত হয় না?",
              options: ["বাইসেপস পেশী", "ঊরুর পেশী", "হৃৎপেশী", "জিহ্বার পেশী"],
              answer: 2,
              explain: "হৃৎপেশী সারাজীবন ক্লান্তিহীনভাবে ছন্দময় সংকোচন-প্রসারণ ঘটায়।",
            },
          ],
        },
      },
    },
  };

  const ui = {
    tissue: "striated", // "striated" | "smooth" | "cardiac"
    tissuePaused: false,
    tissueSlow: false,

    pairPaused: false,
    armAuto: true,
    armAngle: 85, // 35 (full flex) .. 165 (full extend)

    mechPaused: false,
    fatigueMode: "normal", // "normal" | "cramp"

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getMD() {
    const lang = BL.getState().lang;
    return MUS_DICT[lang] || MUS_DICT.en;
  }

  // =========================================================
  // DRAWING HELPERS (LEADER LINES, PILLS, ARROWS, DOTS)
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
    ctx.font = `700 ${fontSize || 8.5}px 'Plus Jakarta Sans', sans-serif`;
    const w = ctx.measureText(text).width + 12;
    const h = (fontSize || 8.5) + 7;
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.95)" : "rgba(8,16,30,0.90)";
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

  // Clean leader-line callout: dot on anatomy -> crisp line -> pill label (ZERO overlap!)
  function drawCallout(ctx, tx, ty, lx, ly, text, color, isLight, fontSize) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(lx, ly);
    ctx.stroke();
    drawDot(ctx, tx, ty, 3, color, "#ffffff", 0.8);
    drawPillTag(ctx, lx, ly, text, color, isLight, fontSize || 8);
    ctx.restore();
  }

  // =========================================================
  // RENDER ALL 5 STRUCTURED NCERT SECTIONS
  // =========================================================
  function renderGuide() {
    const md = getMD();
    const el = document.getElementById("guide-cards");
    if (!el) return;
    el.innerHTML = "";
    md.guide.cards.forEach((c) => {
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
      <p class="detail-summary">${data.summary}</p>
      <div class="detail-fact">${icon || "📌"} ${data.fact}</div>
    `;
  }

  function renderTissuesSection() {
    const md = getMD();
    const tObj = md.tissuesSec.items[ui.tissue] || md.tissuesSec.items.striated;

    const pill = document.getElementById("tissue-active-pill");
    if (pill) pill.textContent = tObj.pill;

    ["striated", "smooth", "cardiac"].forEach((k) => {
      const lbl = document.getElementById(`lbl-tis-${k}`);
      if (lbl) lbl.textContent = md.tissuesSec.items[k].btn;
      const btn = document.getElementById(`btn-tis-${k}`);
      if (btn) btn.classList.toggle("active", ui.tissue === k);
    });

    renderDetailCard("tissue-card-1", tObj.card1, "🔬");
    renderDetailCard("tissue-card-2", tObj.card2, "📍");

    const reader = document.getElementById("tissue-reader-body");
    if (reader) {
      reader.innerHTML = `<h3 class="detail-title" style="margin-top:0">${md.tissuesSec.readerHeading}</h3>`;
      md.tissuesSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        reader.appendChild(div);
      });
    }
  }

  function renderPairSection() {
    const md = getMD();
    renderDetailCard("pair-card-1", md.pairSec.card1, "💪");
    renderDetailCard("pair-card-2", md.pairSec.card2, "🦴");

    const deg = Math.round(ui.armAngle);
    const stateTxt =
      deg < 75 ? md.pairSec.states.flex : deg > 125 ? md.pairSec.states.ext : md.pairSec.states.mid;
    const pill = document.getElementById("arm-angle-pill");
    if (pill) pill.textContent = `${stateTxt} • ${deg}°`;

    const slider = document.getElementById("arm-slider");
    if (slider && document.activeElement !== slider) slider.value = String(deg);

    const autoBtn = document.getElementById("btn-arm-auto");
    if (autoBtn) autoBtn.classList.toggle("active", ui.armAuto);

    document.querySelectorAll("[data-arm]").forEach((b) => {
      const v = Number(b.getAttribute("data-arm"));
      b.classList.toggle("active", !ui.armAuto && Math.abs(v - deg) < 12);
    });
  }

  function renderMechSection() {
    const md = getMD();
    renderDetailCard("mech-card-1", md.mechSec.card1, "⚡");
    renderDetailCard("mech-card-2", md.mechSec.card2, "🧪");

    const pill = document.getElementById("mech-status-pill");
    if (pill) pill.textContent = md.mechSec.pills[ui.fatigueMode];

    ["normal", "cramp"].forEach((k) => {
      const btn = document.getElementById(`btn-fat-${k}`);
      if (btn) btn.classList.toggle("active", ui.fatigueMode === k);
    });
  }

  function renderVaultSection() {
    const md = getMD();

    const tblWrap = document.getElementById("muscle-comp-table");
    if (tblWrap) {
      const h = md.vaultSec.compHeaders;
      const rowsHtml = md.vaultSec.compRows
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
      md.vaultSec.qas.forEach((item, idx) => {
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

    const qBoxEl = document.getElementById("mus-quiz-box");
    if (!qBoxEl) return;
    const quizObj = md.vaultSec.quiz;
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
        <button id="btn-mus-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-mus-quiz-restart");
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
        <button id="btn-mus-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-mus-quiz-next");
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
    const md = getMD();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? md.toggles.fsExit : md.toggles.fsEnter;
    });
  }

  function syncMusUI() {
    const md = getMD();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("mus-chapter-badge", md.chapterBadge);
    setText("mus-title", md.title);
    setText("mus-subtitle", md.subtitle);

    setText("jmp-guide", md.jump.guide);
    setText("jmp-tissues", md.jump.tissues);
    setText("jmp-pair", md.jump.pair);
    setText("jmp-mechanism", md.jump.mechanism);
    setText("jmp-vault", md.jump.vault);

    setText("guide-eyebrow", md.guide.eyebrow);
    setText("guide-heading", md.guide.heading);
    setText("guide-intro", md.guide.intro);

    setText("tissue-eyebrow", md.tissuesSec.eyebrow);
    setText("tissue-heading", md.tissuesSec.heading);
    setText("tissue-subtitle", md.tissuesSec.subtitle);
    setText("lbl-tissue-sel-title", md.tissuesSec.selTitle);

    const spdBtn = document.getElementById("btn-tissue-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.tissueSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.tissueSlow));
    }
    setText("lbl-tissue-speed", ui.tissueSlow ? md.toggles.slowOn : md.toggles.slowOff);

    setText("pair-eyebrow", md.pairSec.eyebrow);
    setText("pair-heading", md.pairSec.heading);
    setText("pair-subtitle", md.pairSec.subtitle);
    setText("lbl-arm-control", md.pairSec.controlTitle);
    setText("preset-flex", md.pairSec.presets.flex);
    setText("preset-mid", md.pairSec.presets.mid);
    setText("preset-ext", md.pairSec.presets.ext);
    setText("btn-arm-auto", md.pairSec.presets.auto);

    setText("mech-eyebrow", md.mechSec.eyebrow);
    setText("mech-heading", md.mechSec.heading);
    setText("mech-subtitle", md.mechSec.subtitle);
    setText("lbl-mech-mode-title", md.mechSec.modeTitle);
    setText("lbl-fat-normal", md.mechSec.modes.normal);
    setText("lbl-fat-cramp", md.mechSec.modes.cramp);

    setText("vault-eyebrow", md.vaultSec.eyebrow);
    setText("vault-heading", md.vaultSec.heading);
    setText("vault-subtitle", md.vaultSec.subtitle);
    setText("comp-heading", md.vaultSec.compHeading);
    setText("qa-heading", md.vaultSec.qaHeading);

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${md.toggles.play}</span>`
          : `⏸ <span>${md.toggles.pause}</span>`;
      }
    };
    syncPause("btn-tissue-pause", ui.tissuePaused);
    syncPause("btn-pair-pause", ui.pairPaused);
    syncPause("btn-mech-pause", ui.mechPaused);

    syncFullscreenLabels();
    renderGuide();
    renderTissuesSection();
    renderPairSection();
    renderMechSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: HIGH-DETAIL MICROSCOPIC MUSCULAR TISSUE (FIG 6.11)
  // =========================================================
  function startTissueCanvas() {
    const canvas = document.getElementById("tissue-canvas");
    const box = document.getElementById("tissue-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 500;
    const LOG_H = 380;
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

    let lastTime = performance.now();
    let elapsed = 0;

    function drawStriated(ctx, isLight, cv, t) {
      const contract = (Math.sin(t * 2.4) + 1) / 2; // 0..1 smooth contraction
      const halfLen = 195 - contract * 22;
      const thick = 34 + contract * 4.5;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const bandDark = isLight ? "rgba(136,19,55,0.48)" : "rgba(136,19,55,0.62)";
      const bandLight = isLight ? "rgba(255,228,230,0.45)" : "rgba(255,228,230,0.22)";
      const nucCol = "#38bdf8";

      drawPillTag(ctx, 185, 22, cv.striatedTitle, rose, isLight, 8.2);

      const ys = [118, 178, 238];
      ys.forEach((cy, fIdx) => {
        const x1 = 250 - halfLen;
        const w = halfLen * 2;
        const grad = ctx.createLinearGradient(0, cy - thick / 2, 0, cy + thick / 2);
        grad.addColorStop(0, isLight ? "#fda4af" : "#f43f5e");
        grad.addColorStop(0.5, isLight ? "#e11d48" : "#be123c");
        grad.addColorStop(1, isLight ? "#9f1239" : "#881337");

        ctx.save();
        ctx.fillStyle = grad;
        ctx.strokeStyle = "#fda4af";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(x1, cy - thick / 2, w, thick, 10);
        ctx.fill();
        ctx.clip();

        // Crisp alternating Light & Dark Striation Bands
        const step = (w) / 22;
        for (let i = 0; i < 22; i++) {
          ctx.fillStyle = i % 2 === 0 ? bandDark : bandLight;
          ctx.fillRect(x1 + i * step, cy - thick / 2, step * 0.72, thick);
        }

        // Multiple Peripheral Oval Nuclei along top & bottom edges
        const nucPositions = [0.16, 0.42, 0.68, 0.88];
        nucPositions.forEach((np, nIdx) => {
          const nx = x1 + w * np;
          const ny = (nIdx + fIdx) % 2 === 0 ? cy - thick / 2 + 6 : cy + thick / 2 - 6;
          ctx.fillStyle = nucCol;
          ctx.beginPath();
          ctx.ellipse(nx, ny, 8.5, 3.6, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        // Outer fiber border
        ctx.strokeStyle = "#fda4af";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(x1, cy - thick / 2, w, thick, 10);
        ctx.stroke();
      });

      // Clean Leader-Line Callouts (zero overlap)
      drawCallout(ctx, 148, 106, 118, 62, cv.striatedLabels.bands, "#fbbf24", isLight, 8);
      drawCallout(ctx, 326, 104, 376, 62, cv.striatedLabels.nuclei, nucCol, isLight, 8);
      drawCallout(ctx, 250, 256, 250, 294, cv.striatedLabels.fiber, rose, isLight, 8);

      return cv.striatedHud;
    }

    function drawSmooth(ctx, isLight, cv, t) {
      const amber = isLight ? "#d97706" : "#f59e0b";
      const nucCol = "#38bdf8";
      drawPillTag(ctx, 185, 22, cv.smoothTitle, amber, isLight, 8.2);

      // Interlocking Spindle-Shaped Cells (Tapering Pointed Ends + Single Central Nucleus)
      const cells = [
        { cx: 185, cy: 126, phase: 0.0 },
        { cx: 315, cy: 146, phase: 0.9 },
        { cx: 195, cy: 178, phase: 1.8 },
        { cx: 305, cy: 202, phase: 2.7 },
        { cx: 210, cy: 234, phase: 3.6 },
      ];

      cells.forEach((c) => {
        const wave = (Math.sin(t * 1.4 - c.phase) + 1) / 2; // Slow involuntary wave
        const halfL = 112 - wave * 14;
        const halfH = 19 + wave * 3.5;

        const grad = ctx.createRadialGradient(c.cx, c.cy - 4, 4, c.cx, c.cy, halfL);
        grad.addColorStop(0, isLight ? "rgba(251,191,36,0.78)" : "rgba(245,158,11,0.72)");
        grad.addColorStop(1, isLight ? "rgba(180,83,9,0.52)" : "rgba(146,64,14,0.62)");

        ctx.fillStyle = grad;
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.cx - halfL, c.cy);
        ctx.quadraticCurveTo(c.cx, c.cy - halfH * 1.35, c.cx + halfL, c.cy);
        ctx.quadraticCurveTo(c.cx, c.cy + halfH * 1.35, c.cx - halfL, c.cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Single Central Oval Nucleus
        ctx.fillStyle = nucCol;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(c.cx, c.cy, 12, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      drawCallout(ctx, 118, 126, 110, 68, cv.smoothLabels.spindle, amber, isLight, 8);
      drawCallout(ctx, 315, 146, 384, 72, cv.smoothLabels.nucleus, nucCol, isLight, 8);
      drawCallout(ctx, 210, 248, 250, 294, cv.smoothLabels.noBands, "#56c99b", isLight, 8);

      return cv.smoothHud;
    }

    function drawCardiac(ctx, isLight, cv, t) {
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const rose = isLight ? "#c24b65" : "#e0637d";
      const gold = "#fbbf24";
      drawPillTag(ctx, 185, 22, cv.cardiacTitle, cyan, isLight, 8.2);

      // Rhythmic tireless heartbeat pulse
      const beatPhase = (t * 1.15) % 1;
      const beat = beatPhase < 0.25 ? Math.sin((beatPhase / 0.25) * Math.PI) : 0;
      const scale = 1 - beat * 0.04;

      ctx.save();
      ctx.translate(250, 178);
      ctx.scale(scale, 1 + beat * 0.04);
      ctx.translate(-250, -178);

      // Branched Cylindrical Network
      ctx.strokeStyle = isLight ? "rgba(194,75,101,0.78)" : "rgba(224,99,125,0.78)";
      ctx.lineWidth = 26;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      // Upper fiber
      ctx.moveTo(64, 126);
      ctx.lineTo(436, 126);
      // Lower fiber
      ctx.moveTo(64, 226);
      ctx.lineTo(436, 226);
      // Connecting oblique branches
      ctx.moveTo(156, 126);
      ctx.lineTo(222, 226);
      ctx.moveTo(298, 226);
      ctx.lineTo(356, 126);
      ctx.stroke();

      // Faint Striations along horizontal branches
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 2;
      for (let x = 78; x <= 422; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 114);
        ctx.lineTo(x, 138);
        ctx.moveTo(x, 214);
        ctx.lineTo(x, 238);
        ctx.stroke();
      }

      // Distinct Dark Intercalated Discs (Cell Junctions)
      const discs = [
        [142, 126], [284, 126], [392, 126],
        [130, 226], [262, 226], [386, 226],
      ];
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3.2;
      discs.forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(dx, dy - 13);
        ctx.lineTo(dx, dy + 13);
        ctx.stroke();
      });

      // Single Central Nucleus per Cardiac Cell
      const nuclei = [
        [104, 126], [214, 126], [338, 126],
        [176, 226], [326, 226],
      ];
      nuclei.forEach(([nx, ny]) => {
        ctx.fillStyle = cyan;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(nx, ny, 9.5, 4.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Approved Rhythmic Signal Arrow along Intercalated Disc junction
      const sigX = 76 + ((t * 1.15) % 1) * 320;
      drawArrow(ctx, sigX - 18, 126, sigX + 12, 126, gold, 5.5);

      ctx.restore();

      drawCallout(ctx, 192, 176, 110, 68, cv.cardiacLabels.branch, rose, isLight, 8);
      drawCallout(ctx, 284, 114, 376, 68, cv.cardiacLabels.disc, gold, isLight, 8);
      drawCallout(ctx, 326, 232, 250, 294, cv.cardiacLabels.nucleus, cyan, isLight, 8);

      return cv.cardiacHud;
    }

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.tissuePaused) {
        elapsed += dt * (ui.tissueSlow ? 0.45 : 1.0);
      }

      const isLight = BL.getState().theme === "light";
      const cv = getMD().canvas;
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      let hudTxt = "";
      if (ui.tissue === "striated") hudTxt = drawStriated(ctx, isLight, cv, elapsed);
      else if (ui.tissue === "smooth") hudTxt = drawSmooth(ctx, isLight, cv, elapsed);
      else hudTxt = drawCardiac(ctx, isLight, cv, elapsed);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 324, 476, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.4px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`🔬 ${hudTxt}`, 250, 349);

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: ANTAGONISTIC MUSCLE PAIR (BICEPS & TRICEPS)
  //   - Anatomically shaped Humerus, Radius & Ulna, Elbow Joint
  //   - White Tendons + Realistic Muscle Bulging & Relaxation
  //   - Approved Pull Arrow + Curved Forearm Motion Arrow
  // =========================================================
  function startPairCanvas() {
    const canvas = document.getElementById("pair-canvas");
    const box = document.getElementById("pair-canvas-box");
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
      width = Math.max(260, r.width);
      height = Math.max(210, r.height);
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
      if (!ui.pairPaused) {
        elapsed += dt;
        if (ui.armAuto) {
          // Smooth sinusoidal flexion <-> extension (42 deg .. 158 deg)
          const wave = (Math.sin(elapsed * 1.15) + 1) / 2;
          ui.armAngle = 42 + wave * 116;
          const deg = Math.round(ui.armAngle);
          const slider = document.getElementById("arm-slider");
          if (slider && document.activeElement !== slider) slider.value = String(deg);
          const md = getMD();
          const stTxt =
            deg < 75 ? md.pairSec.states.flex : deg > 125 ? md.pairSec.states.ext : md.pairSec.states.mid;
          const pill = document.getElementById("arm-angle-pill");
          if (pill) pill.textContent = `${stTxt} • ${deg}°`;
        }
      }

      const isLight = BL.getState().theme === "light";
      const lbl = getMD().canvas.pairLabels;
      const boneFill = isLight ? "#e2e8f0" : "#cbd5e1";
      const boneStroke = isLight ? "#64748b" : "#94a3b8";
      const rose = isLight ? "#c24b65" : "#e0637d";
      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const gold = "#fbbf24";
      const textCol = isLight ? "#162235" : "#e6effa";

      // Flexion factor: 1.0 = fully bent (35 deg), 0.0 = fully straight (165 deg)
      const flexFactor = Math.max(0, Math.min(1, (165 - ui.armAngle) / 130));
      const isFlexing = flexFactor > 0.58;
      const isExtending = flexFactor < 0.42;

      // Geometry: Shoulder (156, 62), Elbow (156, 224)
      const shX = 156;
      const shY = 62;
      const elX = 156;
      const elY = 224;
      // Forearm angle measured upward from straight-down (0 rad = straight down, PI = folded up)
      const foreRad = ((180 - ui.armAngle) * Math.PI) / 180;
      const foreLen = 132;
      const wrX = elX + Math.sin(foreRad) * foreLen;
      const wrY = elY + Math.cos(foreRad) * foreLen;

      // Biceps insertion on Radius (front of forearm, 34px from elbow)
      const biInsX = elX + Math.sin(foreRad) * 34 + Math.cos(foreRad) * 6;
      const biInsY = elY + Math.cos(foreRad) * 34 - Math.sin(foreRad) * 6;

      // Triceps insertion on Ulna olecranon (back of elbow)
      const triInsX = elX - Math.sin(foreRad) * 14 - Math.cos(foreRad) * 8;
      const triInsY = elY - Math.cos(foreRad) * 14 + Math.sin(foreRad) * 8;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. HUMERUS (Upper Arm Bone)
      ctx.fillStyle = boneFill;
      ctx.strokeStyle = boneStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(shX - 9, shY, 18, elY - shY, 8);
      ctx.fill();
      ctx.stroke();
      drawDot(ctx, shX, shY, 13, boneFill, boneStroke, 2);

      // 2. RADIUS & ULNA (Forearm Bones rotating around Elbow Joint)
      ctx.save();
      ctx.translate(elX, elY);
      ctx.rotate(-foreRad);
      ctx.fillStyle = boneFill;
      ctx.strokeStyle = boneStroke;
      ctx.lineWidth = 1.8;
      // Radius
      ctx.beginPath();
      ctx.roundRect(-8, 0, 8, foreLen, 4);
      ctx.fill();
      ctx.stroke();
      // Ulna
      ctx.beginPath();
      ctx.roundRect(1, -12, 8, foreLen + 10, 4);
      ctx.fill();
      ctx.stroke();
      // Hand silhouette at wrist
      drawDot(ctx, 0, foreLen + 10, 11, boneFill, boneStroke, 1.8);
      ctx.restore();

      // Elbow Joint Pivot
      drawDot(ctx, elX, elY, 12, isLight ? "#f8fafc" : "#e2e8f0", gold, 2.2);

      // 3. WHITE FIBROUS TENDONS (Anchoring Muscles to Bones!)
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      // Biceps top & bottom tendon
      ctx.moveTo(shX + 10, shY + 8);
      ctx.lineTo(shX + 18, shY + 34);
      ctx.moveTo(shX + 20, elY - 30);
      ctx.lineTo(biInsX, biInsY);
      // Triceps top & bottom tendon
      ctx.moveTo(shX - 10, shY + 12);
      ctx.lineTo(shX - 18, shY + 38);
      ctx.moveTo(shX - 18, elY - 24);
      ctx.lineTo(triInsX, triInsY);
      ctx.stroke();

      // 4. BICEPS MUSCLE (Front / Right of Humerus — Bulges during Flexion!)
      const biBulge = 14 + flexFactor * 16;
      const biGrad = ctx.createRadialGradient(shX + 24, 142, 4, shX + 20, 142, biBulge + 18);
      biGrad.addColorStop(0, isFlexing ? "#fb7185" : "rgba(224,99,125,0.68)");
      biGrad.addColorStop(1, isFlexing ? "#be123c" : "rgba(159,18,57,0.58)");
      ctx.fillStyle = biGrad;
      ctx.strokeStyle = isFlexing ? gold : "#fda4af";
      ctx.lineWidth = isFlexing ? 2.6 : 1.6;
      ctx.beginPath();
      ctx.moveTo(shX + 18, shY + 32);
      ctx.quadraticCurveTo(shX + 18 + biBulge, 140, shX + 20, elY - 28);
      ctx.quadraticCurveTo(shX + 6, 140, shX + 18, shY + 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 5. TRICEPS MUSCLE (Back / Left of Humerus — Bulges during Extension!)
      const triBulge = 14 + (1 - flexFactor) * 15;
      const triGrad = ctx.createRadialGradient(shX - 24, 146, 4, shX - 20, 146, triBulge + 18);
      triGrad.addColorStop(0, isExtending ? "#fb7185" : "rgba(224,99,125,0.62)");
      triGrad.addColorStop(1, isExtending ? "#be123c" : "rgba(159,18,57,0.52)");
      ctx.fillStyle = triGrad;
      ctx.strokeStyle = isExtending ? gold : "#fda4af";
      ctx.lineWidth = isExtending ? 2.6 : 1.6;
      ctx.beginPath();
      ctx.moveTo(shX - 18, shY + 36);
      ctx.quadraticCurveTo(shX - 18 - triBulge, 144, shX - 18, elY - 22);
      ctx.quadraticCurveTo(shX - 6, 144, shX - 18, shY + 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 6. APPROVED DIRECTIONAL PULL ARROW + MOTION ARROW!
      if (isFlexing) {
        drawArrow(ctx, shX + 34 + biBulge * 0.4, 168, shX + 34 + biBulge * 0.4, 118, gold, 6);
        drawArrow(ctx, wrX + 14, wrY + 12, wrX + 6, wrY - 20, cyan, 5.5);
      } else if (isExtending) {
        drawArrow(ctx, shX - 34 - triBulge * 0.4, 174, shX - 34 - triBulge * 0.4, 124, gold, 6);
        drawArrow(ctx, wrX + 16, wrY - 14, wrX + 12, wrY + 18, cyan, 5.5);
      }

      // 7. CLEAN LEADER-LINE LABELS (Zero overlap)
      drawCallout(ctx, shX - 22, 134, 62, 112, lbl.triceps, isExtending ? gold : rose, isLight, 8);
      drawCallout(ctx, shX + 26, 132, 318, 92, lbl.biceps, isFlexing ? gold : rose, isLight, 8);
      drawCallout(ctx, shX, 92, 318, 56, lbl.humerus, boneStroke, isLight, 8);
      drawCallout(ctx, biInsX, biInsY, 344, 152, lbl.tendon, "#38bdf8", isLight, 8);
      drawCallout(ctx, elX, elY, 64, 244, lbl.elbow, gold, isLight, 8);
      drawCallout(ctx, (elX + wrX) / 2, (elY + wrY) / 2, 368, 256, lbl.radiusUlna, boneStroke, isLight, 8);

      // Bottom HUD
      const hudTxt = isFlexing ? lbl.flexion : isExtending ? lbl.extension : lbl.neutral;
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 316, 456, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.4px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`💪 ${hudTxt}`, 240, 341);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: CONTRACTILE PROTEINS (ACTIN & MYOSIN) & LACTIC ACID
  // =========================================================
  function startMechCanvas() {
    const canvas = document.getElementById("mech-canvas");
    const box = document.getElementById("mech-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
    const LOG_H = 360;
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
      if (!ui.mechPaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const ml = getMD().canvas.mechLabels;
      const isCramp = ui.fatigueMode === "cramp";

      const cyan = isLight ? "#0284c7" : "#38bdf8";
      const rose = isLight ? "#c24b65" : "#e0637d";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const orange = "#f97316";
      const textCol = isLight ? "#162235" : "#e6effa";

      // In Normal mode: smooth full sliding. In Cramp mode: locked tight + painful jitter!
      const slide = isCramp
        ? 0.84 + Math.sin(elapsed * 22) * 0.035
        : (Math.sin(elapsed * 2.1) + 1) / 2;

      const zLeft = 64 + slide * 44;
      const zRight = 416 - slide * 44;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Top Status Pill (clear of Smartboard button)
      drawPillTag(ctx, 184, 24, isCramp ? ml.crampTop : ml.normalTop, isCramp ? orange : mint, isLight, 8);

      // Background Sarcomere Box
      ctx.fillStyle = isCramp ? "rgba(249,115,22,0.10)" : "rgba(56,189,248,0.06)";
      ctx.strokeStyle = isCramp ? "rgba(249,115,22,0.45)" : "rgba(104,184,230,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(zLeft, 86, zRight - zLeft, 152, 8);
      ctx.fill();
      ctx.stroke();

      // Z-Lines (Left & Right Anchors)
      ctx.strokeStyle = gold;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(zLeft, 86);
      ctx.lineTo(zLeft, 238);
      ctx.moveTo(zRight, 86);
      ctx.lineTo(zRight, 238);
      ctx.stroke();

      // Thin ACTIN Filaments attached to Left & Right Z-Lines
      const actinYs = [106, 144, 182, 220];
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 4;
      actinYs.forEach((ay) => {
        ctx.beginPath();
        ctx.moveTo(zLeft, ay);
        ctx.lineTo(zLeft + 122, ay);
        ctx.moveTo(zRight, ay);
        ctx.lineTo(zRight - 122, ay);
        ctx.stroke();
      });

      // Thick MYOSIN Filaments in the Center with Cross-Bridge Heads
      const myosinYs = [125, 163, 201];
      ctx.strokeStyle = rose;
      ctx.lineWidth = 8;
      myosinYs.forEach((my) => {
        ctx.beginPath();
        ctx.moveTo(154, my);
        ctx.lineTo(326, my);
        ctx.stroke();

        // Subtle myosin cross-bridge heads gripping actin
        ctx.strokeStyle = "#fda4af";
        ctx.lineWidth = 2;
        for (let hx = 166; hx <= 314; hx += 24) {
          ctx.beginPath();
          ctx.moveTo(hx, my - 4);
          ctx.lineTo(hx + (hx < 240 ? -4 : 4), my - 11);
          ctx.moveTo(hx, my + 4);
          ctx.lineTo(hx + (hx < 240 ? -4 : 4), my + 11);
          ctx.stroke();
        }
        ctx.strokeStyle = rose;
        ctx.lineWidth = 8;
      });

      // Approved Inward Sliding Arrows during Contraction
      drawArrow(ctx, zLeft + 14, 72, zLeft + 52, 72, cyan, 5.2);
      drawArrow(ctx, zRight - 14, 72, zRight - 52, 72, cyan, 5.2);

      // Normal Mode: Green O₂/ATP Energy Dots | Cramp Mode: Accumulating Orange Lactic Acid Particles!
      if (!isCramp) {
        for (let i = 0; i < 6; i++) {
          const et = (elapsed * 0.4 + i / 6) % 1;
          const ex = 158 + et * 164;
          const ey = 114 + (i % 3) * 38 + Math.sin(elapsed * 4 + i) * 4;
          drawDot(ctx, ex, ey, 3.3, mint, "#ffffff", 0.6);
        }
      } else {
        const lacPts = [
          [168, 114], [212, 134], [268, 116], [308, 138],
          [184, 174], [240, 152], [292, 176], [220, 212], [274, 208],
        ];
        lacPts.forEach(([lx, ly], idx) => {
          const jx = Math.sin(elapsed * 16 + idx) * 2;
          const jy = Math.cos(elapsed * 14 + idx) * 2;
          drawDot(ctx, lx + jx, ly + jy, 4.8, orange, "#fef08a", 1.1);
        });
        drawPillTag(ctx, 240, 266, `⚠️ ${ml.lacticTag}`, orange, isLight, 8.2);
      }

      // Clean Labels
      drawPillTag(ctx, zLeft, 254, ml.zLine, gold, isLight, 7.6);
      drawPillTag(ctx, zRight, 254, ml.zLine, gold, isLight, 7.6);
      drawCallout(ctx, zLeft + 44, 106, 104, 52, ml.actin, cyan, isLight, 7.8);
      drawCallout(ctx, 240, 125, 366, 52, ml.myosin, rose, isLight, 7.8);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 304, 456, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.2px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(isCramp ? `🔥 ${ml.crampHud}` : `⚡ ${ml.normalHud}`, 240, 329);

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
          syncMusUI();
        });
      }
    };
    bindPause("btn-tissue-pause", "tissuePaused");
    bindPause("btn-pair-pause", "pairPaused");
    bindPause("btn-mech-pause", "mechPaused");

    const spdBtn = document.getElementById("btn-tissue-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.tissueSlow = !ui.tissueSlow;
        syncMusUI();
      });
    }

    document.querySelectorAll("[data-tissue]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.tissue = b.getAttribute("data-tissue") || "striated";
        renderTissuesSection();
      });
    });

    const armSlider = document.getElementById("arm-slider");
    if (armSlider) {
      armSlider.addEventListener("input", (e) => {
        ui.armAuto = false;
        ui.armAngle = Math.max(35, Math.min(165, Number(e.target.value) || 85));
        renderPairSection();
      });
    }

    document.querySelectorAll("[data-arm]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.armAuto = false;
        ui.armAngle = Number(b.getAttribute("data-arm")) || 85;
        renderPairSection();
      });
    });

    const autoBtn = document.getElementById("btn-arm-auto");
    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        ui.armAuto = !ui.armAuto;
        renderPairSection();
      });
    }

    document.querySelectorAll("[data-fatigue]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.fatigueMode = b.getAttribute("data-fatigue") || "normal";
        renderMechSection();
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
    bindFullscreen("btn-tissue-fs", "tissue-canvas-box");
    bindFullscreen("btn-pair-fs", "pair-canvas-box");
    bindFullscreen("btn-mech-fs", "mech-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncMusUI();
    BL.subscribe(syncMusUI);

    startTissueCanvas();
    startPairCanvas();
    startMechCanvas();
  });
})();
