(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT CIRCULATORY SYSTEM DICTIONARY
  // (Class 9–10 Academic Standard • English, Hindi & Bengali)
  // =========================================================
  const CIR_DICT = {
    en: {
      chapterBadge: "Chapter 05 • NCERT Complete",
      title: "Human Circulatory System — Guided NCERT Chapter",
      subtitle:
        "Class 9–10 NCERT Human Heart (Fig. 5.10), Double Circulation (Fig. 5.11), Blood Vessels, Blood Pressure, Platelets, Lymph & Exam Preparation",
      jump: {
        guide: "1. Core Concepts",
        heart: "2. Human Heart",
        double: "3. Double Circulation",
        vessels: "4. Vessels & Pressure",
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
        heartTitle: "HUMAN HEART (4 CHAMBERS) • NCERT FIG. 5.10",
        heartLabels: {
          venaCava: "Vena Cava",
          aorta: "Aorta",
          pulmArt: "Pulmonary Artery",
          pulmVein: "Pulmonary Vein",
          ra: "Right Atrium",
          rv: "Right Ventricle",
          la: "Left Atrium",
          lv: "Left Ventricle",
          septum: "Septum",
          valve: "Valves",
          systole: "Ventricular Systole (Pumping)",
          diastole: "Atrial Filling (Relaxation)",
        },
        heartHud: "Blue = Oxygen-Poor Blood (Right Side) • Red = Oxygen-Rich Blood (Left Side)",

        doubleTitle: "DOUBLE CIRCULATION • NCERT FIG. 5.11",
        doubleLabels: {
          lungs: "LUNGS (Capillaries)",
          heartBox: "HEART",
          body: "BODY ORGANS (Capillaries)",
          pulmArt: "Pulmonary Artery (O₂-Poor)",
          pulmVein: "Pulmonary Vein (O₂-Rich)",
          aorta: "Aorta (O₂-Rich)",
          venaCava: "Vena Cava (O₂-Poor)",
          pulmTag: "Pulmonary Circuit",
          sysTag: "Systemic Circuit",
        },
        doubleHud: "Blood passes through the heart TWICE in one complete cycle (Pulmonary + Systemic)",

        arteryTitle: "ARTERY • THICK ELASTIC WALL (HIGH PRESSURE)",
        arteryLabels: {
          thickWall: "Thick Muscular Elastic Wall",
          narrowLumen: "Narrow Lumen",
          highPress: "High-Pressure Flow",
        },
        arteryHud: "Carries blood AWAY from the heart at high pressure • No valves needed",

        veinTitle: "VEIN • THIN WALL WITH ONE-WAY VALVES",
        veinLabels: {
          thinWall: "Thinner Wall",
          wideLumen: "Wide Lumen",
          valve: "One-Way Valve",
          noBackflow: "Prevents Backflow",
        },
        veinHud: "Carries blood TOWARDS the heart at low pressure • Valves ensure one-way flow",

        capTitle: "CAPILLARY • 1-CELL THIN EXCHANGE WALL",
        capLabels: {
          thinWall: "1-Cell Thin Wall",
          o2Out: "O₂ & Glucose → Cells",
          co2In: "CO₂ & Waste → Blood",
          cells: "Surrounding Body Cells",
        },
        capHud: "Smallest blood vessels where material exchange happens between blood and cells",
      },
      guide: {
        eyebrow: "PART 1 • CORE CONCEPTS",
        heading: "Transportation in Human Beings — Blood, Heart & Lymph",
        intro:
          "Blood is a fluid connective tissue that transports food, oxygen, carbon dioxide, and nitrogenous wastes throughout the body. It is pumped continuously by the muscular heart through a closed network of blood vessels.",
        cards: [
          {
            tag: "CONCEPT 1 • BLOOD PLASMA & CELLS",
            title: "Fluid Medium & Oxygen Carriers",
            body: "Blood consists of a fluid medium called Plasma (transports dissolved food, CO₂, and nitrogenous wastes) in which cells are suspended. Red Blood Cells (RBCs) carry oxygen using Hemoglobin.",
          },
          {
            tag: "CONCEPT 2 • THE MUSCULAR PUMP",
            title: "The Four-Chambered Heart",
            body: "The heart is a muscular organ about the size of a clenched fist. Its four chambers prevent oxygen-rich blood from mixing with carbon-dioxide-rich blood.",
          },
          {
            tag: "CONCEPT 3 • BLOOD VESSELS",
            title: "Arteries, Veins & Capillaries",
            body: "Arteries carry blood away from the heart under high pressure, Veins return blood to the heart with valves, and 1-cell-thin Capillaries exchange materials with body cells.",
          },
          {
            tag: "CONCEPT 4 • LYMPH (TISSUE FLUID)",
            title: "The Second Transport Fluid",
            body: "Some plasma, proteins, and blood cells escape through capillary pores into intercellular spaces to form colourless Lymph. It carries digested fats from the intestine and drains excess fluid back into blood.",
          },
        ],
      },
      heartSec: {
        eyebrow: "PART 2 • NCERT FIG. 5.10",
        heading: "The Human Heart — Four Chambers, Septum & Valves",
        subtitle:
          "Observe how oxygen-poor (blue) and oxygen-rich (red) blood flow separately through the four chambers with every heartbeat",
        bpmTitle: "Heart Rate (Beats Per Minute)",
        presets: {
          sleep: "Sleep (56)",
          rest: "Rest (72)",
          walk: "Brisk Walk (110)",
          run: "Running (136)",
        },
        bpmStates: {
          low: "Deep Rest",
          normal: "Normal Rest",
          elevated: "Active",
          high: "Vigorous",
        },
        readerHeading: "NCERT Step-by-Step Pathway Through the Heart",
        card1: {
          tag: "KEY FEATURE 1 • SEPTUM",
          title: "Complete Separation of Oxygenated & Deoxygenated Blood",
          summary:
            "A thick muscular dividing wall called the Septum separates the right and left sides of the heart. This ensures oxygen-rich blood from the lungs never mixes with oxygen-poor blood from the body.",
          fact: "High oxygen delivery helps humans and birds maintain a constant body temperature.",
        },
        card2: {
          tag: "KEY FEATURE 2 • THICK VENTRICLES & VALVES",
          title: "Why Ventricles Have Thicker Walls Than Atria",
          summary:
            "Atria only push blood into the ventricles directly below them, so their walls are thinner. Ventricles must pump blood to the lungs and the entire body, so they have thick muscular walls. Valves prevent blood from flowing backward.",
          fact: "The Left Ventricle has the thickest muscular wall because it pumps blood to the whole body via the Aorta.",
        },
        notes: [
          {
            title: "1. Oxygen-Rich Blood Path (Left Side)",
            html: `<p>Oxygen-rich blood from the lungs enters the thin-walled <strong>Left Atrium</strong> via the <strong>Pulmonary Vein</strong>. When the left atrium contracts, blood moves into the <strong>Left Ventricle</strong>, which then contracts forcefully to pump it through the <strong>Aorta</strong> to the entire body.</p>`,
          },
          {
            title: "2. Oxygen-Poor Blood Path (Right Side)",
            html: `<p>Deoxygenated blood from the body enters the <strong>Right Atrium</strong> via the <strong>Vena Cava</strong>. As the right atrium contracts, blood flows into the <strong>Right Ventricle</strong>, which pumps it through the <strong>Pulmonary Artery</strong> to the lungs for oxygenation.</p>`,
          },
          {
            title: "3. Role of Heart Valves",
            html: `<p>One-way <strong>Valves</strong> between atria and ventricles (and at the exits of ventricles) ensure that blood flows in only one direction and never flows backward when chambers contract.</p>`,
          },
        ],
      },
      doubleSec: {
        eyebrow: "PART 3 • NCERT FIG. 5.11",
        heading: "Double Circulation — Pulmonary & Systemic Pathways",
        subtitle:
          "Trace how blood passes through the heart twice during one complete cycle — keeping oxygenated and deoxygenated blood completely separated",
        circuitTitle: "Focus Circulation Pathway",
        circuits: {
          both: "Both Circuits",
          pulmonary: "Pulmonary (Lungs)",
          systemic: "Systemic (Body)",
        },
        pills: {
          both: "Complete Double Circulation",
          pulmonary: "Pulmonary: Right Ventricle → Lungs → Left Atrium",
          systemic: "Systemic: Left Ventricle → Body → Right Atrium",
        },
        card1: {
          tag: "WHY DOUBLE CIRCULATION MATTERS",
          title: "High Energy Needs of Warm-Blooded Animals",
          summary:
            "In humans and birds, blood passes through the heart twice during each full cycle: once to the lungs (Pulmonary Circulation) and once to the rest of the body (Systemic Circulation). This provides a highly efficient oxygen supply needed to constantly generate energy and maintain body temperature.",
          fact: "Double Circulation = Pulmonary Circulation + Systemic Circulation.",
        },
        card2: {
          tag: "NCERT EVOLUTION • HEART CHAMBERS",
          title: "Heart Chambers Across Vertebrates",
          summary:
            "• Fishes (2-chambered): Blood goes to gills for oxygenation and directly to the body (Single Circulation).\n• Amphibians & most Reptiles (3-chambered): Tolerate some mixing of oxygenated and deoxygenated blood because their body temperature depends on the environment.\n• Birds & Mammals (4-chambered): Complete separation for high energy needs.",
          fact: "In fishes, blood passes through the heart only ONCE during each cycle.",
        },
      },
      vesselsSec: {
        eyebrow: "PART 4 • BLOOD VESSELS, PRESSURE & CLOTTING",
        heading: "Arteries, Veins & Capillaries — Structure, Blood Pressure & Platelets",
        subtitle:
          "Compare thick elastic arteries, valve-guarded veins, and 1-cell-thin exchange capillaries alongside NCERT Blood Pressure & Lymph",
        selTitle: "Select Blood Vessel Type",
        items: {
          artery: { btn: "Artery", pill: "Artery • High Pressure" },
          vein: { btn: "Vein (Valves)", pill: "Vein • Low Pressure + Valves" },
          capillary: { btn: "Capillary", pill: "Capillary • Material Exchange" },
        },
        card1: {
          tag: "NCERT BOX • BLOOD PRESSURE",
          title: "Systolic (120 mmHg) & Diastolic (80 mmHg)",
          summary:
            "The force that blood exerts against the wall of a vessel is called Blood Pressure. It is much greater in arteries than in veins. Pressure during ventricular contraction is Systolic Pressure (~120 mmHg), and during ventricular relaxation is Diastolic Pressure (~80 mmHg).",
          fact: "Blood pressure is measured using an instrument called a Sphygmomanometer. High blood pressure (Hypertension) is caused by constriction of arterioles.",
        },
        card2: {
          tag: "MAINTENANCE • PLATELETS & LYMPH",
          title: "Blood Clotting by Platelets & Role of Lymph",
          summary:
            "If a vessel is injured, leakage would cause a loss of pumping pressure. To prevent this, blood contains Platelet cells that circulate and clot the blood at the site of injury. Meanwhile, Lymph drains excess tissue fluid and transports absorbed fats from the intestine.",
          fact: "Platelets plug leaks automatically to maintain circulatory pressure.",
        },
      },
      vaultSec: {
        eyebrow: "PART 5 • REVISION & ASSESSMENT",
        heading: "Comparative Overview, Official NCERT Q&A & Chapter Assessment",
        subtitle:
          "Clear tabular comparison of Arteries, Veins, and Capillaries, official textbook questions, and an 8-question chapter evaluation",
        compHeading: "Comparative Overview of Arteries, Veins, and Capillaries",
        compHeaders: ["Feature", "Arteries", "Veins", "Capillaries"],
        compRows: [
          ["Direction of Flow", "Away from the heart to body organs", "From body organs back to the heart", "Connect arteries to veins inside tissues"],
          ["Wall Thickness", "Thick, muscular, and elastic", "Thinner, less muscular walls", "Extremely thin (only 1-cell thick)"],
          ["Blood Pressure", "High pressure (pulsatile)", "Low pressure (steady)", "Very low pressure for slow exchange"],
          ["Valves", "Absent (except at heart exit)", "Present to prevent backflow", "Absent"],
          ["Type of Blood", "Oxygen-rich (except Pulmonary Artery)", "Oxygen-poor (except Pulmonary Vein)", "Exchange of O₂, CO₂, nutrients & wastes"],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. What are the components of the transport system in human beings? What are the functions of these components? (NCERT In-Text)",
            a: "The main components are: (1) Heart: muscular pump that pushes blood throughout the body. (2) Blood: fluid connective tissue (plasma transports food, CO₂, wastes; RBCs transport O₂; platelets clot blood at injuries). (3) Blood Vessels (Arteries, Veins, Capillaries): closed tubes carrying blood. (4) Lymph: carries digested fats and drains excess tissue fluid.",
          },
          {
            q: "2. Why is it necessary to separate oxygenated and deoxygenated blood in mammals and birds? (NCERT In-Text)",
            a: "Mammals and birds are warm-blooded animals with very high energy needs because they constantly use energy to maintain a steady body temperature. Complete separation of oxygenated and deoxygenated blood ensures a highly efficient supply of oxygen to body cells.",
          },
          {
            q: "3. Describe Double Circulation in human beings. Why is it necessary? (NCERT Exercise)",
            a: "In humans, blood passes through the heart twice during one complete cycle: (1) Pulmonary Circulation (Right Ventricle → Lungs → Left Atrium) for oxygenation, and (2) Systemic Circulation (Left Ventricle → Body → Right Atrium) to deliver oxygen. It is necessary to prevent mixing of oxygenated and deoxygenated blood and meet high energy demands.",
          },
          {
            q: "4. What is the role of Platelets in blood? (NCERT Concept)",
            a: "Platelets are tiny blood cells that help clot blood at the site of an injury or wound. This plugs the leak, stops blood loss, and prevents a dangerous drop in circulatory pumping pressure.",
          },
          {
            q: "5. Why do ventricles have thicker muscular walls than atria? (NCERT Concept)",
            a: "Atria only need to push blood into the ventricles located just below them. Ventricles have to pump blood under high pressure to distant organs—the lungs and the entire body—so they require much thicker muscular walls.",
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
              q: "Which blood vessel carries oxygen-rich blood from the lungs into the Left Atrium of the heart?",
              options: ["Pulmonary Artery", "Pulmonary Vein", "Vena Cava", "Aorta"],
              answer: 1,
              explain: "The Pulmonary Vein is the only vein that carries oxygenated blood from the lungs to the Left Atrium.",
            },
            {
              q: "Which chamber of the human heart has the thickest muscular wall?",
              options: ["Right Atrium", "Left Atrium", "Right Ventricle", "Left Ventricle"],
              answer: 3,
              explain: "The Left Ventricle pumps oxygenated blood under high pressure to the entire body via the Aorta.",
            },
            {
              q: "What is the normal Systolic and Diastolic blood pressure of a healthy human adult?",
              options: ["80 / 120 mmHg", "120 / 80 mmHg", "160 / 100 mmHg", "60 / 40 mmHg"],
              answer: 1,
              explain: "Normal systolic pressure (contraction) is ~120 mmHg and diastolic pressure (relaxation) is ~80 mmHg.",
            },
            {
              q: "Which instrument is used to measure human blood pressure?",
              options: ["Thermometer", "Barometer", "Sphygmomanometer", "Stethoscope"],
              answer: 2,
              explain: "Blood pressure is measured with a Sphygmomanometer.",
            },
            {
              q: "Why do Veins possess internal valves while Arteries do not?",
              options: [
                "Veins carry blood at very high pressure",
                "Veins carry blood at low pressure and valves prevent backflow",
                "Arteries carry deoxygenated blood",
                "Valves help veins absorb oxygen",
              ],
              answer: 1,
              explain: "Blood in veins is no longer under high pressure, so valves ensure one-way flow back to the heart.",
            },
            {
              q: "How many heart chambers do Fishes have, and how many times does blood pass through their heart in one cycle?",
              options: ["4 chambers, twice", "3 chambers, twice", "2 chambers, once", "2 chambers, twice"],
              answer: 2,
              explain: "Fishes have a 2-chambered heart and blood passes through it only once per cycle (Single Circulation).",
            },
            {
              q: "Which blood cells are responsible for clotting blood at the site of an injury?",
              options: ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma proteins only"],
              answer: 2,
              explain: "Platelets circulate in the blood and clot it at injury sites to stop bleeding and maintain pressure.",
            },
            {
              q: "What is the main function of Lymph (tissue fluid) in human beings?",
              options: [
                "Pumping blood to the lungs",
                "Carrying digested fats from the intestine and draining excess fluid back to blood",
                "Producing red blood cells",
                "Digesting proteins in the stomach",
              ],
              answer: 1,
              explain: "Lymph carries digested and absorbed fat from the intestine and drains excess fluid from extracellular space back into the blood.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 05 • संपूर्ण NCERT",
      title: "मानव परिसंचरण तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "कक्षा 9–10 NCERT मानव हृदय (चित्र 5.10), दोहरा परिसंचरण (चित्र 5.11), रक्त वाहिकाएँ, रक्तदाब, प्लेटलेट्स, लसीका एवं परीक्षा तैयारी",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        heart: "2. मानव हृदय",
        double: "3. दोहरा परिसंचरण",
        vessels: "4. वाहिकाएँ व रक्तदाब",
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
        heartTitle: "मानव हृदय (4 कोष्ठक) • NCERT चित्र 5.10",
        heartLabels: {
          venaCava: "महाशिरा",
          aorta: "महाधमनी",
          pulmArt: "फुफ्फुस धमनी",
          pulmVein: "फुफ्फुस शिरा",
          ra: "दायाँ आलिंद",
          rv: "दायाँ निलय",
          la: "बायाँ आलिंद",
          lv: "बायाँ निलय",
          septum: "विभाजिका (Septum)",
          valve: "वाल्व (कপাट)",
          systole: "निलय संकुचन (पंपिंग)",
          diastole: "आलिंद भराव (शिथिलन)",
        },
        heartHud: "नीला = विऑक्सीजनित रक्त (दायाँ भाग) • लाल = ऑक्सीजनित रक्त (बायाँ भाग)",

        doubleTitle: "दोहरा परिसंचरण • NCERT चित्र 5.11",
        doubleLabels: {
          lungs: "फेफड़े (केशिकाएँ)",
          heartBox: "हृदय",
          body: "शरीर के अंग (केशिकाएँ)",
          pulmArt: "फुफ्फुस धमनी (विऑक्सीजनित)",
          pulmVein: "फुफ्फुस शिरा (ऑक्सीजनित)",
          aorta: "महाधमनी (ऑक्सीजनित)",
          venaCava: "महाशिरा (विऑक्सीजनित)",
          pulmTag: "फुफ्फुसीय परिपथ",
          sysTag: "दैहिक परिपथ",
        },
        doubleHud: "एक पूर्ण चक्र में रक्त हृदय से दो बार गुजरता है (फुफ्फुसीय + दैहिक)",

        arteryTitle: "धमनी • मोटी लचीली भित्ति (उच्च दाब)",
        arteryLabels: {
          thickWall: "मोटी पेशीय लचीली भित्ति",
          narrowLumen: "सँकरी गुहा",
          highPress: "उच्च दाब प्रवाह",
        },
        arteryHud: "हृदय से अंगों की ओर उच्च दाब पर रक्त ले जाती है • वाल्व नहीं होते",

        veinTitle: "शिरा • पतली भित्ति व एकदिशीय वाल्व",
        veinLabels: {
          thinWall: "पतली भित्ति",
          wideLumen: "चौड़ी गुहा",
          valve: "एकदिशीय वाल्व",
          noBackflow: "उल्टा प्रवाह रोकता है",
        },
        veinHud: "अंगों से हृदय की ओर कम दाब पर रक्त लाती है • वाल्व एकदिशीय प्रवाह सुनिश्चित करते हैं",

        capTitle: "केशिका (Capillary) • एक-कोशिकीय पतली भित्ति",
        capLabels: {
          thinWall: "एक-कोशिकीय पतली भित्ति",
          o2Out: "O₂ व ग्लूकोज़ → कोशिकाएँ",
          co2In: "CO₂ व अपशिष्ट → रक्त",
          cells: "आसपास की शरीर कोशिकाएँ",
        },
        capHud: "सबसे पतली रक्त वाहिकाएँ जहाँ रक्त व कोशिकाओं के बीच पदार्थों का विनिमय होता है",
      },
      guide: {
        eyebrow: "भाग 1 • मूल अवधारणाएँ",
        heading: "मानव में वहन — रुधिर, हृदय एवं लसीका",
        intro:
          "रुधिर एक तरल संयोजी ऊतक है जो भोजन, ऑक्सीजन, कार्बन डाइऑक्साइड और नाइट्रोजनी अपशिष्टों का पूरे शरीर में वहन करता है। पेशीय हृदय इसे रक्त वाहिकाओं के बंद तंत्र में निरंतर पंप करता है।",
        cards: [
          {
            tag: "अवधारणा 1 • प्लाज़्मा व रक्त कोशिकाएँ",
            title: "तरल माध्यम और ऑक्सीजन वाहक",
            body: "रुधिर में प्लाज़्मा (भोजन, CO₂ व अपशिष्ट का वहन) होता है जिसमें कोशिकाएँ निलंबित रहती हैं। लाल रक्त कोशिकाएँ (RBC) हीमोग्लोबिन द्वारा ऑक्सीजन का वहन करती हैं।",
          },
          {
            tag: "अवधारणा 2 • पेशीय पंप",
            title: "चार कोष्ठकों वाला मानव हृदय",
            body: "हृदय हमारी मुट्ठी के आकार का एक पेशीय अंग है। इसके चार कोष्ठक ऑक्सीजन-प्रचुर रक्त को कार्बन डाइऑक्साइड-युक्त रक्त से मिलने से रोकते हैं।",
          },
          {
            tag: "अवधारणा 3 • रक्त वाहिकाएँ",
            title: "धमनी, शिरा व केशिकाएँ",
            body: "धमनियाँ उच्च दाब पर हृदय से रक्त ले जाती हैं, शिराएँ वाल्व की मदद से रक्त वापस लाती हैं, और एक-कोशिकीय पतली केशिकाएँ कोशिकाओं से पदार्थों का विनिमय करती हैं।",
          },
          {
            tag: "अवधारणा 4 • लसीका (ऊतक तरल)",
            title: "दूसरा वहन तरल",
            body: "केशिकाओं के छिद्रों से कुछ प्लाज़्मा, प्रोटीन व रक्त कोशिकाएँ बाहर निकलकर रंगहीन लसीका बनाती हैं। यह आंत्र से पचे हुए वसा का वहन करती है।",
          },
        ],
      },
      heartSec: {
        eyebrow: "भाग 2 • NCERT चित्र 5.10",
        heading: "मानव हृदय — चार कोष्ठक, विभाजिका एवं वाल्व",
        subtitle:
          "देखें कि प्रत्येक धड़कन के साथ विऑक्सीजनित (नीला) और ऑक्सीजनित (लाल) रक्त चारों कोष्ठकों से अलग-अलग कैसे बहता है",
        bpmTitle: "हृदय स्पंदन दर (प्रति मिनट धड़कन)",
        presets: {
          sleep: "नींद (56)",
          rest: "विश्राम (72)",
          walk: "तेज़ चलना (110)",
          run: "दौड़ना (136)",
        },
        bpmStates: {
          low: "गहरा विश्राम",
          normal: "सामान्य विश्राम",
          elevated: "सक्रिय",
          high: "अधिक श्रम",
        },
        readerHeading: "NCERT हृदय में रक्त प्रवाह का क्रमबद्ध विवरण",
        card1: {
          tag: "मुख्य विशेषता 1 • विभाजिका (Septum)",
          title: "ऑक्सीजनित व विऑक्सीजनित रक्त का पूर्ण पृथक्करण",
          summary:
            "हृदय के दाएँ और बाएँ भाग के बीच एक मोटी पेशीय विभाजिका (Septum) होती है, जो फेफड़ों से आए ऑक्सीजनित रक्त को शरीर के विऑक्सीजनित रक्त से मिलने नहीं देती।",
          fact: "इससे शरीर को उच्च दक्षता के साथ ऑक्सीजन मिलती है।",
        },
        card2: {
          tag: "मुख्य विशेषता 2 • मोटे निलय व वाल्व",
          title: "निलय की भित्ति आलिंद से मोटी क्यों होती है",
          summary:
            "आलिंद को रक्त केवल नीचे स्थित निलय में भेजना होता है। जबकि निलय को पूरे शरीर व फेफड़ों में रक्त पंप करना होता है, इसलिए निलय की पेशीय भित्ति मोटी होती है। वाल्व उल्टा प्रवाह रोकते हैं।",
          fact: "बाएँ निलय की भित्ति सबसे मोटी होती है क्योंकि यह महाधमनी द्वारा पूरे शरीर में रक्त पंप करता है।",
        },
        notes: [
          {
            title: "1. ऑक्सीजनित रक्त का मार्ग (बायाँ भाग)",
            html: `<p>फेफड़ों से ऑक्सीजन-प्रचुर रक्त <strong>फुफ्फुस शिरा</strong> द्वारा <strong>बाएँ आलिंद</strong> में आता है, फिर <strong>बाएँ निलय</strong> से संकुचित होकर <strong>महाधमनी</strong> द्वारा पूरे शरीर में पंप होता है।</p>`,
          },
          {
            title: "2. विऑक्सीजनित रक्त का मार्ग (दायाँ भाग)",
            html: `<p>शरीर से विऑक्सीजनित रक्त <strong>महाशिरा</strong> द्वारा <strong>दाएँ आलिंद</strong> में आता है, फिर <strong>दाएँ निलय</strong> से <strong>फुफ्फुस धमनी</strong> द्वारा ऑक्सीजन हेतु फेफड़ों में भेजा जाता है।</p>`,
          },
          {
            title: "3. हृदय के वाल्व की भूमिका",
            html: `<p>वाल्व सुनिश्चित करते हैं कि आलिंद या निलय के संकुचित होने पर रक्त कभी उल्टी दिशा में न बहे।</p>`,
          },
        ],
      },
      doubleSec: {
        eyebrow: "भाग 3 • NCERT चित्र 5.11",
        heading: "दोहरा परिसंचरण — फुफ्फुसीय एवं दैहिक परिपथ",
        subtitle:
          "देखें कि एक पूर्ण चक्र में रक्त हृदय से दो बार कैसे गुजरता है — ऑक्सीजनित व विऑक्सीजनित रक्त को अलग रखते हुए",
        circuitTitle: "परिसंचरण मार्ग चुनें",
        circuits: {
          both: "दोनों परिपथ",
          pulmonary: "फुफ्फुसीय (फेफड़े)",
          systemic: "दैहिक (शरीर)",
        },
        pills: {
          both: "संपूर्ण दोहरा परिसंचरण",
          pulmonary: "फुफ्फुसीय: दायाँ निलय → फेफड़े → बायाँ आलिंद",
          systemic: "दैहिक: बायाँ निलय → शरीर → दायाँ आलिंद",
        },
        card1: {
          tag: "दोहरे परिसंचरण का महत्व",
          title: "उच्च ऊर्जा की आवश्यकता वाले जीव",
          summary:
            "स्तनधारी और पक्षियों को अपने शरीर का तापक्रम बनाए रखने के लिए निरंतर उच्च ऊर्जा चाहिए। दोहरा परिसंचरण शरीर की कोशिकाओं को उच्च दक्षता से ऑक्सीजन की आपूर्ति सुनिश्चित करता है।",
          fact: "दोहरा परिसंचरण = फुफ्फुसीय परिसंचरण + दैहिक परिसंचरण।",
        },
        card2: {
          tag: "NCERT विकास • हृदय कोष्ठक",
          title: "विभिन्न कशेरुकियों में हृदय के कोष्ठक",
          summary:
            "• मछली (2 कोष्ठक): रक्त क्लोम (गिल्स) में ऑक्सीजनित होकर सीधे शरीर में जाता है (एकल परिसंचरण)।\n• उभयचर व सरीसृप (3 कोष्ठक): ऑक्सीजनित व विऑक्सीजनित रक्त का कुछ मिलना सहन कर लेते हैं।\n• पक्षी व स्तनधारी (4 कोष्ठक): पूर्ण पृथक्करण।",
          fact: "मछली में एक चक्र में रक्त हृदय से केवल एक बार गुजरता है।",
        },
      },
      vesselsSec: {
        eyebrow: "भाग 4 • रक्त वाहिकाएँ, रक्तदाब एवं रक्त थक्का",
        heading: "धमनी, शिरा व केशिका — संरचना, रक्तदाब एवं प्लेटलेट्स",
        subtitle:
          "मोटी लचीली धमनी, वाल्व-युक्त शिरा और एक-कोशिकीय पतली केशिका की तुलना के साथ NCERT रक्तदाब व लसीका समझें",
        selTitle: "रक्त वाहिका का प्रकार चुनें",
        items: {
          artery: { btn: "धमनी (Artery)", pill: "धमनी • उच्च दाब" },
          vein: { btn: "शिरा (वाल्व युक्त)", pill: "शिरा • कम दाब + वाल्व" },
          capillary: { btn: "केशिका (Capillary)", pill: "केशिका • पदार्थ विनिमय" },
        },
        card1: {
          tag: "NCERT बॉक्स • रक्तदाब (Blood Pressure)",
          title: "प्रकुंचन (120 mmHg) व अनुशिथिलन (80 mmHg)",
          summary:
            "रक्त वाहिकाओं की भित्ति के विरुद्ध लगने वाले दाब को रक्तदाब कहते हैं। निलय प्रकुंचन (संकुचन) के समय दाब लगभग 120 mmHg तथा निलय अनुशिथिलन (शिथिलन) के समय लगभग 80 mmHg होता है।",
          fact: "रक्तदाब को 'स्फ़िग्मोमैनोमीटर (Sphygmomanometer)' नामक यंत्र से मापा जाता है।",
        },
        card2: {
          tag: "अनुरक्षण • प्लेटलेट्स व लसीका",
          title: "प्लेटलेट्स द्वारा रक्त का थक्का बनना व लसीका",
          summary:
            "चोट लगने पर रक्तस्राव से पंपिंग दाब कम हो सकता है। इसे रोकने के लिए रक्त में प्लेटलेट्स कोशिकाएँ होती हैं जो चोट के स्थान पर रक्त का थक्का बनाकर मार्ग अवरुद्ध कर देती हैं।",
          fact: "प्लेटलेट्स रक्तस्राव रोककर परिसंचरण दाब को बनाए रखती हैं।",
        },
      },
      vaultSec: {
        eyebrow: "भाग 5 • पुनरावृत्ति एवं मूल्यांकन",
        heading: "तुलनात्मक सारणी, आधिकारिक NCERT प्रश्न-उत्तर व अध्याय मूल्यांकन",
        subtitle: "धमनी, शिरा और केशिका की स्पष्ट तुलना, पाठ्यपुस्तक प्रश्न-उत्तर और 8 प्रश्नों का मूल्यांकन",
        compHeading: "धमनी, शिरा और केशिकाओं की तुलनात्मक सारणी",
        compHeaders: ["विशेषता", "धमनी (Artery)", "शिरा (Vein)", "केशिका (Capillary)"],
        compRows: [
          ["रक्त प्रवाह की दिशा", "हृदय से शरीर के अंगों की ओर", "शरीर के अंगों से हृदय की ओर", "ऊतकों में धमनी को शिरा से जोड़ती है"],
          ["भित्ति की मोटाई", "मोटी, पेशीय और लचीली", "पतली और कम पेशीय", "अत्यंत पतली (एक-कोशिकीय मोटी)"],
          ["रक्तदाब", "उच्च दाब", "कम दाब", "अति निम्न दाब (विनिमय हेतु)"],
          ["वाल्व", "अनुपस्थित", "उपस्थित (उल्टा प्रवाह रोकने हेतु)", "अनुपस्थित"],
          ["रक्त का प्रकार", "ऑक्सीजनित (फुफ्फुस धमनी अपवाद)", "विऑक्सीजनित (फुफ्फुस शिरा अपवाद)", "O₂, CO₂ व पोषक तत्वों का विनिमय"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. मानव में वहन तंत्र के घटक कौन से हैं? इन घटकों के क्या कार्य हैं? (NCERT)",
            a: "(1) हृदय: रक्त को पूरे शरीर में पंप करता है। (2) रुधिर: प्लाज़्मा भोजन, CO₂ व अपशिष्ट ले जाता है; RBC ऑक्सीजन ले जाती हैं; प्लेटलेट्स थक्का बनाती हैं। (3) रक्त वाहिकाएँ (धमनी, शिरा, केशिका): रक्त का परिवहन। (4) लसीका: पचे वसा का वहन व अतिरिक्त तरल की वापसी।",
          },
          {
            q: "2. स्तनधारी तथा पक्षियों में ऑक्सीजनित तथा विऑक्सीजनित रुधिर को अलग करना क्यों आवश्यक है? (NCERT)",
            a: "स्तनधारी और पक्षियों को शरीर का तापक्रम बनाए रखने के लिए निरंतर उच्च ऊर्जा की आवश्यकता होती है। दोनों प्रकार के रक्त को अलग रखने से शरीर को उच्च दक्षता के साथ ऑक्सीजन की आपूर्ति होती है।",
          },
          {
            q: "3. मनुष्य में दोहरे परिसंचरण की व्याख्या कीजिए। यह क्यों आवश्यक है? (NCERT अभ्यास)",
            a: "मनुष्य में प्रत्येक चक्र में रक्त हृदय से दो बार गुजरता है—फुफ्फुसीय परिसंचरण (फेफड़ों तक) और दैहिक परिसंचरण (पूरे शरीर तक)। यह ऑक्सीजनित व विऑक्सीजनित रक्त को मिलने से रोकता है और उच्च ऊर्जा आवश्यकताओं की पूर्ति करता है।",
          },
          {
            q: "4. रुधिर में प्लेटलेट्स की क्या भूमिका है? (NCERT)",
            a: "चोट लगने पर प्लेटलेट्स रक्त का थक्का बनाकर रक्तस्राव रोकती हैं और परिसंचरण तंत्र के पंपिंग दाब को गिरने से बचाती हैं।",
          },
          {
            q: "5. निलय की पेशीय भित्ति आलिंद की तुलना में मोटी क्यों होती है? (NCERT)",
            a: "निलय को पूरे शरीर और फेफड़ों में उच्च दाब के साथ रक्त पंप करना होता है, जबकि आलिंद केवल नीचे स्थित निलय में रक्त भेजते हैं।",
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
              q: "कौन-सी रक्त वाहिका फेफड़ों से ऑक्सीजनित रक्त को बाएँ आलिंद में लाती है?",
              options: ["फुफ्फुस धमनी", "फुफ्फुस शिरा", "महाशिरा", "महाधमनी"],
              answer: 1,
              explain: "फुफ्फुस शिरा फेफड़ों से ऑक्सीजनित रक्त बाएँ आलिंद में लाती है।",
            },
            {
              q: "मानव हृदय के किस कोष्ठक की पेशीय भित्ति सबसे मोटी होती है?",
              options: ["दायाँ आलिंद", "बायाँ आलिंद", "दायाँ निलय", "बायाँ निलय"],
              answer: 3,
              explain: "बायाँ निलय महाधमनी द्वारा पूरे शरीर में रक्त पंप करता है।",
            },
            {
              q: "स्वस्थ वयस्क मनुष्य का सामान्य प्रकुंचन व अनुशिथिलन रक्तदाब कितना होता है?",
              options: ["80 / 120 mmHg", "120 / 80 mmHg", "160 / 100 mmHg", "60 / 40 mmHg"],
              answer: 1,
              explain: "सामान्य प्रकुंचन दाब ~120 mmHg और अनुशिथिलन दाब ~80 mmHg होता है।",
            },
            {
              q: "रक्तदाब मापने के लिए किस यंत्र का उपयोग किया जाता है?",
              options: ["थर्मामीटर", "बैरोमीटर", "स्फ़िग्मोमैनोमीटर", "स्टेथोस्कोप"],
              answer: 2,
              explain: "रक्तदाब को स्फ़िग्मोमैनोमीटर से मापा जाता है।",
            },
            {
              q: "शिराओं में वाल्व क्यों होते हैं जबकि धमनियों में नहीं?",
              options: [
                "शिराओं में दाब अधिक होता है",
                "शिराओं में दाब कम होता है और वाल्व उल्टा प्रवाह रोकते हैं",
                "धमनियाँ अशुद्ध रक्त ले जाती हैं",
                "वाल्व ऑक्सीजन सोखते हैं",
              ],
              answer: 1,
              explain: "वाल्व सुनिश्चित करते हैं कि कम दाब वाला रक्त केवल हृदय की दिशा में बहे।",
            },
            {
              q: "मछली के हृदय में कितने कोष्ठक होते हैं और एक चक्र में रक्त हृदय से कितनी बार गुजरता है?",
              options: ["4 कोष्ठक, दो बार", "3 कोष्ठक, दो बार", "2 कोष्ठक, एक बार", "2 कोष्ठक, दो बार"],
              answer: 2,
              explain: "मछली में 2-कोष्ठकीय हृदय होता है और रक्त एक चक्र में केवल एक बार हृदय से गुजरता है।",
            },
            {
              q: "चोट के स्थान पर रक्त का थक्का जमाने का कार्य कौन-सी कोशिकाएँ करती हैं?",
              options: ["लाल रक्त कोशिकाएँ", "श्वेत रक्त कोशिकाएँ", "प्लेटलेट्स", "केवल प्लाज़्मा"],
              answer: 2,
              explain: "प्लेटलेट्स चोट के स्थान पर रक्त का थक्का बनाकर रक्तस्राव रोकती हैं।",
            },
            {
              q: "मानव शरीर में लसीका (Lymph) का मुख्य कार्य क्या है?",
              options: [
                "फेफड़ों में रक्त पंप करना",
                "आंत्र से पचे हुए वसा का वहन करना व अतिरिक्त तरल रक्त में लौटाना",
                "RBC बनाना",
                "आमाशय में प्रोटीन पचाना",
              ],
              answer: 1,
              explain: "लसीका पचे व अवशोषित वसा का वहन करती है और अतिरिक्त ऊतक तरल को रक्त में वापस लाती है।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৫ • সম্পূর্ণ NCERT",
      title: "মানব সংবহনতন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "নবম–দশম শ্রেণির NCERT মানব হৃৎপিণ্ড (চিত্র 5.10), দ্বিসংবহন (চিত্র 5.11), রক্তনালী, রক্তচাপ, অণুচক্রিকা, লসিকা ও পরীক্ষার প্রস্তুতি",
      jump: {
        guide: "১. মূল ধারণা",
        heart: "২. মানব হৃৎপিণ্ড",
        double: "৩. দ্বিসংবহন",
        vessels: "৪. রক্তনালী ও চাপ",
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
        heartTitle: "মানব হৃৎপিণ্ড (৪ প্রকোষ্ঠ) • NCERT চিত্র 5.10",
        heartLabels: {
          venaCava: "মহাশিরা",
          aorta: "মহাধমনী",
          pulmArt: "ফুসফুসীয় ধমনী",
          pulmVein: "ফুসফুসীয় শিরা",
          ra: "ডান অলিন্দ",
          rv: "ডান নিলয়",
          la: "বাম অলিন্দ",
          lv: "বাম নিলয়",
          septum: "বিভেদক প্রাচীর (Septum)",
          valve: "কপাটিকা (Valves)",
          systole: "নিলয়ের সংকোচন (পাম্পিং)",
          diastole: "অলিন্দের পূরণ (প্রসারণ)",
        },
        heartHud: "নীল = অক্সিজেনবিহীন রক্ত (ডান দিক) • লাল = অক্সিজেনযুক্ত রক্ত (বাম দিক)",

        doubleTitle: "দ্বিসংবহন (Double Circulation) • NCERT চিত্র 5.11",
        doubleLabels: {
          lungs: "ফুসফুস (কৈশিক জালিকা)",
          heartBox: "হৃৎপিণ্ড",
          body: "দেহের অঙ্গ (কৈশিক জালিকা)",
          pulmArt: "ফুসফুসীয় ধমনী (O₂-বিহীন)",
          pulmVein: "ফুসফুসীয় শিরা (O₂-যুক্ত)",
          aorta: "মহাধমনী (O₂-যুক্ত)",
          venaCava: "মহাশিরা (O₂-বিহীন)",
          pulmTag: "ফুসফুসীয় সংবহন",
          sysTag: "সিস্টেমিক সংবহন",
        },
        doubleHud: "একটি পূর্ণ চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে দুইবার প্রবাহিত হয় (ফুসফুসীয় + সিস্টেমিক)",

        arteryTitle: "ধমনী • পুরু স্থিতিস্থাপক প্রাচীর (উচ্চ চাপ)",
        arteryLabels: {
          thickWall: "পুরু পেশীবহুল স্থিতিস্থাপক প্রাচীর",
          narrowLumen: "সরু গহ্বর",
          highPress: "উচ্চ চাপে প্রবাহ",
        },
        arteryHud: "হৃৎপিণ্ড থেকে উচ্চ চাপে দেহের অঙ্গে রক্ত নিয়ে যায় • কপাটিকা থাকে না",

        veinTitle: "শিরা • পাতলা প্রাচীর ও একমুখী কপাটিকা",
        veinLabels: {
          thinWall: "অপেক্ষাকৃত পাতলা প্রাচীর",
          wideLumen: "চওড়া গহ্বর",
          valve: "একমুখী কপাটিকা",
          noBackflow: "বিপরীত প্রবাহ আটকায়",
        },
        veinHud: "দেহের অঙ্গ থেকে কম চাপে হৃৎপিণ্ডে রক্ত ফেরায় • কপাটিকা একমুখী প্রবাহ নিশ্চিত করে",

        capTitle: "কৈশিক জালিকা • এক-কোষ পাতলা বিনিময় প্রাচীর",
        capLabels: {
          thinWall: "এক-কোষ পাতলা প্রাচীর",
          o2Out: "O₂ ও গ্লুকোজ → কোষে",
          co2In: "CO₂ ও বর্জ্য → রক্তে",
          cells: "পার্শ্ববর্তী দেহকোষ",
        },
        capHud: "ক্ষুদ্রতম রক্তনালী যেখানে রক্ত ও কোষের মধ্যে পদার্থের বিনিময় ঘটে",
      },
      guide: {
        eyebrow: "অংশ ১ • মূল ধারণা",
        heading: "মানবদেহে পরিবহন — রক্ত, হৃৎপিণ্ড ও লসিকা",
        intro:
          "রক্ত হলো এক প্রকার তরল যোগকলা যা খাদ্য, অক্সিজেন, কার্বন ডাই-অক্সাইড ও নাইট্রোজেনঘটিত বর্জ্য সারা দেহে পরিবহন করে। পেশীবহুল হৃৎপিণ্ড রক্তনালীর বদ্ধ জালিকার মাধ্যমে রক্তকে নিরন্তর পাম্প করে চলে।",
        cards: [
          {
            tag: "ধারণা ১ • রক্তরস ও রক্তকণিকা",
            title: "তরল মাধ্যম ও অক্সিজেন বাহক",
            body: "রক্তের তরল অংশ রক্তরস (Plasma) দ্রবীভূত খাদ্য, CO₂ ও বর্জ্য পরিবহন করে। লোহিত রক্তকণিকা (RBC) হিমোগ্লোবিনের সাহায্যে অক্সিজেন বহন করে।",
          },
          {
            tag: "ধারণা ২ • পেশীবহুল পাম্প",
            title: "চার প্রকোষ্ঠযুক্ত মানব হৃৎপিণ্ড",
            body: "হৃৎপিণ্ড আমাদের মুষ্ঠিবদ্ধ হাতের সমান আকৃতির পেশীবহুল অঙ্গ। এর চারটি প্রকোষ্ঠ অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তকে মিশে যাওয়া থেকে রক্ষা করে।",
          },
          {
            tag: "ধারণা ৩ • রক্তনালী",
            title: "ধমনী, শিরা ও কৈশিক জালিকা",
            body: "ধমনী উচ্চ চাপে হৃৎপিণ্ড থেকে রক্ত নিয়ে যায়, শিরা কপাটিকার সাহায্যে রক্ত ফিরিয়ে আনে এবং এক-কোষ পাতলা কৈশিক জালিকা কোষের সাথে পদার্থের বিনিময় ঘটায়।",
          },
          {
            tag: "ধারণা ৪ • লসিকা (কলারস)",
            title: "দ্বিতীয় পরিবহন তরল",
            body: "কৈশিক জালিকার সূক্ষ্ম ছিদ্র দিয়ে কিছু রক্তরস, প্রোটিন ও কোষ বেরিয়ে বর্ণহীন লসিকা (Lymph) তৈরি করে। এটি অন্ত্র থেকে পাচিত ফ্যাট পরিবহন করে।",
          },
        ],
      },
      heartSec: {
        eyebrow: "অংশ ২ • NCERT চিত্র 5.10",
        heading: "মানব হৃৎপিণ্ড — চারটি প্রকোষ্ঠ, বিভেদক প্রাচীর ও কপাটিকা",
        subtitle:
          "পর্যবেক্ষণ করুন কীভাবে প্রতিটি হৃৎস্পন্দনে অক্সিজেনবিহীন (নীল) ও অক্সিজেনযুক্ত (লাল) রক্ত চারটি প্রকোষ্ঠ দিয়ে আলাদাভাবে প্রবাহিত হয়",
        bpmTitle: "হৃৎস্পন্দনের হার (প্রতি মিনিটে স্পন্দন)",
        presets: {
          sleep: "ঘুম (56)",
          rest: "বিশ্রাম (72)",
          walk: "দ্রুত হাঁটা (110)",
          run: "দৌড়ানো (136)",
        },
        bpmStates: {
          low: "গভীর বিশ্রাম",
          normal: "স্বাভাবিক বিশ্রাম",
          elevated: "সক্রিয়",
          high: "কঠিন পরিশ্রম",
        },
        readerHeading: "NCERT অনুযায়ী হৃৎপিণ্ডে রক্তপ্রবাহের ধাপসমূহ",
        card1: {
          tag: "মূল বৈশিষ্ট্য ১ • বিভেদক প্রাচীর (Septum)",
          title: "অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তের পূর্ণ পৃথকীকরণ",
          summary:
            "হৃৎপিণ্ডের ডান ও বাম অংশের মাঝে পুরু পেশীবহুল বিভেদক প্রাচীর (Septum) থাকে, যা ফুসফুস থেকে আসা অক্সিজেনযুক্ত রক্তকে দেহের অক্সিজেনবিহীন রক্তের সাথে মিশতে দেয় না।",
          fact: "এর ফলে দেহের কোষে অত্যন্ত দক্ষতার সাথে অক্সিজেন পৌঁছায়।",
        },
        card2: {
          tag: "মূল বৈশিষ্ট্য ২ • পুরু নিলয় ও কপাটিকা",
          title: "অলিন্দের চেয়ে নিলয়ের প্রাচীর পুরু হয় কেন",
          summary:
            "অলিন্দ কেবল নিচের নিলয়ে রক্ত পাঠায় বলে এদের প্রাচীর পাতলা। কিন্তু নিলয়কে ফুসফুস ও সারা দেহে উচ্চ চাপে রক্ত পাম্প করতে হয়, তাই এদের প্রাচীর পুরু ও পেশীবহুল। কপাটিকা রক্তের বিপরীত প্রবাহ আটকায়।",
          fact: "বাম নিলয়ের প্রাচীর সবচেয়ে পুরু, কারণ এটি মহাধমনীর মাধ্যমে সারা দেহে রক্ত পাম্প করে।",
        },
        notes: [
          {
            title: "১. অক্সিজেনযুক্ত রক্তের পথ (বাম দিক)",
            html: `<p>ফুসফুস থেকে অক্সিজেনযুক্ত রক্ত <strong>ফুসফুসীয় শিরা</strong> দিয়ে <strong>বাম অলিন্দে</strong> আসে, এরপর <strong>বাম নিলয়</strong> থেকে সংকুচিত হয়ে <strong>মহাধমনী</strong> পথে সারা দেহে প্রবাহিত হয়।</p>`,
          },
          {
            title: "২. অক্সিজেনবিহীন রক্তের পথ (ডান দিক)",
            html: `<p>দেহের বিভিন্ন অংশ থেকে অক্সিজেনবিহীন রক্ত <strong>মহাশিরা</strong> দিয়ে <strong>ডান অলিন্দে</strong> আসে, এরপর <strong>ডান নিলয়</strong> থেকে <strong>ফুসফুসীয় ধমনী</strong> পথে অক্সিজেন গ্রহণের জন্য ফুসফুসে যায়।</p>`,
          },
          {
            title: "৩. কপাটিকার (Valves) ভূমিকা",
            html: `<p>অলিন্দ ও নিলয়ের মাঝে থাকা একমুখী <strong>কপাটিকা</strong> সংকোচনের সময় রক্তকে কখনো পেছনে ফিরে যেতে দেয় না।</p>`,
          },
        ],
      },
      doubleSec: {
        eyebrow: "অংশ ৩ • NCERT চিত্র 5.11",
        heading: "দ্বিসংবহন — ফুসফুসীয় ও সিস্টেমিক সংবহন",
        subtitle:
          "দেখুন কীভাবে একটি পূর্ণ চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে দুইবার প্রবাহিত হয়ে অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তকে সম্পূর্ণ আলাদা রাখে",
        circuitTitle: "সংবহন পথ নির্বাচন করুন",
        circuits: {
          both: "উভয় সংবহন",
          pulmonary: "ফুসফুসীয় (ফুসফুস)",
          systemic: "সিস্টেমিক (সারা দেহ)",
        },
        pills: {
          both: "সম্পূর্ণ দ্বিসংবহন",
          pulmonary: "ফুসফুসীয়: ডান নিলয় → ফুসফুস → বাম অলিন্দ",
          systemic: "সিস্টেমিক: বাম নিলয় → সারা দেহ → ডান অলিন্দ",
        },
        card1: {
          tag: "দ্বিসংবহনের প্রয়োজনীয়তা",
          title: "উষ্ণরক্তী প্রাণীদের উচ্চ শক্তির চাহিদা",
          summary:
            "পাখি ও স্তন্যপায়ী প্রাণীদের দেহের তাপমাত্রা স্থির রাখতে প্রচুর শক্তির প্রয়োজন হয়। দ্বিসংবহন পদ্ধতি অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তকে আলাদা রেখে কোষে সর্বাধিক অক্সিজেন সরবরাহ নিশ্চিত করে।",
          fact: "দ্বিসংবহন = ফুসফুসীয় সংবহন + সিস্টেমিক সংবহন।",
        },
        card2: {
          tag: "NCERT বিবর্তন • হৃৎপিণ্ডের প্রকোষ্ঠ",
          title: "বিভিন্ন মেরুদণ্ডী প্রাণীতে হৃৎপিণ্ডের প্রকোষ্ঠ",
          summary:
            "• মাছ (২-প্রকোষ্ঠ): রক্ত ফুলকায় অক্সিজেনযুক্ত হয়ে সরাসরি দেহে যায় (একসংবহন)।\n• উভচর ও অধিকাংশ সরীসৃপ (৩-প্রকোষ্ঠ): অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তের সামান্য মিশ্রণ সহ্য করতে পারে।\n• পাখি ও স্তন্যপায়ী (৪-প্রকোষ্ঠ): সম্পূর্ণ পৃথকীকরণ।",
          fact: "মাছের দেহে একটি চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে কেবল একবারই প্রবাহিত হয়।",
        },
      },
      vesselsSec: {
        eyebrow: "অংশ ৪ • রক্তনালী, রক্তচাপ ও রক্ততঞ্চন",
        heading: "ধমনী, শিরা ও কৈশিক জালিকা — গঠন, রক্তচাপ ও অণুচক্রিকা",
        subtitle:
          "পুরু স্থিতিস্থাপক ধমনী, কপাটিকাযুক্ত শিরা ও এক-কোষ পাতলা কৈশিক জালিকার সাথে NCERT রক্তচাপ ও লসিকা জানুন",
        selTitle: "রক্তনালীর ধরন নির্বাচন করুন",
        items: {
          artery: { btn: "ধমনী (Artery)", pill: "ধমনী • উচ্চ চাপ" },
          vein: { btn: "শিরা (কপাটিকাযুক্ত)", pill: "শিরা • কম চাপ + কপাটিকা" },
          capillary: { btn: "কৈশিক জালিকা", pill: "কৈশিক জালিকা • পদার্থ বিনিময়" },
        },
        card1: {
          tag: "NCERT বক্স • রক্তচাপ (Blood Pressure)",
          title: "সিস্টোলিক (120 mmHg) ও ডায়াস্টোলিক (80 mmHg)",
          summary:
            "রক্তনালীর প্রাচীরের ওপর রক্ত যে চাপ প্রয়োগ করে তাকে রক্তচাপ বলে। নিলয়ের সংকোচনকালীন চাপকে সিস্টোলিক চাপ (~120 mmHg) এবং প্রসারণকালীন চাপকে ডায়াস্টোলিক চাপ (~80 mmHg) বলে।",
          fact: "রক্তচাপ পরিমাপের যন্ত্রের নাম স্ফিগমোম্যানোমিটার (Sphygmomanometer)।",
        },
        card2: {
          tag: "রক্ষণাবক্ষণ • অণুচক্রিকা ও লসিকা",
          title: "অণুচক্রিকার রক্ততঞ্চন ও লসিকার কাজ",
          summary:
            "কোনো রক্তনালী কেটে গেলে রক্তক্ষরণের ফলে পাম্পিং চাপ কমে যেতে পারে। তা রুখতে রক্তের অণুচক্রিকা (Platelets) ক্ষতস্থানে রক্ত জমাট বাঁধিয়ে (Clotting) রক্তপাত বন্ধ করে।",
          fact: "অণুচক্রিকা ক্ষতস্থান বন্ধ করে সংবহনতন্ত্রের স্বাভাবিক চাপ বজায় রাখে।",
        },
      },
      vaultSec: {
        eyebrow: "অংশ ৫ • পুনর্বিবেচনা ও মূল্যায়ন",
        heading: "তুলনামূলক সারণি, সরকারি NCERT প্রশ্নোত্তর ও অধ্যায় মূল্যায়ন",
        subtitle: "ধমনী, শিরা ও কৈশিক জালিকার স্পষ্ট তুলনা, পাঠ্যবইয়ের প্রশ্নোত্তর এবং ৮টি প্রশ্নের মূল্যায়ন",
        compHeading: "ধমনী, শিরা ও কৈশিক জালিকার তুলনামূলক সারণি",
        compHeaders: ["বৈশিষ্ট্য", "ধমনী (Artery)", "শিরা (Vein)", "কৈশিক জালিকা (Capillary)"],
        compRows: [
          ["রক্তপ্রবাহের দিক", "হৃৎপিণ্ড থেকে দেহের অঙ্গে", "দেহের অঙ্গ থেকে হৃৎপিণ্ডে", "কলার ভেতরে ধমনী ও শিরার সংযোগ"],
          ["প্রাচীরের পুরুত্ব", "পুরু, পেশীবহুল ও স্থিতিস্থাপক", "অপেক্ষাকৃত পাতলা ও কম পেশীবহুল", "অত্যন্ত পাতলা (এক-কোষ পুরু)"],
          ["রক্তচাপ", "উচ্চ চাপ", "কম চাপ", "অতি নিম্ন চাপ (বিনিময়ের জন্য)"],
          ["কপাটিকা (Valves)", "অনুপস্থিত", "উপস্থিত (বিপরীত প্রবাহ রোধে)", "অনুপস্থিত"],
          ["রক্তের প্রকৃতি", "অক্সিজেনযুক্ত (ফুসফুসীয় ধমনী ব্যতিক্রম)", "অক্সিজেনবিহীন (ফুসফুসীয় শিরা ব্যতিক্রম)", "O₂, CO₂, পুষ্টি ও বর্জ্যের বিনিময়"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. মানবদেহে পরিবহন তন্ত্রের উপাদানগুলি কী কী এবং তাদের কাজ কী? (NCERT)",
            a: "(১) হৃৎপিণ্ড: সারা দেহে রক্ত পাম্প করে। (২) রক্ত: রক্তরস খাদ্য, CO₂ ও বর্জ্য বহন করে; RBC অক্সিজেন বহন করে; অণুচক্রিকা রক্ত জমাট বাঁধায়। (৩) রক্তনালী (ধমনী, শিরা, কৈশিক জালিকা): রক্ত পরিবহন করে। (৪) লসিকা: পাচিত ফ্যাট পরিবহন ও অতিরিক্ত তরল রক্তে ফেরায়।",
          },
          {
            q: "২. স্তন্যপায়ী ও পাখিদের দেহে অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্ত পৃথক রাখা প্রয়োজন কেন? (NCERT)",
            a: "স্তন্যপায়ী ও পাখিরা উষ্ণরক্তী প্রাণী; দেহের তাপমাত্রা স্থির রাখতে এদের প্রচুর শক্তির প্রয়োজন হয়। দুই ধরনের রক্ত আলাদা রাখলে কোষে অত্যন্ত দক্ষতার সাথে অক্সিজেন সরবরাহ হয়।",
          },
          {
            q: "৩. মানবদেহে দ্বিসংবহন (Double Circulation) ব্যাখ্যা করো। এটি কেন প্রয়োজনীয়? (NCERT অনুশীলনী)",
            a: "একটি পূর্ণ চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে দুইবার প্রবাহিত হয়—ফুসফুসীয় সংবহন (ফুসফুসে অক্সিজেন গ্রহণের জন্য) এবং সিস্টেমিক সংবহন (সারা দেহে অক্সিজেন পৌঁছে দেওয়ার জন্য)। এটি অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তের মিশ্রণ রোধ করে।",
          },
          {
            q: "৪. রক্তে অণুচক্রিকার (Platelets) ভূমিকা কী? (NCERT)",
            a: "ক্ষতস্থানে রক্ত জমাট বাঁধিয়ে (Clotting) অণুচক্রিকা রক্তপাত বন্ধ করে এবং সংবহনতন্ত্রের চাপ বজায় রাখে।",
          },
          {
            q: "৫. অলিন্দের তুলনায় নিলয়ের পেশীবহুল প্রাচীর পুরু হয় কেন? (NCERT)",
            a: "নিলয়কে ফুসফুস এবং সারা দেহে উচ্চ চাপে রক্ত পাম্প করতে হয়, কিন্তু অলিন্দ কেবল নিচের নিলয়ে রক্ত পাঠায়।",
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
              q: "কোন রক্তনালী ফুসফুস থেকে অক্সিজেনযুক্ত রক্ত বাম অলিন্দে নিয়ে আসে?",
              options: ["ফুসফুসীয় ধমনী", "ফুসফুসীয় শিরা", "মহাশিরা", "মহাধমনী"],
              answer: 1,
              explain: "ফুসফুসীয় শিরা ফুসফুস থেকে অক্সিজেনযুক্ত রক্ত বাম অলিন্দে নিয়ে আসে।",
            },
            {
              q: "মানব হৃৎপিণ্ডের কোন প্রকোষ্ঠের পেশীবহুল প্রাচীর সবচেয়ে পুরু?",
              options: ["ডান অলিন্দ", "বাম অলিন্দ", "ডান নিলয়", "বাম নিলয়"],
              answer: 3,
              explain: "বাম নিলয় মহাধমনীর মাধ্যমে সারা দেহে রক্ত পাম্প করে।",
            },
            {
              q: "সুস্থ প্রাপ্তবয়স্ক মানুষের স্বাভাবিক সিস্টোলিক ও ডায়াস্টোলিক রক্তচাপ কত?",
              options: ["80 / 120 mmHg", "120 / 80 mmHg", "160 / 100 mmHg", "60 / 40 mmHg"],
              answer: 1,
              explain: "স্বাভাবিক সিস্টোলিক চাপ ~120 mmHg এবং ডায়াস্টোলিক চাপ ~80 mmHg।",
            },
            {
              q: "মানুষের রক্তচাপ পরিমাপের যন্ত্রের নাম কী?",
              options: ["থার্মোমিটার", "ব্যারোমিটার", "স্ফিগমোম্যানোমিটার", "স্টেথোস্কোপ"],
              answer: 2,
              explain: "স্ফিগমোম্যানোমিটার দিয়ে রক্তচাপ মাপা হয়।",
            },
            {
              q: "শিরায় কপাটিকা (Valves) থাকে কিন্তু ধমনীতে থাকে না কেন?",
              options: [
                "শিরায় রক্তচাপ খুব বেশি",
                "শিরায় রক্তচাপ কম থাকে এবং কপাটিকা রক্তের বিপরীত প্রবাহ আটকায়",
                "ধমনী অশুদ্ধ রক্ত বহন করে",
                "কপাটিকা অক্সিজেন শোষণ করে",
              ],
              answer: 1,
              explain: "কপাটিকা কম চাপে থাকা রক্তকে কেবল হৃৎপিণ্ডের দিকেই প্রবাহিত হতে দেয়।",
            },
            {
              q: "মাছের হৃৎপিণ্ডে কয়টি প্রকোষ্ঠ থাকে এবং একটি চক্রে রক্ত কতবার হৃৎপিণ্ডে প্রবেশ করে?",
              options: ["৪টি প্রকোষ্ঠ, দুইবার", "৩টি প্রকোষ্ঠ, দুইবার", "২টি প্রকোষ্ঠ, একবার", "২টি প্রকোষ্ঠ, দুইবার"],
              answer: 2,
              explain: "মাছের ২-প্রকোষ্ঠযুক্ত হৃৎপিণ্ডে একটি চক্রে রক্ত কেবল একবারই প্রবেশ করে (একসংবহন)।",
            },
            {
              q: "ক্ষতস্থানে রক্ত জমাট বাঁধাতে কোন রক্তকণিকা সাহায্য করে?",
              options: ["লোহিত রক্তকণিকা", "শ্বেত রক্তকণিকা", "অণুচক্রিকা (Platelets)", "শুধু রক্তরস"],
              answer: 2,
              explain: "অণুচক্রিকা ক্ষতস্থানে রক্ততঞ্চন ঘটিয়ে রক্তপাত বন্ধ করে।",
            },
            {
              q: "মানবদেহে লসিকার (Lymph) প্রধান কাজ কী?",
              options: [
                "ফুসফুসে রক্ত পাম্প করা",
                "অন্ত্র থেকে পাচিত ফ্যাট পরিবহন ও অতিরিক্ত তরল রক্তে ফেরানো",
                "RBC তৈরি করা",
                "পাকস্থলীতে প্রোটিন হজম করা",
              ],
              answer: 1,
              explain: "লসিকা অন্ত্র থেকে পাচিত ফ্যাট পরিবহন করে এবং অতিরিক্ত কলারস রক্তে ফিরিয়ে আনে।",
            },
          ],
        },
      },
    },
  };

  const ui = {
    bpm: 72,
    heartPaused: false,
    heartSlow: false,

    doublePaused: false,
    circuit: "both", // "both" | "pulmonary" | "systemic"

    vesselPaused: false,
    vessel: "artery", // "artery" | "vein" | "capillary"

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getCD() {
    const lang = BL.getState().lang;
    return CIR_DICT[lang] || CIR_DICT.en;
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
    const cd = getCD();
    const el = document.getElementById("guide-cards");
    if (!el) return;
    el.innerHTML = "";
    cd.guide.cards.forEach((c) => {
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

  function renderHeartSection() {
    const cd = getCD();
    renderDetailCard("heart-card-1", cd.heartSec.card1, "❤️");
    renderDetailCard("heart-card-2", cd.heartSec.card2, "🛡️");

    const b = ui.bpm;
    const stTxt =
      b < 64
        ? cd.heartSec.bpmStates.low
        : b <= 85
        ? cd.heartSec.bpmStates.normal
        : b <= 120
        ? cd.heartSec.bpmStates.elevated
        : cd.heartSec.bpmStates.high;
    const pill = document.getElementById("bpm-pill");
    if (pill) pill.textContent = `${stTxt} • ${b} BPM`;

    const slider = document.getElementById("bpm-slider");
    if (slider && document.activeElement !== slider) slider.value = String(b);

    document.querySelectorAll("[data-bpm]").forEach((btn) => {
      const v = Number(btn.getAttribute("data-bpm"));
      btn.classList.toggle("active", Math.abs(v - b) < 10);
    });

    const reader = document.getElementById("heart-reader-body");
    if (reader) {
      reader.innerHTML = `<h3 class="detail-title" style="margin-top:0">${cd.heartSec.readerHeading}</h3>`;
      cd.heartSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        reader.appendChild(div);
      });
    }
  }

  function renderDoubleSection() {
    const cd = getCD();
    renderDetailCard("double-card-1", cd.doubleSec.card1, "🔄");
    renderDetailCard("double-card-2", cd.doubleSec.card2, "🐟");

    const pill = document.getElementById("circuit-pill");
    if (pill) pill.textContent = cd.doubleSec.pills[ui.circuit];

    ["both", "pulmonary", "systemic"].forEach((k) => {
      const lbl = document.getElementById(`lbl-cir-${k}`);
      if (lbl) lbl.textContent = cd.doubleSec.circuits[k];
      const btn = document.getElementById(`btn-cir-${k}`);
      if (btn) btn.classList.toggle("active", ui.circuit === k);
    });
  }

  function renderVesselsSection() {
    const cd = getCD();
    renderDetailCard("vessel-card-1", cd.vesselsSec.card1, "🩺");
    renderDetailCard("vessel-card-2", cd.vesselsSec.card2, "🩹");

    const pill = document.getElementById("vessel-active-pill");
    if (pill) pill.textContent = cd.vesselsSec.items[ui.vessel].pill;

    ["artery", "vein", "capillary"].forEach((k) => {
      const lbl = document.getElementById(`lbl-ves-${k}`);
      if (lbl) lbl.textContent = cd.vesselsSec.items[k].btn;
      const btn = document.getElementById(`btn-ves-${k}`);
      if (btn) btn.classList.toggle("active", ui.vessel === k);
    });
  }

  function renderVaultSection() {
    const cd = getCD();

    const tblWrap = document.getElementById("vessel-comp-table");
    if (tblWrap) {
      const h = cd.vaultSec.compHeaders;
      const rowsHtml = cd.vaultSec.compRows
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
      cd.vaultSec.qas.forEach((item, idx) => {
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

    const qBoxEl = document.getElementById("cir-quiz-box");
    if (!qBoxEl) return;
    const quizObj = cd.vaultSec.quiz;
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
        <button id="btn-cir-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-cir-quiz-restart");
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
        <button id="btn-cir-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-cir-quiz-next");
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
    const cd = getCD();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? cd.toggles.fsExit : cd.toggles.fsEnter;
    });
  }

  function syncCirUI() {
    const cd = getCD();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("cir-chapter-badge", cd.chapterBadge);
    setText("cir-title", cd.title);
    setText("cir-subtitle", cd.subtitle);

    setText("jmp-guide", cd.jump.guide);
    setText("jmp-heart", cd.jump.heart);
    setText("jmp-double", cd.jump.double);
    setText("jmp-vessels", cd.jump.vessels);
    setText("jmp-vault", cd.jump.vault);

    setText("guide-eyebrow", cd.guide.eyebrow);
    setText("guide-heading", cd.guide.heading);
    setText("guide-intro", cd.guide.intro);

    setText("heart-eyebrow", cd.heartSec.eyebrow);
    setText("heart-heading", cd.heartSec.heading);
    setText("heart-subtitle", cd.heartSec.subtitle);
    setText("lbl-bpm-control", cd.heartSec.bpmTitle);
    setText("preset-sleep", cd.heartSec.presets.sleep);
    setText("preset-rest", cd.heartSec.presets.rest);
    setText("preset-walk", cd.heartSec.presets.walk);
    setText("preset-run", cd.heartSec.presets.run);

    const spdBtn = document.getElementById("btn-heart-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.heartSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.heartSlow));
    }
    setText("lbl-heart-speed", ui.heartSlow ? cd.toggles.slowOn : cd.toggles.slowOff);

    setText("double-eyebrow", cd.doubleSec.eyebrow);
    setText("double-heading", cd.doubleSec.heading);
    setText("double-subtitle", cd.doubleSec.subtitle);
    setText("lbl-circuit-title", cd.doubleSec.circuitTitle);

    setText("vessels-eyebrow", cd.vesselsSec.eyebrow);
    setText("vessels-heading", cd.vesselsSec.heading);
    setText("vessels-subtitle", cd.vesselsSec.subtitle);
    setText("lbl-vessel-sel-title", cd.vesselsSec.selTitle);

    setText("vault-eyebrow", cd.vaultSec.eyebrow);
    setText("vault-heading", cd.vaultSec.heading);
    setText("vault-subtitle", cd.vaultSec.subtitle);
    setText("comp-heading", cd.vaultSec.compHeading);
    setText("qa-heading", cd.vaultSec.qaHeading);

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${cd.toggles.play}</span>`
          : `⏸ <span>${cd.toggles.pause}</span>`;
      }
    };
    syncPause("btn-heart-pause", ui.heartPaused);
    syncPause("btn-double-pause", ui.doublePaused);
    syncPause("btn-vessel-pause", ui.vesselPaused);

    syncFullscreenLabels();
    renderGuide();
    renderHeartSection();
    renderDoubleSection();
    renderVesselsSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: FOUR-CHAMBERED HUMAN HEART (NCERT FIG. 5.10)
  // =========================================================
  function startHeartCanvas() {
    const canvas = document.getElementById("heart-canvas");
    const box = document.getElementById("heart-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 500;
    const LOG_H = 420;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(230, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // Blood paths strictly inside Right Side (Blue) and Left Side (Red)
    const BLUE_PATH = [
      [172, 64], [186, 128], [198, 174], [202, 246], [224, 260], [226, 134], [218, 72],
    ];
    const RED_PATH = [
      [338, 138], [306, 162], [298, 248], [276, 260], [268, 134], [278, 64],
    ];

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.heartPaused) {
        elapsed += dt * (ui.bpm / 60) * (ui.heartSlow ? 0.45 : 1.0);
      }

      const isLight = BL.getState().theme === "light";
      const cv = getCD().canvas;
      const hl = cv.heartLabels;
      const blue = isLight ? "#0284c7" : "#38bdf8";
      const rose = isLight ? "#c24b65" : "#e0637d";
      const gold = "#fbbf24";
      const textCol = isLight ? "#162235" : "#e6effa";

      const phase = elapsed % 1;
      const systole = phase < 0.30 ? Math.sin((phase / 0.30) * Math.PI) : 0;
      const scale = 1 - systole * 0.032;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      drawPillTag(ctx, 184, 22, cv.heartTitle, rose, isLight, 8.2);
      drawPillTag(
        ctx,
        250,
        46,
        systole > 0.2 ? hl.systole : hl.diastole,
        systole > 0.2 ? gold : blue,
        isLight,
        7.8
      );

      // Animate whole heart with realistic systolic squeeze
      ctx.save();
      ctx.translate(250, 206);
      ctx.scale(scale, 1 + systole * 0.02);
      ctx.translate(-250, -206);

      // 1. GREAT VESSELS (Behind Heart Body)
      // Vena Cava (Blue, top-left)
      ctx.strokeStyle = blue;
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(172, 68);
      ctx.lineTo(186, 146);
      ctx.stroke();

      // Pulmonary Artery (Blue, exiting RV upward)
      ctx.strokeStyle = blue;
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(226, 178);
      ctx.lineTo(224, 86);
      ctx.lineTo(202, 72);
      ctx.stroke();

      // Aorta Arch (Red, exiting LV upward)
      ctx.strokeStyle = rose;
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(268, 178);
      ctx.lineTo(270, 82);
      ctx.quadraticCurveTo(286, 62, 306, 82);
      ctx.stroke();

      // Pulmonary Vein (Red, entering LA from right)
      ctx.strokeStyle = rose;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(342, 138);
      ctx.lineTo(304, 154);
      ctx.stroke();

      // 2. OUTER MUSCULAR HEART SILHOUETTE (3D Radial Shading)
      const hGrad = ctx.createRadialGradient(238, 190, 20, 250, 210, 128);
      hGrad.addColorStop(0, isLight ? "rgba(224,99,125,0.28)" : "rgba(224,99,125,0.34)");
      hGrad.addColorStop(1, isLight ? "rgba(136,19,55,0.48)" : "rgba(136,19,55,0.58)");
      ctx.fillStyle = hGrad;
      ctx.strokeStyle = "#fda4af";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(250, 124);
      ctx.bezierCurveTo(164, 112, 148, 224, 248, 316);
      ctx.bezierCurveTo(352, 224, 336, 112, 250, 124);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 3. FOUR DISTINCT CHAMBERS (Viewer-Left = Heart's Right [Blue], Viewer-Right = Heart's Left [Red])
      // Right Atrium (RA)
      ctx.fillStyle = "rgba(56,189,248,0.28)";
      ctx.strokeStyle = blue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(174, 144, 62, 48, 18);
      ctx.fill();
      ctx.stroke();

      // Right Ventricle (RV)
      ctx.beginPath();
      ctx.moveTo(178, 200);
      ctx.lineTo(240, 200);
      ctx.lineTo(240, 294);
      ctx.quadraticCurveTo(186, 266, 178, 200);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Left Atrium (LA)
      ctx.fillStyle = "rgba(224,99,125,0.32)";
      ctx.strokeStyle = rose;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(264, 144, 62, 48, 18);
      ctx.fill();
      ctx.stroke();

      // Left Ventricle (LV — Visually Thicker Muscular Wall!)
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(260, 200);
      ctx.lineTo(322, 200);
      ctx.quadraticCurveTo(314, 268, 260, 296);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 4. THICK CENTRAL SEPTUM (Complete Separation Wall)
      ctx.strokeStyle = gold;
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(250, 140);
      ctx.lineTo(250, 304);
      ctx.stroke();

      // 5. ONE-WAY AV VALVES (Open during Diastole, Snap Shut during Systole!)
      const vOpen = systole < 0.25 ? 8 : 0;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      // Tricuspid (Right)
      ctx.moveTo(192, 196);
      ctx.lineTo(208, 196 + vOpen);
      ctx.moveTo(226, 196);
      ctx.lineTo(210, 196 + vOpen);
      // Bicuspid (Left)
      ctx.moveTo(274, 196);
      ctx.lineTo(290, 196 + vOpen);
      ctx.moveTo(308, 196);
      ctx.lineTo(292, 196 + vOpen);
      ctx.stroke();

      // 6. ANIMATED BLOOD FLOW PARTICLES & APPROVED DIRECTIONAL ARROWS
      for (let i = 0; i < 6; i++) {
        const bt = (elapsed * 0.35 + i / 6) % 1;
        const [bx, by] = samplePolyline(BLUE_PATH, bt);
        drawDot(ctx, bx, by, 3.6, blue, "#ffffff", 0.7);

        const rt = (elapsed * 0.35 + i / 6 + 0.15) % 1;
        const [rx, ry] = samplePolyline(RED_PATH, rt);
        drawDot(ctx, rx, ry, 3.6, rose, "#ffffff", 0.7);
      }

      // Approved flow arrows
      drawArrow(ctx, 206, 186, 206, 214, blue, 4.8);
      drawArrow(ctx, 294, 186, 294, 214, rose, 4.8);
      drawArrow(ctx, 224, 122, 224, 94, blue, 4.8);
      drawArrow(ctx, 270, 122, 270, 94, rose, 4.8);

      ctx.restore();

      // 7. CLEAN LEADER-LINE CALLOUTS (Zero overlap)
      drawCallout(ctx, 174, 86, 76, 86, hl.venaCava, blue, isLight, 7.8);
      drawCallout(ctx, 202, 72, 92, 124, hl.pulmArt, blue, isLight, 7.8);
      drawCallout(ctx, 184, 168, 72, 176, hl.ra, blue, isLight, 7.8);
      drawCallout(ctx, 194, 246, 78, 254, hl.rv, blue, isLight, 7.8);

      drawCallout(ctx, 296, 74, 412, 82, hl.aorta, rose, isLight, 7.8);
      drawCallout(ctx, 336, 138, 424, 134, hl.pulmVein, rose, isLight, 7.8);
      drawCallout(ctx, 318, 174, 424, 182, hl.la, rose, isLight, 7.8);
      drawCallout(ctx, 306, 248, 420, 254, hl.lv, rose, isLight, 7.8);
      drawCallout(ctx, 250, 292, 250, 336, hl.septum, gold, isLight, 7.8);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 364, 476, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9.4px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`❤️ ${cv.heartHud}`, 250, 389);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: DOUBLE CIRCULATION SCHEMATIC (NCERT FIG. 5.11)
  // =========================================================
  function startDoubleCanvas() {
    const canvas = document.getElementById("double-canvas");
    const box = document.getElementById("double-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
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

    // Pulmonary Loop: Heart Right -> Left side up -> Lungs -> Right side down -> Heart Left
    const PULM_BLUE = [[218, 174], [116, 174], [116, 86], [204, 86]];
    const PULM_RED = [[276, 86], [364, 86], [364, 174], [262, 174]];

    // Systemic Loop: Heart Left -> Right side down -> Body -> Left side up -> Heart Right
    const SYS_RED = [[262, 206], [364, 206], [364, 294], [276, 294]];
    const SYS_BLUE = [[204, 294], [116, 294], [116, 206], [218, 206]];

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!ui.doublePaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const cv = getCD().canvas;
      const dl = cv.doubleLabels;
      const blue = isLight ? "#0284c7" : "#38bdf8";
      const rose = isLight ? "#c24b65" : "#e0637d";
      const gold = "#fbbf24";
      const textCol = isLight ? "#162235" : "#e6effa";

      const showPulm = ui.circuit === "both" || ui.circuit === "pulmonary";
      const showSys = ui.circuit === "both" || ui.circuit === "systemic";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      drawPillTag(ctx, 180, 22, cv.doubleTitle, gold, isLight, 8.2);

      const drawTube = (pts, col, active) => {
        ctx.save();
        ctx.globalAlpha = active ? 0.92 : 0.2;
        ctx.strokeStyle = col;
        ctx.lineWidth = active ? 8 : 5;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.stroke();
        ctx.restore();
      };

      drawTube(PULM_BLUE, blue, showPulm);
      drawTube(PULM_RED, rose, showPulm);
      drawTube(SYS_RED, rose, showSys);
      drawTube(SYS_BLUE, blue, showSys);

      // Animated Blood Cells along active circuits
      for (let i = 0; i < 4; i++) {
        const t = (elapsed * 0.28 + i / 4) % 1;
        if (showPulm) {
          const [pbx, pby] = samplePolyline(PULM_BLUE, t);
          drawDot(ctx, pbx, pby, 3.6, "#bae6fd", blue, 0.8);
          const [prx, pry] = samplePolyline(PULM_RED, t);
          drawDot(ctx, prx, pry, 3.6, "#fda4af", rose, 0.8);
        }
        if (showSys) {
          const [srx, sry] = samplePolyline(SYS_RED, t);
          drawDot(ctx, srx, sry, 3.6, "#fda4af", rose, 0.8);
          const [sbx, sby] = samplePolyline(SYS_BLUE, t);
          drawDot(ctx, sbx, sby, 3.6, "#bae6fd", blue, 0.8);
        }
      }

      // Approved Directional Arrows on Circuits
      if (showPulm) {
        drawArrow(ctx, 116, 146, 116, 114, blue, 5.5);
        drawArrow(ctx, 364, 114, 364, 146, rose, 5.5);
      }
      if (showSys) {
        drawArrow(ctx, 364, 234, 364, 266, rose, 5.5);
        drawArrow(ctx, 116, 266, 116, 234, blue, 5.5);
      }

      // Top Box: LUNGS
      ctx.fillStyle = isLight ? "rgba(2,132,199,0.12)" : "rgba(56,189,248,0.16)";
      ctx.strokeStyle = blue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(170, 62, 140, 44, 12);
      ctx.fill();
      ctx.stroke();
      ctx.font = "800 9.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(dl.lungs, 240, 88);

      // Center Box: 4-CHAMBERED HEART
      ctx.fillStyle = isLight ? "rgba(224,99,125,0.18)" : "rgba(224,99,125,0.22)";
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(194, 154, 92, 72, 14);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(240, 154);
      ctx.lineTo(240, 226);
      ctx.stroke();
      ctx.fillStyle = textCol;
      ctx.fillText(dl.heartBox, 240, 194);

      // Bottom Box: BODY ORGANS
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.16)";
      ctx.strokeStyle = rose;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(162, 272, 156, 44, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = textCol;
      ctx.fillText(dl.body, 240, 298);

      // Side Circuit Tags
      drawPillTag(ctx, 74, 130, dl.pulmTag, blue, isLight, 7.4);
      drawPillTag(ctx, 406, 250, dl.sysTag, rose, isLight, 7.4);

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 328, 456, 40, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.fillText(`🔄 ${cv.doubleHud}`, 240, 352);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: ARTERY, VEIN (VALVES) & CAPILLARY EXCHANGE
  // =========================================================
  function startVesselCanvas() {
    const canvas = document.getElementById("vessel-canvas");
    const box = document.getElementById("vessel-canvas-box");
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
      if (!ui.vesselPaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const cv = getCD().canvas;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const blue = isLight ? "#0284c7" : "#38bdf8";
      const mint = "#56c99b";
      const gold = "#fbbf24";
      const textCol = isLight ? "#162235" : "#e6effa";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      let hudTxt = "";

      if (ui.vessel === "artery") {
        drawPillTag(ctx, 186, 22, cv.arteryTitle, rose, isLight, 8);
        const pulse = Math.sin(elapsed * 5.2) * 3.5;

        // Thick Elastic Muscular Outer Wall
        ctx.fillStyle = isLight ? "rgba(194,75,101,0.34)" : "rgba(224,99,125,0.36)";
        ctx.strokeStyle = rose;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(42, 110 - pulse, 396, 136 + pulse * 2, 22);
        ctx.fill();
        ctx.stroke();

        // Narrow High-Pressure Inner Lumen
        ctx.fillStyle = isLight ? "#fff1f2" : "#2d0b16";
        ctx.beginPath();
        ctx.roundRect(42, 152 - pulse * 0.5, 396, 52 + pulse, 10);
        ctx.fill();

        // Fast High-Pressure RBCs
        for (let i = 0; i < 8; i++) {
          const x = 52 + ((elapsed * 180 + i * 50) % 376);
          const y = 178 + Math.sin(i * 2.1) * 12;
          drawDot(ctx, x, y, 5.2, rose, "#ffffff", 0.9);
        }

        drawCallout(ctx, 140, 128, 122, 68, cv.arteryLabels.thickWall, rose, isLight, 7.8);
        drawCallout(ctx, 292, 178, 356, 68, cv.arteryLabels.narrowLumen, gold, isLight, 7.8);
        hudTxt = cv.arteryHud;
      } else if (ui.vessel === "vein") {
        drawPillTag(ctx, 186, 22, cv.veinTitle, blue, isLight, 8);

        // Thinner Wall + Wide Lumen
        ctx.fillStyle = isLight ? "rgba(2,132,199,0.20)" : "rgba(56,189,248,0.22)";
        ctx.strokeStyle = blue;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(42, 118, 396, 120, 18);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isLight ? "#f0f9ff" : "#081c2e";
        ctx.beginPath();
        ctx.roundRect(42, 134, 396, 88, 10);
        ctx.fill();

        // One-Way Pocket Valve in Center opening & closing smoothly
        const vOpen = (Math.sin(elapsed * 3.2) + 1) / 2; // 0 = closed, 1 = open
        const gap = 4 + vOpen * 26;
        ctx.strokeStyle = gold;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(212, 134);
        ctx.quadraticCurveTo(234, 152, 248, 178 - gap * 0.5);
        ctx.moveTo(212, 222);
        ctx.quadraticCurveTo(234, 204, 248, 178 + gap * 0.5);
        ctx.stroke();

        // Approved One-Way Flow Arrow through Valve
        drawArrow(ctx, 176, 178, 286, 178, gold, 5.8);

        // Steady Low-Pressure Blood Cells
        for (let i = 0; i < 7; i++) {
          const x = 52 + ((elapsed * 95 + i * 56) % 376);
          const y = 178 + Math.sin(i * 1.9) * 18;
          drawDot(ctx, x, y, 4.8, blue, "#ffffff", 0.8);
        }

        drawCallout(ctx, 134, 126, 116, 68, cv.veinLabels.thinWall, blue, isLight, 7.8);
        drawCallout(ctx, 244, 162, 344, 68, cv.veinLabels.valve, gold, isLight, 7.8);
        hudTxt = cv.veinHud;
      } else {
        drawPillTag(ctx, 186, 22, cv.capTitle, mint, isLight, 8);

        // Surrounding Body Cells above & below Capillary
        for (let cx = 86; cx <= 394; cx += 62) {
          ctx.fillStyle = isLight ? "rgba(86,201,155,0.16)" : "rgba(86,201,155,0.14)";
          ctx.strokeStyle = mint;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(cx - 24, 72, 48, 34, 10);
          ctx.roundRect(cx - 24, 232, 48, 34, 10);
          ctx.fill();
          ctx.stroke();
        }

        // 1-Cell Thin Capillary Wall
        const capGrad = ctx.createLinearGradient(42, 170, 438, 170);
        capGrad.addColorStop(0, "rgba(224,99,125,0.26)");
        capGrad.addColorStop(1, "rgba(56,189,248,0.26)");
        ctx.fillStyle = capGrad;
        ctx.strokeStyle = "#fda4af";
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 4]);
        ctx.beginPath();
        ctx.roundRect(42, 146, 396, 46, 12);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        // Single-File RBCs changing from Red -> Blue as O₂ leaves!
        for (let i = 0; i < 6; i++) {
          const t = (elapsed * 0.22 + i / 6) % 1;
          const x = 56 + t * 368;
          drawDot(ctx, x, 169, 6.2, t < 0.5 ? rose : blue, "#ffffff", 0.9);
        }

        // Approved Exchange Arrows (O₂/Glucose Out -> Cells, CO₂/Waste In -> Blood)
        drawArrow(ctx, 166, 144, 166, 112, rose, 5);
        drawArrow(ctx, 314, 228, 314, 196, blue, 5);
        drawPillTag(ctx, 166, 126, cv.capLabels.o2Out, rose, isLight, 7.5);
        drawPillTag(ctx, 314, 212, cv.capLabels.co2In, blue, isLight, 7.5);

        hudTxt = cv.capHud;
      }

      // Bottom HUD
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(12, 304, 456, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 9px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`🩸 ${hudTxt}`, 240, 329);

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
          syncCirUI();
        });
      }
    };
    bindPause("btn-heart-pause", "heartPaused");
    bindPause("btn-double-pause", "doublePaused");
    bindPause("btn-vessel-pause", "vesselPaused");

    const spdBtn = document.getElementById("btn-heart-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.heartSlow = !ui.heartSlow;
        syncCirUI();
      });
    }

    const bpmSlider = document.getElementById("bpm-slider");
    if (bpmSlider) {
      bpmSlider.addEventListener("input", (e) => {
        ui.bpm = Math.max(48, Math.min(140, Number(e.target.value) || 72));
        renderHeartSection();
      });
    }

    document.querySelectorAll("[data-bpm]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.bpm = Number(b.getAttribute("data-bpm")) || 72;
        renderHeartSection();
      });
    });

    document.querySelectorAll("[data-circuit]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.circuit = b.getAttribute("data-circuit") || "both";
        renderDoubleSection();
      });
    });

    document.querySelectorAll("[data-vessel]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.vessel = b.getAttribute("data-vessel") || "artery";
        renderVesselsSection();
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
    bindFullscreen("btn-heart-fs", "heart-canvas-box");
    bindFullscreen("btn-double-fs", "double-canvas-box");
    bindFullscreen("btn-vessel-fs", "vessel-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncCirUI();
    BL.subscribe(syncCirUI);

    startHeartCanvas();
    startDoubleCanvas();
    startVesselCanvas();
  });
})();
