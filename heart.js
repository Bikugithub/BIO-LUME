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
        "Anatomical Human Heart with Select-and-Glow Panel, Valves & Conduction Filters (NCERT Fig. 5.10), Double Circulation (Fig. 5.11), Blood Vessels, Blood Components, WBC Classification & 4-Step Clotting Mechanism",
      jump: {
        guide: "1. Core Concepts",
        heart: "2. Human Heart",
        double: "3. Double Circulation",
        vessels: "4. Vessels & Pressure",
        blood: "5. Blood & Clotting",
        vault: "6. Table, Q&A & Assessment",
      },
      toggles: {
        pause: "Pause",
        play: "Resume",
        slowOn: "1× Normal",
        slowOff: "0.5× Slow",
        fsEnter: "Smartboard",
        fsExit: "Exit Full",
      },
      panelTitles: {
        heartFlow: "Tap Part to Glow",
        heartValves: "Tap Valve to Glow",
        heartCond: "Tap Node to Glow",
        blood: "Tap to Glow",
      },
      canvas: {
        heartLabels: {
          supVena: "Superior Vena Cava",
          infVena: "Inferior Vena Cava",
          aorta: "Aorta (Arch)",
          pulmArt: "Pulmonary Artery",
          pulmVein: "Pulmonary Veins",
          ra: "Right Atrium",
          rv: "Right Ventricle",
          la: "Left Atrium",
          lv: "Left Ventricle",
          septum: "Septum",
          tricuspid: "Tricuspid Valve",
          bicuspid: "Bicuspid (Mitral)",
          pulmValve: "Pulmonary Valve",
          aorticValve: "Aortic Valve",
          saNode: "SA Node (Pacemaker)",
          avNode: "AV Node",
          his: "Bundle of His",
          purkinje: "Purkinje Fibers",
          systole: "Ventricular Systole (Pumping)",
          diastole: "Atrial Filling (Diastole)",
          valvesOpenAV: "AV Valves Open • Semilunar Closed",
          valvesOpenSL: "Semilunar Valves Open • AV Closed",
          condSA: "1. SA Node Fires Electrical Impulse",
          condAV: "2. AV Node Brief Delay",
          condHis: "3. Impulse Down Bundle of His",
          condPurk: "4. Purkinje Fibers Trigger Ventricles",
        },
        heartGlowInfo: {
          supVena: "Superior Vena Cava: Brings O₂-poor blood from upper body → enters Right Atrium",
          infVena: "Inferior Vena Cava: Brings O₂-poor blood from lower body → rises into Right Atrium",
          ra: "Right Atrium: Receives O₂-poor blood from both Vena Cavae → pushes to Right Ventricle",
          rv: "Right Ventricle: Pumps O₂-poor blood upward → into Pulmonary Artery (to Lungs)",
          pulmArt: "Pulmonary Artery (Dark Blue): Exits Right Ventricle → carries O₂-poor blood to Lungs",
          pulmVein: "Pulmonary Veins: Bring O₂-rich blood from Lungs → enter Left Atrium",
          la: "Left Atrium: Receives O₂-rich blood from Pulmonary Veins → pushes to Left Ventricle",
          lv: "Left Ventricle (Thickest Wall): Pumps O₂-rich blood → into Aorta (to whole body)",
          aorta: "Aorta (Main Artery): Exits Left Ventricle → distributes O₂-rich blood to entire body",
          septum: "Septum (Dividing Wall): Completely separates Right (O₂-poor) & Left (O₂-rich) sides",
          tricuspid: "Tricuspid Valve: Between Right Atrium & Right Ventricle (prevents backflow)",
          bicuspid: "Bicuspid (Mitral) Valve: Between Left Atrium & Left Ventricle",
          pulmValve: "Pulmonary Semilunar Valve: At exit of Right Ventricle into Pulmonary Artery",
          aorticValve: "Aortic Semilunar Valve: At exit of Left Ventricle into Aorta",
          saNode: "SA Node (Pacemaker): Located in Right Atrium wall; starts every heartbeat",
          avNode: "AV Node: Receives impulse from SA Node & briefly pauses so atria finish emptying",
          his: "Bundle of His: Conducts electrical impulse down through the muscular Septum",
          purkinje: "Purkinje Fibers: Branched fibers spreading impulse across both ventricular walls",
        },
        heartFlowHud: "Tap any label on the left to glow that chamber or vessel & see its exact connection",
        heartValvesHud: "4 realistic one-way valves snap open & shut in rhythm so blood never flows backward",
        heartCondHud: "SA Node (Pacemaker) → AV Node → Bundle of His → Branched Purkinje Fibers",

        doubleTitle: "DOUBLE CIRCULATION • NCERT FIG. 5.11",
        doubleLabels: {
          lungs: "LUNGS (Capillaries)",
          heartBox: "HEART",
          body: "BODY ORGANS (Capillaries)",
          pulmTag: "Pulmonary Circuit",
          sysTag: "Systemic Circuit",
        },
        doubleHud: "Blood passes through the heart TWICE in one complete cycle (Pulmonary + Systemic)",

        arteryTitle: "ARTERY • THICK ELASTIC WALL (HIGH PRESSURE)",
        arteryLabels: {
          thickWall: "Thick Muscular Elastic Wall",
          narrowLumen: "Narrow Lumen",
        },
        arteryHud: "Carries blood AWAY from the heart at high pressure • No valves needed",

        veinTitle: "VEIN • THIN WALL WITH ONE-WAY VALVES",
        veinLabels: {
          thinWall: "Thinner Wall",
          valve: "One-Way Valve",
        },
        veinHud: "Carries blood TOWARDS the heart at low pressure • Valves prevent backflow",

        capTitle: "CAPILLARY • 1-CELL THIN EXCHANGE WALL",
        capLabels: {
          o2Out: "O₂ & Glucose → Cells",
          co2In: "CO₂ & Waste → Blood",
        },
        capHud: "Smallest blood vessels where material exchange happens between blood and cells",

        bloodTitle: "COMPOSITION OF HUMAN BLOOD",
        bloodLabels: {
          plasma: "Plasma (~55%)",
          rbc: "Red Blood Cells (RBC)",
          wbc: "White Blood Cells (WBC)",
          platelet: "Platelets",
        },
        bloodHud: "Select Plasma, RBC, WBC, or Platelets on the left to glow them in the bloodstream",

        clotTitle: "BLOOD CLOTTING MECHANISM (4 STAGES)",
        clotLabels: {
          vesselWall: "Injured Vessel Wall",
          bleed: "Blood Loss",
          platelets: "Platelets",
          fibrin: "Fibrin Mesh",
          clot: "Blood Clot (Sealed)",
          stepEq: [
            "Step 1: Injured Platelets → Release Thromboplastin",
            "Step 2: Prothrombin + Ca²⁺ → Active Thrombin",
            "Step 3: Fibrinogen → Insoluble Fibrin Mesh",
            "Step 4: RBCs Trapped in Fibrin → Clot Seals Wound!",
          ],
        },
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
            body: "Blood consists of a pale-yellow fluid called Plasma (transports dissolved food, CO₂, and wastes) in which RBCs, WBCs, and Platelets are suspended. Red Blood Cells carry oxygen using Hemoglobin.",
          },
          {
            tag: "CONCEPT 2 • THE MUSCULAR PUMP",
            title: "The Four-Chambered Heart",
            body: "The heart is a muscular organ about the size of a clenched fist. Its four chambers and dividing septum prevent oxygen-rich blood from mixing with carbon-dioxide-rich blood.",
          },
          {
            tag: "CONCEPT 3 • BLOOD VESSELS",
            title: "Arteries, Veins & Capillaries",
            body: "Arteries carry blood away from the heart under high pressure, Veins return blood to the heart with one-way valves, and 1-cell-thin Capillaries exchange materials with body cells.",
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
        heading: "The Human Heart — Flow, Four Valves & Electrical Conduction",
        subtitle:
          "Select any part on the left panel to highlight and glow it on the anatomical heart, or switch between Flow, 4 Valves, and SA/AV Node Conduction",
        filterTitle: "Heart Anatomical Filter",
        filters: {
          flow: { btn: "Systole & Diastole", pill: "Normal Flow (Systole & Diastole)" },
          valves: { btn: "4 Heart Valves", pill: "Valve Filter • 4 One-Way Heart Valves" },
          conduction: { btn: "SA/AV Node & Purkinje", pill: "Conduction Filter • Electrical Pacemaker" },
        },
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
        readerHeading: "Chamber-to-Vessel Connections & NCERT Guide",
        card1: {
          tag: "KEY FEATURE 1 • FOUR HEART VALVES",
          title: "One-Way Gates Preventing Backflow",
          summary:
            "Four specialized valves keep blood moving strictly forward: Tricuspid Valve (Right Atrium → Right Ventricle), Bicuspid/Mitral Valve (Left Atrium → Left Ventricle), Pulmonary Semilunar Valve (to Pulmonary Artery), and Aortic Semilunar Valve (to Aorta).",
          fact: "The 'Lub-Dub' heartbeat sound is produced by the rhythmic closing of these heart valves.",
        },
        card2: {
          tag: "KEY FEATURE 2 • CONDUCTION SYSTEM",
          title: "SA Node, AV Node, Bundle of His & Purkinje Fibers",
          summary:
            "The SA Node (Natural Pacemaker) in the Right Atrium generates rhythmic electrical impulses. The impulse travels to the AV Node (brief pause so atria empty), then down the Bundle of His in the septum, and spreads via branched Purkinje Fibers to contract both ventricles together.",
          fact: "Because the SA Node generates its own rhythm, the human heart is myogenic.",
        },
        notes: [
          {
            title: "1. Right Atrium ← Superior & Inferior Vena Cava",
            html: `<p><strong>Superior Vena Cava</strong> (from upper body) and <strong>Inferior Vena Cava</strong> (rising from lower body) both open directly into the <strong>Right Atrium</strong>, bringing oxygen-poor (deoxygenated) blood.</p>`,
          },
          {
            title: "2. Right Ventricle → Pulmonary Artery (Dark Blue)",
            html: `<p>Blood moves through the <strong>Tricuspid Valve</strong> into the <strong>Right Ventricle</strong>. From the Right Ventricle, the <strong>Pulmonary Artery</strong> emerges upward and splits into left and right branches carrying oxygen-poor blood to the lungs.</p>`,
          },
          {
            title: "3. Left Atrium ← Pulmonary Veins",
            html: `<p>After oxygenation in the lungs, four <strong>Pulmonary Veins</strong> bring oxygen-rich blood directly into the <strong>Left Atrium</strong>.</p>`,
          },
          {
            title: "4. Left Ventricle → Aorta (Main Artery)",
            html: `<p>Blood passes through the <strong>Bicuspid (Mitral) Valve</strong> into the thick-walled <strong>Left Ventricle</strong>, which pumps it upward into the <strong>Aorta</strong> to supply the entire body.</p>`,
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
            "• Fishes (2-chambered): Blood goes to gills for oxygenation and directly to the body (Single Circulation).\n• Amphibians & most Reptiles (3-chambered): Tolerate some mixing of oxygenated and deoxygenated blood.\n• Birds & Mammals (4-chambered): Complete separation for high energy needs.",
          fact: "In fishes, blood passes through the heart only ONCE during each cycle.",
        },
      },
      vesselsSec: {
        eyebrow: "PART 4 • BLOOD VESSELS & PRESSURE",
        heading: "Arteries, Veins & Capillaries — Structure, Blood Pressure & Lymph",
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
          fact: "Blood pressure is measured using an instrument called a Sphygmomanometer.",
        },
        card2: {
          tag: "LYMPHATIC SYSTEM",
          title: "Lymph (Tissue Fluid) & Fat Transport",
          summary:
            "Through the tiny pores in capillary walls, some plasma, proteins, and blood cells escape into intercellular spaces to form Lymph. It is colourless, contains less protein than plasma, carries digested fat from the intestine, and drains excess fluid back into the bloodstream.",
          fact: "Lymph flows through lymphatic vessels into larger veins near the heart.",
        },
      },
      bloodSec: {
        eyebrow: "PART 5 • BLOOD & CLOTTING MECHANISM",
        heading: "Composition of Blood, WBC Types & Step-by-Step Blood Clotting",
        subtitle:
          "Select Plasma, RBC, WBC, or Platelets on the left panel to glow them inside the bloodstream, explore the 5 types of WBCs, and trace the 4-step Blood Clotting cascade",
        compTitle: "A • COMPOSITION OF HUMAN BLOOD (SELECT TO GLOW)",
        clotTitle: "B • STEP-BY-STEP BLOOD CLOTTING MECHANISM",
        tableHeading: "Detailed Comparison of Blood Corpuscles (RBC, WBC & Platelets)",
        tableHeaders: ["Feature", "Red Blood Cells (RBC)", "White Blood Cells (WBC)", "Platelets (Thrombocytes)"],
        tableRows: [
          ["Shape", "Circular, biconcave disc-shaped", "Irregular / amoeboid shape", "Tiny oval or irregular cell fragments"],
          ["Nucleus", "Absent in mature human RBCs", "Present (lobed or round)", "Absent"],
          ["Pigment / Colour", "Red (contains Hemoglobin)", "Colourless (no hemoglobin)", "Colourless"],
          ["Average Lifespan", "About 120 days", "A few days to weeks", "About 7–10 days"],
          ["Primary Function", "Transport Oxygen (O₂) and some CO₂", "Defend body against germs & infections", "Clot blood at injury sites to stop bleeding"],
        ],
        wbcHeading: "Classification of White Blood Cells (WBCs) — Granulocytes & Agranulocytes",
        wbcHeaders: ["Group", "WBC Type", "Nucleus Shape", "Primary Function"],
        wbcRows: [
          ["Granulocyte", "Neutrophil", "Multi-lobed (3–5 lobes)", "Engulfs and destroys invading bacteria (Phagocytosis)"],
          ["Granulocyte", "Eosinophil", "Bi-lobed (2 lobes)", "Fights allergic reactions and parasitic infections"],
          ["Granulocyte", "Basophil", "S-shaped / Irregular", "Secretes Heparin (prevents clotting) and Histamine (inflammation)"],
          ["Agranulocyte", "Lymphocyte", "Large round nucleus", "Produces Antibodies to build immunity against diseases"],
          ["Agranulocyte", "Monocyte", "Kidney / Bean-shaped", "Largest WBC; engulfs germs and cleans dead cell debris"],
        ],
        card1: {
          tag: "COMPOSITION • PLASMA (~55%) & CELLS (~45%)",
          title: "Fluid Plasma & Hemoglobin",
          summary:
            "Blood is made of ~55% pale-yellow liquid Plasma (90% water + proteins, salts, glucose, hormones) and ~45% blood cells. Red Blood Cells contain the iron-rich red pigment Hemoglobin, which binds oxygen in the lungs and releases it to body tissues.",
          fact: "Without Hemoglobin, oxygen would take years to reach our toes by simple diffusion!",
        },
        card2: {
          tag: "BLOOD GROUPS • ABO & Rh SYSTEM",
          title: "Human Blood Groups (A, B, AB, O)",
          summary:
            "Human blood is classified into four main groups—A, B, AB, and O—based on surface antigens on RBCs, along with the Rh factor (+ or −). Matching blood groups before transfusion is essential to prevent dangerous clumping of RBCs.",
          fact: "O-negative is known as the universal RBC donor, while AB-positive is the universal RBC recipient.",
        },
        clotStepTitle: "Clotting Stage Control",
        clotSteps: [
          { btn: "Step 1", pill: "Step 1 • Injury & Thromboplastin" },
          { btn: "Step 2", pill: "Step 2 • Prothrombin → Thrombin" },
          { btn: "Step 3", pill: "Step 3 • Fibrinogen → Fibrin Mesh" },
          { btn: "Step 4", pill: "Step 4 • Clot Forms & Bleeding Stops" },
        ],
        clotAutoBtn: "Auto",
        clotCard1: {
          tag: "ESSENTIAL CLOTTING FACTORS",
          title: "Role of Platelets, Calcium (Ca²⁺) & Vitamin K",
          summary:
            "When a blood vessel is cut, Platelets rupture on exposure to air and release Thromboplastin. In the presence of Calcium ions (Ca²⁺), inactive Prothrombin converts to active Thrombin, which turns soluble Fibrinogen into an insoluble Fibrin mesh that traps RBCs to form a clot.",
          fact: "Vitamin K is essential for the liver to synthesize Prothrombin needed for normal clotting.",
        },
        clotCard2: {
          tag: "NATURAL ANTI-COAGULANT & SERUM",
          title: "Why Blood Does Not Clot Inside Vessels (Heparin)",
          summary:
            "Inside intact blood vessels, a natural anti-coagulant called Heparin prevents blood from clotting unnecessarily. After a clot forms outside the body and shrinks, the clear pale-yellow liquid left behind (Plasma minus Fibrinogen) is called Serum.",
          fact: "Serum = Plasma − Clotting Factors (Fibrinogen).",
        },
      },
      vaultSec: {
        eyebrow: "PART 6 • REVISION & ASSESSMENT",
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
            a: "The main components are: (1) Heart: muscular pump that pushes blood throughout the body. (2) Blood: fluid connective tissue (plasma transports food, CO₂, wastes; RBCs transport O₂; WBCs fight infection; platelets clot blood). (3) Blood Vessels (Arteries, Veins, Capillaries). (4) Lymph: carries digested fats and drains excess tissue fluid.",
          },
          {
            q: "2. Why is it necessary to separate oxygenated and deoxygenated blood in mammals and birds? (NCERT In-Text)",
            a: "Mammals and birds are warm-blooded animals with very high energy needs to maintain a steady body temperature. Complete separation ensures a highly efficient supply of oxygen to body cells.",
          },
          {
            q: "3. Describe Double Circulation in human beings. Why is it necessary? (NCERT Exercise)",
            a: "In humans, blood passes through the heart twice during one complete cycle: Pulmonary Circulation (Right Ventricle → Lungs → Left Atrium) and Systemic Circulation (Left Ventricle → Body → Right Atrium). It prevents mixing of oxygenated and deoxygenated blood.",
          },
          {
            q: "4. Explain the role of Platelets and Fibrin in blood clotting. (Class 9–10 Standard)",
            a: "At an injury site, platelets release Thromboplastin which (with Ca²⁺) converts Prothrombin to Thrombin. Thrombin converts soluble Fibrinogen into an insoluble Fibrin mesh that traps RBCs to form a clot, sealing the wound and maintaining blood pressure.",
          },
          {
            q: "5. What is the function of the SA Node and heart valves?",
            a: "The SA Node (Pacemaker) initiates rhythmic electrical impulses that coordinate heartbeats via the AV Node, Bundle of His, and Purkinje Fibers. Heart valves ensure strictly one-way blood flow and prevent backflow.",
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
              q: "Which structure in the Right Atrium acts as the natural pacemaker of the human heart?",
              options: ["AV Node", "SA Node", "Purkinje Fibers", "Tricuspid Valve"],
              answer: 1,
              explain: "The Sino-Atrial (SA) Node generates rhythmic electrical impulses and is called the natural pacemaker.",
            },
            {
              q: "Which White Blood Cell (WBC) produces Antibodies to build immunity against diseases?",
              options: ["Neutrophil", "Lymphocyte", "Basophil", "Eosinophil"],
              answer: 1,
              explain: "Lymphocytes are agranulocyte WBCs responsible for producing antibodies.",
            },
            {
              q: "Which insoluble thread-like protein forms the meshwork of a blood clot?",
              options: ["Hemoglobin", "Fibrin", "Heparin", "Pepsin"],
              answer: 1,
              explain: "Thrombin converts soluble Fibrinogen into insoluble Fibrin threads that trap RBCs to form a clot.",
            },
            {
              q: "Which mineral ion is essential for converting Prothrombin into active Thrombin during blood clotting?",
              options: ["Sodium (Na⁺)", "Calcium (Ca²⁺)", "Potassium (K⁺)", "Chloride (Cl⁻)"],
              answer: 1,
              explain: "Calcium ions (Ca²⁺) and Thromboplastin convert inactive Prothrombin into active Thrombin.",
            },
            {
              q: "Which natural substance prevents blood from clotting inside intact blood vessels?",
              options: ["Fibrinogen", "Heparin", "Thrombin", "Hemoglobin"],
              answer: 1,
              explain: "Heparin (secreted by Basophils/liver) is a natural anti-coagulant inside healthy blood vessels.",
            },
            {
              q: "What is the normal Systolic and Diastolic blood pressure of a healthy human adult?",
              options: ["80 / 120 mmHg", "120 / 80 mmHg", "160 / 100 mmHg", "60 / 40 mmHg"],
              answer: 1,
              explain: "Normal systolic pressure (contraction) is ~120 mmHg and diastolic pressure (relaxation) is ~80 mmHg.",
            },
            {
              q: "Which blood vessel exits the Right Ventricle carrying oxygen-poor blood to the lungs?",
              options: ["Pulmonary Artery", "Pulmonary Vein", "Vena Cava", "Aorta"],
              answer: 0,
              explain: "The Pulmonary Artery exits the Right Ventricle and carries deoxygenated blood to the lungs.",
            },
            {
              q: "Mature human Red Blood Cells (RBCs) lack which cellular structure to carry more Hemoglobin?",
              options: ["Cell membrane", "Cytoplasm", "Nucleus", "Hemoglobin"],
              answer: 2,
              explain: "Mature mammalian RBCs are biconcave and enucleated (lack a nucleus) to maximize oxygen-carrying space.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 05 • संपूर्ण NCERT",
      title: "मानव परिसंचरण तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "मानव हृदय (सेलेक्ट-एंड-ग्लो पैनल, वाल्व व SA/AV नोड फ़िल्टर सहित), दोहरा परिसंचरण (चित्र 5.11), रक्त वाहिकाएँ, रक्त के घटक, WBC वर्गीकरण व 4-चरणीय रक्त स्कंदन",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        heart: "2. मानव हृदय",
        double: "3. दोहरा परिसंचरण",
        vessels: "4. वाहिकाएँ व रक्तदाब",
        blood: "5. रक्त व रक्त स्कंदन",
        vault: "6. सारणी, प्रश्न व मूल्यांकन",
      },
      toggles: {
        pause: "रोकें",
        play: "चलाएँ",
        slowOn: "1× सामान्य",
        slowOff: "0.5× धीमा",
        fsEnter: "स्मार्टबोर्ड",
        fsExit: "बाहर निकलें",
      },
      panelTitles: {
        heartFlow: "भाग चुनें (ग्लो)",
        heartValves: "कपाट चुनें (ग्लो)",
        heartCond: "नोड चुनें (ग्लो)",
        blood: "घटक चुनें (ग्लो)",
      },
      canvas: {
        heartLabels: {
          supVena: "ऊर्ध्व महाशिरा",
          infVena: "अधो महाशिरा",
          aorta: "महाधमनी (चाप)",
          pulmArt: "फुफ्फुस धमनी",
          pulmVein: "फुफ्फुस शिराएँ",
          ra: "दायाँ आलिंद",
          rv: "दायाँ निलय",
          la: "बायाँ आलिंद",
          lv: "बायाँ निलय",
          septum: "विभाजिका (Septum)",
          tricuspid: "त्रिवलनी कपाट",
          bicuspid: "द्विवलनी (माइट्रल)",
          pulmValve: "फुफ्फुस अर्धचंद्राकार",
          aorticValve: "महाधमनी अर्धचंद्राकार",
          saNode: "SA नोड (पेसमेकर)",
          avNode: "AV नोड",
          his: "हिस के बंडल",
          purkinje: "पर्किंजे तंतु",
          systole: "निलय प्रकुंचन (संकुचन)",
          diastole: "आलिंद भराव (अनुशिथिलन)",
          valvesOpenAV: "आलिंद-निलय कपाट खुले • अर्धचंद्राकार बंद",
          valvesOpenSL: "अर्धचंद्राकार कपाट खुले • AV बंद",
          condSA: "1. SA नोड से विद्युत आवेग उत्पन्न",
          condAV: "2. AV नोड पर क्षणिक विराम",
          condHis: "3. हिस के बंडल से नीचे प्रवाह",
          condPurk: "4. पर्किंजे तंतु द्वारा निलय संकुचन",
        },
        heartGlowInfo: {
          supVena: "ऊर्ध्व महाशिरा: शरीर के ऊपरी भाग से अशुद्ध रक्त → दाएँ आलिंद में लाती है",
          infVena: "अधो महाशिरा: शरीर के निचले भाग से अशुद्ध रक्त → ऊपर उठकर दाएँ आलिंद में लाती है",
          ra: "दायाँ आलिंद: दोनों महाशिराओं से अशुद्ध रक्त प्राप्त कर → दाएँ निलय में भेजता है",
          rv: "दायाँ निलय: अशुद्ध रक्त को ऊपर की ओर → फुफ्फुस धमनी (फेफड़ों) में पंप करता है",
          pulmArt: "फुफ्फुस धमनी (गहरा नीला): दाएँ निलय से निकलकर अशुद्ध रक्त फेफड़ों तक ले जाती है",
          pulmVein: "फुफ्फुस शिराएँ: फेफड़ों से ऑक्सीजनित रक्त → बाएँ आलिंद में लाती हैं",
          la: "बायाँ आलिंद: फुफ्फुस शिराओं से शुद्ध रक्त लेकर → बाएँ निलय में भेजता है",
          lv: "बायाँ निलय (सबसे मोटी भित्ति): शुद्ध रक्त को → महाधमनी द्वारा पूरे शरीर में पंप करता है",
          aorta: "महाधमनी: बाएँ निलय से निकलकर ऑक्सीजनित रक्त पूरे शरीर में पहुँचाती है",
          septum: "विभाजिका: दाएँ (अशुद्ध) व बाएँ (शुद्ध) भाग को पूरी तरह अलग रखती है",
          tricuspid: "त्रिवलनी कपाट: दाएँ आलिंद और दाएँ निलय के बीच स्थित",
          bicuspid: "द्विवलनी (माइट्रल) कपाट: बाएँ आलिंद और बाएँ निलय के बीच स्थित",
          pulmValve: "फुफ्फुस अर्धचंद्राकार कपाट: दाएँ निलय से फुफ्फुस धमनी के मुख पर",
          aorticValve: "महाधमनी अर्धचंद्राकार कपाट: बाएँ निलय से महाधमनी के मुख पर",
          saNode: "SA नोड (पेसमेकर): दाएँ आलिंद की दीवार में; हर धड़कन की शुरुआत करता है",
          avNode: "AV नोड: SA नोड से संकेत लेकर क्षणिक विराम देता है",
          his: "हिस के बंडल: विभाजिका से होकर विद्युत संकेत नीचे ले जाते हैं",
          purkinje: "पर्किंजे तंतु: दोनों निलयों की दीवार में फैलकर एक साथ संकुचन कराते हैं",
        },
        heartFlowHud: "बाएँ पैनल से किसी भी भाग को चुनें — वह चमकने लगेगा और उसका संबंध दिखेगा",
        heartValvesHud: "चारों एकदिशीय कपाट लयबद्ध खुलते-बंद होते हैं ताकि रक्त कभी उल्टा न बहे",
        heartCondHud: "SA नोड (पेसमेकर) → AV नोड → हिस के बंडल → शाखित पर्किंजे तंतु",

        doubleTitle: "दोहरा परिसंचरण • NCERT चित्र 5.11",
        doubleLabels: {
          lungs: "फेफड़े (केशिकाएँ)",
          heartBox: "हृदय",
          body: "शरीर के अंग (केशिकाएँ)",
          pulmTag: "फुफ्फुसीय परिपथ",
          sysTag: "दैहिक परिपथ",
        },
        doubleHud: "एक पूर्ण चक्र में रक्त हृदय से दो बार गुजरता है (फुफ्फुसीय + दैहिक)",

        arteryTitle: "धमनी • मोटी लचीली भित्ति (उच्च दाब)",
        arteryLabels: {
          thickWall: "मोटी पेशीय लचीली भित्ति",
          narrowLumen: "सँकरी गुहा",
        },
        arteryHud: "हृदय से अंगों की ओर उच्च दाब पर रक्त ले जाती है • वाल्व नहीं होते",

        veinTitle: "शिरा • पतली भित्ति व एकदिशीय वाल्व",
        veinLabels: {
          thinWall: "पतली भित्ति",
          valve: "एकदिशीय वाल्व",
        },
        veinHud: "अंगों से हृदय की ओर कम दाब पर रक्त लाती है • वाल्व उल्टा प्रवाह रोकते हैं",

        capTitle: "केशिका (Capillary) • एक-कोशिकीय पतली भित्ति",
        capLabels: {
          o2Out: "O₂ व ग्लूकोज़ → कोशिकाएँ",
          co2In: "CO₂ व अपशिष्ट → रक्त",
        },
        capHud: "सबसे पतली रक्त वाहिकाएँ जहाँ रक्त व कोशिकाओं के बीच पदार्थों का विनिमय होता है",

        bloodTitle: "मानव रक्त की संरचना",
        bloodLabels: {
          plasma: "प्लाज़्मा (~55%)",
          rbc: "लाल रक्त कणिका (RBC)",
          wbc: "श्वेत रक्त कणिका (WBC)",
          platelet: "प्लेटलेट्स",
        },
        bloodHud: "बाएँ पैनल से प्लाज़्मा, RBC, WBC या प्लेटलेट्स चुनें — वे रक्तधारा में चमक उठेंगे",

        clotTitle: "रक्त स्कंदन (थक्का जमने) की 4-चरणीय प्रक्रिया",
        clotLabels: {
          vesselWall: "क्षतिग्रस्त वाहिका भित्ति",
          bleed: "रक्तस्राव",
          platelets: "प्लेटलेट्स",
          fibrin: "फाइब्रिन जाल",
          clot: "रक्त का थक्का (बंद)",
          stepEq: [
            "चरण 1: क्षतिग्रस्त प्लेटलेट्स → थ्रॉम्बोप्लास्टिन स्राव",
            "चरण 2: प्रोथ्रॉम्बिन + Ca²⁺ → सक्रिय थ्रॉम्बिन",
            "चरण 3: फाइब्रिनोजेन → अघुलनशील फाइब्रिन जाल",
            "चरण 4: जाल में RBC फँसीं → थक्का बना, रक्तस्राव बंद!",
          ],
        },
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
            body: "रुधिर में प्लाज़्मा (भोजन, CO₂ व अपशिष्ट का वहन) होता है जिसमें RBC, WBC व प्लेटलेट्स निलंबित रहती हैं। RBC हीमोग्लोबिन द्वारा ऑक्सीजन का वहन करती हैं।",
          },
          {
            tag: "अवधारणा 2 • पेशीय पंप",
            title: "चार कोष्ठकों वाला मानव हृदय",
            body: "हृदय हमारी मुट्ठी के आकार का एक पेशीय अंग है। इसके चार कोष्ठक व विभाजिका ऑक्सीजनित और विऑक्सीजनित रक्त को मिलने से रोकते हैं।",
          },
          {
            tag: "अवधारणा 3 • रक्त वाहिकाएँ",
            title: "धमनी, शिरा व केशिकाएँ",
            body: "धमनियाँ उच्च दाब पर हृदय से रक्त ले जाती हैं, शिराएँ वाल्व की मदद से रक्त वापस लाती हैं, और एक-कोशिकीय पतली केशिकाएँ पदार्थों का विनिमय करती हैं।",
          },
          {
            tag: "अवधारणा 4 • लसीका (ऊतक तरल)",
            title: "दूसरा वहन तरल",
            body: "केशिकाओं के छिद्रों से कुछ प्लाज़्मा, प्रोटीन व कोशिकाएँ बाहर निकलकर रंगहीन लसीका बनाती हैं। यह आंत्र से पचे हुए वसा का वहन करती है।",
          },
        ],
      },
      heartSec: {
        eyebrow: "भाग 2 • NCERT चित्र 5.10",
        heading: "मानव हृदय — रक्त प्रवाह, चारों कपाट व विद्युत चालन तंत्र",
        subtitle:
          "बाएँ पैनल से किसी भी अंग को चुनकर उसे चमकते (Glow) देखें, या प्रवाह, 4 कपाट व SA/AV नोड चालन फ़िल्टर बदलें",
        filterTitle: "हृदय संरचना फ़िल्टर चुनें",
        filters: {
          flow: { btn: "प्रकुंचन व अनुशिथिलन", pill: "सामान्य प्रवाह (प्रकुंचन व अनुशिथिलन)" },
          valves: { btn: "4 हृदय कपाट", pill: "कपाट फ़िल्टर • चारों एकदिशीय वाल्व" },
          conduction: { btn: "SA/AV नोड व पर्किंजे", pill: "चालन फ़िल्टर • विद्युत पेसमेकर" },
        },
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
        readerHeading: "कोष्ठक-वाहिका संबंध एवं NCERT विवरण",
        card1: {
          tag: "मुख्य विशेषता 1 • चारों कपाट (Valves)",
          title: "उल्टा रक्त प्रवाह रोकने वाले एकदिशीय द्वार",
          summary:
            "हृदय में चार कपाट होते हैं: त्रिवलनी कपाट (दायाँ आलिंद → दायाँ निलय), द्विवलनी/माइट्रल कपाट (बायाँ आलिंद → बायाँ निलय), फुफ्फुस अर्धचंद्राकार कपाट और महाधमनी अर्धचंद्राकार कपाट।",
          fact: "इन्हीं कपाटों के लयबद्ध बंद होने से हृदय की 'लब-डब' ध्वनि उत्पन्न होती है।",
        },
        card2: {
          tag: "मुख्य विशेषता 2 • चालन तंत्र",
          title: "SA नोड, AV नोड, हिस के बंडल व पर्किंजे तंतु",
          summary:
            "दाएँ आलिंद में स्थित SA नोड (प्राकृतिक पेसमेकर) विद्युत आवेग उत्पन्न करता है। यह आवेग AV नोड से होते हुए विभाजिका के 'हिस के बंडल' और फिर 'पर्किंजे तंतुओं' द्वारा दोनों निलयों में फैलकर संकुचन कराता है।",
          fact: "स्वतः स्पंदन उत्पन्न करने के कारण मानव हृदय को मायोजेनिक (Myogenic) कहते हैं।",
        },
        notes: [
          {
            title: "1. दायाँ आलिंद ← ऊर्ध्व एवं अधो महाशिरा",
            html: `<p><strong>ऊर्ध्व महाशिरा</strong> (ऊपरी शरीर से) और <strong>अधो महाशिरा</strong> (निचले शरीर से ऊपर उठकर) दोनों सीधे <strong>दाएँ आलिंद</strong> में खुलती हैं और विऑक्सीजनित रक्त लाती हैं।</p>`,
          },
          {
            title: "2. दायाँ निलय → फुफ्फुस धमनी (गहरा नीला)",
            html: `<p>त्रिवलनी कपाट से रक्त <strong>दाएँ निलय</strong> में आता है। यहाँ से <strong>फुफ्फुस धमनी</strong> निकलकर दो शाखाओं में बँटती हुई अशुद्ध रक्त फेफड़ों तक ले जाती है।</p>`,
          },
          {
            title: "3. बायाँ आलिंद ← फुफ्फुस शिराएँ",
            html: `<p>फेफड़ों में शुद्ध हुआ ऑक्सीजनित रक्त <strong>फुफ्फुस शिराओं</strong> द्वारा सीधे <strong>बाएँ आलिंद</strong> में प्रवेश करता है।</p>`,
          },
          {
            title: "4. बायाँ निलय → महाधमनी (Aorta)",
            html: `<p>द्विवलनी कपाट से रक्त सबसे मोटी भित्ति वाले <strong>बाएँ निलय</strong> में आता है और यहाँ से <strong>महाधमनी</strong> द्वारा पूरे शरीर में पंप होता है।</p>`,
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
            "• मछली (2 कोष्ठक): एकल परिसंचरण।\n• उभयचर व सरीसृप (3 कोष्ठक): रक्त का आंशिक मिलना सहन करते हैं।\n• पक्षी व स्तनधारी (4 कोष्ठक): पूर्ण पृथक्करण।",
          fact: "मछली में एक चक्र में रक्त हृदय से केवल एक बार गुजरता है।",
        },
      },
      vesselsSec: {
        eyebrow: "भाग 4 • रक्त वाहिकाएँ व रक्तदाब",
        heading: "धमनी, शिरा व केशिका — संरचना, रक्तदाब एवं लसीका",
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
            "रक्त वाहिकाओं की भित्ति के विरुद्ध लगने वाले दाब को रक्तदाब कहते हैं। निलय प्रकुंचन के समय दाब ~120 mmHg तथा अनुशिथिलन के समय ~80 mmHg होता है।",
          fact: "रक्तदाब को 'स्फ़िग्मोमैनोमीटर (Sphygmomanometer)' यंत्र से मापा जाता है।",
        },
        card2: {
          tag: "लसीका तंत्र",
          title: "लसीका (ऊतक तरल) और वसा परिवहन",
          summary:
            "केशिकाओं के छिद्रों से कुछ प्लाज़्मा, प्रोटीन व कोशिकाएँ बाहर निकलकर रंगहीन लसीका बनाती हैं। यह आंत्र से पचे व अवशोषित वसा का वहन करती है और अतिरिक्त तरल रक्त में लौटाती है।",
          fact: "लसीका में प्लाज़्मा की तुलना में प्रोटीन कम होता है।",
        },
      },
      bloodSec: {
        eyebrow: "भाग 5 • रक्त एवं रक्त स्कंदन प्रक्रिया",
        heading: "रक्त की संरचना, WBC के प्रकार एवं 4-चरणीय रक्त स्कंदन",
        subtitle:
          "बाएँ पैनल से प्लाज़्मा, RBC, WBC या प्लेटलेट्स चुनकर चमकते देखें, WBC के 5 प्रकार जानें और 4-चरणीय रक्त स्कंदन समझें",
        compTitle: "A • मानव रक्त की संरचना (चुनकर ग्लो देखें)",
        clotTitle: "B • 4-चरणीय रक्त स्कंदन (Blood Clotting) प्रक्रिया",
        tableHeading: "रक्त कणिकाओं की विस्तृत तुलना (RBC, WBC व प्लेटलेट्स)",
        tableHeaders: ["विशेषता", "लाल रक्त कणिका (RBC)", "श्वेत रक्त कणिका (WBC)", "प्लेटलेट्स (बिंबाणु)"],
        tableRows: [
          ["आकार", "गोल, उभयावतल (Biconcave)", "अनियमित / अमीबीय आकार", "छोटे अंडाकार या अनियमित खंड"],
          ["केंद्रक", "परिपक्व मानव RBC में अनुपस्थित", "उपस्थित", "अनुपस्थित"],
          ["रंग / वर्णक", "लाल (हीमोग्लोबिन युक्त)", "रंगहीन", "रंगहीन"],
          ["जीवनकाल", "लगभग 120 दिन", "कुछ दिन से सप्ताह", "लगभग 7–10 दिन"],
          ["प्रमुख कार्य", "ऑक्सीजन (O₂) का परिवहन", "रोगाणुओं से शरीर की रक्षा", "चोट पर रक्त का थक्का जमाना"],
        ],
        wbcHeading: "श्वेत रक्त कणिकाओं (WBC) का वर्गीकरण — कणिकामय व अकणिकामय",
        wbcHeaders: ["वर्ग", "WBC का प्रकार", "केंद्रक का आकार", "प्रमुख कार्य"],
        wbcRows: [
          ["कणिकामय (Granulocyte)", "न्यूट्रोफिल (Neutrophil)", "बहु-पालियुक्त (3–5)", "जीवाणुओं को निगलकर नष्ट करना (भक्षकाणुक्रिया)"],
          ["कणिकामय (Granulocyte)", "इओसिनोफिल (Eosinophil)", "द्वि-पालियुक्त (2)", "एलर्जी नियंत्रण व परजीवी संक्रमण से रक्षा"],
          ["कणिकामय (Granulocyte)", "बेसोफिल (Basophil)", "S-आकार / अनियमित", "हिपैरिन (रक्त जमना रोकना) व हिस्टामिन का स्राव"],
          ["अकणिकामय (Agranulocyte)", "लिम्फोसाइट (Lymphocyte)", "बड़ा गोल केंद्रक", "प्रतिरक्षी (Antibodies) बनाकर रोग प्रतिरोधक क्षमता देना"],
          ["अकणिकामय (Agranulocyte)", "मोनोसाइट (Monocyte)", "वृक्क / सेम के आकार का", "सबसे बड़ी WBC; रोगाणुओं व मृत कोशिकाओं को नष्ट करना"],
        ],
        card1: {
          tag: "संरचना • प्लाज़्मा (~55%) व कणिकाएँ (~45%)",
          title: "तरल प्लाज़्मा और हीमोग्लोबिन",
          summary:
            "रक्त का ~55% भाग हल्का पीला तरल प्लाज़्मा (90% जल + प्रोटीन, लवण, ग्लूकोज़) और ~45% रक्त कणिकाएँ होती हैं। RBC में लौह-युक्त लाल वर्णक हीमोग्लोबिन होता है जो ऑक्सीजन का वहन करता है।",
          fact: "हीमोग्लोबिन के बिना केवल विसरण से ऑक्सीजन को पैरों तक पहुँचने में वर्षों लग जाते!",
        },
        card2: {
          tag: "रक्त समूह • ABO व Rh तंत्र",
          title: "मानव रक्त समूह (A, B, AB, O)",
          summary:
            "RBC की सतह पर उपस्थित एंटीजन के आधार पर रक्त को A, B, AB और O समूहों तथा Rh कारक (+ या −) में बाँटा जाता है। रक्ताधान से पहले समूह मिलान आवश्यक है।",
          fact: "O-निगेटिव को सर्वदाता (Universal Donor) और AB-पॉजिटिव को सर्वग्राही कहा जाता है।",
        },
        clotStepTitle: "रक्त स्कंदन चरण नियंत्रण",
        clotSteps: [
          { btn: "चरण 1", pill: "चरण 1 • चोट व थ्रॉम्बोप्लास्टिन" },
          { btn: "चरण 2", pill: "चरण 2 • प्रोथ्रॉम्बिन → थ्रॉम्बिन" },
          { btn: "चरण 3", pill: "चरण 3 • फाइब्रिनोजेन → फाइब्रिन जाल" },
          { btn: "चरण 4", pill: "चरण 4 • थक्का बना, रक्तस्राव बंद" },
        ],
        clotAutoBtn: "स्वतः",
        clotCard1: {
          tag: "आवश्यक स्कंदन कारक",
          title: "प्लेटलेट्स, कैल्शियम (Ca²⁺) व विटामिन K की भूमिका",
          summary:
            "चोट लगने पर प्लेटलेट्स हवा के संपर्क में टूटकर थ्रॉम्बोप्लास्टिन छोड़ती हैं। कैल्शियम आयन (Ca²⁺) की उपस्थिति में प्रोथ्रॉम्बिन सक्रिय थ्रॉम्बिन बनता है, जो घुलनशील फाइब्रिनोजेन को अघुलनशील फाइब्रिन जाल में बदलकर थक्का बनाता है।",
          fact: "यकृत में प्रोथ्रॉम्बिन के निर्माण के लिए विटामिन K अत्यंत आवश्यक है।",
        },
        clotCard2: {
          tag: "प्रतिस्कंदक व सीरम",
          title: "रक्त वाहिकाओं के भीतर रक्त क्यों नहीं जमता (हिपैरिन)",
          summary:
            "स्वस्थ रक्त वाहिकाओं के भीतर 'हिपैरिन (Heparin)' नामक प्राकृतिक प्रतिस्कंदक होता है जो रक्त को जमने नहीं देता। थक्का जमने के बाद बचा हल्का पीला तरल 'सीरम (Serum)' कहलाता है।",
          fact: "सीरम = प्लाज़्मा − फाइब्रिनोजेन।",
        },
      },
      vaultSec: {
        eyebrow: "भाग 6 • पुनरावृत्ति एवं मूल्यांकन",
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
            a: "(1) हृदय: रक्त पंप करता है। (2) रुधिर: प्लाज़्मा भोजन व अपशिष्ट, RBC ऑक्सीजन, WBC रक्षा व प्लेटलेट्स थक्का बनाती हैं। (3) रक्त वाहिकाएँ (धमनी, शिरा, केशिका)। (4) लसीका: पचे वसा का वहन।",
          },
          {
            q: "2. स्तनधारी तथा पक्षियों में ऑक्सीजनित तथा विऑक्सीजनित रुधिर को अलग करना क्यों आवश्यक है? (NCERT)",
            a: "स्तनधारी और पक्षियों को शरीर का तापक्रम बनाए रखने के लिए निरंतर उच्च ऊर्जा चाहिए, जिसके लिए उच्च दक्षता से ऑक्सीजन की आपूर्ति आवश्यक है।",
          },
          {
            q: "3. मनुष्य में दोहरे परिसंचरण की व्याख्या कीजिए। यह क्यों आवश्यक है? (NCERT अभ्यास)",
            a: "एक चक्र में रक्त हृदय से दो बार गुजरता है—फुफ्फुसीय व दैहिक परिसंचरण। यह दोनों प्रकार के रक्त को मिलने से रोकता है।",
          },
          {
            q: "4. रक्त का थक्का जमने में प्लेटलेट्स और फाइब्रिन की क्या भूमिका है?",
            a: "प्लेटलेट्स थ्रॉम्बोप्लास्टिन छोड़ती हैं जो Ca²⁺ की उपस्थिति में प्रोथ्रॉम्बिन को थ्रॉम्बिन बनाता है। थ्रॉम्बिन फाइब्रिनोजेन को फाइब्रिन जाल में बदलता है जिसमें RBC फँसकर थक्का बनाती हैं।",
          },
          {
            q: "5. SA नोड (पेसमेकर) और हृदय कपाटों का क्या कार्य है?",
            a: "SA नोड लयबद्ध विद्युत आवेग उत्पन्न कर हृदय की धड़कन शुरू करता है, और कपाट रक्त को केवल एक दिशा में प्रवाहित होने देते हैं।",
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
              q: "दाएँ आलिंद में स्थित कौन-सी संरचना मानव हृदय का प्राकृतिक पेसमेकर कहलाती है?",
              options: ["AV नोड", "SA नोड", "पर्किंजे तंतु", "त्रिवलनी कपाट"],
              answer: 1,
              explain: "SA नोड (Sino-Atrial Node) लयबद्ध विद्युत आवेग उत्पन्न करता है।",
            },
            {
              q: "कौन-सी श्वेत रक्त कणिका (WBC) रोगों से लड़ने के लिए प्रतिरक्षी (Antibodies) बनाती है?",
              options: ["न्यूट्रोफिल", "लिम्फोसाइट", "बेसोफिल", "इओसिनोफिल"],
              answer: 1,
              explain: "लिम्फोसाइट प्रतिरक्षी (Antibodies) बनाकर शरीर की रक्षा करती है।",
            },
            {
              q: "कौन-सा अघुलनशील धागे जैसा प्रोटीन रक्त के थक्के का जाल बनाता है?",
              options: ["हीमोग्लोबिन", "फाइब्रिन (Fibrin)", "हिपैरिन", "पेप्सिन"],
              answer: 1,
              explain: "थ्रॉम्बिन घुलनशील फाइब्रिनोजेन को अघुलनशील फाइब्रिन जाल में बदलता है।",
            },
            {
              q: "रक्त स्कंदन में प्रोथ्रॉम्बिन को थ्रॉम्बिन में बदलने के लिए कौन-सा खनिज आयन आवश्यक है?",
              options: ["सोडियम (Na⁺)", "कैल्शियम (Ca²⁺)", "पोटैशियम (K⁺)", "क्लोराइड (Cl⁻)"],
              answer: 1,
              explain: "कैल्शियम आयन (Ca²⁺) रक्त का थक्का जमाने के लिए अनिवार्य है।",
            },
            {
              q: "स्वस्थ रक्त वाहिकाओं के भीतर रक्त को जमने से कौन रोकता है?",
              options: ["फाइब्रिनोजेन", "हिपैरिन (Heparin)", "थ्रॉम्बिन", "हीमोग्लोबिन"],
              answer: 1,
              explain: "हिपैरिन एक प्राकृतिक प्रतिस्कंदक है।",
            },
            {
              q: "स्वस्थ वयस्क मनुष्य का सामान्य प्रकुंचन व अनुशिथिलन रक्तदाब कितना होता है?",
              options: ["80 / 120 mmHg", "120 / 80 mmHg", "160 / 100 mmHg", "60 / 40 mmHg"],
              answer: 1,
              explain: "सामान्य प्रकुंचन दाब ~120 mmHg और अनुशिथिलन दाब ~80 mmHg होता है।",
            },
            {
              q: "दाएँ निलय से अशुद्ध रक्त फेफड़ों तक ले जाने वाली रक्त वाहिका कौन-सी है?",
              options: ["फुफ्फुस धमनी", "फुफ्फुस शिरा", "महाशिरा", "महाधमनी"],
              answer: 0,
              explain: "फुफ्फुस धमनी दाएँ निलय से विऑक्सीजनित रक्त फेफड़ों तक ले जाती है।",
            },
            {
              q: "परिपक्व मानव लाल रक्त कणिकाओं (RBC) में कौन-सी संरचना अनुपस्थित होती है?",
              options: ["कोशिका झिल्ली", "कोशिकाद्रव्य", "केंद्रक (Nucleus)", "हीमोग्लोबिन"],
              answer: 2,
              explain: "परिपक्व मानव RBC में अधिक हीमोग्लोबिन रखने हेतु केंद्रक नहीं होता।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৫ • সম্পূর্ণ NCERT",
      title: "মানব সংবহনতন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "অ্যানাটমিক্যাল মানব হৃৎপিণ্ড (সিলেক্ট-অ্যান্ড-গ্লো প্যানেল, কপাটিকা ও SA/AV নোড ফিল্টারসহ), দ্বিসংবহন (চিত্র 5.11), রক্তনালী, রক্তের উপাদান, WBC শ্রেণিবিভাগ ও ৪-ধাপের রক্ত তঞ্চন",
      jump: {
        guide: "১. মূল ধারণা",
        heart: "২. মানব হৃৎপিণ্ড",
        double: "৩. দ্বিসংবহন",
        vessels: "৪. রক্তনালী ও চাপ",
        blood: "৫. রক্ত ও রক্ত তঞ্চন",
        vault: "৬. সারণি, প্রশ্নোত্তর ও মূল্যায়ন",
      },
      toggles: {
        pause: "থামান",
        play: "চালান",
        slowOn: "1× স্বাভাবিক",
        slowOff: "0.5× ধীর",
        fsEnter: "স্মার্টবোর্ড",
        fsExit: "বের হন",
      },
      panelTitles: {
        heartFlow: "অংশ বাছুন (গ্লো)",
        heartValves: "কপাটিকা বাছুন",
        heartCond: "পরিবহন অংশ বাছুন",
        blood: "উপাদান বাছুন",
      },
      canvas: {
        heartLabels: {
          supVena: "ঊর্ধ্ব মহাশিরা",
          infVena: "নিম্ন মহাশিরা",
          aorta: "মহাধমনী (চাপ)",
          pulmArt: "ফুসফুসীয় ধমনী",
          pulmVein: "ফুসফুসীয় শিরা",
          ra: "ডান অলিন্দ",
          rv: "ডান নিলয়",
          la: "বাম অলিন্দ",
          lv: "বাম নিলয়",
          septum: "বিভেদক প্রাচীর",
          tricuspid: "ত্রিপত্রক কপাটিকা",
          bicuspid: "দ্বিপত্রক (মাইট্রাল)",
          pulmValve: "ফুসফুসীয় কপাটিকা",
          aorticValve: "মহাধমনী কপাটিকা",
          saNode: "SA নোড (পেসমেকার)",
          avNode: "AV নোড",
          his: "হিজ-এর তন্তু",
          purkinje: "পার্কিঞ্জি তন্তু",
          systole: "নিলয়ের সংকোচন (সিস্টোল)",
          diastole: "অলিন্দের পূরণ (ডায়াস্টোল)",
          valvesOpenAV: "অলিন্দ-নিলয় কপাটিকা খোলা • অর্ধচন্দ্রাকৃতি বন্ধ",
          valvesOpenSL: "অর্ধচন্দ্রাকৃতি কপাটিকা খোলা • AV বন্ধ",
          condSA: "১. SA নোড থেকে বৈদ্যুতিক সংকেত সৃষ্টি",
          condAV: "২. AV নোডে সামান্য বিরতি",
          condHis: "৩. হিজ-এর তন্তু দিয়ে নিচে প্রবাহ",
          condPurk: "৪. পার্কিঞ্জি তন্তু দিয়ে নিলয়ে সংকোচন",
        },
        heartGlowInfo: {
          supVena: "ঊর্ধ্ব মহাশিরা: দেহের ওপরের অংশ থেকে অশুদ্ধ রক্ত → ডান অলিন্দে আনে",
          infVena: "নিম্ন মহাশিরা: দেহের নিচের অংশ থেকে অশুদ্ধ রক্ত → ওপরে উঠে ডান অলিন্দে আনে",
          ra: "ডান অলিন্দ: দুই মহাশিরা থেকে অশুদ্ধ রক্ত নিয়ে → ডান নিলয়ে পাঠায়",
          rv: "ডান নিলয়: অশুদ্ধ রক্ত ওপরের দিকে → ফুসফুসীয় ধমনী পথে ফুসফুসে পাম্প করে",
          pulmArt: "ফুসফুসীয় ধমনী (গাঢ় নীল): ডান নিলয় থেকে বেরিয়ে অশুদ্ধ রক্ত ফুসফুসে নিয়ে যায়",
          pulmVein: "ফুসফুসীয় শিরা: ফুসফুস থেকে অক্সিজেনযুক্ত রক্ত → বাম অলিন্দে নিয়ে আসে",
          la: "বাম অলিন্দ: ফুসফুসীয় শিরা থেকে বিশুদ্ধ রক্ত নিয়ে → বাম নিলয়ে পাঠায়",
          lv: "বাম নিলয় (সবচেয়ে পুরু প্রাচীর): বিশুদ্ধ রক্ত → মহাধমনী পথে সারা দেহে পাম্প করে",
          aorta: "মহাধমনী: বাম নিলয় থেকে বেরিয়ে অক্সিজেনযুক্ত রক্ত সারা দেহে পৌঁছে দেয়",
          septum: "বিভেদক প্রাচীর: ডান (অশুদ্ধ) ও বাম (বিশুদ্ধ) অংশকে সম্পূর্ণ আলাদা রাখে",
          tricuspid: "ত্রিপত্রক কপাটিকা: ডান অলিন্দ ও ডান নিলয়ের মাঝে অবস্থিত",
          bicuspid: "দ্বিপত্রক (মাইট্রাল) কপাটিকা: বাম অলিন্দ ও বাম নিলয়ের মাঝে অবস্থিত",
          pulmValve: "ফুসফুসীয় অর্ধচন্দ্রাকৃতি কপাটিকা: ডান নিলয় ও ফুসফুসীয় ধমনীর সংযোগস্থলে",
          aorticValve: "মহাধমনী অর্ধচন্দ্রাকৃতি কপাটিকা: বাম নিলয় ও মহাধমনীর সংযোগস্থলে",
          saNode: "SA নোড (পেসমেকার): ডান অলিন্দের প্রাচীরে; প্রতিটি স্পন্দন শুরু করে",
          avNode: "AV নোড: SA নোড থেকে সংকেত পেয়ে সামান্য বিরতি দেয়",
          his: "হিজ-এর তন্তু: বিভেদক প্রাচীর দিয়ে বৈদ্যুতিক সংকেত নিচে নামিয়ে আনে",
          purkinje: "পার্কিঞ্জি তন্তু: দুই নিলয়ের প্রাচীরে ছড়িয়ে একসাথে সংকোচন ঘটায়",
        },
        heartFlowHud: "বাঁ-পাশের প্যানেল থেকে যেকোনো অংশে ক্লিক করুন — গ্লো করবে ও সংযোগ দেখাবে",
        heartValvesHud: "চারটি একমুখী কপাটিকা ছন্দময়ভাবে খুলে ও বন্ধ হয়ে রক্তের বিপরীত প্রবাহ আটকায়",
        heartCondHud: "SA নোড (পেসমেকার) → AV নোড → হিজ-এর তন্তু → শাখান্বিত পার্কিঞ্জি তন্তু",

        doubleTitle: "দ্বিসংবহন (Double Circulation) • NCERT চিত্র 5.11",
        doubleLabels: {
          lungs: "ফুসফুস (কৈশিক জালিকা)",
          heartBox: "হৃৎপিণ্ড",
          body: "দেহের অঙ্গ (কৈশিক জালিকা)",
          pulmTag: "ফুসফুসীয় সংবহন",
          sysTag: "সিস্টেমিক সংবহন",
        },
        doubleHud: "একটি পূর্ণ চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে দুইবার প্রবাহিত হয় (ফুসফুসীয় + সিস্টেমিক)",

        arteryTitle: "ধমনী • পুরু স্থিতিস্থাপক প্রাচীর (উচ্চ চাপ)",
        arteryLabels: {
          thickWall: "পুরু পেশীবহুল স্থিতিস্থাপক প্রাচীর",
          narrowLumen: "সরু গহ্বর",
        },
        arteryHud: "হৃৎপিণ্ড থেকে উচ্চ চাপে দেহের অঙ্গে রক্ত নিয়ে যায় • কপাটিকা থাকে না",

        veinTitle: "শিরা • পাতলা প্রাচীর ও একমুখী কপাটিকা",
        veinLabels: {
          thinWall: "অপেক্ষাকৃত পাতলা প্রাচীর",
          valve: "একমুখী কপাটিকা",
        },
        veinHud: "দেহের অঙ্গ থেকে কম চাপে হৃৎপিণ্ডে রক্ত ফেরায় • কপাটিকা বিপরীত প্রবাহ আটকায়",

        capTitle: "কৈশিক জালিকা • এক-কোষ পাতলা বিনিময় প্রাচীর",
        capLabels: {
          o2Out: "O₂ ও গ্লুকোজ → কোষে",
          co2In: "CO₂ ও বর্জ্য → রক্তে",
        },
        capHud: "ক্ষুদ্রতম রক্তনালী যেখানে রক্ত ও কোষের মধ্যে পদার্থের বিনিময় ঘটে",

        bloodTitle: "মানব রক্তের উপাদান",
        bloodLabels: {
          plasma: "রক্তরস (~55%)",
          rbc: "লোহিত রক্তকণিকা (RBC)",
          wbc: "শ্বেত রক্তকণিকা (WBC)",
          platelet: "অণুচক্রিকা (Platelets)",
        },
        bloodHud: "বাঁ-পাশের প্যানেল থেকে রক্তরস, RBC, WBC বা অণুচক্রিকা বাছুন — রক্তস্রোতে সেটি গ্লো করবে",

        clotTitle: "রক্ত তঞ্চন প্রক্রিয়া (৪টি ধাপ)",
        clotLabels: {
          vesselWall: "ক্ষতযুক্ত রক্তনালীর প্রাচীর",
          bleed: "রক্তক্ষরণ",
          platelets: "অণুচক্রিকা",
          fibrin: "ফাইব্রিন জালক",
          clot: "রক্তপিণ্ড (ক্ষত বন্ধ)",
          stepEq: [
            "ধাপ ১: ক্ষতস্থানে অণুচক্রিকা → থ্রম্বোপ্লাস্টিন নিঃসরণ",
            "ধাপ ২: প্রোথ্রম্বিন + Ca²⁺ → সক্রিয় থ্রম্বিন",
            "ধাপ ৩: ফাইব্রিনোজেন → অদ্রবণীয় ফাইব্রিন জালক",
            "ধাপ ৪: জালকে RBC আটকে রক্তপিণ্ড → রক্তপাত বন্ধ!",
          ],
        },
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
            body: "হৃৎপিণ্ড আমাদের মুষ্ঠিবদ্ধ হাতের সমান আকৃতির পেশীবহুল অঙ্গ। এর চারটি প্রকোষ্ঠ ও বিভেদক প্রাচীর অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তকে মিশতে দেয় না।",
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
        heading: "মানব হৃৎপিণ্ড — রক্তপ্রবাহ, চারটি কপাটিকা ও পরিবহন তন্ত্র",
        subtitle:
          "বাঁ-পাশের প্যানেল থেকে যেকোনো অংশে ক্লিক করে সেটি গ্লো হতে দেখুন, অথবা প্রবাহ, ৪টি কপাটিকা ও SA/AV নোড ফিল্টার বদলান",
        filterTitle: "হৃৎপিণ্ডের অ্যানাটমিক্যাল ফিল্টার",
        filters: {
          flow: { btn: "সিস্টোল ও ডায়াস্টোল", pill: "স্বাভাবিক প্রবাহ (সিস্টোল ও ডায়াস্টোল)" },
          valves: { btn: "৪টি কপাটিকা (Valves)", pill: "কপাটিকা ফিল্টার • ৪টি একমুখী কপাটিকা" },
          conduction: { btn: "SA/AV নোড ও পার্কিঞ্জি", pill: "পরিবহন ফিল্টার • বৈদ্যুতিক পেসমেকার" },
        },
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
        readerHeading: "প্রকোষ্ঠ-রক্তনালী সংযোগ ও NCERT বিবরণ",
        card1: {
          tag: "মূল বৈশিষ্ট্য ১ • চারটি কপাটিকা (Valves)",
          title: "বিপরীত প্রবাহ রোধকারী একমুখী দ্বার",
          summary:
            "হৃৎপিণ্ডে চারটি কপাটিকা রক্তকে একমুখী রাখে: ত্রিপত্রক কপাটিকা (ডান অলিন্দ → ডান নিলয়), দ্বিপত্রক/মাইট্রাল কপাটিকা (বাম অলিন্দ → বাম নিলয়), ফুসফুসীয় অর্ধচন্দ্রাকৃতি এবং মহাধমনী অর্ধচন্দ্রাকৃতি কপাটিকা।",
          fact: "এই কপাটিকাগুলো ছন্দময়ভাবে বন্ধ হওয়ার সময় হৃৎপিণ্ডের 'লাব-ডাব' শব্দ সৃষ্টি হয়।",
        },
        card2: {
          tag: "মূল বৈশিষ্ট্য ২ • পরিবহন তন্ত্র",
          title: "SA নোড, AV নোড, হিজ-এর তন্তু ও পার্কিঞ্জি তন্তু",
          summary:
            "ডান অলিন্দের প্রাচীরে থাকা SA নোড (প্রাকৃতিক পেসমেকার) ছন্দময় বৈদ্যুতিক সংকেত তৈরি করে। সংকেত AV নোডে সামান্য থেমে বিভেদক প্রাচীরের 'হিজ-এর তন্তু' হয়ে শাখান্বিত 'পার্কিঞ্জি তন্তু' দিয়ে দুই নিলয়ে ছড়িয়ে সংকোচন ঘটায়।",
          fact: "নিজে থেকেই স্পন্দন সৃষ্টি করতে পারে বলে মানব হৃৎপিণ্ডকে মায়োজেনিক (Myogenic) বলে।",
        },
        notes: [
          {
            title: "১. ডান অলিন্দ ← ঊর্ধ্ব ও নিম্ন মহাশিরা",
            html: `<p><strong>ঊর্ধ্ব মহাশিরা</strong> (দেহের ওপরের অংশ থেকে) এবং <strong>নিম্ন মহাশিরা</strong> (দেহের নিচের অংশ থেকে ওপরে উঠে) দুটিই সরাসরি <strong>ডান অলিন্দে</strong> যুক্ত হয়ে অক্সিজেনবিহীন রক্ত নিয়ে আসে।</p>`,
          },
          {
            title: "২. ডান নিলয় → ফুসফুসীয় ধমনী (গাঢ় নীল)",
            html: `<p>ত্রিপত্রক কপাটিকা পেরিয়ে রক্ত <strong>ডান নিলয়ে</strong> আসে। ডান নিলয় থেকেই গাঢ় নীল রঙের <strong>ফুসফুসীয় ধমনী</strong> বেরিয়ে দু'ভাগ হয়ে অশুদ্ধ রক্ত ফুসফুসে নিয়ে যায়।</p>`,
          },
          {
            title: "৩. বাম অলিন্দ ← ফুসফুসীয় শিরা",
            html: `<p>ফুসফুসে অক্সিজেনযুক্ত হওয়ার পর রক্ত <strong>ফুসফুসীয় শিরা</strong> পথে সরাসরি <strong>বাম অলিন্দে</strong> প্রবেশ করে।</p>`,
          },
          {
            title: "৪. বাম নিলয় → মহাধমনী (Aorta)",
            html: `<p>দ্বিপত্রক কপাটিকা পেরিয়ে বিশুদ্ধ রক্ত সবচেয়ে পুরু প্রাচীরযুক্ত <strong>বাম নিলয়ে</strong> আসে এবং এখান থেকেই <strong>মহাধমনী</strong> পথে সারা দেহে পাম্প হয়।</p>`,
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
            "• মাছ (২-প্রকোষ্ঠ): একসংবহন।\n• উভচর ও অধিকাংশ সরীসৃপ (৩-প্রকোষ্ঠ): রক্তের সামান্য মিশ্রণ সহ্য করতে পারে।\n• পাখি ও স্তন্যপায়ী (৪-প্রকোষ্ঠ): সম্পূর্ণ পৃথকীকরণ।",
          fact: "মাছের দেহে একটি চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে কেবল একবারই প্রবাহিত হয়।",
        },
      },
      vesselsSec: {
        eyebrow: "অংশ ৪ • রক্তনালী ও রক্তচাপ",
        heading: "ধমনী, শিরা ও কৈশিক জালিকা — গঠন, রক্তচাপ ও লসিকা",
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
          tag: "লসিকা তন্ত্র",
          title: "লসিকা (কলারস) ও ফ্যাট পরিবহন",
          summary:
            "কৈশিক জালিকার সূক্ষ্ম ছিদ্র দিয়ে কিছু রক্তরস, প্রোটিন ও কোষ বেরিয়ে বর্ণহীন লসিকা তৈরি করে। এতে রক্তরসের চেয়ে প্রোটিন কম থাকে; এটি অন্ত্র থেকে পাচিত ফ্যাট পরিবহন করে ও অতিরিক্ত তরল রক্তে ফেরায়।",
          fact: "লসিকা বাহিনীর মাধ্যমে লসিকা পুনরায় রক্তস্রোতে ফিরে আসে।",
        },
      },
      bloodSec: {
        eyebrow: "অংশ ৫ • রক্ত ও রক্ত তঞ্চন প্রক্রিয়া",
        heading: "রক্তের উপাদান, WBC শ্রেণিবিভাগ ও ৪-ধাপের রক্ত তঞ্চন",
        subtitle:
          "বাঁ-পাশের প্যানেল থেকে রক্তরস, RBC, WBC বা অণুচক্রিকা বাছাই করে গ্লো হতে দেখুন, WBC-র ৫টি ভাগ জানুন ও ৪-ধাপের রক্ত তঞ্চন বুঝুন",
        compTitle: "A • মানব রক্তের উপাদান (সিলেক্ট করে গ্লো দেখুন)",
        clotTitle: "B • ধাপে ধাপে রক্ত তঞ্চন প্রক্রিয়া (Blood Clotting)",
        tableHeading: "রক্তকণিকার বিস্তারিত তুলনামূলক সারণি (RBC, WBC ও অণুচক্রিকা)",
        tableHeaders: ["বৈশিষ্ট্য", "লোহিত রক্তকণিকা (RBC)", "শ্বেত রক্তকণিকা (WBC)", "অণুচক্রিকা (Platelets)"],
        tableRows: [
          ["আকৃতি", "গোলাকার, দ্বি-অবতল (Biconcave)", "অনিয়মিত / অ্যামিবয়েড আকৃতি", "ক্ষুদ্র ডিম্বাকার বা অনিয়মিত খণ্ড"],
          ["নিউক্লিয়াস", "পরিণত মানব RBC-তে অনুপস্থিত", "উপস্থিত", "অনুপস্থিত"],
          ["রঙ / রঞ্জক", "লাল (হিমোগ্লোবিন যুক্ত)", "বর্ণহীন", "বর্ণহীন"],
          ["গড় আয়ুষ্কাল", "প্রায় ১২০ দিন", "কয়েক দিন থেকে কয়েক সপ্তাহ", "প্রায় ৭–১০ দিন"],
          ["প্রধান কাজ", "অক্সিজেন (O₂) পরিবহন", "জীবাণু ধ্বংস ও রোগ প্রতিরোধ", "ক্ষতস্থানে রক্ত জমাট বাঁধানো"],
        ],
        wbcHeading: "শ্বেত রক্তকণিকার (WBC) শ্রেণিবিভাগ — দানাদার ও দানাবিহীন",
        wbcHeaders: ["গোষ্ঠী", "WBC-র প্রকার", "নিউক্লিয়াসের আকৃতি", "প্রধান কাজ"],
        wbcRows: [
          ["দানাদার (Granulocyte)", "নিউট্রোফিল (Neutrophil)", "বহু-খণ্ডযুক্ত (৩–৫টি)", "জীবাণু ভক্ষণ করে ধ্বংস করে (ফ্যাগোসাইটোসিস)"],
          ["দানাদার (Granulocyte)", "ইওসিনোফিল (Eosinophil)", "দ্বি-খণ্ডযুক্ত (২টি)", "অ্যালার্জি প্রতিরোধ ও পরজীবী ধ্বংস করে"],
          ["দানাদার (Granulocyte)", "বেসোফিল (Basophil)", "S-আকৃতির / অনিয়মিত", "হেপারিন (রক্ততঞ্চন রোধ) ও হিস্টামিন ক্ষরণ করে"],
          ["দানাবিহীন (Agranulocyte)", "লিম্ফোসাইট (Lymphocyte)", "বড় গোলাকার নিউক্লিয়াস", "অ্যান্টিবডি তৈরি করে রোগ প্রতিরোধ ক্ষমতা গড়ে তোলে"],
          ["দানাবিহীন (Agranulocyte)", "মনোসাইট (Monocyte)", "বৃক্কাকার / শিমবীজের মতো", "বৃহত্তম WBC; জীবাণু ও মৃত কোষ ভক্ষণ করে"],
        ],
        card1: {
          tag: "উপাদান • রক্তরস (~55%) ও কণিকা (~45%)",
          title: "তরল রক্তরস ও হিমোগ্লোবিন",
          summary:
            "রক্তের প্রায় ৫৫% হালকা হলুদ তরল রক্তরস (৯০% জল + প্রোটিন, লবণ, গ্লুকোজ) এবং ৪৫% রক্তকণিকা। লোহিত রক্তকণিকায় লৌহঘটিত লাল রঞ্জক হিমোগ্লোবিন থাকে যা ফুসফুস থেকে কোষে অক্সিজেন বহন করে।",
          fact: "হিমোগ্লোবিন না থাকলে কেবল ব্যাপন প্রক্রিয়ায় ফুসফুস থেকে পায়ে অক্সিজেন পৌঁছাতে বছরখানেক লেগে যেত!",
        },
        card2: {
          tag: "রক্তের শ্রেণিবিভাগ • ABO ও Rh পদ্ধতি",
          title: "মানুষের রক্তের গ্রুপ (A, B, AB, O)",
          summary:
            "লোহিত রক্তকণিকার পৃষ্ঠে থাকা অ্যান্টিজেনের ভিত্তিতে মানুষের রক্তকে A, B, AB ও O গ্রুপ এবং Rh ফ্যাক্টর (+ বা −)-এ ভাগ করা হয়। রক্ত সঞ্চালনের আগে গ্রুপ মেলানো অত্যন্ত জরুরি।",
          fact: "O-নেগেটিভকে সর্বজনীন দাতা এবং AB-পজিটিভকে সর্বজনীন গ্রহীতা বলা হয়।",
        },
        clotStepTitle: "রক্ত তঞ্চনের ধাপ নিয়ন্ত্রণ",
        clotSteps: [
          { btn: "ধাপ ১", pill: "ধাপ ১ • ক্ষত ও থ্রম্বোপ্লাস্টিন" },
          { btn: "ধাপ ২", pill: "ধাপ ২ • প্রোথ্রম্বিন → থ্রম্বিন" },
          { btn: "ধাপ ৩", pill: "ধাপ ৩ • ফাইব্রিনোজেন → ফাইব্রিন জালক" },
          { btn: "ধাপ ৪", pill: "ধাপ ৪ • রক্তপিণ্ড গঠন ও রক্তপাত বন্ধ" },
        ],
        clotAutoBtn: "স্বয়ংক্রিয়",
        clotCard1: {
          tag: "রক্ত তঞ্চনের মূল উপাদান",
          title: "অণুচক্রিকা, ক্যালসিয়াম (Ca²⁺) ও ভিটামিন K-এর ভূমিকা",
          summary:
            "রক্তনালী কেটে গেলে অণুচক্রিকা বাতাসের সংস্পর্শে ভেঙে থ্রম্বোপ্লাস্টিন নিঃসরণ করে। ক্যালসিয়াম আয়নের (Ca²⁺) উপস্থিতিতে নিষ্ক্রিয় প্রোথ্রম্বিন সক্রিয় থ্রম্বিনে পরিণত হয়, যা দ্রবণীয় ফাইব্রিনোজেনকে অদ্রবণীয় ফাইব্রিন জালকে বদলে রক্তপিণ্ড তৈরি করে।",
          fact: "যকৃতে প্রোথ্রম্বিন তৈরির জন্য ভিটামিন K অপরিহার্য।",
        },
        clotCard2: {
          tag: "রক্ততঞ্চন রোধক ও সিরাম",
          title: "রক্তনালীর ভেতরে রক্ত জমাট বাঁধে না কেন (হেপারিন)",
          summary:
            "স্বাভাবিক অবস্থায় রক্তনালীর ভেতরে 'হেপারিন (Heparin)' নামক প্রাকৃতিক তঞ্চন-রোধক থাকায় রক্ত জমাট বাঁধে না। রক্ত জমাট বাঁধার পর অবশিষ্ট হালকা হলুদ তরলকে 'সিরাম (Serum)' বলে।",
          fact: "সিরাম = রক্তরস − ফাইব্রিনোজেন।",
        },
      },
      vaultSec: {
        eyebrow: "অংশ ৬ • পুনর্বিবেচনা ও মূল্যায়ন",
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
            a: "(১) হৃৎপিণ্ড: সারা দেহে রক্ত পাম্প করে। (২) রক্ত: রক্তরস খাদ্য ও বর্জ্য, RBC অক্সিজেন, WBC রোগ প্রতিরোধ ও অণুচক্রিকা রক্ত জমাট বাঁধায়। (৩) রক্তনালী (ধমনী, শিরা, কৈশিক জালিকা)। (৪) লসিকা: পাচিত ফ্যাট পরিবহন।",
          },
          {
            q: "২. স্তন্যপায়ী ও পাখিদের দেহে অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্ত পৃথক রাখা প্রয়োজন কেন? (NCERT)",
            a: "স্তন্যপায়ী ও পাখিরা উষ্ণরক্তী প্রাণী; দেহের তাপমাত্রা স্থির রাখতে এদের প্রচুর শক্তির প্রয়োজন হয়। দুই ধরনের রক্ত আলাদা রাখলে কোষে অত্যন্ত দক্ষতার সাথে অক্সিজেন সরবরাহ হয়।",
          },
          {
            q: "৩. মানবদেহে দ্বিসংবহন (Double Circulation) ব্যাখ্যা করো। এটি কেন প্রয়োজনীয়? (NCERT অনুশীলনী)",
            a: "একটি পূর্ণ চক্রে রক্ত হৃৎপিণ্ডের মধ্য দিয়ে দুইবার প্রবাহিত হয়—ফুসফুসীয় ও সিস্টেমিক সংবহন। এটি অক্সিজেনযুক্ত ও অক্সিজেনবিহীন রক্তের মিশ্রণ রোধ করে।",
          },
          {
            q: "৪. রক্ত তঞ্চনে অণুচক্রিকা ও ফাইব্রিনের ভূমিকা ব্যাখ্যা করো।",
            a: "ক্ষতস্থানে অণুচক্রিকা থ্রম্বোপ্লাস্টিন ছাড়ে যা Ca²⁺-এর উপস্থিতিতে প্রোথ্রম্বিনকে থ্রম্বিনে বদলায়। থ্রম্বিন ফাইব্রিনোজেনকে অদ্রবণীয় ফাইব্রিন জালকে পরিণত করে, যাতে RBC আটকে রক্তপিণ্ড তৈরি হয়।",
          },
          {
            q: "৫. SA নোড (পেসমেকার) এবং হৃৎপিণ্ডের কপাটিকার কাজ কী?",
            a: "SA নোড ছন্দময় বৈদ্যুতিক সংকেত সৃষ্টি করে হৃৎস্পন্দন পরিচালনা করে, আর কপাটিকা রক্তের একমুখী প্রবাহ নিশ্চিত করে।",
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
              q: "ডান অলিন্দের প্রাচীরে অবস্থিত কোন অংশকে মানব হৃৎপিণ্ডের প্রাকৃতিক পেসমেকার বলে?",
              options: ["AV নোড", "SA নোড", "পার্কিঞ্জি তন্তু", "ত্রিপত্রক কপাটিকা"],
              answer: 1,
              explain: "SA নোড (Sino-Atrial Node) ছন্দময় বৈদ্যুতিক সংকেত সৃষ্টি করে।",
            },
            {
              q: "কোন শ্বেত রক্তকণিকা (WBC) অ্যান্টিবডি তৈরি করে দেহে রোগ প্রতিরোধ ক্ষমতা গড়ে তোলে?",
              options: ["নিউট্রোফিল", "লিম্ফোসাইট", "বেসোফিল", "ইওসিনোফিল"],
              answer: 1,
              explain: "লিম্ফোসাইট অ্যান্টিবডি তৈরি করে রোগ প্রতিরোধ করে।",
            },
            {
              q: "কোন অদ্রবণীয় সুতার মতো প্রোটিন রক্তপিণ্ডের জালক তৈরি করে?",
              options: ["হিমোগ্লোবিন", "ফাইব্রিন (Fibrin)", "হেপারিন", "পেপসিন"],
              answer: 1,
              explain: "থ্রম্বিন দ্রবণীয় ফাইব্রিনোজেনকে অদ্রবণীয় ফাইব্রিন জালকে পরিণত করে।",
            },
            {
              q: "রক্ত তঞ্চনে প্রোথ্রম্বিনকে সক্রিয় থ্রম্বিনে পরিণত করতে কোন খনিজ আয়ন আবশ্যক?",
              options: ["সোডিয়াম (Na⁺)", "ক্যালসিয়াম (Ca²⁺)", "পটাশিয়াম (K⁺)", "ক্লোরাইড (Cl⁻)"],
              answer: 1,
              explain: "ক্যালসিয়াম আয়ন (Ca²⁺) রক্ত তঞ্চনের জন্য অপরিহার্য।",
            },
            {
              q: "স্বাভাবিক অবস্থায় রক্তনালীর ভেতরে রক্ত জমাট বাঁধতে দেয় না কোন উপাদান?",
              options: ["ফাইব্রিনোজেন", "হেপারিন (Heparin)", "থ্রম্বিন", "হিমোগ্লোবিন"],
              answer: 1,
              explain: "হেপারিন হলো প্রাকৃতিক রক্ততঞ্চন রোধক।",
            },
            {
              q: "সুস্থ প্রাপ্তবয়স্ক মানুষের স্বাভাবিক সিস্টোলিক ও ডায়াস্টোলিক রক্তচাপ কত?",
              options: ["80 / 120 mmHg", "120 / 80 mmHg", "160 / 100 mmHg", "60 / 40 mmHg"],
              answer: 1,
              explain: "স্বাভাবিক সিস্টোলিক চাপ ~120 mmHg এবং ডায়াস্টোলিক চাপ ~80 mmHg।",
            },
            {
              q: "ডান নিলয় থেকে অক্সিজেনবিহীন রক্ত ফুসফুসে নিয়ে যায় কোন রক্তনালী?",
              options: ["ফুসফুসীয় ধমনী", "ফুসফুসীয় শিরা", "মহাশিরা", "মহাধমনী"],
              answer: 0,
              explain: "ফুসফুসীয় ধমনী ডান নিলয় থেকে অশুদ্ধ রক্ত ফুসফুসে নিয়ে যায়।",
            },
            {
              q: "বেশি হিমোগ্লোবিন ধারণ করার জন্য পরিণত মানব লোহিত রক্তকণিকায় (RBC) কোনটি থাকে না?",
              options: ["কোষপর্দা", "সাইটোপ্লাজম", "নিউক্লিয়াস", "হিমোগ্লোবিন"],
              answer: 2,
              explain: "পরিণত মানব RBC-তে নিউক্লিয়াস অনুপস্থিত থাকে।",
            },
          ],
        },
      },
    },
  };

  const ui = {
    heartFilter: "flow", // "flow" | "valves" | "conduction"
    heartGlow: null,
    bpm: 72,
    heartPaused: false,
    heartSlow: false,

    doublePaused: false,
    circuit: "both",

    vesselPaused: false,
    vessel: "artery",

    bloodPaused: false,
    bloodGlow: null,

    clotPaused: false,
    clotAuto: true,
    clotStep: 0,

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
    ctx.font = `700 ${fontSize || 8.4}px 'Plus Jakarta Sans', sans-serif`;
    const w = ctx.measureText(text).width + 12;
    const h = (fontSize || 8.4) + 7;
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

  function drawCallout(ctx, tx, ty, lx, ly, text, color, isLight, fontSize) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(lx, ly);
    ctx.stroke();
    drawDot(ctx, tx, ty, 3, color, "#ffffff", 0.8);
    drawPillTag(ctx, lx, ly, text, color, isLight, fontSize || 7.6);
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
  // RENDER INTERACTIVE LEFT-SIDE SELECT & GLOW PANELS
  // =========================================================
  function renderHeartLabelPanel() {
    const panel = document.getElementById("heart-label-panel");
    if (!panel) return;
    const cd = getCD();
    const hl = cd.canvas.heartLabels;
    const pt = cd.panelTitles;

    let items = [];
    let title = pt.heartFlow;
    if (ui.heartFilter === "flow") {
      items = [
        { key: "supVena", label: hl.supVena, dot: "#38bdf8" },
        { key: "infVena", label: hl.infVena, dot: "#38bdf8" },
        { key: "ra", label: hl.ra, dot: "#38bdf8" },
        { key: "rv", label: hl.rv, dot: "#38bdf8" },
        { key: "pulmArt", label: hl.pulmArt, dot: "#1d4ed8" },
        { key: "pulmVein", label: hl.pulmVein, dot: "#e0637d" },
        { key: "la", label: hl.la, dot: "#e0637d" },
        { key: "lv", label: hl.lv, dot: "#e0637d" },
        { key: "aorta", label: hl.aorta, dot: "#e0637d" },
        { key: "septum", label: hl.septum, dot: "#fbbf24" },
      ];
    } else if (ui.heartFilter === "valves") {
      title = pt.heartValves;
      items = [
        { key: "tricuspid", label: hl.tricuspid, dot: "#38bdf8" },
        { key: "bicuspid", label: hl.bicuspid, dot: "#e0637d" },
        { key: "pulmValve", label: hl.pulmValve, dot: "#56c99b" },
        { key: "aorticValve", label: hl.aorticValve, dot: "#fbbf24" },
      ];
    } else {
      title = pt.heartCond;
      items = [
        { key: "saNode", label: hl.saNode, dot: "#fbbf24" },
        { key: "avNode", label: hl.avNode, dot: "#fbbf24" },
        { key: "his", label: hl.his, dot: "#f59e0b" },
        { key: "purkinje", label: hl.purkinje, dot: "#fde047" },
      ];
    }

    panel.innerHTML = `<div class="label-panel-title">${title}</div>`;
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `glow-sel-btn${ui.heartGlow === it.key ? " active" : ""}`;
      btn.innerHTML = `<span class="sub-dot" style="background:${it.dot};"></span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        ui.heartGlow = ui.heartGlow === it.key ? null : it.key;
        renderHeartLabelPanel();
      });
      panel.appendChild(btn);
    });
  }

  function renderBloodLabelPanel() {
    const panel = document.getElementById("blood-label-panel");
    if (!panel) return;
    const cd = getCD();
    const bl = cd.canvas.bloodLabels;
    const pt = cd.panelTitles;

    const items = [
      { key: "plasma", label: bl.plasma, dot: "#fbbf24" },
      { key: "rbc", label: bl.rbc, dot: "#e0637d" },
      { key: "wbc", label: bl.wbc, dot: "#38bdf8" },
      { key: "platelet", label: bl.platelet, dot: "#fde047" },
    ];

    panel.innerHTML = `<div class="label-panel-title">${pt.blood}</div>`;
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `glow-sel-btn${ui.bloodGlow === it.key ? " active" : ""}`;
      btn.innerHTML = `<span class="sub-dot" style="background:${it.dot};"></span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        ui.bloodGlow = ui.bloodGlow === it.key ? null : it.key;
        renderBloodLabelPanel();
      });
      panel.appendChild(btn);
    });
  }

  // =========================================================
  // RENDER ALL 6 STRUCTURED NCERT SECTIONS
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
    renderDetailCard("heart-card-2", cd.heartSec.card2, "⚡");
    renderHeartLabelPanel();

    const fObj = cd.heartSec.filters[ui.heartFilter] || cd.heartSec.filters.flow;
    const fPill = document.getElementById("heart-filter-pill");
    if (fPill) fPill.textContent = fObj.pill;

    ["flow", "valves", "conduction"].forEach((k) => {
      const lbl = document.getElementById(`lbl-hf-${k}`);
      if (lbl) lbl.textContent = cd.heartSec.filters[k].btn;
      const btn = document.getElementById(`btn-hf-${k}`);
      if (btn) btn.classList.toggle("active", ui.heartFilter === k);
    });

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
    renderDetailCard("vessel-card-2", cd.vesselsSec.card2, "💧");

    const pill = document.getElementById("vessel-active-pill");
    if (pill) pill.textContent = cd.vesselsSec.items[ui.vessel].pill;

    ["artery", "vein", "capillary"].forEach((k) => {
      const lbl = document.getElementById(`lbl-ves-${k}`);
      if (lbl) lbl.textContent = cd.vesselsSec.items[k].btn;
      const btn = document.getElementById(`btn-ves-${k}`);
      if (btn) btn.classList.toggle("active", ui.vessel === k);
    });
  }

  function renderBloodSection() {
    const cd = getCD();
    renderDetailCard("blood-card-1", cd.bloodSec.card1, "🩸");
    renderDetailCard("blood-card-2", cd.bloodSec.card2, "🧬");
    renderDetailCard("clot-card-1", cd.bloodSec.clotCard1, "🩹");
    renderDetailCard("clot-card-2", cd.bloodSec.clotCard2, "🧪");
    renderBloodLabelPanel();

    // Table 1: RBC, WBC, Platelets
    const tblWrap = document.getElementById("blood-comp-table");
    if (tblWrap) {
      const h = cd.bloodSec.tableHeaders;
      const rowsHtml = cd.bloodSec.tableRows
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

    // Table 2: WBC Classification (5 Types)
    const wbcWrap = document.getElementById("wbc-comp-table");
    if (wbcWrap) {
      const wh = cd.bloodSec.wbcHeaders;
      const wRows = cd.bloodSec.wbcRows
        .map(
          (r) =>
            `<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td><td>${r[3]}</td></tr>`
        )
        .join("");
      wbcWrap.innerHTML = `
        <table class="ncert-table">
          <thead><tr><th>${wh[0]}</th><th>${wh[1]}</th><th>${wh[2]}</th><th>${wh[3]}</th></tr></thead>
          <tbody>${wRows}</tbody>
        </table>
      `;
    }

    const stepObj = cd.bloodSec.clotSteps[ui.clotStep] || cd.bloodSec.clotSteps[0];
    const cPill = document.getElementById("clot-step-pill");
    if (cPill) cPill.textContent = stepObj.pill;

    cd.bloodSec.clotSteps.forEach((s, idx) => {
      const b = document.getElementById(`btn-cs-${idx}`);
      if (b) {
        b.textContent = s.btn;
        b.classList.toggle("active", !ui.clotAuto && ui.clotStep === idx);
      }
    });
    const autoBtn = document.getElementById("btn-clot-auto");
    if (autoBtn) {
      autoBtn.textContent = cd.bloodSec.clotAutoBtn;
      autoBtn.classList.toggle("active", ui.clotAuto);
    }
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
    setText("jmp-blood", cd.jump.blood);
    setText("jmp-vault", cd.jump.vault);

    setText("guide-eyebrow", cd.guide.eyebrow);
    setText("guide-heading", cd.guide.heading);
    setText("guide-intro", cd.guide.intro);

    setText("heart-eyebrow", cd.heartSec.eyebrow);
    setText("heart-heading", cd.heartSec.heading);
    setText("heart-subtitle", cd.heartSec.subtitle);
    setText("lbl-heart-filter-title", cd.heartSec.filterTitle);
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

    setText("blood-eyebrow", cd.bloodSec.eyebrow);
    setText("blood-heading", cd.bloodSec.heading);
    setText("blood-subtitle", cd.bloodSec.subtitle);
    setText("lbl-blood-comp-title", cd.bloodSec.compTitle);
    setText("blood-table-heading", cd.bloodSec.tableHeading);
    setText("wbc-table-heading", cd.bloodSec.wbcHeading);
    setText("lbl-clot-title", cd.bloodSec.clotTitle);
    setText("lbl-clot-step-title", cd.bloodSec.clotStepTitle);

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
    syncPause("btn-blood-pause", ui.bloodPaused);
    syncPause("btn-clot-pause", ui.clotPaused);

    syncFullscreenLabels();
    renderGuide();
    renderHeartSection();
    renderDoubleSection();
    renderVesselsSection();
    renderBloodSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: PROPER ANATOMICAL HEART + SELECT & GLOW
  //   - Thin Full-Height Dotted Septum (Top Groove -> Apex)
  //   - Darker Indigo Pulmonary Artery (Distinct from Cyan Vena Cava!)
  //   - Clear Chamber-to-Vessel Connections + Live Connection HUD
  // =========================================================
  function startHeartCanvas() {
    const canvas = document.getElementById("heart-canvas");
    const box = document.getElementById("heart-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 400;
    const LOG_H = 430;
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

    const BLUE_PATH = [
      [130, 74], [134, 146], [142, 186], [154, 266], [186, 282], [190, 152], [178, 108], [136, 108],
    ];
    const RED_PATH = [
      [304, 166], [260, 182], [250, 274], [220, 284], [218, 152], [220, 92], [262, 92],
    ];

    const COND_SA_AV = [[128, 158], [156, 174], [192, 206]];
    const COND_HIS = [[192, 206], [198, 250], [202, 294]];
    const COND_PURK_R = [[202, 294], [164, 290], [132, 260], [122, 222]];
    const COND_PURK_L = [[202, 294], [244, 298], [278, 264], [284, 220]];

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
      const filt = ui.heartFilter;
      const glow = ui.heartGlow;
      const blue = isLight ? "#0284c7" : "#38bdf8";      // Vena Cava & Right Chambers
      const darkBlue = isLight ? "#1e3a8a" : "#1d4ed8";  // Distinct Darker Pulmonary Artery!
      const rose = isLight ? "#c24b65" : "#e0637d";
      const gold = "#fbbf24";
      const mint = "#56c99b";
      const textCol = isLight ? "#162235" : "#e6effa";

      const phase = elapsed % 1;
      const systole = phase < 0.32 ? Math.sin((phase / 0.32) * Math.PI) : 0;
      const scale = 1 - systole * 0.028;
      const glowPulse = 14 + Math.sin(elapsed * 8) * 6;
      const isG = (k) => glow === k;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      let statusTxt = systole > 0.2 ? hl.systole : hl.diastole;
      if (filt === "valves") statusTxt = systole > 0.2 ? hl.valvesOpenSL : hl.valvesOpenAV;
      if (filt === "conduction") {
        statusTxt =
          phase < 0.25 ? hl.condSA : phase < 0.48 ? hl.condAV : phase < 0.72 ? hl.condHis : hl.condPurk;
      }
      drawPillTag(ctx, 162, 22, statusTxt, filt === "conduction" ? gold : systole > 0.2 ? gold : blue, isLight, 7.8);

      ctx.save();
      ctx.translate(200, 224);
      ctx.scale(scale, 1 + systole * 0.018);
      ctx.translate(-200, -224);

      // 1. GREAT VESSELS WITH CLEAR CONNECTIONS
      const vAlpha = filt === "conduction" ? 0.32 : 0.96;
      ctx.save();
      ctx.globalAlpha = vAlpha;

      // Superior Vena Cava (Light Cyan -> Enters Right Atrium Top)
      ctx.save();
      if (isG("supVena")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.strokeStyle = isG("supVena") ? gold : blue;
      ctx.lineWidth = isG("supVena") ? 21 : 17;
      ctx.beginPath();
      ctx.moveTo(130, 72);
      ctx.lineTo(136, 162);
      ctx.stroke();
      if (isG("supVena")) drawArrow(ctx, 132, 92, 135, 138, "#ffffff", 5.2);
      ctx.restore();

      // Inferior Vena Cava (Light Cyan -> Rises behind RV directly into Right Atrium!)
      ctx.save();
      if (isG("infVena")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.strokeStyle = isG("infVena") ? gold : blue;
      ctx.lineWidth = isG("infVena") ? 19 : 15;
      ctx.beginPath();
      ctx.moveTo(136, 350);
      ctx.lineTo(136, 294);
      ctx.stroke();
      // Subtle translucent continuation behind RV into RA so students see exact entry!
      ctx.globalAlpha = isG("infVena") ? 0.85 : 0.32;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = isG("infVena") ? 10 : 8;
      ctx.beginPath();
      ctx.moveTo(136, 294);
      ctx.lineTo(138, 196);
      ctx.stroke();
      ctx.setLineDash([]);
      if (isG("infVena")) drawArrow(ctx, 136, 332, 136, 296, "#ffffff", 5.2);
      ctx.restore();

      // Aortic Arch + 3 Branches (Rose Red -> Emerges from Left Ventricle)
      ctx.save();
      if (isG("aorta")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.strokeStyle = isG("aorta") ? gold : rose;
      ctx.lineWidth = isG("aorta") ? 23 : 19;
      ctx.beginPath();
      ctx.moveTo(216, 186);
      ctx.lineTo(216, 108);
      ctx.bezierCurveTo(216, 68, 272, 68, 272, 114);
      ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(226, 80);
      ctx.lineTo(220, 56);
      ctx.moveTo(244, 76);
      ctx.lineTo(244, 54);
      ctx.moveTo(260, 82);
      ctx.lineTo(268, 58);
      ctx.stroke();
      if (isG("aorta")) drawArrow(ctx, 216, 140, 216, 104, "#ffffff", 5.2);
      ctx.restore();

      // Pulmonary Artery (DISTINCT DARK INDIGO-BLUE -> Emerges from Right Ventricle!)
      ctx.save();
      if (isG("pulmArt")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.strokeStyle = isG("pulmArt") ? gold : darkBlue;
      ctx.lineWidth = isG("pulmArt") ? 20 : 16;
      ctx.beginPath();
      ctx.moveTo(188, 214);
      ctx.lineTo(188, 122);
      ctx.quadraticCurveTo(188, 104, 146, 104);
      ctx.moveTo(188, 114);
      ctx.lineTo(246, 114);
      ctx.stroke();
      // Crisp bright border on Pulmonary Artery to separate cleanly from Vena Cava
      ctx.strokeStyle = isG("pulmArt") ? "#fef08a" : "#60a5fa";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      if (isG("pulmArt")) drawArrow(ctx, 188, 166, 188, 126, "#ffffff", 5.2);
      ctx.restore();

      // Pulmonary Veins (Rose Red -> Enter Left Atrium)
      ctx.save();
      if (isG("pulmVein")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.strokeStyle = isG("pulmVein") ? gold : rose;
      ctx.lineWidth = isG("pulmVein") ? 14 : 11;
      ctx.beginPath();
      ctx.moveTo(312, 158);
      ctx.lineTo(266, 168);
      ctx.moveTo(312, 180);
      ctx.lineTo(266, 184);
      ctx.stroke();
      if (isG("pulmVein")) drawArrow(ctx, 306, 160, 274, 167, "#ffffff", 4.8);
      ctx.restore();
      ctx.restore();

      // 2. SCULPTED ANATOMICAL HEART SILHOUETTE
      const hGrad = ctx.createRadialGradient(196, 206, 18, 204, 232, 146);
      hGrad.addColorStop(0, isLight ? "rgba(224,99,125,0.34)" : "rgba(224,99,125,0.40)");
      hGrad.addColorStop(0.65, isLight ? "rgba(180,45,78,0.44)" : "rgba(159,18,57,0.52)");
      hGrad.addColorStop(1, isLight ? "rgba(120,20,48,0.58)" : "rgba(100,14,42,0.68)");
      ctx.fillStyle = hGrad;
      ctx.strokeStyle = "#fda4af";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(202, 134);
      ctx.bezierCurveTo(154, 114, 104, 142, 102, 194);
      ctx.bezierCurveTo(100, 250, 134, 294, 178, 324);
      ctx.bezierCurveTo(210, 346, 246, 354, 266, 336);
      ctx.bezierCurveTo(298, 306, 310, 248, 302, 192);
      ctx.bezierCurveTo(296, 146, 254, 120, 202, 134);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 3. FOUR CHAMBERS + THIN FULL-HEIGHT DOTTED SEPTUM
      const cAlpha = filt === "conduction" ? 0.34 : 0.94;
      ctx.save();
      ctx.globalAlpha = cAlpha;

      // Right Atrium (RA)
      ctx.save();
      if (isG("ra")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.fillStyle = isG("ra") ? "rgba(251,191,36,0.42)" : "rgba(56,189,248,0.30)";
      ctx.strokeStyle = isG("ra") ? gold : blue;
      ctx.lineWidth = isG("ra") ? 3.5 : 2;
      ctx.beginPath();
      ctx.moveTo(120, 160);
      ctx.bezierCurveTo(118, 138, 184, 138, 188, 162);
      ctx.lineTo(188, 202);
      ctx.lineTo(124, 202);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Right Ventricle (RV)
      ctx.save();
      if (isG("rv")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.fillStyle = isG("rv") ? "rgba(251,191,36,0.42)" : "rgba(56,189,248,0.30)";
      ctx.strokeStyle = isG("rv") ? gold : blue;
      ctx.lineWidth = isG("rv") ? 3.5 : 2.2;
      ctx.beginPath();
      ctx.moveTo(124, 210);
      ctx.lineTo(192, 210);
      ctx.lineTo(202, 316);
      ctx.bezierCurveTo(148, 294, 122, 258, 124, 210);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Left Atrium (LA)
      ctx.save();
      if (isG("la")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.fillStyle = isG("la") ? "rgba(251,191,36,0.42)" : "rgba(224,99,125,0.32)";
      ctx.strokeStyle = isG("la") ? gold : rose;
      ctx.lineWidth = isG("la") ? 3.5 : 2;
      ctx.beginPath();
      ctx.moveTo(214, 162);
      ctx.bezierCurveTo(218, 140, 282, 140, 282, 166);
      ctx.lineTo(280, 202);
      ctx.lineTo(214, 202);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Left Ventricle (LV)
      ctx.save();
      if (isG("lv")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.fillStyle = isG("lv") ? "rgba(251,191,36,0.42)" : "rgba(224,99,125,0.34)";
      ctx.strokeStyle = isG("lv") ? gold : rose;
      ctx.lineWidth = isG("lv") ? 6 : 5;
      ctx.beginPath();
      ctx.moveTo(212, 210);
      ctx.lineTo(280, 210);
      ctx.bezierCurveTo(284, 276, 260, 326, 220, 322);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // THIN FULL-HEIGHT DOTTED SEPTUM (Spans entire heart from top groove y=134 to bottom apex y=342!)
      ctx.save();
      if (isG("septum")) {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      ctx.strokeStyle = isG("septum") ? "#fef08a" : "rgba(251,191,36,0.82)";
      ctx.lineWidth = isG("septum") ? 3.4 : 1.9;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(200, 134);
      ctx.lineTo(212, 342);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      ctx.restore();

      // 4. FILTER-SPECIFIC MECHANICS
      if (filt === "flow") {
        for (let i = 0; i < 6; i++) {
          const bt = (elapsed * 0.34 + i / 6) % 1;
          const [bx, by] = samplePolyline(BLUE_PATH, bt);
          drawDot(ctx, bx, by, 3.8, blue, "#ffffff", 0.7);

          const rt = (elapsed * 0.34 + i / 6 + 0.15) % 1;
          const [rx, ry] = samplePolyline(RED_PATH, rt);
          drawDot(ctx, rx, ry, 3.8, rose, "#ffffff", 0.7);
        }
        drawArrow(ctx, 156, 192, 156, 224, blue, 5);
        drawArrow(ctx, 246, 192, 246, 224, rose, 5);
        drawArrow(ctx, 188, 150, 188, 124, "#60a5fa", 5);
        drawArrow(ctx, 216, 150, 216, 124, rose, 5);
      } else if (filt === "valves") {
        const avOpen = systole < 0.28 ? 14 : 0;
        const slOpen = systole >= 0.28 ? 11 : 0;

        const drawValvePair = (cx, cy, halfW, openAmt, dirY, col, glowKey) => {
          ctx.save();
          if (isG(glowKey)) {
            ctx.shadowColor = "#fef08a";
            ctx.shadowBlur = glowPulse;
          }
          drawDot(ctx, cx - halfW, cy, 4.2, "#ffffff", col, 1.5);
          drawDot(ctx, cx + halfW, cy, 4.2, "#ffffff", col, 1.5);
          ctx.strokeStyle = isG(glowKey) ? "#fef08a" : col;
          ctx.lineWidth = isG(glowKey) ? 5 : 4;
          ctx.beginPath();
          ctx.moveTo(cx - halfW, cy);
          ctx.quadraticCurveTo(cx - halfW * 0.35, cy + dirY * openAmt * 0.6, cx - 2, cy + dirY * openAmt);
          ctx.moveTo(cx + halfW, cy);
          ctx.quadraticCurveTo(cx + halfW * 0.35, cy + dirY * openAmt * 0.6, cx + 2, cy + dirY * openAmt);
          ctx.stroke();
          if (openAmt > 0) {
            drawArrow(ctx, cx, cy - dirY * 14, cx, cy + dirY * 22, isG(glowKey) ? gold : col, 5.2);
          }
          ctx.restore();
        };

        drawValvePair(156, 206, 24, avOpen, 1, blue, "tricuspid");
        drawValvePair(246, 206, 24, avOpen, 1, rose, "bicuspid");
        drawValvePair(188, 174, 12, slOpen, -1, mint, "pulmValve");
        drawValvePair(216, 174, 12, slOpen, -1, gold, "aorticValve");
      } else {
        ctx.save();
        ctx.strokeStyle = isG("saNode") ? "#fef08a" : "rgba(251,191,36,0.55)";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(128, 158);
        ctx.quadraticCurveTo(160, 172, 192, 206);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        if (isG("his")) {
          ctx.shadowColor = "#fef08a";
          ctx.shadowBlur = glowPulse;
        }
        ctx.strokeStyle = isG("his") ? "#fef08a" : "rgba(251,191,36,0.75)";
        ctx.lineWidth = isG("his") ? 6 : 4;
        ctx.beginPath();
        ctx.moveTo(192, 206);
        ctx.lineTo(198, 250);
        ctx.lineTo(202, 294);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        if (isG("purkinje")) {
          ctx.shadowColor = "#fef08a";
          ctx.shadowBlur = glowPulse;
        }
        ctx.strokeStyle = isG("purkinje") ? "#fef08a" : "rgba(253,224,71,0.78)";
        ctx.lineWidth = isG("purkinje") ? 3.8 : 2.6;
        [COND_PURK_R, COND_PURK_L].forEach((pts) => {
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          ctx.stroke();
        });
        const twigs = [
          [[164, 290], [150, 302]], [[148, 276], [134, 286]], [[132, 260], [118, 266]],
          [[128, 242], [114, 244]], [[122, 222], [112, 214]], [[122, 222], [132, 216]],
          [[244, 298], [258, 314]], [[262, 282], [278, 294]], [[278, 264], [292, 270]],
          [[281, 242], [294, 242]], [[284, 220], [294, 212]], [[284, 220], [272, 216]],
        ];
        ctx.lineWidth = isG("purkinje") ? 2.4 : 1.7;
        twigs.forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        });
        ctx.restore();

        ctx.save();
        const saR = phase < 0.25 || isG("saNode") ? 13 + Math.sin(elapsed * 20) * 3 : 7;
        if (isG("saNode")) {
          ctx.shadowColor = "#fef08a";
          ctx.shadowBlur = glowPulse;
        }
        drawDot(ctx, 128, 158, saR, "rgba(251,191,36,0.38)");
        drawDot(ctx, 128, 158, 6.2, gold, "#ffffff", 1.4);
        ctx.restore();

        ctx.save();
        const avR = (phase >= 0.25 && phase < 0.48) || isG("avNode") ? 12 + Math.sin(elapsed * 20) * 3 : 6.5;
        if (isG("avNode")) {
          ctx.shadowColor = "#fef08a";
          ctx.shadowBlur = glowPulse;
        }
        drawDot(ctx, 192, 206, avR, "rgba(251,191,36,0.38)");
        drawDot(ctx, 192, 206, 5.6, gold, "#ffffff", 1.4);
        ctx.restore();

        if (phase < 0.25) {
          const [sx, sy] = samplePolyline(COND_SA_AV, phase / 0.25);
          drawDot(ctx, sx, sy, 5.4, "#fef08a", gold, 1.5);
        } else if (phase < 0.48) {
          drawDot(ctx, 192, 206, 6.5, "#fef08a", gold, 1.5);
        } else if (phase < 0.72) {
          const [hx, hy] = samplePolyline(COND_HIS, (phase - 0.48) / 0.24);
          drawDot(ctx, hx, hy, 5.4, "#fef08a", gold, 1.5);
        } else {
          const tP = (phase - 0.72) / 0.28;
          const [rx, ry] = samplePolyline(COND_PURK_R, tP);
          const [lx, ly] = samplePolyline(COND_PURK_L, tP);
          drawDot(ctx, rx, ry, 5, "#fef08a", gold, 1.4);
          drawDot(ctx, lx, ly, 5, "#fef08a", gold, 1.4);
        }

        drawArrow(ctx, 148, 170, 174, 190, gold, 4.8);
        drawArrow(ctx, 196, 232, 200, 264, gold, 4.8);
      }

      ctx.restore();

      // Dynamic Live Connection HUD (Shows exact Chamber <-> Vessel overview when selected!)
      let hudTxt =
        filt === "valves" ? cv.heartValvesHud : filt === "conduction" ? cv.heartCondHud : cv.heartFlowHud;
      if (glow && cv.heartGlowInfo[glow]) {
        hudTxt = cv.heartGlowInfo[glow];
      }
      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
      ctx.strokeStyle = glow ? gold : isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = glow ? 1.4 : 1;
      ctx.beginPath();
      ctx.roundRect(8, 374, 384, 46, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 8.2px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`❤️ ${hudTxt}`, 200, 401);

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
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(210, r.height || LOG_H);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const PULM_BLUE = [[218, 174], [116, 174], [116, 86], [204, 86]];
    const PULM_RED = [[276, 86], [364, 86], [364, 174], [262, 174]];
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

      if (showPulm) {
        drawArrow(ctx, 116, 146, 116, 114, blue, 5.5);
        drawArrow(ctx, 364, 114, 364, 146, rose, 5.5);
      }
      if (showSys) {
        drawArrow(ctx, 364, 234, 364, 266, rose, 5.5);
        drawArrow(ctx, 116, 266, 116, 234, blue, 5.5);
      }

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

      ctx.fillStyle = isLight ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.16)";
      ctx.strokeStyle = rose;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(162, 272, 156, 44, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = textCol;
      ctx.fillText(dl.body, 240, 298);

      drawPillTag(ctx, 74, 130, dl.pulmTag, blue, isLight, 7.4);
      drawPillTag(ctx, 406, 250, dl.sysTag, rose, isLight, 7.4);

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
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(200, r.height || LOG_H);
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

        ctx.fillStyle = isLight ? "rgba(194,75,101,0.34)" : "rgba(224,99,125,0.36)";
        ctx.strokeStyle = rose;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(42, 110 - pulse, 396, 136 + pulse * 2, 22);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isLight ? "#fff1f2" : "#2d0b16";
        ctx.beginPath();
        ctx.roundRect(42, 152 - pulse * 0.5, 396, 52 + pulse, 10);
        ctx.fill();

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

        const vOpen = (Math.sin(elapsed * 3.2) + 1) / 2;
        const gap = 4 + vOpen * 26;
        ctx.strokeStyle = gold;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(212, 134);
        ctx.quadraticCurveTo(234, 152, 248, 178 - gap * 0.5);
        ctx.moveTo(212, 222);
        ctx.quadraticCurveTo(234, 204, 248, 178 + gap * 0.5);
        ctx.stroke();

        drawArrow(ctx, 176, 178, 286, 178, gold, 5.8);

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

        for (let i = 0; i < 6; i++) {
          const t = (elapsed * 0.22 + i / 6) % 1;
          const x = 56 + t * 368;
          drawDot(ctx, x, 169, 6.2, t < 0.5 ? rose : blue, "#ffffff", 0.9);
        }

        drawArrow(ctx, 166, 144, 166, 112, rose, 5);
        drawArrow(ctx, 314, 228, 314, 196, blue, 5);
        drawPillTag(ctx, 166, 126, cv.capLabels.o2Out, rose, isLight, 7.5);
        drawPillTag(ctx, 314, 212, cv.capLabels.co2In, blue, isLight, 7.5);
        hudTxt = cv.capHud;
      }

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
  // CANVAS 4: COMPOSITION OF BLOOD WITH SELECT & GLOW
  // =========================================================
  function startBloodCanvas() {
    const canvas = document.getElementById("blood-canvas");
    const box = document.getElementById("blood-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 400;
    const LOG_H = 330;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(220, r.width || LOG_W);
      height = Math.max(190, r.height || LOG_H);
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
      if (!ui.bloodPaused) elapsed += dt;

      const isLight = BL.getState().theme === "light";
      const cv = getCD().canvas;
      const g = ui.bloodGlow;
      const rose = isLight ? "#c24b65" : "#e0637d";
      const blue = isLight ? "#0284c7" : "#38bdf8";
      const gold = "#fbbf24";
      const purple = "#c084fc";
      const textCol = isLight ? "#162235" : "#e6effa";
      const glowPulse = 14 + Math.sin(elapsed * 8) * 6;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      drawPillTag(ctx, 146, 22, cv.bloodTitle, rose, isLight, 8);

      ctx.save();
      if (g === "plasma") {
        ctx.shadowColor = "#fde047";
        ctx.shadowBlur = glowPulse;
      }
      ctx.fillStyle =
        g === "plasma"
          ? isLight
            ? "rgba(250,204,21,0.65)"
            : "rgba(250,204,21,0.34)"
          : isLight
          ? "rgba(254,240,138,0.42)"
          : "rgba(251,191,36,0.14)";
      ctx.strokeStyle = g === "plasma" ? gold : rose;
      ctx.lineWidth = g === "plasma" ? 4.5 : 3;
      ctx.beginPath();
      ctx.roundRect(18, 72, 364, 186, 20);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.save();
      if (g && g !== "rbc") ctx.globalAlpha = 0.35;
      if (g === "rbc") {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      for (let i = 0; i < 9; i++) {
        const rx = 34 + ((elapsed * 44 + i * 40) % 332);
        const ry = 110 + (i % 3) * 52 + Math.sin(elapsed * 2 + i) * 6;
        ctx.fillStyle = g === "rbc" ? "#fb7185" : rose;
        ctx.strokeStyle = g === "rbc" ? "#fef08a" : "#fda4af";
        ctx.lineWidth = g === "rbc" ? 2.4 : 1.4;
        ctx.beginPath();
        ctx.ellipse(rx, ry, 13.5, 8.8, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(136,19,55,0.42)";
        ctx.beginPath();
        ctx.ellipse(rx, ry, 5.5, 3, 0.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      if (g && g !== "wbc") ctx.globalAlpha = 0.35;
      if (g === "wbc") {
        ctx.shadowColor = "#7dd3fc";
        ctx.shadowBlur = glowPulse;
      }
      const wbcs = [
        [140 + Math.sin(elapsed * 0.8) * 28, 165],
        [278 + Math.cos(elapsed * 0.7) * 24, 136],
      ];
      wbcs.forEach(([wx, wy]) => {
        drawDot(ctx, wx, wy, 20, isLight ? "#f8fafc" : "#e2e8f0", g === "wbc" ? gold : blue, g === "wbc" ? 3.2 : 2);
        drawDot(ctx, wx - 5, wy - 3, 6.2, purple);
        drawDot(ctx, wx + 6, wy - 2, 5.8, purple);
        drawDot(ctx, wx, wy + 6, 5.5, purple);
      });
      ctx.restore();

      ctx.save();
      if (g && g !== "platelet") ctx.globalAlpha = 0.35;
      if (g === "platelet") {
        ctx.shadowColor = "#fef08a";
        ctx.shadowBlur = glowPulse;
      }
      for (let i = 0; i < 8; i++) {
        const px = 38 + ((elapsed * 58 + i * 44) % 324);
        const py = 96 + (i % 4) * 44;
        drawDot(ctx, px, py, g === "platelet" ? 5.6 : 4, g === "platelet" ? "#fef08a" : gold, "#713f12", 1);
      }
      ctx.restore();

      ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.84)";
      ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 276, 380, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = "700 8.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = textCol;
      ctx.textAlign = "center";
      ctx.fillText(`🩸 ${cv.bloodHud}`, 200, 301);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 5: 4-STEP BLOOD CLOTTING MECHANISM (GUARANTEED VISIBLE!)
  // =========================================================
  function startClotCanvas() {
    const canvas = document.getElementById("clot-canvas");
    const box = document.getElementById("clot-canvas-box");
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
        if (!ui.clotPaused) {
          elapsed += dt;
          if (ui.clotAuto) {
            const autoStep = Math.floor(elapsed / 3.4) % 4;
            if (autoStep !== ui.clotStep) {
              ui.clotStep = autoStep;
              const cd = getCD();
              const cPill = document.getElementById("clot-step-pill");
              if (cPill) cPill.textContent = cd.bloodSec.clotSteps[ui.clotStep].pill;
            }
          }
        }

        const isLight = BL.getState().theme === "light";
        const cv = getCD().canvas;
        const cl = cv.clotLabels;
        const step = ui.clotStep;
        const rose = isLight ? "#c24b65" : "#e0637d";
        const gold = "#fbbf24";
        const mint = "#56c99b";
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(ctx, 180, 22, cv.clotTitle, rose, isLight, 8);

        // Vessel Lumen & Injured Wall (Cut at x=196..284)
        ctx.fillStyle = isLight ? "rgba(224,99,125,0.14)" : "rgba(224,99,125,0.16)";
        ctx.fillRect(28, 134, 424, 118);

        ctx.strokeStyle = rose;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(28, 134);
        ctx.lineTo(196, 134);
        ctx.moveTo(284, 134);
        ctx.lineTo(452, 134);
        ctx.moveTo(28, 252);
        ctx.lineTo(452, 252);
        ctx.stroke();

        // Flowing RBCs inside vessel
        for (let i = 0; i < 6; i++) {
          const rx = 40 + ((elapsed * 65 + i * 70) % 400);
          const ry = 186 + (i % 2) * 34;
          drawDot(ctx, rx, ry, 6.2, rose, "#fda4af", 1);
        }

        // Steps 0..2: Bleeding out of wound
        if (step < 3) {
          const bleedCount = step === 0 ? 4 : step === 1 ? 3 : 1;
          for (let i = 0; i < bleedCount; i++) {
            const bt = (elapsed * 0.8 + i / bleedCount) % 1;
            drawDot(ctx, 222 + i * 12, 132 - bt * 58, 4.5, rose, "#ffffff", 0.6);
          }
          if (step === 0) {
            drawArrow(ctx, 240, 122, 240, 74, rose, 5.5);
            drawPillTag(ctx, 240, 60, cl.bleed, rose, isLight, 7.6);
          }
        }

        // Platelets gathering at cut
        if (step === 0) {
          drawArrow(ctx, 186, 176, 214, 146, gold, 5);
        }
        const platCoords = [
          [204, 138], [220, 136], [240, 134], [260, 136], [276, 138],
        ];
        platCoords.forEach(([px, py], idx) => {
          const j = Math.sin(elapsed * 6 + idx) * 1.5;
          drawDot(ctx, px, py + j, 5, gold, "#713f12", 1);
        });

        // Step 1+: Ca²⁺ & Thrombin activation glow
        if (step >= 1) {
          const cg = ctx.createRadialGradient(240, 134, 4, 240, 134, 34);
          cg.addColorStop(0, "rgba(56,189,248,0.42)");
          cg.addColorStop(1, "rgba(56,189,248,0)");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(240, 134, 34, 0, Math.PI * 2);
          ctx.fill();
          if (step === 1) {
            drawPillTag(ctx, 240, 82, "Ca²⁺ + Thrombin", blue, isLight, 7.8);
          }
        }

        // Step 2+: Golden Fibrin Mesh
        if (step >= 2) {
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            ctx.moveTo(196 + i * 16, 118);
            ctx.lineTo(206 + i * 14, 150);
            ctx.moveTo(284 - i * 16, 118);
            ctx.lineTo(274 - i * 14, 150);
          }
          ctx.stroke();
          if (step === 2) {
            drawPillTag(ctx, 240, 96, cl.fibrin, gold, isLight, 7.8);
          }
        }

        // Step 3: RBCs Trapped -> Sealed Clot
        if (step === 3) {
          const trapped = [
            [212, 128], [230, 122], [250, 124], [268, 128], [222, 140], [242, 138], [260, 140],
          ];
          trapped.forEach(([tx, ty]) => {
            drawDot(ctx, tx, ty, 6.2, "#9f1239", "#fde047", 1.2);
          });
          drawPillTag(ctx, 240, 88, `✅ ${cl.clot}`, mint, isLight, 8);
        }

        drawCallout(ctx, 112, 134, 96, 86, cl.vesselWall, rose, isLight, 7.5);
        drawCallout(ctx, 276, 142, 376, 94, cl.platelets, gold, isLight, 7.5);

        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = step === 3 ? mint : gold;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(12, 294, 456, 56, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(cl.stepEq[step], 240, 326);

        ctx.restore();
      } catch (err) {
        // Prevent any frame exception from stopping animation loop
      }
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
    bindPause("btn-blood-pause", "bloodPaused");
    bindPause("btn-clot-pause", "clotPaused");

    const spdBtn = document.getElementById("btn-heart-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.heartSlow = !ui.heartSlow;
        syncCirUI();
      });
    }

    document.querySelectorAll("[data-hfilter]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.heartFilter = b.getAttribute("data-hfilter") || "flow";
        ui.heartGlow = null;
        renderHeartSection();
      });
    });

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

    document.querySelectorAll("[data-cstep]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.clotAuto = false;
        ui.clotStep = Number(b.getAttribute("data-cstep")) || 0;
        renderBloodSection();
      });
    });

    const clotAutoBtn = document.getElementById("btn-clot-auto");
    if (clotAutoBtn) {
      clotAutoBtn.addEventListener("click", () => {
        ui.clotAuto = !ui.clotAuto;
        renderBloodSection();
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
    bindFullscreen("btn-heart-fs", "heart-canvas-box");
    bindFullscreen("btn-double-fs", "double-canvas-box");
    bindFullscreen("btn-vessel-fs", "vessel-canvas-box");
    bindFullscreen("btn-blood-fs", "blood-canvas-box");
    bindFullscreen("btn-clot-fs", "clot-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncCirUI();
    BL.subscribe(syncCirUI);

    startHeartCanvas();
    startDoubleCanvas();
    startVesselCanvas();
    startBloodCanvas();
    startClotCanvas();
  });
})();
