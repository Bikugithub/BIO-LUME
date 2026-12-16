(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT ENDOCRINE SYSTEM DICTIONARY
  // (Class 9–10 Academic Standard • English, Hindi & Bengali)
  // =========================================================
  const END_DICT = {
    en: {
      chapterBadge: "Chapter 06 • NCERT Complete",
      title: "Human Endocrine System — Guided NCERT Chapter",
      subtitle:
        "Class 9–10 NCERT Chemical Coordination (Fig. 6.7), Individual Anatomical Glands & Islets of Langerhans (Insulin/Glucagon), Live Feedback Mechanism & Adrenaline Response",
      jump: {
        guide: "1. Core Concepts",
        map: "2. Endocrine Map",
        glands: "3. Anatomical Glands",
        mech: "4. Feedback & Adrenaline",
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
      panelTitle: "Tap Gland to Glow",
      canvas: {
        mapTitleMale: "ENDOCRINE GLANDS (MALE) • NCERT FIG. 6.7(a)",
        mapTitleFemale: "ENDOCRINE GLANDS (FEMALE) • NCERT FIG. 6.7(b)",
        mapHudDefault: "Select any gland on the left to glow it & trace its hormone pathway to target organs",
        mapGlands: {
          pineal: { name: "Pineal Gland", info: "Pineal (Brain) → Sleep Center: Secretes Melatonin to regulate sleep-wake rhythm" },
          hypothalamus: { name: "Hypothalamus", info: "Hypothalamus → Pituitary: Releasing Hormones control Pituitary secretion" },
          pituitary: { name: "Pituitary Gland", info: "Pituitary → Bones & Muscles: Growth Hormone travels via blood to regulate body growth" },
          thyroid: { name: "Thyroid Gland", info: "Thyroid → Body Cells & Heart: Thyroxine regulates carbohydrate, protein & fat metabolism" },
          parathyroid: { name: "Parathyroid", info: "Parathyroid → Bones & Kidneys: Regulates blood Calcium (Ca²⁺) levels" },
          thymus: { name: "Thymus Gland", info: "Thymus (Chest) → Immune System: Helps develop immune cells (T-lymphocytes)" },
          adrenal: { name: "Adrenal Glands", info: "Adrenals → Heart, Lungs & Muscles: Adrenaline prepares body for emergency" },
          pancreas: { name: "Pancreas", info: "Pancreas → Liver & Body Cells: Insulin & Glucagon regulate blood sugar" },
          testes: { name: "Testes (Male)", info: "Testes → Larynx & Muscles: Testosterone drives male puberty & sperm production" },
          ovaries: { name: "Ovaries (Female)", info: "Ovaries → Uterus & Body: Oestrogen drives female puberty & menstrual cycle" },
        },
        glandTitles: {
          pituitary: "HYPOTHALAMUS & PITUITARY (ANTERIOR & POSTERIOR LOBES)",
          thyroid: "THYROID GLAND (LARYNX, TRACHEA & FOLLICLES)",
          adrenal: "ADRENAL GLAND (CORTEX & MEDULLA ABOVE KIDNEY)",
          pancreas: "LOBULATED PANCREAS & ISLETS OF LANGERHANS ZOOM",
          testes: "TESTIS (SEMINIFEROUS LOBULES & EPIDIDYMIS)",
          ovaries: "OVARY (DEVELOPING FOLLICLES & OESTROGEN)",
        },
        glandLabels: {
          hypothalamus: "Hypothalamus",
          stalk: "Stalk",
          antLobe: "Anterior Lobe",
          postLobe: "Posterior Lobe",
          gh: "Growth Hormone → Bloodstream → Body Growth",
          larynx: "Larynx",
          trachea: "Trachea Rings",
          thyroidLobe: "Butterfly Lobes",
          iodine: "Iodine + Thyroxine → Bloodstream → Metabolism",
          kidney: "Kidney",
          cortexMedulla: "Adrenal (Cortex/Medulla)",
          adrenaline: "Adrenaline → Bloodstream → Heart & Muscles",
          duodenum: "Duodenum",
          panHead: "Lobulated Pancreas",
          isletZoom: "Islet of Langerhans (Zoom)",
          betaCell: "Beta Cells (Insulin)",
          alphaCell: "Alpha Cells (Glucagon)",
          liverTarget: "Liver & Cells",
          insulinPath: "Beta Cells → Insulin → Blood → Liver & Cells absorb Glucose",
          glucagonPath: "Alpha Cells → Glucagon → Blood → Liver releases Glucose",
          testisBody: "Testis Lobules",
          epididymis: "Epididymis",
          testosterone: "Testosterone → Bloodstream → Male Puberty",
          ovaryBody: "Ovary & Follicles",
          oestrogen: "Oestrogen → Bloodstream → Female Puberty",
        },
        fbTitle: "LIVE FEEDBACK MECHANISM • BLOOD SUGAR (NCERT)",
        fbLabels: {
          bloodstream: "BLOODSTREAM",
          highMeter: "HIGH SUGAR (After Meal)",
          lowMeter: "LOW SUGAR (Fasting)",
          pancreas: "Pancreas",
          liverCells: "Liver & Cells",
          insulinTag: "Insulin ↑",
          glucagonTag: "Glucagon ↑",
          highAction: "High Sugar → Pancreas releases Insulin → Cells absorb Glucose → Sugar normalizes!",
          lowAction: "Low Sugar → Pancreas releases Glucagon → Liver releases Glucose → Sugar normalizes!",
        },
        adrTitle: "ADRENALINE • LIVE ORGAN RESPONSE ('FIGHT OR FLIGHT')",
        adrLabels: {
          calmBanner: "NORMAL REST STATE",
          alertBanner: "EMERGENCY ALERT • ADRENALINE SURGE!",
          heart: "Heart",
          lungs: "Lungs",
          muscles: "Skeletal Muscle",
          digest: "Digestive Tract",
          heartCalm: "72 BPM (Steady)",
          heartAlert: "135 BPM (Fast ↑)",
          lungCalm: "15/min (Calm)",
          lungAlert: "32/min (Rapid ↑)",
          musCalm: "Normal Flow",
          musAlert: "MAX Blood Flow ↑",
          digCalm: "Normal Flow",
          digAlert: "Constricted ↓",
          calmHud: "Rest: Steady heartbeat, calm breathing, normal blood flow to digestion",
          alertHud: "Adrenaline: Faster heart & lungs, blood diverted from digestion to skeletal muscles!",
        },
      },
      guide: {
        eyebrow: "PART 1 • CORE CONCEPTS",
        heading: "Chemical Coordination in Animals — Hormones & Endocrine Glands",
        intro:
          "Electrical impulses in the nervous system are fast, but they only reach cells connected by nervous tissue and cells need time to reset. Therefore, multicellular organisms use a second system—chemical coordination via Hormones—to reach every cell steadily.",
        cards: [
          {
            tag: "CONCEPT 1 • ENDOCRINE GLANDS",
            title: "Ductless Glands Secreting Into Blood",
            body: "Endocrine glands do not have ducts. They release chemical messengers called Hormones directly into the bloodstream, which carries them throughout the body.",
          },
          {
            tag: "CONCEPT 2 • TARGET ORGANS",
            title: "Specific Action on Target Tissues",
            body: "Even though hormones travel everywhere in the blood, each hormone acts only on specific Target Organs or tissues that have matching receptors to recognize it.",
          },
          {
            tag: "CONCEPT 3 • TIMING & AMOUNT",
            title: "Feedback Mechanism",
            body: "Hormones must be secreted in precise quantities. The Feedback Mechanism detects changes in the body (such as blood sugar rising or falling) and automatically increases or reduces hormone release.",
          },
          {
            tag: "CONCEPT 4 • MASTER CONTROL",
            title: "Hypothalamus & Pituitary",
            body: "The Hypothalamus releases Releasing Hormones that instruct the Pituitary Gland, which in turn regulates growth and stimulates several other endocrine glands.",
          },
        ],
      },
      mapSec: {
        eyebrow: "PART 2 • NCERT FIG. 6.7",
        heading: "Endocrine Glands in the Human Body — Select & Glow Atlas",
        subtitle:
          "Select any gland on the left panel to glow its anatomical location and trace its exact hormone pathway through blood vessels to target organs",
        sexTitle: "NCERT Fig. 6.7 Body View",
        maleBtn: "Male — Fig. 6.7(a)",
        femaleBtn: "Female — Fig. 6.7(b)",
        malePill: "Male (a) • Testes",
        femalePill: "Female (b) • Ovaries",
        readerHeading: "NCERT Overview of Chemical Coordination",
        card1: {
          tag: "WHY CHEMICAL COORDINATION?",
          title: "Limitations of Electrical Impulses",
          summary:
            "Nerve impulses only reach cells directly connected to neurons, and a cell cannot continuously generate new electrical impulses without resetting. Chemical hormones diffuse through blood to reach all cells steadily and persistently.",
          fact: "Hormones are slower than nerve impulses, but their effects are widespread and long-lasting.",
        },
        card2: {
          tag: "NCERT ACTIVITY • IODISED SALT",
          title: "Why Iodised Salt Is Advisable",
          summary:
            "Iodine is essential for the Thyroid Gland to synthesize Thyroxine hormone. If our diet lacks iodine, the thyroid gland enlarges in an attempt to trap more iodine, causing a swollen neck called Goitre.",
          fact: "Thyroxine regulates carbohydrate, protein, and fat metabolism for balanced body growth.",
        },
        notes: [
          {
            title: "1. Brain Region: Pineal, Hypothalamus & Pituitary",
            html: `<p>Located inside the brain. The <strong>Hypothalamus</strong> secretes Releasing Hormones that control the <strong>Pituitary Gland</strong> (<strong>Growth Hormone</strong>), while the <strong>Pineal Gland</strong> regulates sleep-wake rhythm.</p>`,
          },
          {
            title: "2. Neck & Chest: Thyroid, Parathyroid & Thymus",
            html: `<p>The <strong>Thyroid</strong> uses dietary <strong>iodine</strong> to secrete <strong>Thyroxine</strong>. Tiny <strong>Parathyroid</strong> glands regulate blood calcium, and the <strong>Thymus</strong> in the upper chest supports immunity.</p>`,
          },
          {
            title: "3. Abdomen: Pancreas & Adrenal Glands",
            html: `<p>The <strong>Pancreas</strong> (below the stomach) secretes <strong>Insulin</strong> and <strong>Glucagon</strong> to control blood sugar. <strong>Adrenal Glands</strong> sit atop the kidneys and secrete <strong>Adrenaline</strong> during emergencies.</p>`,
          },
          {
            title: "4. Pelvic Region: Testes (Male) & Ovaries (Female)",
            html: `<p>Secrete sex hormones—<strong>Testosterone</strong> in males and <strong>Oestrogen</strong> in females—driving dramatic physical changes during puberty (ages 10–12 onwards).</p>`,
          },
        ],
      },
      glandSec: {
        eyebrow: "PART 3 • INDIVIDUAL GLAND ANATOMY",
        heading: "Anatomical Structure, Hormone Secretion & Disorders of Each Gland",
        subtitle:
          "Select any gland to inspect its detailed anatomical structure, live hormone release into blood vessels, and target organ pathway",
        selTitle: "Select Endocrine Gland",
        panHormoneTitle: "Islets of Langerhans — Select Hormone Pathway",
        panInsulinBtn: "Insulin (Lowers Sugar)",
        panGlucagonBtn: "Glucagon (Raises Sugar)",
        panInsulinPill: "Insulin (Beta Cells → Blood → Liver & Cells)",
        panGlucagonPill: "Glucagon (Alpha Cells → Blood → Liver)",
        items: {
          pituitary: {
            btn: "Hypothalamus & Pituitary",
            pill: "Pituitary • Growth Hormone",
            card1: {
              tag: "STRUCTURE & HORMONE FUNCTION",
              title: "Hypothalamus & Pea-Sized Pituitary Gland",
              summary:
                "The Pituitary is a pea-sized, two-lobed gland (Anterior & Posterior lobes) suspended by a stalk directly beneath the Hypothalamus at the base of the brain. The Hypothalamus secretes Releasing Hormones that stimulate the Pituitary to secrete Growth Hormone (GH), which regulates growth and development of the entire body.",
              fact: "Often called the Master Gland because it regulates several other endocrine glands.",
            },
            card2: {
              tag: "DEFICIENCY & EXCESS DISORDERS",
              title: "Dwarfism & Gigantism",
              summary:
                "• Deficiency of Growth Hormone in childhood leads to Dwarfism (very short stature).\n• Excess secretion of Growth Hormone in childhood leads to Gigantism (abnormally tall stature).",
              fact: "Balanced Growth Hormone secretion during childhood ensures normal height and bone growth.",
            },
          },
          thyroid: {
            btn: "Thyroid",
            pill: "Thyroid • Thyroxine (Iodine)",
            card1: {
              tag: "STRUCTURE & HORMONE FUNCTION",
              title: "Butterfly-Shaped Thyroid Gland",
              summary:
                "Located in the front of the neck below the Larynx and wrapped around the ringed Trachea, the Thyroid has two lobes joined by a narrow bridge. It secretes Thyroxine hormone, which regulates carbohydrate, protein, and fat metabolism in the body to provide the best balance for growth.",
              fact: "Iodine is strictly required by the Thyroid Gland to manufacture Thyroxine.",
            },
            card2: {
              tag: "DEFICIENCY DISORDER",
              title: "Goitre (Swollen Neck)",
              summary:
                "If iodine is deficient in our diet, the Thyroid Gland cannot make enough Thyroxine and enlarges visibly, causing a disorder called Goitre. One of its main symptoms is a swollen neck.",
              fact: "NCERT Highlight: Using iodised salt in daily food easily prevents Goitre.",
            },
          },
          adrenal: {
            btn: "Adrenal",
            pill: "Adrenal • Adrenaline",
            card1: {
              tag: "STRUCTURE & HORMONE FUNCTION",
              title: "Cap-Shaped Adrenal Glands Above Kidneys",
              summary:
                "A pair of triangular, cap-shaped glands (with outer Cortex and inner Medulla) sitting directly on top of each bean-shaped kidney. During stress, fear, or excitement, they secrete Adrenaline directly into the bloodstream to reach target organs like the heart, lungs, and skeletal muscles.",
              fact: "Adrenaline is called the 'Emergency Hormone' or 'Fight-or-Flight Hormone'.",
            },
            card2: {
              tag: "PHYSIOLOGICAL EFFECTS",
              title: "How Adrenaline Prepares the Body",
              summary:
                "Adrenaline makes the heart beat faster to supply more oxygen to muscles, increases the breathing rate by contracting the diaphragm and rib muscles, and diverts blood away from the digestive system and skin toward skeletal muscles.",
              fact: "All these changes happen together within seconds so the body can run or react quickly.",
            },
          },
          pancreas: {
            btn: "Pancreas (Islets)",
            pill: "Pancreas • Islets of Langerhans",
            card1: {
              tag: "STRUCTURE & HORMONE FUNCTION",
              title: "Lobulated Pancreas & Islets of Langerhans",
              summary:
                "Nestled in the C-shaped curve of the duodenum below the stomach, the lobulated leaf-shaped Pancreas is a mixed gland. Its endocrine cell clusters—Islets of Langerhans—contain Beta cells that secrete Insulin (lowers blood sugar by helping cells & liver absorb glucose) and Alpha cells that secrete Glucagon (signals liver to release glucose when blood sugar is low).",
              fact: "Both hormones enter the bloodstream directly and travel to the Liver and body cells.",
            },
            card2: {
              tag: "DEFICIENCY DISORDER",
              title: "Diabetes Mellitus (High Blood Sugar)",
              summary:
                "If Beta cells of the Pancreas fail to secrete sufficient Insulin, blood sugar levels rise abnormally, causing Diabetes Mellitus. Excess sugar is lost in urine and cells lack energy. Diabetic patients are advised to reduce sugar intake and may need Insulin injections.",
              fact: "NCERT Q&A: Insulin injections help diabetic patients lower and regulate their blood sugar.",
            },
          },
          testes: {
            btn: "Testes (Male)",
            pill: "Testes • Testosterone",
            card1: {
              tag: "STRUCTURE & HORMONE FUNCTION",
              title: "Oval Testes (Male Gonads)",
              summary:
                "A pair of oval glands with internal lobules and coiled epididymis located in the scrotum outside the abdominal cavity. They produce male germ cells (sperms) and secrete the male sex hormone Testosterone directly into the bloodstream.",
              fact: "Testosterone secretion rises sharply at puberty (around ages 11–13).",
            },
            card2: {
              tag: "PUBERTY CHANGES IN BOYS",
              title: "Role of Testosterone at Puberty",
              summary:
                "Testosterone brings about secondary sexual characteristics in boys: growth of facial hair (beard and moustache), deepening/cracking of the voice, broader shoulders, and maturation of male reproductive organs.",
              fact: "Deficiency of testosterone can delay puberty and affect sperm development.",
            },
          },
          ovaries: {
            btn: "Ovaries (Female)",
            pill: "Ovaries • Oestrogen",
            card1: {
              tag: "STRUCTURE & HORMONE FUNCTION",
              title: "Almond-Shaped Ovaries (Female Gonads)",
              summary:
                "A pair of almond-shaped glands containing developing follicles located in the lower abdomen on either side of the uterus. They produce female germ cells (eggs/ova) and secrete the female sex hormone Oestrogen (and Progesterone).",
              fact: "Oestrogen regulates the development of female reproductive organs and the menstrual cycle.",
            },
            card2: {
              tag: "PUBERTY CHANGES IN GIRLS",
              title: "Role of Oestrogen at Puberty",
              summary:
                "Oestrogen brings about secondary sexual characteristics in girls during puberty: development of breasts, widening of the pelvic region, high-pitched voice, and the onset of the monthly menstrual cycle.",
              fact: "Balanced Oestrogen levels maintain healthy reproductive function.",
            },
          },
        },
      },
      mechSec: {
        eyebrow: "PART 4 • HORMONAL REGULATION & EMERGENCY ACTION",
        heading: "Feedback Mechanism (Blood Sugar) & Adrenaline Emergency Response",
        subtitle:
          "Watch how the Feedback Mechanism regulates Insulin and Glucagon inside the bloodstream, and see Adrenaline transform the heart, lungs, muscles, and digestion",
        fbTitle: "A • FEEDBACK MECHANISM — BLOOD SUGAR REGULATION (NCERT)",
        fbCtrlTitle: "Blood Sugar Condition",
        fbHighBtn: "High Sugar (After Meal)",
        fbLowBtn: "Low Sugar (Fasting)",
        fbAutoBtn: "Auto Cycle",
        fbHighPill: "High Blood Sugar → Insulin Released",
        fbLowPill: "Low Blood Sugar → Glucagon Released",
        fbCard1: {
          tag: "NCERT SIMPLE EXPLANATION • HIGH SUGAR",
          title: "How Feedback Stops Excess Insulin",
          summary:
            "After a meal, sugar level in the blood rises. Cells of the Pancreas (Islets of Langerhans) detect this rise and respond by producing more Insulin. As cells and the liver absorb glucose and blood sugar falls back to normal, Insulin secretion is automatically reduced.",
          fact: "NCERT Rule: The timing and amount of hormone released are regulated by Feedback Mechanisms.",
        },
        fbCard2: {
          tag: "OPPOSING BALANCE • LOW SUGAR",
          title: "Role of Glucagon When Blood Sugar Drops",
          summary:
            "During fasting or heavy exercise, blood sugar falls below normal. The Pancreas detects this drop and secretes Glucagon, which signals the liver to convert stored glycogen back into glucose and release it into the blood until levels normalize.",
          fact: "Insulin lowers blood glucose; Glucagon raises blood glucose.",
        },
        adrTitle: "B • ADRENALINE — EMERGENCY ('FIGHT OR FLIGHT') RESPONSE",
        adrCtrlTitle: "Body State",
        adrCalmBtn: "Normal Rest State",
        adrAlertBtn: "Emergency (Adrenaline Surge)",
        adrCalmPill: "Normal Rest • Calm Baseline",
        adrAlertPill: "Emergency Alert • Adrenaline Surge",
        adrCard1: {
          tag: "NCERT CASE STUDY • HEART & BREATHING",
          title: "Faster Heartbeat & Rapid Breathing",
          summary:
            "When Adrenaline is secreted into the blood during an emergency, the heart beats faster, resulting in a greater supply of oxygen to our muscles. The breathing rate also increases because of rapid contractions of the diaphragm and rib muscles.",
          fact: "More oxygen + glucose in muscles = rapid energy release for action.",
        },
        adrCard2: {
          tag: "BLOOD REDIRECTION",
          title: "Diverting Blood to Skeletal Muscles",
          summary:
            "During an emergency, small arteries around the digestive system and skin contract, reducing blood flow there. This diverts oxygen-rich blood directly to our skeletal muscles so the body is ready to fight or run away.",
          fact: "All these responses work together to help the animal deal with the situation.",
        },
      },
      vaultSec: {
        eyebrow: "PART 5 • REVISION & ASSESSMENT",
        heading: "Master Endocrine Table, Official NCERT Q&A & Chapter Assessment",
        subtitle:
          "Complete NCERT Table 6.1 overview of glands, hormones, functions, and disorders, official textbook questions, and an 8-question evaluation",
        compHeading: "Master Comparative Table of Human Endocrine Glands & Hormones (NCERT Table 6.1)",
        compHeaders: ["Endocrine Gland", "Hormone Secreted", "Primary Function", "Disorder (Deficiency / Excess)"],
        compRows: [
          ["Hypothalamus", "Releasing Hormones", "Stimulates Pituitary Gland to release hormones", "Disrupts Pituitary regulation"],
          ["Pituitary Gland", "Growth Hormone (GH)", "Stimulates growth in all organs of the body", "Deficiency: Dwarfism • Excess: Gigantism"],
          ["Thyroid Gland", "Thyroxine", "Regulates carbohydrate, protein & fat metabolism", "Iodine deficiency: Goitre (swollen neck)"],
          ["Adrenal Glands", "Adrenaline", "Prepares body for emergency ('Fight or Flight')", "Poor stress / emergency response"],
          ["Pancreas (Islets)", "Insulin & Glucagon", "Insulin lowers blood sugar; Glucagon raises it", "Insulin deficiency: Diabetes Mellitus"],
          ["Testes (Male)", "Testosterone", "Development of male sex organs & puberty changes", "Delayed male puberty"],
          ["Ovaries (Female)", "Oestrogen", "Development of female sex organs & menstrual cycle", "Irregular cycle / delayed female puberty"],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. How does chemical coordination take place in animals? (NCERT In-Text)",
            a: "Chemical coordination in animals takes place through chemical messengers called Hormones secreted by ductless Endocrine Glands directly into the bloodstream. Blood carries these hormones to specific target organs, where they regulate growth, metabolism, and emergency responses.",
          },
          {
            q: "2. Why is the use of iodised salt advisable? (NCERT In-Text)",
            a: "Iodine is necessary for the Thyroid Gland to make Thyroxine hormone, which regulates carbohydrate, protein, and fat metabolism for balanced growth. Deficiency of iodine in our diet causes Goitre, whose main symptom is a swollen neck.",
          },
          {
            q: "3. How does our body respond when adrenaline is secreted into the blood? (NCERT In-Text)",
            a: "Adrenaline targets the heart, making it beat faster to supply more oxygen to muscles. Blood flow to the digestive system and skin decreases as small arteries around them contract, diverting blood to skeletal muscles. Breathing rate also increases due to faster contractions of the diaphragm and rib muscles.",
          },
          {
            q: "4. Why are some patients of diabetes treated by giving injections of insulin? (NCERT In-Text)",
            a: "Diabetes occurs when blood sugar levels rise abnormally because the Pancreas does not produce enough Insulin. Insulin injections help regulate and lower blood sugar levels by enabling body cells to absorb glucose.",
          },
          {
            q: "5. What is a Feedback Mechanism? Explain with the example of Insulin. (NCERT Concept)",
            a: "A Feedback Mechanism regulates the timing and amount of hormone released. For example, if blood sugar rises, cells of the Pancreas detect it and secrete more Insulin. As the blood sugar level falls back to normal, Insulin secretion is automatically reduced.",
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
              q: "Which mineral is essential for the Thyroid Gland to synthesize Thyroxine hormone?",
              options: ["Iron", "Calcium", "Iodine", "Sodium"],
              answer: 2,
              explain: "Dietary iodine is essential for Thyroxine synthesis; its deficiency causes Goitre.",
            },
            {
              q: "Deficiency of Growth Hormone (from the Pituitary Gland) during childhood causes:",
              options: ["Goitre", "Diabetes", "Dwarfism", "Anaemia"],
              answer: 2,
              explain: "Deficiency of Growth Hormone in childhood leads to Dwarfism, while excess causes Gigantism.",
            },
            {
              q: "Which specialized cell clusters inside the Pancreas secrete Insulin and Glucagon?",
              options: ["Alveoli", "Nephrons", "Islets of Langerhans", "Villi"],
              answer: 2,
              explain: "Islets of Langerhans are the endocrine cell clusters inside the lobulated Pancreas.",
            },
            {
              q: "Which hormone is secreted directly into the blood during an emergency to increase heart rate and breathing?",
              options: ["Thyroxine", "Insulin", "Adrenaline", "Oestrogen"],
              answer: 2,
              explain: "Adrenaline from the Adrenal Glands prepares the body for emergency ('Fight or Flight') action.",
            },
            {
              q: "Which hormone is responsible for the dramatic physical changes in boys during puberty?",
              options: ["Oestrogen", "Testosterone", "Insulin", "Thyroxine"],
              answer: 1,
              explain: "Testosterone secreted by the Testes regulates male puberty changes.",
            },
            {
              q: "How are the timing and exact amount of hormone released regulated in the human body?",
              options: ["Reflex arc", "Feedback mechanism", "Peristalsis", "Diffusion only"],
              answer: 1,
              explain: "NCERT states that the timing and amount of hormone released are regulated by Feedback Mechanisms.",
            },
            {
              q: "Which gland in the brain secretes Releasing Hormones to control the Pituitary Gland?",
              options: ["Thyroid", "Hypothalamus", "Pancreas", "Adrenal"],
              answer: 1,
              explain: "The Hypothalamus secretes Releasing Hormones that stimulate the Pituitary Gland.",
            },
            {
              q: "What happens to blood supply to the digestive system when Adrenaline surges during an emergency?",
              options: [
                "It increases rapidly",
                "It decreases as blood is diverted to skeletal muscles",
                "It stops completely for hours",
                "It turns into lymph",
              ],
              answer: 1,
              explain: "Small arteries around the digestive system and skin contract, diverting blood to skeletal muscles.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 06 • संपूर्ण NCERT",
      title: "मानव अंतःस्रावी तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "कक्षा 9–10 NCERT रासायनिक समन्वय (चित्र 6.7), प्रत्येक ग्रंथि की संरचना व लैंगरहैंस की द्वीपिकाएँ (इंसुलिन/ग्लूकागॉन), जीवंत पुनर्भरण क्रियाविधि एवं एड्रीनैलिन प्रतिक्रिया",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        map: "2. अंतःस्रावी मानचित्र",
        glands: "3. प्रत्येक ग्रंथि संरचना",
        mech: "4. पुनर्भरण व एड्रीनैलिन",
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
      panelTitle: "ग्रंथि चुनें (ग्लो)",
      canvas: {
        mapTitleMale: "अंतःस्रावी ग्रंथियाँ (नर) • NCERT चित्र 6.7(a)",
        mapTitleFemale: "अंतःस्रावी ग्रंथियाँ (मादा) • NCERT चित्र 6.7(b)",
        mapHudDefault: "बाएँ पैनल से ग्रंथि चुनें — उसका स्थान चमकेगा और लक्ष्य अंग तक हार्मोन मार्ग दिखेगा",
        mapGlands: {
          pineal: { name: "पीनियल ग्रंथि", info: "पीनियल (मस्तिष्क) → निद्रा केंद्र: मेलाटोनिन द्वारा सोने-जागने का चक्र नियंत्रित करती है" },
          hypothalamus: { name: "हाइपोथैलेमस", info: "हाइपोथैलेमस → पीयूष ग्रंथि: मोचक हार्मोन पीयूष स्राव को नियंत्रित करते हैं" },
          pituitary: { name: "पीयूष ग्रंथि", info: "पीयूष → अस्थियाँ व पेशियाँ: वृद्धि हार्मोन रक्त द्वारा शारीरिक वृद्धि नियंत्रित करता है" },
          thyroid: { name: "थायरॉइड (अवटु)", info: "थायरॉइड → शरीर कोशिकाएँ व हृदय: थायरॉक्सिन उपापचय का नियमन करता है" },
          parathyroid: { name: "पैराथायरॉइड", info: "पैराथायरॉइड → अस्थियाँ व वृक्क: रक्त में कैल्शियम (Ca²⁺) स्तर नियंत्रित करती है" },
          thymus: { name: "थाइमस ग्रंथि", info: "थाइमस (वक्ष) → प्रतिरक्षा तंत्र: प्रतिरक्षा कोशिकाओं के विकास में सहायक" },
          adrenal: { name: "अधिवृक्क (एड्रीनल)", info: "अधिवृक्क → हृदय, फेफड़े व पेशियाँ: एड्रीनैलिन आपात स्थिति हेतु तैयार करता है" },
          pancreas: { name: "अग्न्याशय", info: "अग्न्याशय → यकृत व कोशिकाएँ: इंसुलिन व ग्लूकागॉन रक्त शर्करा नियंत्रित करते हैं" },
          testes: { name: "वृषण (नर)", info: "वृषण → स्वरयंत्र व पेशियाँ: टेस्टोस्टेरॉन यौवनारंभ के लक्षण नियंत्रित करता है" },
          ovaries: { name: "अंडाशय (मादा)", info: "अंडाशय → गर्भाशय व शरीर: एस्ट्रोजन यौवनारंभ व ऋतुस्राव चक्र नियंत्रित करता है" },
        },
        glandTitles: {
          pituitary: "हाइपोथैलेमस एवं पीयूष ग्रंथि (अग्र व पश्च पालि)",
          thyroid: "थायरॉइड ग्रंथि (स्वरयंत्र, श्वासनली व पुटिकाएँ)",
          adrenal: "अधिवृक्क ग्रंथि (वृक्क के ऊपर कॉर्टेक्स व मेडुला)",
          pancreas: "खंडयुक्त अग्न्याशय एवं लैंगरहैंस की द्वीपिकाएँ (ज़ूम)",
          testes: "वृषण (शुक्रजनक नलिकाएँ व अधिवृषण)",
          ovaries: "अंडाशय (विकसित पुटिकाएँ व एस्ट्रोजन)",
        },
        glandLabels: {
          hypothalamus: "हाइपोथैलेमस",
          stalk: "वृंत",
          antLobe: "अग्र पालि",
          postLobe: "पश्च पालि",
          gh: "वृद्धि हार्मोन → रक्तधारा → शारीरिक वृद्धि",
          larynx: "स्वरयंत्र",
          trachea: "श्वासनली वलय",
          thyroidLobe: "तितली-आकार पालियाँ",
          iodine: "आयोडीन + थायरॉक्सिन → रक्तधारा → उपापचय",
          kidney: "वृक्क (Kidney)",
          cortexMedulla: "अधिवृक्क (कॉर्टेक्स/मेडुला)",
          adrenaline: "एड्रीनैलिन → रक्तधारा → हृदय व पेशियाँ",
          duodenum: "ग्रहणी (Duodenum)",
          panHead: "खंडयुक्त अग्न्याशय",
          isletZoom: "लैंगरहैंस की द्वीपिका (ज़ूम)",
          betaCell: "बीटा कोशिका (इंसुलिन)",
          alphaCell: "अल्फा कोशिका (ग्लूकागॉन)",
          liverTarget: "यकृत व कोशिकाएँ",
          insulinPath: "बीटा कोशिका → इंसुलिन → रक्त → यकृत व कोशिकाएँ ग्लूकोज़ सोखती हैं",
          glucagonPath: "अल्फा कोशिका → ग्लूकागॉन → रक्त → यकृत ग्लूकोज़ छोड़ता है",
          testisBody: "वृषण पालिकाएँ",
          epididymis: "अधिवृषण",
          testosterone: "टेस्टोस्टेरॉन → रक्तधारा → नर यौवनारंभ",
          ovaryBody: "अंडाशय व पुटिकाएँ",
          oestrogen: "एस्ट्रोजन → रक्तधारा → मादा यौवनारंभ",
        },
        fbTitle: "जीवंत पुनर्भरण क्रियाविधि • रक्त शर्करा (NCERT)",
        fbLabels: {
          bloodstream: "रक्तधारा",
          highMeter: "उच्च शर्करा (भोजन बाद)",
          lowMeter: "निम्न शर्करा (उपवास)",
          pancreas: "अग्न्याशय",
          liverCells: "यकृत व कोशिकाएँ",
          insulinTag: "इंसुलिन ↑",
          glucagonTag: "ग्लूकागॉन ↑",
          highAction: "उच्च शर्करा → अग्न्याशय से इंसुलिन → कोशिकाएँ ग्लूकोज़ सोखती हैं → स्तर सामान्य!",
          lowAction: "निम्न शर्करा → अग्न्याशय से ग्लूकागॉन → यकृत ग्लूकोज़ छोड़ता है → स्तर सामान्य!",
        },
        adrTitle: "एड्रीनैलिन • जीवंत अंग प्रतिक्रिया ('लड़ो या भागो')",
        adrLabels: {
          calmBanner: "सामान्य विश्राम अवस्था",
          alertBanner: "आपातकालीन स्थिति • एड्रीनैलिन स्राव!",
          heart: "हृदय",
          lungs: "फेफड़े",
          muscles: "कंकाल पेशी",
          digest: "पाचन तंत्र",
          heartCalm: "72 BPM (सामान्य)",
          heartAlert: "135 BPM (तेज़ ↑)",
          lungCalm: "15/मि. (शांत)",
          lungAlert: "32/मि. (तेज़ ↑)",
          musCalm: "सामान्य प्रवाह",
          musAlert: "अधिकतम रक्त ↑",
          digCalm: "सामान्य प्रवाह",
          digAlert: "संकुचित ↓",
          calmHud: "विश्राम: संतुलित धड़कन, शांत श्वसन और पाचन अंगों को सामान्य रक्त प्रवाह",
          alertHud: "एड्रीनैलिन: हृदय व फेफड़े तेज़, रक्त पाचन तंत्र से कंकाल पेशियों की ओर मुड़ता है!",
        },
      },
      guide: {
        eyebrow: "भाग 1 • मूल अवधारणाएँ",
        heading: "जंतुओं में रासायनिक समन्वय — हार्मोन एवं अंतःस्रावी ग्रंथियाँ",
        intro:
          "तंत्रिका आवेग तेज़ होते हैं, पर वे केवल उन्हीं कोशिकाओं तक पहुँचते हैं जो तंत्रिका ऊतक से जुड़ी हों। इसलिए बहुकोशिकीय जीव हार्मोन द्वारा रासायनिक समन्वय का उपयोग करते हैं जो रक्त के माध्यम से पूरे शरीर की कोशिकाओं तक पहुँचता है।",
        cards: [
          {
            tag: "अवधारणा 1 • अंतःस्रावी ग्रंथियाँ",
            title: "नलिकाविहीन ग्रंथियाँ",
            body: "अंतःस्रावी ग्रंथियों में नलिकाएँ नहीं होतीं। वे हार्मोन नामक रासायनिक संदेशवाहक सीधे रक्तधारा में स्रावित करती हैं।",
          },
          {
            tag: "अवधारणा 2 • लक्ष्य अंग",
            title: "लक्ष्य ऊतक पर विशिष्ट कार्य",
            body: "रक्त में पूरे शरीर में घूमने के बावजूद प्रत्येक हार्मोन केवल अपने विशिष्ट लक्ष्य अंग (Target Organ) पर ही कार्य करता है।",
          },
          {
            tag: "अवधारणा 3 • पुनर्भरण क्रियाविधि",
            title: "सटीक मात्रा व समय का नियंत्रण",
            body: "हार्मोन का स्राव परिशुद्ध मात्रा में होना आवश्यक है। पुनर्भरण क्रियाविधि (Feedback Mechanism) शरीर में बदलाव पहचानकर हार्मोन की मात्रा स्वतः नियंत्रित करती है।",
          },
          {
            tag: "अवधारणा 4 • मुख्य नियंत्रण",
            title: "हाइपोथैलेमस व पीयूष ग्रंथि",
            body: "हाइपोथैलेमस मोचक हार्मोन द्वारा पीयूष ग्रंथि को निर्देशित करता है, जो वृद्धि तथा अन्य अंतःस्रावी ग्रंथियों को नियंत्रित करती है।",
          },
        ],
      },
      mapSec: {
        eyebrow: "भाग 2 • NCERT चित्र 6.7",
        heading: "मानव शरीर में अंतःस्रावी ग्रंथियाँ — सेलेक्ट व ग्लो मानचित्र",
        subtitle:
          "बाएँ पैनल से किसी भी ग्रंथि को चुनकर उसका सटीक स्थान चमकते देखें और रक्त वाहिकाओं से लक्ष्य अंग तक हार्मोन मार्ग समझें",
        sexTitle: "NCERT चित्र 6.7 शरीर दृश्य",
        maleBtn: "नर — चित्र 6.7(a)",
        femaleBtn: "मादा — चित्र 6.7(b)",
        malePill: "नर (a) • वृषण",
        femalePill: "मादा (b) • अंडाशय",
        readerHeading: "NCERT रासायनिक समन्वय का संक्षिप्त विवरण",
        card1: {
          tag: "रासायनिक समन्वय क्यों?",
          title: "विद्युत आवेग की सीमाएँ",
          summary:
            "विद्युत आवेग केवल तंत्रिका से जुड़ी कोशिकाओं तक पहुँचते हैं और एक आवेग के बाद कोशिका को पुनः तैयार होने में समय लगता है। हार्मोन रक्त द्वारा सभी कोशिकाओं तक स्थायी व व्यापक संदेश पहुँचाते हैं।",
          fact: "हार्मोन धीमे होते हैं, पर उनका प्रभाव व्यापक और दीर्घकालिक होता है।",
        },
        card2: {
          tag: "NCERT गतिविधि • आयोडीनयुक्त नमक",
          title: "आयोडीनयुक्त नमक क्यों आवश्यक है",
          summary:
            "थायरॉइड ग्रंथि को थायरॉक्सिन हार्मोन बनाने के लिए आयोडीन आवश्यक है। आहार में आयोडीन की कमी से 'गॉयटर (घेंघा)' रोग होता है, जिसका प्रमुख लक्षण फूली हुई गर्दन है।",
          fact: "थायरॉक्सिन कार्बोहाइड्रेट, प्रोटीन तथा वसा के उपापचय का नियमन करता है।",
        },
        notes: [
          {
            title: "1. मस्तिष्क क्षेत्र: पीनियल, हाइपोथैलेमस व पीयूष ग्रंथि",
            html: `<p>मस्तिष्क में स्थित। <strong>हाइपोथैलेमस</strong> मोचक हार्मोन द्वारा <strong>पीयूष ग्रंथि</strong> (<strong>वृद्धि हार्मोन</strong>) को नियंत्रित करता है, तथा <strong>पीनियल ग्रंथि</strong> निद्रा चक्र नियंत्रित करती है।</p>`,
          },
          {
            title: "2. गर्दन व वक्ष: थायरॉइड, पैराथायरॉइड व थाइमस",
            html: `<p><strong>थायरॉइड</strong> <strong>आयोडीन</strong> से <strong>थायरॉक्सिन</strong> बनाती है। <strong>पैराथायरॉइड</strong> रक्त कैल्शियम और <strong>थाइमस</strong> प्रतिरक्षा प्रणाली में सहायता करती है।</p>`,
          },
          {
            title: "3. उदर क्षेत्र: अग्न्याशय व अधिवृक्क ग्रंथियाँ",
            html: `<p><strong>अग्न्याशय</strong> <strong>इंसुलिन</strong> व <strong>ग्लूकागॉन</strong> से रक्त शर्करा नियंत्रित करता है। <strong>अधिवृक्क ग्रंथियाँ</strong> आपातकाल में <strong>एड्रीनैलिन</strong> स्रावित करती हैं।</p>`,
          },
          {
            title: "4. जनन ग्रंथियाँ: वृषण (नर) व अंडाशय (मादा)",
            html: `<p>यौवनारंभ में <strong>टेस्टोस्टेरॉन</strong> (नर) तथा <strong>एस्ट्रोजन</strong> (मादा) शारीरिक परिवर्तन नियंत्रित करते हैं।</p>`,
          },
        ],
      },
      glandSec: {
        eyebrow: "भाग 3 • प्रत्येक ग्रंथि की संरचना",
        heading: "प्रत्येक अंतःस्रावी ग्रंथि की संरचना, हार्मोन स्राव एवं रोग",
        subtitle:
          "किसी भी ग्रंथि को चुनकर उसकी विस्तृत संरचना, रक्त में हार्मोन का स्राव और लक्ष्य अंग तक मार्ग देखें",
        selTitle: "अंतःस्रावी ग्रंथि चुनें",
        panHormoneTitle: "लैंगरहैंस की द्वीपिकाएँ — हार्मोन मार्ग चुनें",
        panInsulinBtn: "इंसुलिन (शर्करा घटाता है)",
        panGlucagonBtn: "ग्लूकागॉन (शर्करा बढ़ाता है)",
        panInsulinPill: "इंसुलिन (बीटा कोशिका → रक्त → यकृत व कोशिकाएँ)",
        panGlucagonPill: "ग्लूकागॉन (अल्फा कोशिका → रक्त → यकृत)",
        items: {
          pituitary: {
            btn: "हाइपोथैलेमस व पीयूष",
            pill: "पीयूष • वृद्धि हार्मोन",
            card1: {
              tag: "संरचना एवं हार्मोन कार्य",
              title: "हाइपोथैलेमस व मटर के दाने जैसी पीयूष ग्रंथि",
              summary:
                "मस्तिष्क के आधार में हाइपोथैलेमस के नीचे एक वृंत से लटकी दो पालियों (अग्र व पश्च) वाली ग्रंथि। हाइपोथैलेमस के मोचक हार्मोन से प्रेरित होकर पीयूष ग्रंथि 'वृद्धि हार्मोन (Growth Hormone)' स्रावित करती है।",
              fact: "अन्य ग्रंथियों को नियंत्रित करने के कारण इसे मास्टर ग्रंथि भी कहते हैं।",
            },
            card2: {
              tag: "कमी व अधिकता से रोग",
              title: "बौनापन (Dwarfism) एवं भीमकायता (Gigantism)",
              summary:
                "• बाल्यावस्था में वृद्धि हार्मोन की कमी से बौनापन (Dwarfism) होता है।\n• बाल्यावस्था में इसकी अधिकता से अत्यधिक लंबाई या भीमकायता (Gigantism) हो जाती है।",
              fact: "संतुलित वृद्धि हार्मोन सामान्य शारीरिक लंबाई सुनिश्चित करता है।",
            },
          },
          thyroid: {
            btn: "थायरॉइड (अवटु)",
            pill: "थायरॉइड • थायरॉक्सिन",
            card1: {
              tag: "संरचना एवं हार्मोन कार्य",
              title: "तितली-आकार की थायरॉइड ग्रंथि",
              summary:
                "गर्दन में स्वरयंत्र के नीचे श्वासनली के दोनों ओर लिपटी तितली-आकार की ग्रंथि। यह थायरॉक्सिन हार्मोन स्रावित करती है, जो कार्बोहाइड्रेट, प्रोटीन और वसा के उपापचय का नियमन करती है।",
              fact: "थायरॉक्सिन संश्लेषण के लिए आयोडीन अनिवार्य है।",
            },
            card2: {
              tag: "कमी से होने वाला रोग",
              title: "गॉयटर / घेंघा (फूली हुई गर्दन)",
              summary:
                "आहार में आयोडीन की कमी होने पर थायरॉइड ग्रंथि पर्याप्त थायरॉक्सिन नहीं बना पाती और आकार में बढ़ जाती है, जिससे घेंघा (Goitre) रोग होता है।",
              fact: "दैनिक भोजन में आयोडीनयुक्त नमक का उपयोग घेंघा से बचाता है।",
            },
          },
          adrenal: {
            btn: "अधिवृक्क (एड्रीनल)",
            pill: "अधिवृक्क • एड्रीनैलिन",
            card1: {
              tag: "संरचना एवं हार्मोन कार्य",
              title: "वृक्क के ऊपर टोपी-आकार की अधिवृक्क ग्रंथियाँ",
              summary:
                "दोनों सेम-आकार वृक्कों के ऊपरी सिरे पर स्थित (बाहरी कॉर्टेक्स व भीतरी मेडुला)। भय या संकट के समय ये सीधे रक्त में 'एड्रीनैलिन' हार्मोन स्रावित करती हैं।",
              fact: "एड्रीनैलिन को 'आपातकालीन हार्मोन' या 'लड़ो या भागो हार्मोन' कहते हैं।",
            },
            card2: {
              tag: "शारीरिक प्रभाव",
              title: "एड्रीनैलिन शरीर को कैसे तैयार करता है",
              summary:
                "यह हृदय की धड़कन और श्वसन दर बढ़ाता है तथा पाचन तंत्र व त्वचा से रक्त मोड़कर कंकाल पेशियों को भेजता है।",
              fact: "ये सभी परिवर्तन मिलकर शरीर को संकट से निपटने योग्य बनाते हैं।",
            },
          },
          pancreas: {
            btn: "अग्न्याशय (द्वीपिकाएँ)",
            pill: "अग्न्याशय • लैंगरहैंस की द्वीपिकाएँ",
            card1: {
              tag: "संरचना एवं हार्मोन कार्य",
              title: "खंडयुक्त अग्न्याशय व लैंगरहैंस की द्वीपिकाएँ",
              summary:
                "ग्रहणी (Duodenum) के मोड़ में स्थित खंडयुक्त पत्ती-आकार की मिश्रित ग्रंथि। इसके भीतर 'लैंगरहैंस की द्वीपिकाएँ' होती हैं जिनकी बीटा कोशिकाएँ इंसुलिन (शर्करा घटाता है) और अल्फा कोशिकाएँ ग्लूकागॉन (शर्करा बढ़ाता है) सीधे रक्त में स्रावित करती हैं।",
              fact: "दोनों हार्मोन रक्त के माध्यम से यकृत व शरीर कोशिकाओं तक पहुँचते हैं।",
            },
            card2: {
              tag: "कमी से होने वाला रोग",
              title: "मधुमेह (Diabetes Mellitus)",
              summary:
                "पर्याप्त इंसुलिन न बनने पर रक्त में शर्करा का स्तर बहुत बढ़ जाता है, जिससे मधुमेह (Diabetes) होता है। इसके उपचार हेतु कुछ रोगियों को इंसुलिन के इंजेक्शन दिए जाते हैं।",
              fact: "मधुमेह रोगियों को मीठा कम खाने और नियमित व्यायाम की सलाह दी जाती है।",
            },
          },
          testes: {
            btn: "वृषण (नर)",
            pill: "वृषण • टेस्टोस्टेरॉन",
            card1: {
              tag: "संरचना एवं हार्मोन कार्य",
              title: "अंडाकार वृषण (नर जनन ग्रंथि)",
              summary:
                "वृषणकोष में स्थित अंडाकार ग्रंथियाँ जिनमें शुक्रजनक नलिकाएँ व अधिवृषण होते हैं। ये शुक्राणु निर्माण के साथ नर लिंग हार्मोन 'टेस्टोस्टेरॉन' रक्त में स्रावित करती हैं।",
              fact: "यौवनारंभ में टेस्टोस्टेरॉन का स्राव तेज़ी से बढ़ता है।",
            },
            card2: {
              tag: "लड़कों में यौवनारंभ परिवर्तन",
              title: "टेस्टोस्टेरॉन की भूमिका",
              summary:
                "यह दाढ़ी-मूँछ उगना, आवाज़ का भारी होना, कंधों का चौड़ा होना और नर जनन अंगों के विकास को नियंत्रित करता है।",
              fact: "टेस्टोस्टेरॉन की कमी से यौवनारंभ में देरी हो सकती है।",
            },
          },
          ovaries: {
            btn: "अंडाशय (मादा)",
            pill: "अंडाशय • एस्ट्रोजन",
            card1: {
              tag: "संरचना एवं हार्मोन कार्य",
              title: "बादाम-आकार अंडाशय (मादा जनन ग्रंथि)",
              summary:
                "निचले उदर में गर्भाशय के दोनों ओर स्थित बादाम के आकार की ग्रंथियाँ जिनमें विकसित पुटिकाएँ होती हैं। ये अंडाणु बनाती हैं और मादा लिंग हार्मोन 'एस्ट्रोजन' स्रावित करती हैं।",
              fact: "एस्ट्रोजन मादा जनन अंगों के विकास व ऋतुस्राव चक्र का नियमन करता है।",
            },
            card2: {
              tag: "लड़कियों में यौवनारंभ परिवर्तन",
              title: "एस्ट्रोजन की भूमिका",
              summary:
                "यह लड़कियों में यौवनारंभ के लक्षण—स्तन विकास, आवाज़ का मधुर होना और मासिक ऋतुस्राव चक्र प्रारंभ होना—नियंत्रित करता है।",
              fact: "संतुलित एस्ट्रोजन स्वस्थ प्रजनन चक्र बनाए रखता है।",
            },
          },
        },
      },
      mechSec: {
        eyebrow: "भाग 4 • हार्मोन नियमन एवं आपात क्रिया",
        heading: "पुनर्भरण क्रियाविधि (रक्त शर्करा) एवं एड्रीनैलिन आपात प्रतिक्रिया",
        subtitle:
          "देखें कि पुनर्भरण क्रियाविधि रक्तधारा में इंसुलिन व ग्लूकागॉन को कैसे नियंत्रित करती है, और एड्रीनैलिन हृदय, फेफड़े व पेशियों को कैसे बदलता है",
        fbTitle: "A • पुनर्भरण क्रियाविधि — रक्त शर्करा नियमन (NCERT)",
        fbCtrlTitle: "रक्त शर्करा की स्थिति",
        fbHighBtn: "उच्च शर्करा (भोजन बाद)",
        fbLowBtn: "निम्न शर्करा (उपवास)",
        fbAutoBtn: "स्वतः चक्र",
        fbHighPill: "उच्च रक्त शर्करा → इंसुलिन स्राव",
        fbLowPill: "निम्न रक्त शर्करा → ग्लूकागॉन स्राव",
        fbCard1: {
          tag: "NCERT सरल व्याख्या • उच्च शर्करा",
          title: "पुनर्भरण अधिक इंसुलिन कैसे रोकता है",
          summary:
            "यदि रक्त में शर्करा स्तर बढ़ता है तो अग्न्याशय की कोशिकाएँ इसे पहचानकर अधिक इंसुलिन बनाती हैं। जैसे ही रक्त शर्करा कम होकर सामान्य होती है, इंसुलिन का स्राव स्वतः कम हो जाता है।",
          fact: "NCERT नियम: हार्मोन के स्राव का समय और मात्रा पुनर्भरण क्रियाविधि से नियंत्रित होते हैं।",
        },
        fbCard2: {
          tag: "विपरीत संतुलन • निम्न शर्करा",
          title: "शर्करा घटने पर ग्लूकागॉन की भूमिका",
          summary:
            "उपवास या अधिक परिश्रम में रक्त शर्करा घटने पर अग्न्याशय ग्लूकागॉन स्रावित करता है, जो यकृत से संचित ग्लूकोज़ को रक्त में छुड़वाकर स्तर सामान्य करता है।",
          fact: "इंसुलिन रक्त ग्लूकोज़ घटाता है; ग्लूकागॉन रक्त ग्लूकोज़ बढ़ाता है।",
        },
        adrTitle: "B • एड्रीनैलिन — आपातकालीन ('लड़ो या भागो') प्रतिक्रिया",
        adrCtrlTitle: "शरीर की अवस्था",
        adrCalmBtn: "सामान्य विश्राम अवस्था",
        adrAlertBtn: "आपात स्थिति (एड्रीनैलिन स्राव)",
        adrCalmPill: "सामान्य विश्राम अवस्था",
        adrAlertPill: "आपात स्थिति • एड्रीनैलिन स्राव",
        adrCard1: {
          tag: "NCERT विवरण • हृदय व श्वसन",
          title: "तेज़ धड़कन और तेज़ श्वसन दर",
          summary:
            "एड्रीनैलिन सीधे रक्त में मिलकर हृदय की धड़कन बढ़ाता है ताकि पेशियों को अधिक ऑक्सीजन मिले। डायाफ्राम व पसलियों की पेशियों के तेज़ संकुचन से श्वसन दर भी बढ़ जाती है।",
          fact: "पेशियों में अधिक ऑक्सीजन मिलने से तुरंत ऊर्जा उत्पन्न होती है।",
        },
        adrCard2: {
          tag: "रक्त का दिशा-परिवर्तन",
          title: "कंकाल पेशियों की ओर रक्त प्रवाह",
          summary:
            "पाचन तंत्र तथा त्वचा की छोटी धमनियों के आसपास की पेशियाँ सिकुड़ जाती हैं, जिससे रक्त की दिशा कंकाल पेशियों की ओर मुड़ जाती है।",
          fact: "ये सभी अनुक्रियाएँ मिलकर जीव को स्थिति से निपटने के योग्य बनाती हैं।",
        },
      },
      vaultSec: {
        eyebrow: "भाग 5 • पुनरावृत्ति एवं मूल्यांकन",
        heading: "मुख्य अंतःस्रावी सारणी, आधिकारिक NCERT प्रश्न-उत्तर व मूल्यांकन",
        subtitle: "NCERT सारणी 6.1 का पूर्ण विवरण, पाठ्यपुस्तक प्रश्न-उत्तर और 8 प्रश्नों का मूल्यांकन",
        compHeading: "मानव अंतःस्रावी ग्रंथियाँ व हार्मोन की तुलनात्मक सारणी (NCERT सारणी 6.1)",
        compHeaders: ["अंतःस्रावी ग्रंथि", "स्रावित हार्मोन", "प्रमुख कार्य", "रोग (कमी / अधिकता)"],
        compRows: [
          ["हाइपोथैलेमस", "मोचक हार्मोन", "पीयूष ग्रंथि से हार्मोन स्राव को प्रेरित करना", "पीयूष नियंत्रण में बाधा"],
          ["पीयूष ग्रंथि", "वृद्धि हार्मोन (GH)", "शरीर के सभी अंगों की वृद्धि का नियमन", "कमी: बौनापन • अधिकता: भीमकायता"],
          ["थायरॉइड ग्रंथि", "थायरॉक्सिन", "कार्बोहाइड्रेट, प्रोटीन व वसा उपापचय का नियमन", "आयोडीन कमी: गॉयटर (घेंघा)"],
          ["अधिवृक्क ग्रंथि", "एड्रीनैलिन", "आपात स्थिति ('लड़ो या भागो') हेतु शरीर तैयार करना", "तनाव प्रतिक्रिया में कमी"],
          ["अग्न्याशय", "इंसुलिन व ग्लूकागॉन", "रक्त में शर्करा स्तर का नियमन", "इंसुलिन कमी: मधुमेह (Diabetes)"],
          ["वृषण (नर)", "टेस्टोस्टेरॉन", "नर जनन अंगों व यौवनारंभ लक्षणों का विकास", "यौवनारंभ में देरी"],
          ["अंडाशय (मादा)", "एस्ट्रोजन", "मादा जनन अंगों व ऋतुस्राव चक्र का नियमन", "अनिमित चक्र / यौवनारंभ में देरी"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. जंतुओं में रासायनिक समन्वय कैसे होता है? (NCERT)",
            a: "जंतुओं में रासायनिक समन्वय अंतःस्रावी ग्रंथियों द्वारा सीधे रक्त में स्रावित हार्मोन के माध्यम से होता है। रक्त इन्हें विशिष्ट लक्ष्य अंगों तक पहुँचाता है।",
          },
          {
            q: "2. आयोडीनयुक्त नमक के उपयोग की सलाह क्यों दी जाती है? (NCERT)",
            a: "थायरॉइड ग्रंथि को थायरॉक्सिन बनाने के लिए आयोडीन आवश्यक है। इसकी कमी से गॉयटर (घेंघा) रोग होता है जिसमें गर्दन फूल जाती है।",
          },
          {
            q: "3. जब एड्रीनैलिन रुधिर में स्रावित होता है तो हमारे शरीर में क्या अनुक्रिया होती है? (NCERT)",
            a: "हृदय की धड़कन बढ़ जाती है, श्वसन दर तेज़ हो जाती है और पाचन तंत्र व त्वचा से रक्त मुड़कर कंकाल पेशियों की ओर प्रवाहित होता है।",
          },
          {
            q: "4. मधुमेह के कुछ रोगियों की चिकित्सा इंसुलिन का इंजेक्शन देकर क्यों की जाती है? (NCERT)",
            a: "अग्न्याशय द्वारा पर्याप्त इंसुलिन न बनने से रक्त शर्करा बढ़ जाती है। इंसुलिन इंजेक्शन रक्त में शर्करा स्तर को सामान्य रखने में सहायता करता है।",
          },
          {
            q: "5. पुनर्भरण क्रियाविधि (Feedback Mechanism) क्या है? (NCERT)",
            a: "यह हार्मोन के स्राव के समय और मात्रा को नियंत्रित करती है—जैसे रक्त शर्करा बढ़ने पर अधिक इंसुलिन स्रावित होना और सामान्य होने पर कम हो जाना।",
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
              q: "थायरॉइड ग्रंथि को थायरॉक्सिन बनाने के लिए कौन-सा खनिज आवश्यक है?",
              options: ["लोहा", "कैल्शियम", "आयोडीन", "सोडियम"],
              answer: 2,
              explain: "आयोडीन की कमी से गॉयटर (घेंघा) रोग होता है।",
            },
            {
              q: "बाल्यावस्था में वृद्धि हार्मोन की कमी से कौन-सा विकार होता है?",
              options: ["घेंघा", "मधुमेह", "बौनापन (Dwarfism)", "एनीमिया"],
              answer: 2,
              explain: "वृद्धि हार्मोन की कमी से बौनापन और अधिकता से भीमकायता होती है।",
            },
            {
              q: "अग्न्याशय के भीतर कौन-सी संरचना इंसुलिन व ग्लूकागॉन स्रावित करती है?",
              options: ["कूपिकाएँ", "वृक्काणु", "लैंगरहैंस की द्वीपिकाएँ", "दीर्घरोम"],
              answer: 2,
              explain: "लैंगरहैंस की द्वीपिकाएँ अग्न्याशय का अंतःस्रावी भाग हैं।",
            },
            {
              q: "आपात स्थिति में हृदय की धड़कन व श्वसन दर बढ़ाने वाला हार्मोन कौन-सा है?",
              options: ["थायरॉक्सिन", "इंसुलिन", "एड्रीनैलिन", "एस्ट्रोजन"],
              answer: 2,
              explain: "अधिवृक्क ग्रंथि से स्रावित एड्रीनैलिन आपातकालीन हार्मोन है।",
            },
            {
              q: "लड़कों में यौवनारंभ के लक्षणों के लिए कौन-सा हार्मोन उत्तरदायी है?",
              options: ["एस्ट्रोजन", "टेस्टोस्टेरॉन", "इंसुलिन", "थायरॉक्सिन"],
              answer: 1,
              explain: "वृषण से स्रावित टेस्टोस्टेरॉन लड़कों में यौवनारंभ परिवर्तन लाता है।",
            },
            {
              q: "शरीर में हार्मोन के स्राव का समय और मात्रा किसके द्वारा नियंत्रित होती है?",
              options: ["प्रतिवर्ती चाप", "पुनर्भरण क्रियाविधि", "क्रमाकुंचन", "केवल विसरण"],
              answer: 1,
              explain: "पुनर्भरण क्रियाविधि (Feedback Mechanism) हार्मोन की सटीक मात्रा नियंत्रित करती है।",
            },
            {
              q: "मस्तिष्क की कौन-सी ग्रंथि मोचक हार्मोन द्वारा पीयूष ग्रंथि को नियंत्रित करती है?",
              options: ["थायरॉइड", "हाइपोथैलेमस", "अग्न्याशय", "अधिवृक्क"],
              answer: 1,
              explain: "हाइपोथैलेमस पीयूष ग्रंथि को मोचक हार्मोन से नियंत्रित करता है।",
            },
            {
              q: "एड्रीनैलिन स्राव के समय पाचन तंत्र को जाने वाले रक्त प्रवाह पर क्या प्रभाव पड़ता है?",
              options: [
                "तेज़ी से बढ़ जाता है",
                "कम हो जाता है और रक्त कंकाल पेशियों की ओर मुड़ता है",
                "पूरी तरह रुक जाता है",
                "लसीका में बदल जाता है",
              ],
              answer: 1,
              explain: "पाचन तंत्र व त्वचा की धमनियों के सिकुड़ने से रक्त कंकाल पेशियों की ओर मुड़ता है।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৬ • সম্পূর্ণ NCERT",
      title: "মানব অন্তঃক্ষরা তন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "নবম–দশম শ্রেণির NCERT রাসায়নিক সমন্বয় (চিত্র 6.7), প্রতিটি গ্রন্থির অ্যানাটমিক্যাল গঠন ও আইলেটস অব ল্যাঙ্গারহ্যান্স (ইনসুলিন/গ্লুকাগন), জীবন্ত ফিডব্যাক ও অ্যাড্রেনালিন প্রতিক্রিয়া",
      jump: {
        guide: "১. মূল ধারণা",
        map: "২. অন্তঃক্ষরা মানচিত্র",
        glands: "৩. প্রতিটি গ্রন্থির গঠন",
        mech: "৪. ফিডব্যাক ও অ্যাড্রেনালিন",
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
      panelTitle: "গ্রন্থি বাছুন (গ্লো)",
      canvas: {
        mapTitleMale: "অন্তঃক্ষরা গ্রন্থি (পুরুষ) • NCERT চিত্র 6.7(a)",
        mapTitleFemale: "অন্তঃক্ষরা গ্রন্থি (নারী) • NCERT চিত্র 6.7(b)",
        mapHudDefault: "বাঁ-পাশের প্যানেল থেকে গ্রন্থি বাছুন — অবস্থান গ্লো করবে ও লক্ষ্য অঙ্গে হরমোন পথ দেখাবে",
        mapGlands: {
          pineal: { name: "পিনিয়াল গ্রন্থি", info: "পিনিয়াল (মস্তিষ্ক) → নিদ্রা কেন্দ্র: মেলাটোনিন ক্ষরণ করে ঘুম-জাগার চক্র নিয়ন্ত্রণ করে" },
          hypothalamus: { name: "হাইপোথ্যালামাস", info: "হাইপোথ্যালামাস → পিটুইটারি: রিলিজিং হরমোন পিটুইটারি ক্ষরণ নিয়ন্ত্রণ করে" },
          pituitary: { name: "পিটুইটারি গ্রন্থি", info: "পিটুইটারি → অস্থি ও পেশী: বৃদ্ধি হরমোন রক্তে মিশে দেহের বৃদ্ধি নিয়ন্ত্রণ করে" },
          thyroid: { name: "থাইরয়েড গ্রন্থি", info: "থাইরয়েড → দেহকোষ ও হৃৎপিণ্ড: থাইরক্সিন শর্করা, প্রোটিন ও ফ্যাট বিপাক নিয়ন্ত্রণ করে" },
          parathyroid: { name: "প্যারাথাইরয়েড", info: "প্যারাথাইরয়েড → অস্থি ও বৃক্ক: রক্তে ক্যালসিয়ামের (Ca²⁺) মাত্রা নিয়ন্ত্রণ করে" },
          thymus: { name: "থাইমাস গ্রন্থি", info: "থাইমাস (বক্ষ) → অনাক্রম্যতন্ত্র: রোগ প্রতিরোধী কোষ (T-কোষ) গঠনে সাহায্য করে" },
          adrenal: { name: "অ্যাড্রেনাল গ্রন্থি", info: "অ্যাড্রেনাল → হৃৎপিণ্ড, ফুসফুস ও পেশী: অ্যাড্রেনালিন জরুরি প্রস্তুতি ঘটায়" },
          pancreas: { name: "অগ্ন্যাশয়", info: "অগ্ন্যাশয় → যকৃৎ ও দেহকোষ: ইনসুলিন ও গ্লুকাগন রক্তশর্করা নিয়ন্ত্রণ করে" },
          testes: { name: "শুক্রাশয় (পুরুষ)", info: "শুক্রাশয় → স্বরযন্ত্র ও পেশী: টেস্টোস্টেরন বয়ঃসন্ধির পরিবর্তন নিয়ন্ত্রণ করে" },
          ovaries: { name: "ডিম্বাশয় (নারী)", info: "ডিম্বাশয় → জরায়ু ও দেহ: ইস্ট্রোজেন বয়ঃসন্ধি ও ঋতুচক্র নিয়ন্ত্রণ করে" },
        },
        glandTitles: {
          pituitary: "হাইপোথ্যালামাস ও পিটুইটারি (অগ্র ও পশ্চাৎ খণ্ড)",
          thyroid: "থাইরয়েড গ্রন্থি (স্বরযন্ত্র, শ্বাসনালী ও ফলিকল)",
          adrenal: "অ্যাড্রেনাল গ্রন্থি (বৃক্কের ওপর কর্টেক্স ও মেডুলা)",
          pancreas: "খণ্ডযুক্ত অগ্ন্যাশয় ও আইলেটস অব ল্যাঙ্গারহ্যান্স (জুম)",
          testes: "শুক্রাশয় (লোবিউল ও এপিডিডাইমিস)",
          ovaries: "ডিম্বাশয় (ক্রমবিকাশমান ফলিকল ও ইস্ট্রোজেন)",
        },
        glandLabels: {
          hypothalamus: "হাইপোথ্যালামাস",
          stalk: "বৃন্ত",
          antLobe: "অগ্র খণ্ড",
          postLobe: "পশ্চাৎ খণ্ড",
          gh: "বৃদ্ধি হরমোন → রক্তস্রোত → দেহের বৃদ্ধি",
          larynx: "স্বরযন্ত্র",
          trachea: "শ্বাসনালীর বলয়",
          thyroidLobe: "প্রজাপতি খণ্ড",
          iodine: "আয়োডিন + থাইরক্সিন → রক্তস্রোত → বিপাক",
          kidney: "বৃক্ক (Kidney)",
          cortexMedulla: "অ্যাড্রেনাল (কর্টেক্স/মেডুলা)",
          adrenaline: "অ্যাড্রেনালিন → রক্তস্রোত → হৃৎপিণ্ড ও পেশী",
          duodenum: "ডিওডেনাম",
          panHead: "খণ্ডযুক্ত অগ্ন্যাশয়",
          isletZoom: "আইলেটস অব ল্যাঙ্গারহ্যান্স (জুম)",
          betaCell: "বিটা কোষ (ইনসুলিন)",
          alphaCell: "আলফা কোষ (গ্লুকাগন)",
          liverTarget: "যকৃৎ ও দেহকোষ",
          insulinPath: "বিটা কোষ → ইনসুলিন → রক্ত → যকৃৎ ও কোষ গ্লুকোজ শোষণ করে",
          glucagonPath: "আলফা কোষ → গ্লুকাগন → রক্ত → যকৃৎ গ্লুকোজ রক্তে ছাড়ে",
          testisBody: "শুক্রাশয় লোবিউল",
          epididymis: "এপিডিডাইমিস",
          testosterone: "টেস্টোস্টেরন → রক্তস্রোত → পুরুষ বয়ঃসন্ধি",
          ovaryBody: "ডিম্বাশয় ও ফলিকল",
          oestrogen: "ইস্ট্রোজেন → রক্তস্রোত → নারী বয়ঃসন্ধি",
        },
        fbTitle: "জীবন্ত ফিডব্যাক প্রক্রিয়া • রক্তশর্করা (NCERT)",
        fbLabels: {
          bloodstream: "রক্তস্রোত",
          highMeter: "উচ্চ শর্করা (খাওয়ার পর)",
          lowMeter: "নিম্ন শর্করা (উপবাসে)",
          pancreas: "অগ্ন্যাশয়",
          liverCells: "যকৃৎ ও কোষ",
          insulinTag: "ইনসুলিন ↑",
          glucagonTag: "গ্লুকাগন ↑",
          highAction: "উচ্চ শর্করা → অগ্ন্যাশয় থেকে ইনসুলিন → কোষ গ্লুকোজ শোষণ করে → মাত্রা স্বাভাবিক!",
          lowAction: "নিম্ন শর্করা → অগ্ন্যাশয় থেকে গ্লুকাগন → যকৃৎ গ্লুকোজ ছাড়ে → মাত্রা স্বাভাবিক!",
        },
        adrTitle: "অ্যাড্রেনালিন • জীবন্ত অঙ্গ প্রতিক্রিয়া ('লড়ো বা পালাও')",
        adrLabels: {
          calmBanner: "স্বাভাবিক বিশ্রাম অবস্থা",
          alertBanner: "জরুরি অবস্থা • অ্যাড্রেনালিন ক্ষরণ!",
          heart: "হৃৎপিণ্ড",
          lungs: "ফুসফুস",
          muscles: "কঙ্কাল পেশী",
          digest: "পরিপাকতন্ত্র",
          heartCalm: "72 BPM (স্থির)",
          heartAlert: "135 BPM (দ্রুত ↑)",
          lungCalm: "15/মি. (শান্ত)",
          lungAlert: "32/মি. (দ্রুত ↑)",
          musCalm: "স্বাভাবিক প্রবাহ",
          musAlert: "সর্বাধিক রক্ত ↑",
          digCalm: "স্বাভাবিক প্রবাহ",
          digAlert: "সংকুচিত ↓",
          calmHud: "বিশ্রাম: স্থির হৃৎস্পন্দন, শান্ত শ্বাসপ্রশ্বাস ও পরিপাকতন্ত্রে স্বাভাবিক রক্তপ্রবাহ",
          alertHud: "অ্যাড্রেনালিন: হৃৎপিণ্ড ও ফুসফুস দ্রুত, পরিপাকতন্ত্র থেকে রক্ত কঙ্কাল পেশীতে যায়!",
        },
      },
      guide: {
        eyebrow: "অংশ ১ • মূল ধারণা",
        heading: "প্রাণীদের রাসায়নিক সমন্বয় — হরমোন ও অন্তঃক্ষরা গ্রন্থি",
        intro:
          "স্নায়বিক বৈদ্যুতিক সংকেত দ্রুত হলেও তা কেবল স্নায়ুকলার সাথে যুক্ত কোষেই পৌঁছাতে পারে এবং প্রতিটি সংকেতের পর কোষকে পুনরায় প্রস্তুত হতে হয়। তাই বহুকোষী প্রাণীরা রক্তের মাধ্যমে হরমোন (রাসায়নিক সমন্বয়) ব্যবহার করে দেহের প্রতিটি কোষে দীর্ঘস্থায়ী সমন্বয় ঘটায়।",
        cards: [
          {
            tag: "ধারণা ১ • অন্তঃক্ষরা গ্রন্থি",
            title: "নালিবিহীন গ্রন্থি",
            body: "অন্তঃক্ষরা গ্রন্থির কোনো নালী থাকে না। এরা হরমোন নামক রাসায়নিক বার্তাবাহক সরাসরি রক্তস্রোতে ক্ষরণ করে।",
          },
          {
            tag: "ধারণা ২ • লক্ষ্য অঙ্গ",
            title: "নির্দিষ্ট লক্ষ্য অঙ্গে কাজ",
            body: "রক্তের মাধ্যমে সারা দেহে প্রবাহিত হলেও প্রতিটি হরমোন কেবল তার নির্দিষ্ট লক্ষ্য অঙ্গেই (Target Organ) ক্রিয়া করে।",
          },
          {
            tag: "ধারণা ৩ • ফিডব্যাক প্রক্রিয়া",
            title: "সঠিক পরিমাণ ও সময় নিয়ন্ত্রণ",
            body: "হরমোন নিখুঁত পরিমাণে ক্ষরিত হওয়া জরুরি। ফিডব্যাক প্রক্রিয়া (Feedback Mechanism) দেহের পরিবর্তন শনাক্ত করে হরমোনের ক্ষরণ স্বয়ংক্রিয়ভাবে বাড়ায় বা কমায়।",
          },
          {
            tag: "ধারণা ৪ • প্রধান নিয়ন্ত্রণ",
            title: "হাইপোথ্যালামাস ও পিটুইটারি",
            body: "হাইপোথ্যালামাস রিলিজিং হরমোন দিয়ে পিটুইটারি গ্রন্থিকে নিয়ন্ত্রণ করে, যা দেহের বৃদ্ধি ও অন্যান্য অন্তঃক্ষরা গ্রন্থির কাজ পরিচালনা করে।",
          },
        ],
      },
      mapSec: {
        eyebrow: "অংশ ২ • NCERT চিত্র 6.7",
        heading: "মানবদেহে অন্তঃক্ষরা গ্রন্থির অবস্থান — সিলেক্ট ও গ্লো মানচিত্র",
        subtitle:
          "বাঁ-পাশের প্যানেল থেকে যেকোনো গ্রন্থি নির্বাচন করে তার সঠিক অবস্থান গ্লো হতে দেখুন এবং রক্তনালী দিয়ে লক্ষ্য অঙ্গে হরমোন প্রবাহ পর্যবেক্ষণ করুন",
        sexTitle: "NCERT চিত্র 6.7 দেহ মানচিত্র",
        maleBtn: "পুরুষ — চিত্র 6.7(a)",
        femaleBtn: "নারী — চিত্র 6.7(b)",
        malePill: "পুরুষ (a) • শুক্রাশয়",
        femalePill: "নারী (b) • ডিম্বাশয়",
        readerHeading: "NCERT রাসায়নিক সমন্বয়ের সংক্ষিপ্ত বিবরণ",
        card1: {
          tag: "রাসায়নিক সমন্বয় কেন?",
          title: "বৈদ্যুতিক সংকেতের সীমাবদ্ধতা",
          summary:
            "স্নায়ু সংকেত কেবল স্নায়ুযুক্ত কোষেই পৌঁছায় এবং অবিরাম সংকেত তৈরি করতে পারে না। কিন্তু হরমোন রক্তের মাধ্যমে ব্যাপিত হয়ে দেহের সমস্ত কোষে স্থায়ী ও ব্যাপক প্রভাব ফেলে।",
          fact: "হরমোনের ক্রিয়া স্নায়ু সংকেতের চেয়ে ধীর, তবে দীর্ঘস্থায়ী।",
        },
        card2: {
          tag: "NCERT অনুশীলন • আয়োডিনযুক্ত লবণ",
          title: "আয়োডিনযুক্ত লবণ খাওয়া জরুরি কেন",
          summary:
            "থাইরয়েড গ্রন্থির থাইরক্সিন হরমোন তৈরির জন্য আয়োডিন অপরিহার্য। খাদ্যে আয়োডিনের অভাব হলে থাইরয়েড গ্রন্থি ফুলে গিয়ে গলগণ্ড (Goitre) রোগ হয়, যার প্রধান লক্ষণ ফোলা গলা।",
          fact: "থাইরক্সিন দেহে শর্করা, প্রোটিন ও ফ্যাটের বিপাক নিয়ন্ত্রণ করে।",
        },
        notes: [
          {
            title: "১. মস্তিষ্ক অঞ্চল: পিনিয়াল, হাইপোথ্যালামাস ও পিটুইটারি",
            html: `<p>মস্তিষ্কের ভেতরে অবস্থিত। <strong>হাইপোথ্যালামাস</strong> রিলিজিং হরমোন দ্বারা <strong>পিটুইটারি গ্রন্থিকে</strong> (<strong>বৃদ্ধি হরমোন</strong>) নিয়ন্ত্রণ করে, এবং <strong>পিনিয়াল গ্রন্থি</strong> ঘুম-জাগার চক্র নিয়ন্ত্রণ করে।</p>`,
          },
          {
            title: "২. গলা ও বক্ষ: থাইরয়েড, প্যারাথাইরয়েড ও থাইমাস",
            html: `<p><strong>থাইরয়েড</strong> <strong>আয়োডিন</strong> দিয়ে <strong>থাইরক্সিন</strong> তৈরি করে। <strong>প্যারাথাইরয়েড</strong> রক্তে ক্যালসিয়াম ও <strong>থাইমাস</strong> রোগ প্রতিরোধ ক্ষমতা নিয়ন্ত্রণ করে।</p>`,
          },
          {
            title: "৩. উদর অঞ্চল: অগ্ন্যাশয় ও অ্যাড্রেনাল গ্রন্থি",
            html: `<p><strong>অগ্ন্যাশয়</strong> <strong>ইনসুলিন</strong> ও <strong>গ্লুকাগন</strong> ক্ষরণ করে রক্তশর্করা নিয়ন্ত্রণ করে। <strong>অ্যাড্রেনাল গ্রন্থি</strong> জরুরি অবস্থায় <strong>অ্যাড্রেনালিন</strong> ক্ষরণ করে।</p>`,
          },
          {
            title: "৪. জনন গ্রন্থি: শুক্রাশয় (পুরুষ) ও ডিম্বাশয় (নারী)",
            html: `<p>বয়ঃসন্ধিকালে <strong>টেস্টোস্টেরন</strong> (পুরুষ) ও <strong>ইস্ট্রোজেন</strong> (নারী) শারীরিক পরিবর্তন ঘটায়।</p>`,
          },
        ],
      },
      glandSec: {
        eyebrow: "অংশ ৩ • প্রতিটি গ্রন্থির গঠন",
        heading: "প্রতিটি অন্তঃক্ষরা গ্রন্থির অ্যানাটমিক্যাল গঠন, হরমোন ক্ষরণ ও রোগ",
        subtitle:
          "যেকোনো গ্রন্থি নির্বাচন করে তার বিস্তারিত অ্যানাটমিক্যাল গঠন, রক্তনালীতে হরমোন ক্ষরণ এবং লক্ষ্য অঙ্গে যাওয়ার পথ দেখুন",
        selTitle: "অন্তঃক্ষরা গ্রন্থি নির্বাচন করুন",
        panHormoneTitle: "আইলেটস অব ল্যাঙ্গারহ্যান্স — হরমোন পথ বাছুন",
        panInsulinBtn: "ইনসুলিন (শর্করা কমায়)",
        panGlucagonBtn: "গ্লুকাগন (শর্করা বাড়ায়)",
        panInsulinPill: "ইনসুলিন (বিটা কোষ → রক্ত → যকৃৎ ও দেহকোষ)",
        panGlucagonPill: "গ্লুকাগন (আলফা কোষ → রক্ত → যকৃৎ)",
        items: {
          pituitary: {
            btn: "হাইপোথ্যালামাস ও পিটুইটারি",
            pill: "পিটুইটারি • বৃদ্ধি হরমোন",
            card1: {
              tag: "গঠন ও হরমোনের কাজ",
              title: "হাইপোথ্যালামাস ও মটরদানার মতো পিটুইটারি",
              summary:
                "মস্তিষ্কের নিচে হাইপোথ্যালামাসের সাথে একটি সরু বৃন্ত দিয়ে ঝুলে থাকা অগ্র ও পশ্চাৎ খণ্ডযুক্ত গ্রন্থি। হাইপোথ্যালামাসের রিলিজিং হরমোনের প্রভাবে পিটুইটারি 'বৃদ্ধি হরমোন (Growth Hormone)' ক্ষরণ করে।",
              fact: "অন্যান্য অন্তঃক্ষরা গ্রন্থিকে নিয়ন্ত্রণ করে বলে একে প্রভু গ্রন্থি (Master Gland) বলে।",
            },
            card2: {
              tag: "অভাব ও আধিক্যজনিত রোগ",
              title: "বামনত্ব (Dwarfism) ও অতিকায়ত্ব (Gigantism)",
              summary:
                "• শৈশবে বৃদ্ধি হরমোনের অভাব হলে বামনত্ব (Dwarfism — অস্বাভাবিক খর্বাকৃতি) হয়।\n• শৈশবে এর আধিক্য হলে অতিকায়ত্ব (Gigantism — অস্বাভাবিক লম্বা দেহ) দেখা দেয়।",
              fact: "শৈশবে সঠিক মাত্রার বৃদ্ধি হরমোন স্বাভাবিক উচ্চতা নিশ্চিত করে।",
            },
          },
          thyroid: {
            btn: "থাইরয়েড",
            pill: "থাইরয়েড • থাইরক্সিন",
            card1: {
              tag: "গঠন ও হরমোনের কাজ",
              title: "প্রজাপতি-আকৃতির থাইরয়েড গ্রন্থি",
              summary:
                "গলার সামনের দিকে স্বরযন্ত্রের নিচে শ্বাসনালীর দুই পাশে জড়িয়ে থাকা প্রজাপতি-আকৃতির গ্রন্থি। এটি থাইরক্সিন হরমোন ক্ষরণ করে, যা দেহের সুষম বৃদ্ধির জন্য শর্করা, প্রোটিন ও ফ্যাটের বিপাক নিয়ন্ত্রণ করে।",
              fact: "থাইরক্সিন তৈরির জন্য খাদ্যে আয়োডিন থাকা অপরিহার্য।",
            },
            card2: {
              tag: "অভাবজনিত রোগ",
              title: "গলগণ্ড / গয়টার (ফোলা গলা)",
              summary:
                "খাদ্যে আয়োডিনের ঘাটতি হলে থাইরয়েড গ্রন্থি পর্যাপ্ত থাইরক্সিন তৈরি করতে পারে না এবং আকারে ফুলে ওঠে—একে গলগণ্ড (Goitre) বলে।",
              fact: "প্রতিদিনের খাবারে আয়োডিনযুক্ত লবণ ব্যবহার করলে গলগণ্ড সহজেই প্রতিরোধ করা যায়।",
            },
          },
          adrenal: {
            btn: "অ্যাড্রেনাল",
            pill: "অ্যাড্রেনাল • অ্যাড্রেনালিন",
            card1: {
              tag: "গঠন ও হরমোনের কাজ",
              title: "বৃক্কের ওপর টুপি-আকৃতির অ্যাড্রেনাল গ্রন্থি",
              summary:
                "দুটি শিমবীজ-আকৃতির বৃক্কের (Kidney) একদম মাথায় টুপির মতো বসানো (বাইরে কর্টেক্স ও ভেতরে মেডুলা) একজোড়া গ্রন্থি। ভয়, রাগ বা জরুরি অবস্থায় এরা সরাসরি রক্তস্রোতে 'অ্যাড্রেনালিন' হরমোন ক্ষরণ করে।",
              fact: "অ্যাড্রেনালিনকে 'জরুরি হরমোন' বা 'লড়ো অথবা পালাও হরমোন' বলা হয়।",
            },
            card2: {
              tag: "শারীরবৃত্তীয় প্রভাব",
              title: "অ্যাড্রেনালিন কীভাবে দেহকে প্রস্তুত করে",
              summary:
                "এটি হৃৎস্পন্দন ও শ্বাসহার বাড়িয়ে দেয় এবং পরিপাকতন্ত্র ও ত্বক থেকে রক্ত ঘুরিয়ে কঙ্কাল পেশীতে পৌঁছে দেয়।",
              fact: "এই সমস্ত পরিবর্তন একসাথে ঘটে দেহকে তাৎক্ষণিক পদক্ষেপের জন্য প্রস্তুত করে।",
            },
          },
          pancreas: {
            btn: "অগ্ন্যাশয় (আইলেটস)",
            pill: "অগ্ন্যাশয় • আইলেটস অব ল্যাঙ্গারহ্যান্স",
            card1: {
              tag: "গঠন ও হরমোনের কাজ",
              title: "খণ্ডযুক্ত অগ্ন্যাশয় ও আইলেটস অব ল্যাঙ্গারহ্যান্স",
              summary:
                "ডিওডেনামের C-আকৃতির বাঁকে অবস্থিত খণ্ডযুক্ত পাতার মতো মিশ্র গ্রন্থি। এর ভেতরের 'আইলেটস অব ল্যাঙ্গারহ্যান্স' কোষগুচ্ছের বিটা কোষ ইনসুলিন (রক্তশর্করা কমায়) এবং আলফা কোষ গ্লুকাগন (কম শর্করা বাড়ায়) সরাসরি রক্তস্রোতে ক্ষরণ করে।",
              fact: "উভয় হরমোনই রক্তের মাধ্যমে যকৃৎ (Liver) ও দেহকোষে পৌঁছে কাজ করে।",
            },
            card2: {
              tag: "অভাবজনিত রোগ",
              title: "মধুমেহ / ডায়াবেটিস (Diabetes Mellitus)",
              summary:
                "অগ্ন্যাশয় পর্যাপ্ত ইনসুলিন ক্ষরণ করতে না পারলে রক্তে শর্করার মাত্রা অস্বাভাবিক বেড়ে যায়, যাকে মধুমেহ (Diabetes) বলে। এর চিকিৎসায় রোগীদের শর্করা কম খাওয়ার পরামর্শ ও প্রয়োজনে ইনসুলিন ইনজেকশন দেওয়া হয়।",
              fact: "ইনসুলিন কোষকে রক্ত থেকে গ্লুকোজ শোষণ করতে সাহায্য করে।",
            },
          },
          testes: {
            btn: "শুক্রাশয় (পুরুষ)",
            pill: "শুক্রাশয় • টেস্টোস্টেরন",
            card1: {
              tag: "গঠন ও হরমোনের কাজ",
              title: "ডিম্বাকৃতি শুক্রাশয় (পুরুষ জনন গ্রন্থি)",
              summary:
                "স্ক্রোটামের মধ্যে অবস্থিত লোবিউল ও এপিডিডাইমিসযুক্ত ডিম্বাকৃতি গ্রন্থি। এরা শুক্রাণু উৎপাদনের পাশাপাশি পুরুষ যৌন হরমোন 'টেস্টোস্টেরন' রক্তে ক্ষরণ করে।",
              fact: "বয়ঃসন্ধিকালে টেস্টোস্টেরনের ক্ষরণ দ্রুত বৃদ্ধি পায়।",
            },
            card2: {
              tag: "বয়ঃসন্ধিকালের পরিবর্তন (বালক)",
              title: "টেস্টোস্টেরনের ভূমিকা",
              summary:
                "এটি ছেলেদের দাড়ি-গোঁফ গজানো, গলার স্বর ভারী হওয়া, কাঁধ চওড়া হওয়া এবং পুরুষ জনন অঙ্গের পূর্ণ বিকাশ নিয়ন্ত্রণ করে।",
              fact: "টেস্টোস্টেরনের ঘাটতিতে বয়ঃসন্ধিকালের বিকাশ বিলম্বিত হতে পারে।",
            },
          },
          ovaries: {
            btn: "ডিম্বাশয় (নারী)",
            pill: "ডিম্বাশয় • ইস্ট্রোজেন",
            card1: {
              tag: "গঠন ও হরমোনের কাজ",
              title: "বাদাম-আকৃতির ডিম্বাশয় (নারী জনন গ্রন্থি)",
              summary:
                "তলপেটে জরায়ুর দুই পাশে অবস্থিত ক্রমবিকাশমান ফলিকলযুক্ত বাদাম-আকৃতির গ্রন্থি। এরা ডিম্বাণু তৈরি করে এবং স্ত্রী যৌন হরমোন 'ইস্ট্রোজেন' ক্ষরণ করে।",
              fact: "ইস্ট্রোজেন স্ত্রী জনন অঙ্গের বিকাশ ও মাসিক ঋতুচক্র নিয়ন্ত্রণ করে।",
            },
            card2: {
              tag: "বয়ঃসন্ধিকালের পরিবর্তন (বালিকা)",
              title: "ইস্ট্রোজেনের ভূমিকা",
              summary:
                "এটি মেয়েদের বয়ঃসন্ধিকালের লক্ষণ—স্তন বিকাশ, কণ্ঠস্বরের কোমলতা এবং মাসিক ঋতুচক্র শুরু হওয়া—নিয়ন্ত্রণ করে।",
              fact: "সঠিক মাত্রার ইস্ট্রোজেন সুস্থ প্রজনন চক্র বজায় রাখে।",
            },
          },
        },
      },
      mechSec: {
        eyebrow: "অংশ ৪ • হরমোন নিয়ন্ত্রণ ও জরুরি ক্রিয়া",
        heading: "ফিডব্যাক প্রক্রিয়া (রক্তশর্করা) ও অ্যাড্রেনালিন জরুরি প্রতিক্রিয়া",
        subtitle:
          "দেখুন কীভাবে ফিডব্যাক প্রক্রিয়া রক্তস্রোতে ইনসুলিন ও গ্লুকাগন নিয়ন্ত্রণ করে এবং অ্যাড্রেনালিন হৃৎপিণ্ড, ফুসফুস, পেশী ও পরিপাকতন্ত্রে পরিবর্তন ঘটায়",
        fbTitle: "A • ফিডব্যাক প্রক্রিয়া — রক্তে শর্করা নিয়ন্ত্রণ (NCERT)",
        fbCtrlTitle: "রক্তে শর্করার অবস্থা",
        fbHighBtn: "উচ্চ শর্করা (খাওয়ার পর)",
        fbLowBtn: "নিম্ন শর্করা (উপবাসে)",
        fbAutoBtn: "স্বয়ংক্রিয় চক্র",
        fbHighPill: "উচ্চ রক্তশর্করা → ইনসুলিন ক্ষরণ",
        fbLowPill: "নিম্ন রক্তশর্করা → গ্লুকাগন ক্ষরণ",
        fbCard1: {
          tag: "NCERT সহজ ব্যাখ্যা • উচ্চ শর্করা",
          title: "ফিডব্যাক কীভাবে অতিরিক্ত ইনসুলিন আটকায়",
          summary:
            "খাবার খাওয়ার পর রক্তে শর্করার মাত্রা বেড়ে গেলে অগ্ন্যাশয়ের কোষ তা শনাক্ত করে বেশি ইনসুলিন ক্ষরণ করে। কোষ গ্লুকোজ শোষণ করে রক্তশর্করা স্বাভাবিক মাত্রায় নেমে এলেই ইনসুলিন ক্ষরণ স্বয়ংক্রিয়ভাবে কমে যায়।",
          fact: "NCERT সূত্র: হরমোন ক্ষরণের সময় ও পরিমাণ ফিডব্যাক প্রক্রিয়ার মাধ্যমে নিয়ন্ত্রিত হয়।",
        },
        fbCard2: {
          tag: "বিপরীত ভারসাম্য • নিম্ন শর্করা",
          title: "শর্করা কমে গেলে গ্লুকাগনের ভূমিকা",
          summary:
            "উপবাস বা পরিশ্রমে রক্তে শর্করা কমে গেলে অগ্ন্যাশয় গ্লুকাগন ক্ষরণ করে, যা যকৃৎকে সঞ্চিত গ্লাইকোজেন ভেঙে গ্লুকোজ হিসেবে রক্তে ছাড়তে সংকেত দেয়।",
          fact: "ইনসুলিন রক্তশর্করা কমায়; গ্লুকাগন রক্তশর্করা বাড়ায়।",
        },
        adrTitle: "B • অ্যাড্রেনালিন — জরুরি ('লড়ো অথবা পালাও') প্রতিক্রিয়া",
        adrCtrlTitle: "দেহের অবস্থা",
        adrCalmBtn: "স্বাভাবিক বিশ্রাম অবস্থা",
        adrAlertBtn: "জরুরি অবস্থা (অ্যাড্রেনালিন ক্ষরণ)",
        adrCalmPill: "স্বাভাবিক বিশ্রাম অবস্থা",
        adrAlertPill: "জরুরি অবস্থা • অ্যাড্রেনালিন ক্ষরণ",
        adrCard1: {
          tag: "NCERT বিবরণ • হৃৎপিণ্ড ও শ্বাসপ্রশ্বাস",
          title: "দ্রুত হৃৎস্পন্দন ও শ্বাসহার বৃদ্ধি",
          summary:
            "জরুরি অবস্থায় অ্যাড্রেনালিন রক্তে মিশে হৃৎস্পন্দন বাড়িয়ে দেয়, যাতে পেশীতে বেশি অক্সিজেন পৌঁছায়। মধ্যচ্ছদা ও পাঁজরের পেশীর দ্রুত সংকোচনে শ্বাসপ্রশ্বাসের হারও বেড়ে যায়।",
          fact: "পেশীতে বেশি অক্সিজেন = দ্রুত শক্তি উৎপাদন।",
        },
        adrCard2: {
          tag: "রক্তপ্রবাহের দিক পরিবর্তন",
          title: "কঙ্কাল পেশীতে রক্ত সরবরাহ বৃদ্ধি",
          summary:
            "পরিপাকতন্ত্র ও ত্বকের ক্ষুদ্র ধমনীর পেশী সংকুচিত হওয়ায় সেখানে রক্তপ্রবাহ কমে যায় এবং অক্সিজেনযুক্ত রক্ত সরাসরি কঙ্কাল পেশীতে প্রবাহিত হয়।",
          fact: "এই সমস্ত প্রতিক্রিয়া একসাথে দেহকে বিপদের মোকাবিলা করতে সাহায্য করে।",
        },
      },
      vaultSec: {
        eyebrow: "অংশ ৫ • পুনর্বিবেচনা ও মূল্যায়ন",
        heading: "মূল অন্তঃক্ষরা সারণি, সরকারি NCERT প্রশ্নোত্তর ও অধ্যায় মূল্যায়ন",
        subtitle: "NCERT সারণি 6.1-এর সম্পূর্ণ বিবরণ, পাঠ্যবইয়ের প্রশ্নোত্তর এবং ৮টি প্রশ্নের মূল্যায়ন",
        compHeading: "মানব অন্তঃক্ষরা গ্রন্থি ও হরমোনের তুলনামূলক সারণি (NCERT সারণি 6.1)",
        compHeaders: ["অন্তঃক্ষরা গ্রন্থি", "ক্ষরিত হরমোন", "প্রধান কাজ", "রোগ (অভাব / আধিক্য)"],
        compRows: [
          ["হাইপোথ্যালামাস", "রিলিজিং হরমোন", "পিটুইটারি গ্রন্থির হরমোন ক্ষরণ নিয়ন্ত্রণ", "পিটুইটারি নিয়ন্ত্রণে ব্যাঘাত"],
          ["পিটুইটারি গ্রন্থি", "বৃদ্ধি হরমোন (GH)", "দেহের সমস্ত অঙ্গের বৃদ্ধি নিয়ন্ত্রণ", "অভাব: বামনত্ব • আধিক্য: অতিকায়ত্ব"],
          ["থাইরয়েড গ্রন্থি", "থাইরক্সিন", "শর্করা, প্রোটিন ও ফ্যাটের বিপাক নিয়ন্ত্রণ", "আয়োডিনের অভাব: গলগণ্ড (Goitre)"],
          ["অ্যাড্রেনাল গ্রন্থি", "অ্যাড্রেনালিন", "জরুরি অবস্থার ('লড়ো বা পালাও') প্রস্তুতি", "জরুরি প্রতিক্রিয়ায় দুর্বলতা"],
          ["অগ্ন্যাশয়", "ইনসুলিন ও গ্লুকাগন", "রক্তে শর্করার মাত্রা নিয়ন্ত্রণ", "ইনসুলিনের অভাব: মধুমেহ (Diabetes)"],
          ["শুক্রাশয় (পুরুষ)", "টেস্টোস্টেরন", "পুরুষ জনন অঙ্গ ও বয়ঃসন্ধির লক্ষণ বিকাশ", "বয়ঃসন্ধিতে বিলম্ব"],
          ["ডিম্বাশয় (নারী)", "ইস্ট্রোজেন", "স্ত্রী জনন অঙ্গ ও মাসিক ঋতুচক্র নিয়ন্ত্রণ", "অনিয়মিত ঋতুচক্র / বিলম্বিত বিকাশ"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. প্রাণীদের দেহে রাসায়নিক সমন্বয় কীভাবে ঘটে? (NCERT)",
            a: "প্রাণীদের দেহে নালিবিহীন অন্তঃক্ষরা গ্রন্থি থেকে সরাসরি রক্তে ক্ষরিত হরমোনের মাধ্যমে রাসায়নিক সমন্বয় ঘটে। রক্ত এই হরমোনগুলোকে নির্দিষ্ট লক্ষ্য অঙ্গে পৌঁছে দেয়।",
          },
          {
            q: "২. আয়োডিনযুক্ত লবণ খাওয়ার পরামর্শ দেওয়া হয় কেন? (NCERT)",
            a: "থাইরয়েড গ্রন্থির থাইরক্সিন হরমোন তৈরিতে আয়োডিন অপরিহার্য। এর অভাবে গলগণ্ড (Goitre) রোগ হয়, যার প্রধান লক্ষণ ফোলা গলা।",
          },
          {
            q: "৩. রক্তে অ্যাড্রেনালিন ক্ষরিত হলে আমাদের দেহে কী প্রতিক্রিয়া হয়? (NCERT)",
            a: "হৃৎস্পন্দন দ্রুত হয়, শ্বাসপ্রশ্বাসের হার বাড়ে এবং পরিপাকতন্ত্র ও ত্বক থেকে রক্ত ঘুরে কঙ্কাল পেশীতে প্রবাহিত হয়।",
          },
          {
            q: "৪. মধুমেহ (Diabetes) রোগীদের অনেক সময় ইনসুলিন ইনজেকশন দেওয়া হয় কেন? (NCERT)",
            a: "অগ্ন্যাশয় পর্যাপ্ত ইনসুলিন তৈরি করতে না পারলে রক্তে শর্করা বেড়ে যায়। ইনসুলিন ইনজেকশন রক্তে শর্করার মাত্রা কমিয়ে স্বাভাবিক রাখতে সাহায্য করে।",
          },
          {
            q: "৫. ফিডব্যাক প্রক্রিয়া (Feedback Mechanism) কী? (NCERT)",
            a: "যে প্রক্রিয়ায় হরমোন ক্ষরণের সঠিক সময় ও পরিমাণ নিয়ন্ত্রিত হয়—যেমন রক্তশর্করা বাড়লে ইনসুলিন ক্ষরণ বাড়ে এবং শর্করা স্বাভাবিক হলে ক্ষরণ কমে যায়।",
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
              q: "থাইরয়েড গ্রন্থির থাইরক্সিন হরমোন তৈরির জন্য কোন খনিজ অপরিহার্য?",
              options: ["লোহা", "ক্যালসিয়াম", "আয়োডিন", "সোডিয়াম"],
              answer: 2,
              explain: "আয়োডিনের অভাবে গলগণ্ড (Goitre) রোগ হয়।",
            },
            {
              q: "শৈশবে পিটুইটারির বৃদ্ধি হরমোনের অভাবে কোন রোগ হয়?",
              options: ["গলগণ্ড", "মধুমেহ", "বামনত্ব (Dwarfism)", "অ্যানিমিয়া"],
              answer: 2,
              explain: "বৃদ্ধি হরমোনের অভাবে বামনত্ব ও আধিক্যে অতিকায়ত্ব হয়।",
            },
            {
              q: "অগ্ন্যাশয়ের ভেতরের কোন কোষগুচ্ছ ইনসুলিন ও গ্লুকাগন ক্ষরণ করে?",
              options: ["অ্যালভিওলাই", "নেফ্রন", "আইলেটস অব ল্যাঙ্গারহ্যান্স", "ভিলাই"],
              answer: 2,
              explain: "আইলেটস অব ল্যাঙ্গারহ্যান্স অগ্ন্যাশয়ের অন্তঃক্ষরা অংশ।",
            },
            {
              q: "জরুরি অবস্থায় হৃৎস্পন্দন ও শ্বাসপ্রশ্বাসের হার বাড়ায় কোন হরমোন?",
              options: ["থাইরক্সিন", "ইনসুলিন", "অ্যাড্রেনালিন", "ইস্ট্রোজেন"],
              answer: 2,
              explain: "অ্যাড্রেনাল গ্রন্থি থেকে ক্ষরিত অ্যাড্রেনালিন হলো জরুরি হরমোন।",
            },
            {
              q: "ছেলেদের বয়ঃসন্ধিকালের শারীরিক পরিবর্তনের জন্য কোন হরমোন দায়ী?",
              options: ["ইস্ট্রোজেন", "টেস্টোস্টেরন", "ইনসুলিন", "থাইরক্সিন"],
              answer: 1,
              explain: "শুক্রাশয় থেকে ক্ষরিত টেস্টোস্টেরন ছেলেদের বয়ঃসন্ধিকালের পরিবর্তন ঘটায়।",
            },
            {
              q: "মানবদেহে হরমোন ক্ষরণের সময় ও সঠিক পরিমাণ কোন প্রক্রিয়ায় নিয়ন্ত্রিত হয়?",
              options: ["প্রতিবর্ত ক্রিয়া", "ফিডব্যাক প্রক্রিয়া", "পেরিস্ট্যালসিস", "শুধু ব্যাপন"],
              answer: 1,
              explain: "ফিডব্যাক প্রক্রিয়া (Feedback Mechanism) হরমোনের পরিমাণ নিয়ন্ত্রণ করে।",
            },
            {
              q: "মস্তিষ্কের কোন অংশ রিলিজিং হরমোন ক্ষরণ করে পিটুইটারি গ্রন্থিকে নিয়ন্ত্রণ করে?",
              options: ["থাইরয়েড", "হাইপোথ্যালামাস", "অগ্ন্যাশয়", "অ্যাড্রেনাল"],
              answer: 1,
              explain: "হাইপোথ্যালামাস পিটুইটারি গ্রন্থিকে নিয়ন্ত্রণ করে।",
            },
            {
              q: "অ্যাড্রেনালিন ক্ষরিত হলে পরিপাকতন্ত্রে রক্তপ্রবাহের কী পরিবর্তন হয়?",
              options: [
                "দ্রুত বেড়ে যায়",
                "কমে যায় এবং রক্ত কঙ্কাল পেশীতে প্রবাহিত হয়",
                "সম্পূর্ণ বন্ধ হয়ে যায়",
                "লসিকায় পরিণত হয়",
              ],
              answer: 1,
              explain: "পরিপাকতন্ত্র ও ত্বকের ধমনী সংকুচিত হয়ে রক্ত কঙ্কাল পেশীতে পাঠায়।",
            },
          ],
        },
      },
    },
  };

  const ui = {
    sex: "male",
    mapGlow: "adrenal",
    mapPaused: false,

    gland: "pancreas",
    panHormone: "insulin",
    glandPaused: false,
    glandSlow: false,

    fbMode: "high",
    fbAuto: true,
    fbPaused: false,

    adrMode: "alert",
    adrPaused: false,

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getED() {
    const lang = BL.getState().lang;
    return END_DICT[lang] || END_DICT.en;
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

  function drawCallout(ctx, tx, ty, lx, ly, text, color, isLight, fontSize) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(lx, ly);
    ctx.stroke();
    drawDot(ctx, tx, ty, 3, color, "#ffffff", 0.8);
    drawPillTag(ctx, lx, ly, text, color, isLight, fontSize || 7.5);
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

  function drawLobulatedPancreas(ctx, ox, oy, scale) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    const lobules = [
      [0, 12, 22], [14, -4, 21], [24, 18, 20], [38, 2, 20],
      [56, 12, 18], [72, -2, 18], [90, 8, 17], [108, -4, 16],
      [126, 2, 15], [144, -6, 14], [162, -4, 12], [178, -8, 10],
    ];
    lobules.forEach(([lx, ly, lr]) => {
      const g = ctx.createRadialGradient(lx - lr * 0.25, ly - lr * 0.25, 2, lx, ly, lr);
      g.addColorStop(0, "#fde68a");
      g.addColorStop(0.55, "#f59e0b");
      g.addColorStop(1, "#b45309");
      ctx.fillStyle = g;
      ctx.strokeStyle = "#fef3c7";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.strokeStyle = "rgba(255,255,255,0.62)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-6, 14);
    ctx.quadraticCurveTo(80, 4, 174, -8);
    ctx.stroke();
    ctx.lineWidth = 1.3;
    [[32, 8, 28, -8], [62, 6, 60, 20], [96, 2, 92, -12], [132, -2, 128, 12]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    ctx.restore();
  }

  // =========================================================
  // RENDER ALL 5 STRUCTURED NCERT SECTIONS
  // =========================================================
  function renderGuide() {
    const ed = getED();
    const el = document.getElementById("guide-cards");
    if (!el) return;
    el.innerHTML = "";
    ed.guide.cards.forEach((c) => {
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

  function renderMapLabelPanel() {
    const panel = document.getElementById("map-label-panel");
    if (!panel) return;
    const ed = getED();
    const mg = ed.canvas.mapGlands;
    const items = [
      { key: "pineal", label: mg.pineal.name, dot: "#818cf8" },
      { key: "hypothalamus", label: mg.hypothalamus.name, dot: "#c084fc" },
      { key: "pituitary", label: mg.pituitary.name, dot: "#a78bfa" },
      { key: "thyroid", label: mg.thyroid.name, dot: "#f59e0b" },
      { key: "parathyroid", label: mg.parathyroid.name, dot: "#34d399" },
      { key: "thymus", label: mg.thymus.name, dot: "#2dd4bf" },
      { key: "adrenal", label: mg.adrenal.name, dot: "#fb7185" },
      { key: "pancreas", label: mg.pancreas.name, dot: "#56c99b" },
      ui.sex === "male"
        ? { key: "testes", label: mg.testes.name, dot: "#38bdf8" }
        : { key: "ovaries", label: mg.ovaries.name, dot: "#f472b6" },
    ];

    panel.innerHTML = `<div class="label-panel-title">${ed.panelTitle}</div>`;
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `glow-sel-btn${ui.mapGlow === it.key ? " active" : ""}`;
      btn.innerHTML = `<span class="sub-dot" style="background:${it.dot};"></span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        ui.mapGlow = ui.mapGlow === it.key ? null : it.key;
        renderMapLabelPanel();
      });
      panel.appendChild(btn);
    });
  }

  function renderMapSection() {
    const ed = getED();
    renderDetailCard("map-card-1", ed.mapSec.card1, "🧪");
    renderDetailCard("map-card-2", ed.mapSec.card2, "🧂");
    renderMapLabelPanel();

    const pill = document.getElementById("sex-active-pill");
    if (pill) pill.textContent = ui.sex === "male" ? ed.mapSec.malePill : ed.mapSec.femalePill;

    const bM = document.getElementById("btn-sex-male");
    const bF = document.getElementById("btn-sex-female");
    if (bM) bM.classList.toggle("active", ui.sex === "male");
    if (bF) bF.classList.toggle("active", ui.sex === "female");

    const reader = document.getElementById("map-reader-body");
    if (reader) {
      reader.innerHTML = `<h3 class="detail-title" style="margin-top:0">${ed.mapSec.readerHeading}</h3>`;
      ed.mapSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        reader.appendChild(div);
      });
    }
  }

  function renderGlandSection() {
    const ed = getED();
    const gObj = ed.glandSec.items[ui.gland] || ed.glandSec.items.pancreas;

    const pill = document.getElementById("gland-active-pill");
    if (pill) pill.textContent = gObj.pill;

    ["pituitary", "thyroid", "adrenal", "pancreas", "testes", "ovaries"].forEach((k) => {
      const lbl = document.getElementById(`lbl-gl-${k}`);
      if (lbl) lbl.textContent = ed.glandSec.items[k].btn;
      const btn = document.getElementById(`btn-gl-${k}`);
      if (btn) btn.classList.toggle("active", ui.gland === k);
    });

    const panBar = document.getElementById("pancreas-hormone-bar");
    if (panBar) panBar.classList.toggle("hidden", ui.gland !== "pancreas");

    const panPill = document.getElementById("pan-hormone-pill");
    if (panPill) {
      panPill.textContent =
        ui.panHormone === "insulin" ? ed.glandSec.panInsulinPill : ed.glandSec.panGlucagonPill;
    }
    const bIns = document.getElementById("btn-pan-insulin");
    const bGlu = document.getElementById("btn-pan-glucagon");
    if (bIns) bIns.classList.toggle("active", ui.panHormone === "insulin");
    if (bGlu) bGlu.classList.toggle("active", ui.panHormone === "glucagon");

    renderDetailCard("gland-card-1", gObj.card1, "🔬");
    renderDetailCard("gland-card-2", gObj.card2, "🩺");
  }

  function renderMechSection() {
    const ed = getED();
    renderDetailCard("fb-card-1", ed.mechSec.fbCard1, "🔄");
    renderDetailCard("fb-card-2", ed.mechSec.fbCard2, "⚖️");
    renderDetailCard("adr-card-1", ed.mechSec.adrCard1, "❤️");
    renderDetailCard("adr-card-2", ed.mechSec.adrCard2, "🏃");

    const fbPill = document.getElementById("fb-status-pill");
    if (fbPill) fbPill.textContent = ui.fbMode === "high" ? ed.mechSec.fbHighPill : ed.mechSec.fbLowPill;

    const bH = document.getElementById("btn-fb-high");
    const bL = document.getElementById("btn-fb-low");
    const bA = document.getElementById("btn-fb-auto");
    if (bH) bH.classList.toggle("active", !ui.fbAuto && ui.fbMode === "high");
    if (bL) bL.classList.toggle("active", !ui.fbAuto && ui.fbMode === "low");
    if (bA) bA.classList.toggle("active", ui.fbAuto);

    const adrPill = document.getElementById("adr-status-pill");
    if (adrPill) adrPill.textContent = ui.adrMode === "alert" ? ed.mechSec.adrAlertPill : ed.mechSec.adrCalmPill;

    const bC = document.getElementById("btn-adr-calm");
    const bAl = document.getElementById("btn-adr-alert");
    if (bC) bC.classList.toggle("active", ui.adrMode === "calm");
    if (bAl) bAl.classList.toggle("active", ui.adrMode === "alert");
  }

  function renderVaultSection() {
    const ed = getED();

    const tblWrap = document.getElementById("endocrine-comp-table");
    if (tblWrap) {
      const h = ed.vaultSec.compHeaders;
      const rowsHtml = ed.vaultSec.compRows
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
      ed.vaultSec.qas.forEach((item, idx) => {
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

    const qBoxEl = document.getElementById("end-quiz-box");
    if (!qBoxEl) return;
    const quizObj = ed.vaultSec.quiz;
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
        <button id="btn-end-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-end-quiz-restart");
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
        <button id="btn-end-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-end-quiz-next");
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
    const ed = getED();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? ed.toggles.fsExit : ed.toggles.fsEnter;
    });
  }

  function syncEndUI() {
    const ed = getED();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("end-chapter-badge", ed.chapterBadge);
    setText("end-title", ed.title);
    setText("end-subtitle", ed.subtitle);

    setText("jmp-guide", ed.jump.guide);
    setText("jmp-map", ed.jump.map);
    setText("jmp-glands", ed.jump.glands);
    setText("jmp-mech", ed.jump.mech);
    setText("jmp-vault", ed.jump.vault);

    setText("guide-eyebrow", ed.guide.eyebrow);
    setText("guide-heading", ed.guide.heading);
    setText("guide-intro", ed.guide.intro);

    setText("map-eyebrow", ed.mapSec.eyebrow);
    setText("map-heading", ed.mapSec.heading);
    setText("map-subtitle", ed.mapSec.subtitle);
    setText("lbl-sex-title", ed.mapSec.sexTitle);
    setText("lbl-sex-male", ed.mapSec.maleBtn);
    setText("lbl-sex-female", ed.mapSec.femaleBtn);

    setText("gland-eyebrow", ed.glandSec.eyebrow);
    setText("gland-heading", ed.glandSec.heading);
    setText("gland-subtitle", ed.glandSec.subtitle);
    setText("lbl-gland-sel-title", ed.glandSec.selTitle);
    setText("lbl-pan-hormone-title", ed.glandSec.panHormoneTitle);
    setText("lbl-pan-insulin", ed.glandSec.panInsulinBtn);
    setText("lbl-pan-glucagon", ed.glandSec.panGlucagonBtn);

    const spdBtn = document.getElementById("btn-gland-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.glandSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.glandSlow));
    }
    setText("lbl-gland-speed", ui.glandSlow ? ed.toggles.slowOn : ed.toggles.slowOff);

    setText("mech-eyebrow", ed.mechSec.eyebrow);
    setText("mech-heading", ed.mechSec.heading);
    setText("mech-subtitle", ed.mechSec.subtitle);
    setText("lbl-fb-title", ed.mechSec.fbTitle);
    setText("lbl-fb-ctrl", ed.mechSec.fbCtrlTitle);
    setText("lbl-fb-high", ed.mechSec.fbHighBtn);
    setText("lbl-fb-low", ed.mechSec.fbLowBtn);
    setText("lbl-fb-auto", ed.mechSec.fbAutoBtn);

    setText("lbl-adr-title", ed.mechSec.adrTitle);
    setText("lbl-adr-ctrl", ed.mechSec.adrCtrlTitle);
    setText("lbl-adr-calm", ed.mechSec.adrCalmBtn);
    setText("lbl-adr-alert", ed.mechSec.adrAlertBtn);

    setText("vault-eyebrow", ed.vaultSec.eyebrow);
    setText("vault-heading", ed.vaultSec.heading);
    setText("vault-subtitle", ed.vaultSec.subtitle);
    setText("comp-heading", ed.vaultSec.compHeading);
    setText("qa-heading", ed.vaultSec.qaHeading);

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${ed.toggles.play}</span>`
          : `⏸ <span>${ed.toggles.pause}</span>`;
      }
    };
    syncPause("btn-map-pause", ui.mapPaused);
    syncPause("btn-gland-pause", ui.glandPaused);
    syncPause("btn-fb-pause", ui.fbPaused);
    syncPause("btn-adr-pause", ui.adrPaused);

    syncFullscreenLabels();
    renderGuide();
    renderMapSection();
    renderGlandSection();
    renderMechSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: IMMERSIVE NCERT FIG. 6.7 BODY MAP
  //   - Zero-overlap placement of all 9 glands (incl. Pineal, Parathyroid, Thymus)
  //   - Visible supporting organs (Kidneys under Adrenals, Uterus, Heart, Lungs, Liver, Arms)
  //   - Symmetrical, well-destinated vascular pathways + pulsing Target Rings
  // =========================================================
  function startMapCanvas() {
    const canvas = document.getElementById("map-canvas");
    const box = document.getElementById("map-canvas-box");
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

    // Every gland maps to exact, symmetrical vascular routes & pulsing target coordinates!
    const ROUTES = {
      pineal: {
        paths: [[[208, 57], [188, 58]]],
        targets: [[188, 58]],
      },
      hypothalamus: {
        paths: [[[196, 68], [196, 82]]],
        targets: [[196, 82]],
      },
      pituitary: {
        paths: [
          [[196, 82], [200, 140], [156, 152], [116, 184]],
          [[196, 82], [200, 140], [244, 152], [284, 184]],
        ],
        targets: [[116, 184], [284, 184]],
      },
      thyroid: {
        paths: [
          [[189, 126], [156, 152], [116, 184]],
          [[211, 126], [244, 152], [284, 184]],
          [[200, 128], [206, 184]],
        ],
        targets: [[116, 184], [284, 184], [206, 184]],
      },
      parathyroid: {
        paths: [
          [[182, 126], [150, 154], [116, 184]],
          [[218, 126], [200, 186], [162, 266]],
        ],
        targets: [[116, 184], [162, 266]],
      },
      thymus: {
        paths: [
          [[200, 152], [160, 178]],
          [[200, 152], [240, 178]],
        ],
        targets: [[160, 178], [240, 178]],
      },
      adrenal: {
        paths: [
          [[162, 246], [200, 224], [206, 184]],
          [[238, 246], [200, 224], [206, 184]],
          [[200, 224], [200, 152], [116, 184]],
          [[200, 224], [200, 152], [284, 184]],
        ],
        targets: [[206, 184], [116, 184], [284, 184]],
      },
      pancreas: {
        paths: [
          [[208, 228], [168, 214]],
          [[208, 228], [200, 152], [284, 184]],
        ],
        targets: [[168, 214], [284, 184]],
      },
      testes: {
        paths: [
          [[191, 344], [200, 290], [200, 114]],
          [[209, 344], [200, 290], [200, 152], [116, 184]],
          [[209, 344], [200, 290], [200, 152], [284, 184]],
        ],
        targets: [[200, 114], [116, 184], [284, 184]],
      },
      ovaries: {
        paths: [
          [[172, 318], [200, 322]],
          [[228, 318], [200, 322]],
          [[172, 318], [200, 270], [200, 152], [160, 178]],
          [[228, 318], [200, 270], [200, 152], [240, 178]],
        ],
        targets: [[200, 322], [160, 178], [240, 178]],
      },
    };

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.mapPaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const cv = getED().canvas;
        const g = ui.mapGlow;
        const gold = "#fbbf24";
        const textCol = isLight ? "#162235" : "#e6effa";
        const glowPulse = 14 + Math.sin(elapsed * 7) * 5;
        const isG = (k) => g === k;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(
          ctx,
          152,
          18,
          ui.sex === "male" ? cv.mapTitleMale : cv.mapTitleFemale,
          ui.sex === "male" ? "#38bdf8" : "#f472b6",
          isLight,
          7.2
        );

        // 1. ANATOMICAL HUMAN HEAD, SHOULDERS, ARMS & TORSO
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(104,184,230,0.07)";
        ctx.strokeStyle = isLight ? "rgba(15,23,42,0.28)" : "rgba(104,184,230,0.34)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(176, 94);
        ctx.bezierCurveTo(164, 72, 174, 40, 200, 40);
        ctx.bezierCurveTo(226, 40, 236, 72, 224, 94);
        ctx.quadraticCurveTo(212, 108, 212, 122);
        // Right Shoulder + Upper Arm
        ctx.bezierCurveTo(256, 126, 294, 140, 298, 194);
        ctx.lineTo(278, 204);
        ctx.lineTo(268, 174);
        ctx.bezierCurveTo(268, 228, 264, 286, 264, 346);
        ctx.quadraticCurveTo(200, 368, 136, 346);
        // Left Torso + Upper Arm
        ctx.bezierCurveTo(136, 286, 132, 228, 132, 174);
        ctx.lineTo(122, 204);
        ctx.lineTo(102, 194);
        ctx.bezierCurveTo(106, 140, 144, 126, 188, 122);
        ctx.quadraticCurveTo(188, 108, 176, 94);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 2. CLEARLY VISIBLE SUPPORTING ORGANS & TARGET LANDMARKS
        // Brain
        ctx.fillStyle = isLight ? "rgba(167,139,250,0.18)" : "rgba(167,139,250,0.20)";
        ctx.strokeStyle = "rgba(192,132,252,0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(200, 64, 24, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Larynx & Trachea
        ctx.strokeStyle = "rgba(148,163,184,0.42)";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(200, 108);
        ctx.lineTo(200, 156);
        ctx.stroke();

        // Lungs (Left & Right)
        ctx.fillStyle = isLight ? "rgba(56,189,248,0.12)" : "rgba(56,189,248,0.14)";
        ctx.strokeStyle = "rgba(56,189,248,0.34)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(160, 178, 18, 24, 0.12, 0, Math.PI * 2);
        ctx.ellipse(240, 178, 18, 24, -0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Heart (Target of Adrenaline & Thyroid)
        ctx.fillStyle = isLight ? "rgba(224,99,125,0.32)" : "rgba(224,99,125,0.36)";
        ctx.strokeStyle = "rgba(251,113,133,0.65)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(206, 170);
        ctx.bezierCurveTo(192, 162, 188, 186, 206, 198);
        ctx.bezierCurveTo(224, 186, 220, 162, 206, 170);
        ctx.fill();
        ctx.stroke();

        // Skeletal Muscle / Bone Target Zones (Both Upper Arms)
        ctx.fillStyle = isLight ? "rgba(251,191,36,0.14)" : "rgba(251,191,36,0.15)";
        ctx.strokeStyle = "rgba(251,191,36,0.35)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(116, 184, 7, 15, 0.18, 0, Math.PI * 2);
        ctx.ellipse(284, 184, 7, 15, -0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Liver (Viewer-Left, clearly visible target of Pancreas)
        ctx.fillStyle = isLight ? "rgba(180,83,9,0.28)" : "rgba(180,83,9,0.36)";
        ctx.strokeStyle = "rgba(253,186,116,0.55)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(146, 214);
        ctx.quadraticCurveTo(168, 196, 192, 210);
        ctx.quadraticCurveTo(170, 228, 146, 214);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Kidneys (Clearly visible directly supporting the Adrenal Caps!)
        ctx.fillStyle = isLight ? "rgba(146,64,14,0.38)" : "rgba(146,64,14,0.48)";
        ctx.strokeStyle = "rgba(253,186,116,0.62)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(162, 266, 11, 16, 0.08, 0, Math.PI * 2);
        ctx.ellipse(238, 266, 11, 16, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Uterus (Female View — Symmetrical Pelvic Landmark between Ovaries!)
        if (ui.sex === "female") {
          ctx.fillStyle = isLight ? "rgba(244,114,182,0.22)" : "rgba(244,114,182,0.26)";
          ctx.strokeStyle = "rgba(244,114,182,0.62)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(190, 312);
          ctx.quadraticCurveTo(200, 304, 210, 312);
          ctx.lineTo(204, 336);
          ctx.lineTo(196, 336);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Fallopian tubes connecting Uterus to both Ovaries
          ctx.beginPath();
          ctx.moveTo(190, 312);
          ctx.quadraticCurveTo(180, 308, 172, 316);
          ctx.moveTo(210, 312);
          ctx.quadraticCurveTo(220, 308, 228, 316);
          ctx.stroke();
        }

        // 3. BRANCHING VASCULAR NETWORK (Aorta + Arm Branches)
        ctx.strokeStyle = "rgba(224,99,125,0.28)";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(200, 82);
        ctx.lineTo(200, 336);
        ctx.moveTo(200, 152);
        ctx.lineTo(116, 184);
        ctx.moveTo(200, 152);
        ctx.lineTo(284, 184);
        ctx.stroke();

        // 4. ALL 9 NCERT FIG. 6.7 ENDOCRINE GLANDS (ZERO OVERLAP!)
        // Pineal Gland (Upper-posterior brain)
        ctx.save();
        if (isG("pineal")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        drawDot(ctx, 208, 57, isG("pineal") ? 6.5 : 4.2, "#818cf8", "#ffffff", 1.1);
        ctx.restore();

        // Hypothalamus
        ctx.save();
        if (isG("hypothalamus")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        drawDot(ctx, 196, 68, isG("hypothalamus") ? 7 : 4.8, "#c084fc", "#ffffff", 1.1);
        ctx.restore();

        // Pituitary Gland
        ctx.save();
        if (isG("pituitary")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        drawDot(ctx, 196, 82, isG("pituitary") ? 7 : 4.8, "#a78bfa", "#ffffff", 1.1);
        ctx.restore();

        // Thyroid Gland (Butterfly)
        ctx.save();
        if (isG("thyroid")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("thyroid") ? gold : "#f59e0b";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(190, 126, 8, 10.5, -0.2, 0, Math.PI * 2);
        ctx.ellipse(210, 126, 8, 10.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Parathyroid Glands (4 distinct corner dots on Thyroid)
        ctx.save();
        if (isG("parathyroid")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        const ptR = isG("parathyroid") ? 3.8 : 2.3;
        [[182, 121], [182, 131], [218, 121], [218, 131]].forEach(([px, py]) => {
          drawDot(ctx, px, py, ptR, isG("parathyroid") ? "#fef08a" : "#34d399", "#064e3b", 0.7);
        });
        ctx.restore();

        // Thymus Gland (Bilobed, upper chest)
        ctx.save();
        if (isG("thymus")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("thymus") ? gold : "#2dd4bf";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(196, 152, 5.5, 8.5, -0.15, 0, Math.PI * 2);
        ctx.ellipse(204, 152, 5.5, 8.5, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Adrenal Glands (Sitting solidly atop both Kidneys)
        ctx.save();
        if (isG("adrenal")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("adrenal") ? gold : "#fb7185";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.2;
        [[162, 246], [238, 246]].forEach(([ax, ay]) => {
          ctx.beginPath();
          ctx.moveTo(ax - 9, ay + 5);
          ctx.quadraticCurveTo(ax, ay - 9, ax + 9, ay + 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();

        // Lobulated Pancreas (Cleanly positioned between Liver & Right Kidney)
        ctx.save();
        if (isG("pancreas")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("pancreas") ? gold : "#56c99b";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.1;
        [[194, 231, 5.5], [204, 229, 5.5], [214, 227, 5], [223, 225, 4]].forEach(([px, py, pr]) => {
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();

        // Gonads: Testes (Male) OR Ovaries (Female)
        if (ui.sex === "male") {
          ctx.save();
          if (isG("testes")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
          ctx.fillStyle = isG("testes") ? gold : "#38bdf8";
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(191, 344, 6.8, 9.5, 0, 0, Math.PI * 2);
          ctx.ellipse(209, 344, 6.8, 9.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          if (isG("ovaries")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
          ctx.fillStyle = isG("ovaries") ? gold : "#f472b6";
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(172, 318, 8, 5.2, 0.25, 0, Math.PI * 2);
          ctx.ellipse(228, 318, 8, 5.2, -0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // 5. SYMMETRICAL HORMONE PATHWAYS & PULSING TARGET-ORGAN RINGS!
        if (g && ROUTES[g]) {
          const rObj = ROUTES[g];
          ctx.save();
          ctx.strokeStyle = "rgba(251,191,36,0.62)";
          ctx.lineWidth = 2.2;
          ctx.setLineDash([4, 4]);
          rObj.paths.forEach((pts) => {
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
            ctx.stroke();

            for (let i = 0; i < 3; i++) {
              const t = (elapsed * 0.55 + i / 3) % 1;
              const [hx, hy] = samplePolyline(pts, t);
              drawDot(ctx, hx, hy, 3.4, gold, "#ffffff", 0.8);
            }
          });
          ctx.setLineDash([]);

          // Pulsing Destination Target Rings on every target organ!
          const ringR = 8 + Math.sin(elapsed * 6) * 3.5;
          rObj.targets.forEach(([tx, ty]) => {
            ctx.beginPath();
            ctx.arc(tx, ty, ringR, 0, Math.PI * 2);
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 1.8;
            ctx.stroke();
            drawDot(ctx, tx, ty, 3, gold, "#ffffff", 0.8);
          });
          ctx.restore();
        }

        // Bottom Live Info HUD
        const hudTxt = g && cv.mapGlands[g] ? cv.mapGlands[g].info : cv.mapHudDefault;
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
        ctx.fillText(`🧬 ${hudTxt}`, 200, 411);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: DETAILED ANATOMICAL GLANDS + PANCREAS ISLETS ZOOM
  // =========================================================
  function startGlandCanvas() {
    const canvas = document.getElementById("gland-canvas");
    const box = document.getElementById("gland-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 480;
    const LOG_H = 420;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(260, r.width || LOG_W);
      height = Math.max(240, r.height || LOG_H);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    let lastTime = performance.now();
    let elapsed = 0;

    function drawBloodStreamBar(ctx, y, t, col, label, isLight) {
      ctx.fillStyle = isLight ? "rgba(224,99,125,0.16)" : "rgba(224,99,125,0.22)";
      ctx.strokeStyle = "#e0637d";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(24, y - 16, 432, 32, 16);
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        const x = 40 + ((t * 95 + i * 52) % 400);
        drawDot(ctx, x, y + Math.sin(t * 4 + i) * 5, 4.2, col, "#ffffff", 0.8);
      }
      drawPillTag(ctx, 240, y + 32, label, col, isLight, 7.8);
    }

    function frame(now) {
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.glandPaused) {
          elapsed += dt * (ui.glandSlow ? 0.45 : 1.0);
        }

        const isLight = BL.getState().theme === "light";
        const cv = getED().canvas;
        const gl = cv.glandLabels;
        const g = ui.gland;
        const gold = "#fbbf24";
        const mint = "#56c99b";
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const rose = isLight ? "#c24b65" : "#e0637d";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const titleCol =
          g === "pituitary" ? "#a78bfa" : g === "thyroid" ? "#f59e0b" : g === "adrenal" ? "#fb7185" :
          g === "pancreas" ? mint : g === "testes" ? blue : "#f472b6";
        drawPillTag(ctx, 194, 22, cv.glandTitles[g], titleCol, isLight, 7.6);

        if (g === "pancreas") {
          ctx.strokeStyle = isLight ? "rgba(217,119,6,0.45)" : "rgba(251,191,36,0.32)";
          ctx.lineWidth = 22;
          ctx.beginPath();
          ctx.arc(100, 146, 44, Math.PI * 0.55, Math.PI * 1.45);
          ctx.stroke();

          drawLobulatedPancreas(ctx, 84, 134, 1.0);

          const zx = 368;
          const zy = 136;
          const zr = 58;
          ctx.strokeStyle = "rgba(251,191,36,0.55)";
          ctx.lineWidth = 1.4;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(212, 134);
          ctx.lineTo(zx - 32, zy - 44);
          ctx.moveTo(212, 148);
          ctx.lineTo(zx - 32, zy + 44);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = isLight ? "rgba(255,255,255,0.96)" : "rgba(10,22,40,0.96)";
          ctx.strokeStyle = gold;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(zx, zy, zr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          const isIns = ui.panHormone === "insulin";
          const glowPulse = 10 + Math.sin(elapsed * 8) * 4;

          ctx.save();
          if (isIns) { ctx.shadowColor = mint; ctx.shadowBlur = glowPulse; }
          [[zx - 18, zy - 12], [zx - 2, zy - 22], [zx + 14, zy - 8], [zx - 10, zy + 10]].forEach(([bx, by]) => {
            drawDot(ctx, bx, by, 10, isIns ? mint : "rgba(86,201,155,0.45)", "#ffffff", 1.1);
          });
          ctx.restore();

          ctx.save();
          if (!isIns) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
          [[zx + 22, zy + 12], [zx + 6, zy + 24], [zx - 24, zy + 22]].forEach(([ax, ay]) => {
            drawDot(ctx, ax, ay, 9, !isIns ? blue : "rgba(56,189,248,0.45)", "#ffffff", 1.1);
          });
          ctx.restore();

          drawPillTag(ctx, zx, zy - 68, gl.isletZoom, gold, isLight, 7.2);
          drawPillTag(ctx, zx, zy + 70, isIns ? gl.betaCell : gl.alphaCell, isIns ? mint : blue, isLight, 7.2);

          const pCol = isIns ? mint : blue;
          drawArrow(ctx, 214, 178, 214, 286, pCol, 5.5);
          for (let i = 0; i < 4; i++) {
            const pt = (elapsed * 0.75 + i / 4) % 1;
            drawDot(ctx, 214, 180 + pt * 116, 4.2, pCol, "#ffffff", 0.8);
          }

          ctx.fillStyle = "rgba(180,83,9,0.75)";
          ctx.strokeStyle = "#fdba74";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(356, 260);
          ctx.quadraticCurveTo(396, 232, 444, 254);
          ctx.quadraticCurveTo(404, 282, 356, 260);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          drawPillTag(ctx, 400, 234, gl.liverTarget, "#fdba74", isLight, 7.3);
          drawArrow(ctx, 350, 294, 386, 272, pCol, 5);

          drawCallout(ctx, 64, 150, 74, 82, gl.duodenum, gold, isLight, 7.3);
          drawCallout(ctx, 146, 124, 182, 74, gl.panHead, "#f59e0b", isLight, 7.3);
          drawBloodStreamBar(ctx, 316, elapsed, pCol, isIns ? gl.insulinPath : gl.glucagonPath, isLight);
        } else if (g === "pituitary") {
          const hGrad = ctx.createLinearGradient(120, 56, 360, 128);
          hGrad.addColorStop(0, "rgba(192,132,252,0.58)");
          hGrad.addColorStop(1, "rgba(124,58,237,0.34)");
          ctx.fillStyle = hGrad;
          ctx.strokeStyle = "#c084fc";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(116, 114);
          ctx.bezierCurveTo(138, 56, 342, 56, 364, 114);
          ctx.quadraticCurveTo(240, 140, 116, 114);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = "#a78bfa";
          ctx.lineWidth = 11;
          ctx.beginPath();
          ctx.moveTo(240, 122);
          ctx.lineTo(240, 180);
          ctx.stroke();

          const antGrad = ctx.createRadialGradient(216, 206, 6, 220, 206, 36);
          antGrad.addColorStop(0, "#ede9fe");
          antGrad.addColorStop(1, "#7c3aed");
          ctx.fillStyle = antGrad;
          ctx.strokeStyle = "#ddd6fe";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(220, 208, 28, 32, -0.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#a78bfa";
          ctx.beginPath();
          ctx.ellipse(260, 208, 20, 26, 0.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          drawArrow(ctx, 224, 244, 224, 286, gold, 5.2);
          for (let i = 0; i < 4; i++) {
            const pt = (elapsed * 0.7 + i / 4) % 1;
            drawDot(ctx, 224, 238 + pt * 72, 3.8, gold, "#ffffff", 0.7);
          }

          drawCallout(ctx, 186, 86, 98, 72, gl.hypothalamus, "#c084fc", isLight, 7.5);
          drawCallout(ctx, 212, 208, 102, 208, gl.antLobe, "#c084fc", isLight, 7.5);
          drawCallout(ctx, 266, 208, 374, 208, gl.postLobe, "#a78bfa", isLight, 7.5);
          drawBloodStreamBar(ctx, 316, elapsed, gold, gl.gh, isLight);
        } else if (g === "thyroid") {
          ctx.fillStyle = isLight ? "rgba(148,163,184,0.34)" : "rgba(148,163,184,0.24)";
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(204, 58, 72, 36, 10);
          ctx.roundRect(214, 94, 52, 182, 10);
          ctx.fill();
          ctx.stroke();
          for (let ry = 108; ry <= 262; ry += 16) {
            ctx.beginPath();
            ctx.moveTo(216, ry);
            ctx.lineTo(264, ry);
            ctx.stroke();
          }

          const tGrad = ctx.createRadialGradient(240, 174, 14, 240, 174, 80);
          tGrad.addColorStop(0, "#fcd34d");
          tGrad.addColorStop(1, "#d97706");
          ctx.fillStyle = tGrad;
          ctx.strokeStyle = "#fef08a";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(222, 162);
          ctx.bezierCurveTo(190, 104, 152, 138, 164, 198);
          ctx.bezierCurveTo(172, 238, 208, 236, 222, 198);
          ctx.lineTo(258, 198);
          ctx.bezierCurveTo(272, 236, 308, 238, 316, 198);
          ctx.bezierCurveTo(328, 138, 290, 104, 258, 162);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          [[186, 162], [194, 192], [294, 162], [286, 192]].forEach(([fx, fy]) => {
            drawDot(ctx, fx, fy, 6, "rgba(255,255,255,0.28)", "#fef08a", 0.9);
          });

          drawArrow(ctx, 240, 210, 240, 286, "#f59e0b", 5.2);
          for (let i = 0; i < 4; i++) {
            const pt = (elapsed * 0.7 + i / 4) % 1;
            drawDot(ctx, 240, 206 + pt * 102, 3.8, "#fde047", "#b45309", 0.8);
          }

          drawCallout(ctx, 240, 74, 366, 74, gl.larynx, "#94a3b8", isLight, 7.5);
          drawCallout(ctx, 174, 176, 88, 158, gl.thyroidLobe, "#f59e0b", isLight, 7.5);
          drawBloodStreamBar(ctx, 316, elapsed, "#f59e0b", gl.iodine, isLight);
        } else if (g === "adrenal") {
          ctx.strokeStyle = rose;
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(234, 196);
          ctx.lineTo(318, 196);
          ctx.stroke();
          ctx.strokeStyle = blue;
          ctx.beginPath();
          ctx.moveTo(234, 212);
          ctx.lineTo(318, 212);
          ctx.stroke();

          const kGrad = ctx.createRadialGradient(220, 196, 14, 226, 196, 74);
          kGrad.addColorStop(0, "#b45309");
          kGrad.addColorStop(1, "#78350f");
          ctx.fillStyle = kGrad;
          ctx.strokeStyle = "#fdba74";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(212, 134);
          ctx.bezierCurveTo(144, 126, 144, 266, 214, 258);
          ctx.bezierCurveTo(254, 252, 242, 216, 226, 196);
          ctx.bezierCurveTo(242, 176, 254, 140, 212, 134);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#fb7185";
          ctx.strokeStyle = "#ffe4e6";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(160, 132);
          ctx.quadraticCurveTo(198, 72, 236, 128);
          ctx.quadraticCurveTo(198, 140, 160, 132);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#be123c";
          ctx.beginPath();
          ctx.moveTo(178, 128);
          ctx.quadraticCurveTo(198, 96, 218, 126);
          ctx.closePath();
          ctx.fill();

          drawArrow(ctx, 240, 128, 304, 286, "#fb7185", 5.2);
          for (let i = 0; i < 4; i++) {
            const pt = (elapsed * 0.8 + i / 4) % 1;
            drawDot(ctx, 236 + pt * 72, 124 + pt * 184, 3.8, "#fb7185", "#ffffff", 0.8);
          }

          drawCallout(ctx, 198, 102, 356, 86, gl.cortexMedulla, "#fb7185", isLight, 7.5);
          drawCallout(ctx, 168, 202, 86, 202, gl.kidney, "#fdba74", isLight, 7.5);
          drawBloodStreamBar(ctx, 316, elapsed, "#fb7185", gl.adrenaline, isLight);
        } else if (g === "testes") {
          const tGrad = ctx.createRadialGradient(232, 164, 10, 240, 172, 58);
          tGrad.addColorStop(0, "#7dd3fc");
          tGrad.addColorStop(1, "#0284c7");
          ctx.fillStyle = tGrad;
          ctx.strokeStyle = "#bae6fd";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(240, 174, 44, 56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = "rgba(255,255,255,0.38)";
          ctx.lineWidth = 1.6;
          for (let a = -0.8; a <= 0.8; a += 0.4) {
            ctx.beginPath();
            ctx.moveTo(240, 174);
            ctx.lineTo(240 - Math.cos(a) * 38, 174 + Math.sin(a) * 48);
            ctx.stroke();
          }

          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 11;
          ctx.beginPath();
          ctx.arc(240, 174, 54, -1.35, 1.05);
          ctx.stroke();

          drawArrow(ctx, 240, 236, 240, 286, blue, 5.2);
          for (let i = 0; i < 4; i++) {
            const pt = (elapsed * 0.7 + i / 4) % 1;
            drawDot(ctx, 240, 232 + pt * 76, 3.8, blue, "#ffffff", 0.8);
          }

          drawCallout(ctx, 206, 162, 102, 142, gl.testisBody, blue, isLight, 7.5);
          drawCallout(ctx, 292, 162, 384, 142, gl.epididymis, "#7dd3fc", isLight, 7.5);
          drawBloodStreamBar(ctx, 316, elapsed, blue, gl.testosterone, isLight);
        } else {
          const oGrad = ctx.createRadialGradient(232, 166, 10, 240, 172, 66);
          oGrad.addColorStop(0, "#fbcfe8");
          oGrad.addColorStop(1, "#db2777");
          ctx.fillStyle = oGrad;
          ctx.strokeStyle = "#f9a8d4";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(240, 174, 66, 40, -0.08, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          [[198, 176, 8], [228, 162, 11], [262, 172, 15], [286, 184, 9]].forEach(([fx, fy, fr]) => {
            drawDot(ctx, fx, fy, fr, "rgba(255,255,255,0.34)", "#fdf2f8", 1.2);
          });

          drawArrow(ctx, 240, 220, 240, 286, "#f472b6", 5.2);
          for (let i = 0; i < 4; i++) {
            const pt = (elapsed * 0.7 + i / 4) % 1;
            drawDot(ctx, 240, 216 + pt * 92, 3.8, "#f472b6", "#ffffff", 0.8);
          }

          drawCallout(ctx, 228, 162, 112, 114, gl.ovaryBody, "#f472b6", isLight, 7.5);
          drawBloodStreamBar(ctx, 316, elapsed, "#f472b6", gl.oestrogen, isLight);
        }

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: LIVE FEEDBACK MECHANISM (BLOODSTREAM + PANCREAS + LIVER/CELLS)
  // =========================================================
  function startFeedbackCanvas() {
    const canvas = document.getElementById("fb-canvas");
    const box = document.getElementById("fb-canvas-box");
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
        if (!ui.fbPaused) {
          elapsed += dt;
          if (ui.fbAuto) {
            const nextMode = Math.floor(elapsed / 4.8) % 2 === 0 ? "high" : "low";
            if (nextMode !== ui.fbMode) {
              ui.fbMode = nextMode;
              const ed = getED();
              const fbPill = document.getElementById("fb-status-pill");
              if (fbPill) fbPill.textContent = ui.fbMode === "high" ? ed.mechSec.fbHighPill : ed.mechSec.fbLowPill;
            }
          }
        }

        const isLight = BL.getState().theme === "light";
        const cv = getED().canvas;
        const fl = cv.fbLabels;
        const isHigh = ui.fbMode === "high";
        const orange = "#f97316";
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const mint = "#56c99b";
        const rose = isLight ? "#c24b65" : "#e0637d";
        const gold = "#fbbf24";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(ctx, 186, 22, cv.fbTitle, isHigh ? orange : blue, isLight, 7.8);

        ctx.fillStyle = isLight ? "rgba(224,99,125,0.14)" : "rgba(224,99,125,0.20)";
        ctx.strokeStyle = rose;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(24, 52, 432, 64, 18);
        ctx.fill();
        ctx.stroke();

        const gCount = isHigh ? 12 : 4;
        for (let i = 0; i < gCount; i++) {
          const gx = 40 + ((elapsed * 68 + i * (396 / gCount)) % 396);
          const gy = 84 + Math.sin(elapsed * 3 + i * 1.4) * 16;
          drawDot(ctx, gx, gy, 4.4, isHigh ? orange : gold, "#ffffff", 0.8);
        }
        drawPillTag(ctx, 240, 52, isHigh ? fl.highMeter : fl.lowMeter, isHigh ? orange : blue, isLight, 7.6);

        drawLobulatedPancreas(ctx, 48, 224, 0.72);
        drawPillTag(ctx, 118, 266, fl.pancreas, "#f59e0b", isLight, 7.6);

        ctx.fillStyle = "rgba(180,83,9,0.72)";
        ctx.strokeStyle = "#fdba74";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(302, 228);
        ctx.quadraticCurveTo(364, 182, 442, 212);
        ctx.quadraticCurveTo(384, 258, 302, 228);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawPillTag(ctx, 372, 266, fl.liverCells, "#fdba74", isLight, 7.6);

        drawArrow(ctx, 108, 122, 108, 192, isHigh ? orange : blue, 5.2);
        const hCol = isHigh ? mint : blue;
        drawArrow(ctx, 168, 198, 294, 198, hCol, 5.5);
        drawPillTag(ctx, 230, 182, isHigh ? fl.insulinTag : fl.glucagonTag, hCol, isLight, 7.5);
        for (let i = 0; i < 4; i++) {
          const t = (elapsed * 0.65 + i / 4) % 1;
          drawDot(ctx, 172 + t * 116, 198, 3.8, hCol, "#ffffff", 0.8);
        }

        if (isHigh) {
          drawArrow(ctx, 372, 122, 372, 184, mint, 5.5);
          for (let i = 0; i < 3; i++) {
            const t = (elapsed * 0.7 + i / 3) % 1;
            drawDot(ctx, 372, 124 + t * 62, 4.2, orange, "#ffffff", 0.8);
          }
        } else {
          drawArrow(ctx, 372, 184, 372, 122, blue, 5.5);
          for (let i = 0; i < 3; i++) {
            const t = (elapsed * 0.7 + i / 3) % 1;
            drawDot(ctx, 372, 186 - t * 62, 4.2, gold, "#ffffff", 0.8);
          }
        }

        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = isHigh ? mint : blue;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(12, 308, 456, 58, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 9px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🔄 ${isHigh ? fl.highAction : fl.lowAction}`, 240, 341);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 4: ANATOMICAL ADRENALINE ORGAN RESPONSE
  // =========================================================
  function startAdrenalineCanvas() {
    const canvas = document.getElementById("adr-canvas");
    const box = document.getElementById("adr-canvas-box");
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
        if (!ui.adrPaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const cv = getED().canvas;
        const al = cv.adrLabels;
        const isAlert = ui.adrMode === "alert";
        const rose = isLight ? "#c24b65" : "#fb7185";
        const mint = "#56c99b";
        const gold = "#fbbf24";
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        drawPillTag(ctx, 186, 22, isAlert ? al.alertBanner : al.calmBanner, isAlert ? rose : mint, isLight, 7.8);

        const drawOrganBox = (x, y, col, title, subTxt) => {
          ctx.fillStyle = isLight ? "rgba(15,23,42,0.04)" : "rgba(104,184,230,0.07)";
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(x, y, 206, 114, 14);
          ctx.fill();
          ctx.stroke();

          ctx.font = "800 9.5px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = textCol;
          ctx.textAlign = "left";
          ctx.fillText(title, x + 12, y + 20);
          ctx.font = "700 8.5px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = col;
          ctx.fillText(subTxt, x + 12, y + 102);
        };

        const hCol = isAlert ? rose : mint;
        drawOrganBox(24, 52, hCol, al.heart, isAlert ? al.heartAlert : al.heartCalm);
        const hScale = 1 + Math.sin(elapsed * (isAlert ? 14 : 5)) * (isAlert ? 0.12 : 0.04);
        ctx.save();
        ctx.translate(148, 108);
        ctx.scale(hScale, hScale);
        ctx.fillStyle = hCol;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.bezierCurveTo(-22, -26, -28, 6, 0, 24);
        ctx.bezierCurveTo(28, 6, 22, -26, 0, -14);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        const lCol = isAlert ? blue : mint;
        drawOrganBox(250, 52, lCol, al.lungs, isAlert ? al.lungAlert : al.lungCalm);
        const lScale = 1 + Math.sin(elapsed * (isAlert ? 7.5 : 2.5)) * (isAlert ? 0.14 : 0.05);
        ctx.save();
        ctx.translate(376, 108);
        ctx.scale(lScale, lScale);
        ctx.fillStyle = isAlert ? "rgba(56,189,248,0.55)" : "rgba(86,201,155,0.45)";
        ctx.strokeStyle = lCol;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(-14, 0, 12, 22, 0.15, 0, Math.PI * 2);
        ctx.ellipse(14, 0, 12, 22, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        const mCol = isAlert ? gold : mint;
        drawOrganBox(24, 180, mCol, al.muscles, isAlert ? al.musAlert : al.musCalm);
        ctx.fillStyle = isAlert ? "rgba(224,99,125,0.65)" : "rgba(224,99,125,0.35)";
        ctx.strokeStyle = rose;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(134, 232, 46, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const mCount = isAlert ? 6 : 2;
        for (let i = 0; i < mCount; i++) {
          const mx = 96 + ((elapsed * (isAlert ? 130 : 45) + i * (76 / mCount)) % 76);
          drawDot(ctx, mx, 232, 3.6, gold, "#ffffff", 0.7);
        }

        const dCol = isAlert ? "#94a3b8" : mint;
        drawOrganBox(250, 180, dCol, al.digest, isAlert ? al.digAlert : al.digCalm);
        ctx.fillStyle = isAlert ? "rgba(148,163,184,0.22)" : "rgba(86,201,155,0.28)";
        ctx.strokeStyle = dCol;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(366, 232, 20, -0.4, Math.PI * 1.2);
        ctx.stroke();
        ctx.strokeStyle = rose;
        ctx.lineWidth = isAlert ? 2.2 : 6.5;
        ctx.beginPath();
        ctx.moveTo(312, 232);
        ctx.lineTo(352, 232);
        ctx.stroke();

        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = isAlert ? rose : mint;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(12, 314, 456, 54, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.8px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(isAlert ? `⚡ ${al.alertHud}` : `🌿 ${al.calmHud}`, 240, 345);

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
          syncEndUI();
        });
      }
    };
    bindPause("btn-map-pause", "mapPaused");
    bindPause("btn-gland-pause", "glandPaused");
    bindPause("btn-fb-pause", "fbPaused");
    bindPause("btn-adr-pause", "adrPaused");

    const spdBtn = document.getElementById("btn-gland-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.glandSlow = !ui.glandSlow;
        syncEndUI();
      });
    }

    document.querySelectorAll("[data-sex]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.sex = b.getAttribute("data-sex") || "male";
        if (ui.sex === "male" && ui.mapGlow === "ovaries") ui.mapGlow = "testes";
        if (ui.sex === "female" && ui.mapGlow === "testes") ui.mapGlow = "ovaries";
        renderMapSection();
      });
    });

    document.querySelectorAll("[data-gland]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.gland = b.getAttribute("data-gland") || "pancreas";
        renderGlandSection();
      });
    });

    document.querySelectorAll("[data-panh]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.panHormone = b.getAttribute("data-panh") || "insulin";
        renderGlandSection();
      });
    });

    document.querySelectorAll("[data-fb]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.fbAuto = false;
        ui.fbMode = b.getAttribute("data-fb") || "high";
        renderMechSection();
      });
    });

    const fbAutoBtn = document.getElementById("btn-fb-auto");
    if (fbAutoBtn) {
      fbAutoBtn.addEventListener("click", () => {
        ui.fbAuto = !ui.fbAuto;
        renderMechSection();
      });
    }

    document.querySelectorAll("[data-adr]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.adrMode = b.getAttribute("data-adr") || "alert";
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
    bindFullscreen("btn-map-fs", "map-canvas-box");
    bindFullscreen("btn-gland-fs", "gland-canvas-box");
    bindFullscreen("btn-fb-fs", "fb-canvas-box");
    bindFullscreen("btn-adr-fs", "adr-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncEndUI();
    BL.subscribe(syncEndUI);

    startMapCanvas();
    startGlandCanvas();
    startFeedbackCanvas();
    startAdrenalineCanvas();
  });
})();
