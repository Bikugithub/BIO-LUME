(function () {
  const BL = window.BioLume;
  if (!BL) return;

  // =========================================================
  // COMPLETE TRILINGUAL NCERT SKELETAL SYSTEM DICTIONARY
  // (Class 9–10 Academic Standard • English, Hindi & Bengali)
  // =========================================================
  const SK_DICT = {
    en: {
      chapterBadge: "Chapter 06 • NCERT Complete",
      title: "Human Skeletal System — Guided NCERT Chapter",
      subtitle:
        "206-Bone Axial & Appendicular Framework, 4 Mechanical Synovial Joints with Manual Angle Control, Living Bone Anatomy, 4-Stage Fracture Repair & NCERT Connective Tissue Lab",
      jump: {
        guide: "1. Core Concepts",
        skeleton: "2. 206-Bone Atlas",
        joints: "3. 4 Synovial Joints",
        bone: "4. Bone & Repair",
        tissue: "5. Tissue Lab",
        vault: "6. Tables, Q&A & Assessment",
      },
      toggles: {
        pause: "Pause",
        play: "Resume",
        slowOn: "1× Normal",
        slowOff: "0.5× Slow",
        fsEnter: "Smartboard",
        fsExit: "Exit Full",
        auto: "Auto",
        manual: "Manual",
      },
      panelTitles: {
        skel: "Tap Region to Glow",
        bone: "Tap Layer to Glow",
      },
      guide: {
        eyebrow: "PART 1 • CORE CONCEPTS (NCERT CLASS 9–10)",
        heading: "Framework, Support & Skeletal Connective Tissues",
        intro:
          "The human skeletal system is a living internal framework of 206 bones, flexible cartilage, and tough ligaments. In NCERT Class 9 (Chapter 6: Tissues), bone and cartilage are specialized connective tissues that support the body, protect vital organs, and anchor skeletal muscles for movement.",
        cards: [
          {
            tag: "CONCEPT 1 • BONE MATRIX",
            title: "Hard, Non-Flexible Connective Tissue",
            body: "Bone cells (osteocytes) are embedded in a hard, non-flexible matrix rich in Calcium and Phosphorus compounds. It forms the rigid framework that supports the body and anchors muscles.",
          },
          {
            tag: "CONCEPT 2 • CARTILAGE",
            title: "Flexible Cushion & Smooth Joint Surfaces",
            body: "Cartilage has widely spaced cells (chondrocytes) in a solid yet flexible matrix of proteins and sugars. It smoothens bone surfaces at joints and is also found in the nose, ear pinna, and trachea.",
          },
          {
            tag: "CONCEPT 3 • LIGAMENT & TENDON",
            title: "Connecting Bones & Anchoring Muscles",
            body: "Ligaments connect Bone to Bone—they are very elastic and strong with little matrix. Tendons connect Muscle to Bone—they are fibrous, very strong, and have limited flexibility.",
          },
          {
            tag: "CONCEPT 4 • LIVING MARROW",
            title: "Blood Cell Factory Inside Bones",
            body: "Bones are living organs supplied with blood vessels and nerves. Red bone marrow inside spongy bone continuously manufactures Red Blood Cells, White Blood Cells, and Platelets.",
          },
        ],
      },
      skelSec: {
        eyebrow: "PART 2 • 206-BONE SKELETAL FRAMEWORK",
        heading: "Axial (80) & Appendicular (126) Skeleton — Select & Glow Atlas",
        subtitle:
          "Select any bone region on the left panel or filter by Axial vs. Appendicular skeleton to highlight its exact structure and protective role",
        filterTitle: "Skeleton Division Filter",
        filters: {
          all: { btn: "All (206)", pill: "Complete Skeleton • 206 Bones" },
          axial: { btn: "Axial (80)", pill: "Axial Skeleton • 80 Central Bones" },
          appendicular: { btn: "Appendicular (126)", pill: "Appendicular Skeleton • 126 Limb & Girdle Bones" },
        },
        stats: { total: "Total Bones", axial: "Axial Axis", app: "Limbs & Girdles" },
        readerHeading: "NCERT 206-Bone Structural Guide",
        regions: {
          skull: {
            name: "Skull (22)",
            div: "axial",
            hud: "Skull (22 bones): Cranium (8) protects the brain; Facial bones (14) form the face & jaw",
          },
          spine: {
            name: "Vertebral Column (26)",
            div: "axial",
            hud: "Vertebral Column (26 vertebrae): S-shaped central axis protecting the delicate spinal cord",
          },
          ribs: {
            name: "Rib Cage & Sternum (25)",
            div: "axial",
            hud: "Rib Cage (12 pairs = 24 ribs) + Sternum (1): Shields the heart & lungs and aids breathing",
          },
          pelvis: {
            name: "Pelvic Girdle (2)",
            div: "appendicular",
            hud: "Pelvic Girdle (Hip bones): Transfers upper body weight to the lower limbs & protects pelvic organs",
          },
          arms: {
            name: "Upper Limbs & Shoulders (64)",
            div: "appendicular",
            hud: "Pectoral Girdle (4) + Arms (60): Humerus, Radius, Ulna & Hand bones built for wide mobility",
          },
          legs: {
            name: "Lower Limbs (60)",
            div: "appendicular",
            hud: "Lower Limbs (60 bones): Femur (longest bone), Patella, Tibia, Fibula & Foot bones for locomotion",
          },
        },
        hudDefault: "Tap any region on the left to glow it on the 206-bone skeleton",
        notes: [
          {
            title: "1. Axial Skeleton (80 Bones) — Protection & Axis",
            html: `<p>Forms the central vertical axis: <strong>Skull (22)</strong> + Ear ossicles (6) + Hyoid (1) + <strong>Vertebral Column (26)</strong> + <strong>Rib Cage (24)</strong> + <strong>Sternum (1)</strong> = <strong>80 bones</strong>. It protects the brain, spinal cord, heart, and lungs.</p>`,
          },
          {
            title: "2. Appendicular Skeleton (126 Bones) — Movement",
            html: `<p>Includes the <strong>Pectoral (Shoulder) Girdle (4)</strong>, <strong>Upper Limbs (60)</strong>, <strong>Pelvic (Hip) Girdle (2)</strong>, and <strong>Lower Limbs (60)</strong> = <strong>126 bones</strong>. Designed for grasping, walking, and running.</p>`,
          },
          {
            title: "3. Longest & Smallest Bones",
            html: `<p>The <strong>Femur</strong> (thigh bone) is the longest and strongest bone in the human body, while the <strong>Stapes</strong> (inside the middle ear) is the smallest bone.</p>`,
          },
        ],
      },
      jointSec: {
        eyebrow: "PART 3 • MECHANICAL SYNOVIAL JOINTS",
        heading: "Four Synovial Joints — Live Range-of-Motion & Cartilage Mechanics",
        subtitle:
          "Inspect sculpted bones, articular cartilage, synovial fluid, and elastic ligaments — auto-animate or drag the Manual Angle Slider yourself",
        selTitle: "Select Synovial Joint",
        angleTitle: "Interactive Motion Control",
        autoPill: "Auto Motion",
        manualPill: "Manual Angle",
        items: {
          ball: {
            btn: "Ball & Socket",
            pill: "Ball & Socket • 360° Multi-Axial",
            hud: "Ball & Socket: Rounded head rotates in cupped socket across all planes (Shoulder & Hip)",
            card1: {
              tag: "MECHANICS • 360° MULTI-AXIAL",
              title: "Ball & Socket Joint (Shoulder & Hip)",
              summary:
                "The spherical, ball-like head of one bone (such as the Humerus or Femur) fits into the cup-shaped cavity (socket) of another bone. This allows the widest range of movement in all directions—rotation, circumduction, flexion, and abduction.",
              fact: "Articular cartilage and synovial fluid inside the capsule eliminate bone-on-bone friction.",
            },
            card2: {
              tag: "EXAMPLES & STABILITY",
              title: "Shoulder (Mobility) vs. Hip (Weight-Bearing)",
              summary:
                "• Shoulder Joint: Shallow socket gives maximum freedom to swing the arm 360°.\n• Hip Joint: Deep socket reinforced by strong ligaments supports full body weight while walking and jumping.",
              fact: "Strong elastic ligaments wrap around the capsule to prevent dislocation.",
            },
          },
          hinge: {
            btn: "Hinge Joint",
            pill: "Hinge Joint • 0°–135° Single-Plane",
            hud: "Hinge Joint: Interlocking bone ends bend strictly in one plane like a door hinge (Elbow & Knee)",
            card1: {
              tag: "MECHANICS • SINGLE-PLANE FLEXION",
              title: "Hinge Joint (Elbow & Knee)",
              summary:
                "Works exactly like the hinge of a door, allowing back-and-forth movement (flexion and extension) strictly in ONE plane from 0° to ~135°. The interlocking shape of the bone ends prevents sideways bending.",
              fact: "Antagonistic muscle pairs (like Biceps & Triceps) pull tendons to bend and straighten hinge joints.",
            },
            card2: {
              tag: "EXAMPLES IN THE BODY",
              title: "Elbow, Knee & Finger Phalanges",
              summary:
                "Found at the Elbow (Humerus + Ulna), Knee (Femur + Tibia, protected by the Patella kneecap), and the joints between finger and toe bones.",
              fact: "Smooth articular cartilage absorbs shock every time you run or lift objects.",
            },
          },
          pivot: {
            btn: "Pivot Joint",
            pill: "Pivot Joint • ±70° Rotational",
            hud: "Pivot Joint: Ring-shaped Atlas rotates smoothly around the central peg (Dens) of Axis (Neck)",
            card1: {
              tag: "MECHANICS • AXIAL ROTATION",
              title: "Pivot Joint (Neck — Atlas & Axis)",
              summary:
                "A rounded cylindrical peg of one bone (the Dens of the Axis vertebra) fits into a ring formed by another bone (the Atlas vertebra) and a tough transverse ligament. This allows smooth side-to-side rotation.",
              fact: "This joint lets you shake your head 'No' smoothly by ±70° to the left and right.",
            },
            card2: {
              tag: "EXAMPLES & PROTECTION",
              title: "Neck & Forearm Rotation",
              summary:
                "• Neck (Atlas–Axis): Rotates the head safely without twisting the spinal cord.\n• Forearm (Radius–Ulna): Lets you turn your palm face-up and face-down.",
              fact: "The transverse ligament holds the peg tightly against the ring to protect the spinal cord.",
            },
          },
          gliding: {
            btn: "Gliding Joint",
            pill: "Gliding Joint • Multi-Surface Slide",
            hud: "Gliding Joint: Flat bone surfaces slide smoothly past each other on synovial cushions (Wrist & Ankle)",
            card1: {
              tag: "MECHANICS • FLAT-SURFACE SLIDE",
              title: "Gliding Joint (Wrist Carpals & Ankle Tarsals)",
              summary:
                "Nearly flat or slightly curved surfaces of adjacent short bones glide smoothly over one another in multiple directions. Thin layers of articular cartilage and synovial fluid keep every slide effortless.",
              fact: "Small sliding movements across 8 wrist carpals combine to give your wrist remarkable flexibility.",
            },
            card2: {
              tag: "EXAMPLES & FUNCTION",
              title: "Shock Absorption & Fine Flexibility",
              summary:
                "Found between the carpal bones of the wrist, tarsal bones of the ankle, and adjacent vertebrae. Ligaments limit the slide so the bones never slip out of alignment.",
              fact: "Gliding joints let your ankle adapt smoothly to uneven ground while walking.",
            },
          },
        },
        canvasLabels: {
          cartilage: "Articular Cartilage",
          synovial: "Synovial Fluid",
          ligament: "Ligament",
          socket: "Cupped Socket",
          ballHead: "Ball Head",
          atlas: "Atlas Ring",
          dens: "Axis Peg (Dens)",
          carpals: "Carpal Bones",
        },
      },
      boneSec: {
        eyebrow: "PART 4 • LIVING BONE & FRACTURE HEALING",
        heading: "Internal Structure of a Living Bone & 4-Stage Fracture Repair",
        subtitle:
          "Explore all 5 living layers of a long bone with Select-and-Glow, then watch how bone heals itself through 4 distinct biological stages",
        anatTitle: "A • LIVING BONE CROSS-SECTION (5 LAYERS)",
        healTitle: "B • 4-STAGE BONE FRACTURE REPAIR MECHANISM",
        healCtrlTitle: "Healing Stage Control",
        layers: {
          cartilage: { name: "Articular Cartilage", hud: "Articular Cartilage: Smooth, glossy cap at bone ends that prevents friction in joints" },
          spongy: { name: "Spongy Bone", hud: "Spongy (Cancellous) Bone: Lightweight honeycomb lattice that absorbs mechanical shock" },
          compact: { name: "Compact Bone", hud: "Compact Bone: Dense, hard outer shaft rich in Calcium & Phosphorus for maximum strength" },
          redMarrow: { name: "Red Bone Marrow", hud: "Red Bone Marrow: Living blood-cell factory producing RBCs, WBCs, and Platelets" },
          yellowMarrow: { name: "Yellow Bone Marrow", hud: "Yellow Bone Marrow: Central cavity storing fat as an energy reserve" },
        },
        boneHudDefault: "Select any bone layer on the left to glow its exact anatomical region",
        boneCard1: {
          tag: "LIVING ORGAN • COMPACT & SPONGY",
          title: "Strength Without Excess Weight",
          summary:
            "A long bone (like the Femur) combines a dense outer Compact Bone shaft for bending strength with a lightweight honeycomb Spongy Bone at the ends to absorb impact without making the skeleton heavy.",
          fact: "Living bone cells (osteocytes) constantly remodel bone in response to exercise and load.",
        },
        boneCard2: {
          tag: "HEMATOPOIESIS • MARROW",
          title: "Red Marrow vs. Yellow Marrow",
          summary:
            "• Red Bone Marrow (in spongy ends): Produces millions of new Red Blood Cells, White Blood Cells, and Platelets every second.\n• Yellow Bone Marrow (in central shaft): Stores fat tissue as a backup energy reserve.",
          fact: "Blood vessels run through tiny canals inside bone to nourish living osteocytes.",
        },
        healStages: [
          { btn: "Stage 1", pill: "Stage 1 • Hematoma (Blood Clot)", hud: "Stage 1 (Days 1–3): Torn blood vessels bleed and form a protective Hematoma clot at the fracture" },
          { btn: "Stage 2", pill: "Stage 2 • Soft Cartilage Callus", hud: "Stage 2 (Weeks 1–3): Fibroblasts & cartilage cells bridge the gap with a Soft Callus" },
          { btn: "Stage 3", pill: "Stage 3 • Hard Bony Callus", hud: "Stage 3 (Weeks 3–8): Osteoblasts deposit Calcium & Phosphorus to form a Hard Bony Callus" },
          { btn: "Stage 4", pill: "Stage 4 • Bone Remodeling", hud: "Stage 4 (Months): Excess bone is reshaped back into smooth, strong compact bone!" },
        ],
        healCard1: {
          tag: "BIOLOGICAL REPAIR • OSTEOBLASTS",
          title: "How Broken Bones Knit Themselves Back Together",
          summary:
            "Because bone is a living, vascular connective tissue, it can regenerate completely without leaving a weak scar. First a blood clot forms, then a soft cartilage bridge stabilizes the break, and finally bone-building cells (osteoblasts) mineralize it into solid bone.",
          fact: "A cast or splint holds the broken ends aligned while the soft callus hardens into bone.",
        },
        healCard2: {
          tag: "NUTRITION FOR STRONG BONES",
          title: "Calcium, Phosphorus & Vitamin D",
          summary:
            "Bone matrix requires dietary Calcium and Phosphorus for hardness, along with Vitamin D (from sunlight and food) to help the intestine absorb Calcium efficiently.",
          fact: "Severe Vitamin D deficiency in childhood causes Rickets (soft, bent bones).",
        },
      },
      tissueSec: {
        eyebrow: "PART 5 • NCERT CLASS 9 CH. 6 TISSUES",
        heading: "Connective Tissue Lab — Bone vs. Cartilage & Ligament vs. Tendon",
        subtitle:
          "Switch between microscopic Bone vs. Cartilage matrix and live mechanical Ligament (Bone-to-Bone) vs. Tendon (Muscle-to-Bone) tension",
        ctrlTitle: "Select Connective Tissue Comparison",
        modes: {
          bc: {
            btn: "Bone vs. Cartilage",
            pill: "Bone vs. Cartilage (Microscopic Matrix)",
            hud: "Bone = Hard Calcium-Phosphorus matrix (non-flexible) • Cartilage = Flexible protein-sugar matrix",
            card1: {
              tag: "NCERT CLASS 9 • BONE TISSUE",
              title: "Hard, Non-Flexible Matrix (Calcium & Phosphorus)",
              summary:
                "Bone is a strong and non-flexible connective tissue. Its cells (osteocytes) are embedded in a hard matrix composed of Calcium and Phosphorus compounds, arranged in concentric rings around blood canals.",
              fact: "Bone forms the framework that supports the body and anchors skeletal muscles.",
            },
            card2: {
              tag: "NCERT CLASS 9 • CARTILAGE TISSUE",
              title: "Widely Spaced Cells in Flexible Matrix",
              summary:
                "Cartilage has widely spaced cells (chondrocytes) inside a solid matrix of proteins and sugars. It smoothens bone surfaces at joints and is also present in the nose, ear pinna, trachea, and larynx.",
              fact: "NCERT Activity: You can fold your ear pinna (cartilage), but you cannot bend the bones in your arm!",
            },
          },
          lt: {
            btn: "Ligament vs. Tendon",
            pill: "Ligament (Bone–Bone) vs. Tendon (Muscle–Bone)",
            hud: "Ligament = Elastic Bone-to-Bone band • Tendon = Strong fibrous Muscle-to-Bone cord",
            card1: {
              tag: "NCERT CLASS 9 • LIGAMENT",
              title: "Connects Bone to Bone (Very Elastic)",
              summary:
                "Two bones can be connected to each other by a connective tissue called a Ligament. This tissue is very elastic, has considerable strength, and contains very little matrix.",
              fact: "Memory Trick: Ligament = L-B-B (Links Bone to Bone).",
            },
            card2: {
              tag: "NCERT CLASS 9 • TENDON",
              title: "Connects Muscle to Bone (Fibrous & Strong)",
              summary:
                "Tendons connect skeletal muscles to bones. They are fibrous tissues with great strength but limited flexibility, allowing muscle contraction to pull bones cleanly without stretching away energy.",
              fact: "Memory Trick: Tendon = T-M-B (Ties Muscle to Bone).",
            },
          },
        },
        canvasLabels: {
          boneSide: "BONE (Hard Ca/P Matrix)",
          cartSide: "CARTILAGE (Flexible Matrix)",
          osteocyte: "Osteocytes",
          chondrocyte: "Chondrocytes",
          ligSide: "LIGAMENT (Bone ↔ Bone)",
          tenSide: "TENDON (Muscle ↔ Bone)",
          muscle: "Skeletal Muscle",
          bone: "Bone",
        },
      },
      vaultSec: {
        eyebrow: "PART 6 • REVISION & ASSESSMENT",
        heading: "Comparative Tables, Official NCERT Q&A & Chapter Assessment",
        subtitle:
          "Master NCERT comparisons of Bone, Cartilage, Ligament, and Tendon, official textbook questions, and an 8-question evaluation",
        compHeading: "NCERT Comparison: Bone vs. Cartilage & Ligament vs. Tendon",
        compHeaders: ["Tissue", "Connects / Location", "Matrix & Flexibility", "Primary Function"],
        compRows: [
          ["Bone", "Forms entire 206-bone skeleton", "Hard, non-flexible; Calcium & Phosphorus compounds", "Body framework, organ protection & blood cell formation"],
          ["Cartilage", "Joint ends, nose tip, ear pinna, trachea, larynx", "Solid yet flexible; proteins & sugars; widely spaced cells", "Smoothens joint surfaces & gives flexible support"],
          ["Ligament", "Connects Bone to Bone", "Very elastic, strong, contains very little matrix", "Stabilizes joints while allowing controlled movement"],
          ["Tendon", "Connects Muscle to Bone", "Fibrous, very strong, limited flexibility", "Transmits muscle contraction force to move bones"],
        ],
        qaHeading: "Official NCERT Questions (Tap to Reveal Answer)",
        qas: [
          {
            q: "1. Differentiate between Bone and Cartilage. (NCERT Class 9 Ch. 6)",
            a: "Bone is a hard, non-flexible connective tissue whose cells are embedded in a matrix rich in Calcium and Phosphorus compounds. Cartilage is a flexible connective tissue with widely spaced cells in a matrix of proteins and sugars, found at joint surfaces, ear pinna, nose, and trachea.",
          },
          {
            q: "2. What is the difference between a Ligament and a Tendon? (NCERT Class 9 Ch. 6)",
            a: "A Ligament connects Bone to Bone; it is very elastic, strong, and has very little matrix. A Tendon connects Muscle to Bone; it is a fibrous tissue with great strength but limited flexibility.",
          },
          {
            q: "3. Why can we easily fold the cartilage of our ears, but cannot bend the bones in our arms? (NCERT Concept)",
            a: "Cartilage has a flexible matrix made of proteins and sugars with widely spaced cells, allowing it to bend. Arm bones have a hard, non-flexible matrix made of Calcium and Phosphorus compounds.",
          },
          {
            q: "4. Distinguish between the Axial Skeleton and the Appendicular Skeleton.",
            a: "The Axial Skeleton (80 bones) forms the central axis—Skull, Vertebral Column, Rib Cage, and Sternum—protecting vital organs. The Appendicular Skeleton (126 bones) consists of the Shoulder & Pelvic Girdles and the Upper & Lower Limbs for movement.",
          },
          {
            q: "5. Compare a Ball & Socket Joint with a Hinge Joint.",
            a: "A Ball & Socket Joint (Shoulder, Hip) allows 360° movement in all planes. A Hinge Joint (Elbow, Knee) allows back-and-forth movement strictly in one plane (0°–135°).",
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
              q: "The hard, non-flexible matrix of Bone is rich in which two mineral compounds?",
              options: ["Iron & Iodine", "Calcium & Phosphorus", "Sodium & Potassium", "Magnesium & Sulphur"],
              answer: 1,
              explain: "NCERT Class 9 Ch. 6 states that bone cells are embedded in a hard matrix composed of Calcium and Phosphorus compounds.",
            },
            {
              q: "Which elastic connective tissue connects one Bone to another Bone?",
              options: ["Tendon", "Ligament", "Areolar tissue", "Adipose tissue"],
              answer: 1,
              explain: "Ligaments connect Bone to Bone and are very elastic with very little matrix.",
            },
            {
              q: "Which fibrous connective tissue connects Skeletal Muscle to Bone?",
              options: ["Ligament", "Cartilage", "Tendon", "Blood"],
              answer: 2,
              explain: "Tendons connect Muscle to Bone and have great strength with limited flexibility.",
            },
            {
              q: "How many bones make up the Axial Skeleton and Appendicular Skeleton of an adult human?",
              options: ["80 Axial + 126 Appendicular", "126 Axial + 80 Appendicular", "100 Axial + 106 Appendicular", "60 Axial + 146 Appendicular"],
              answer: 0,
              explain: "An adult human skeleton has 206 bones: 80 Axial (central axis) + 126 Appendicular (limbs & girdles).",
            },
            {
              q: "Which synovial joint allows movement strictly in ONE plane, such as at the Elbow and Knee?",
              options: ["Ball & Socket Joint", "Hinge Joint", "Pivot Joint", "Gliding Joint"],
              answer: 1,
              explain: "Hinge joints allow single-plane flexion and extension like a door hinge.",
            },
            {
              q: "The Pivot Joint in the neck allows side-to-side rotation between which two vertebrae?",
              options: ["Femur & Tibia", "Atlas & Axis", "Humerus & Ulna", "Sternum & Ribs"],
              answer: 1,
              explain: "The ring-shaped Atlas rotates around the central peg (Dens) of the Axis vertebra.",
            },
            {
              q: "Where are new Red Blood Cells, White Blood Cells, and Platelets manufactured inside bones?",
              options: ["Articular Cartilage", "Yellow Bone Marrow", "Red Bone Marrow", "Ligaments"],
              answer: 2,
              explain: "Red Bone Marrow inside spongy bone continuously produces blood cells.",
            },
            {
              q: "Cartilage is found in all of the following locations EXCEPT:",
              options: ["Ear pinna", "Tip of the nose", "Rings of the trachea", "Hard shaft of the femur"],
              answer: 3,
              explain: "The hard shaft of the femur is made of Compact Bone, whereas ear pinna, nose tip, and trachea rings contain Cartilage.",
            },
          ],
        },
      },
    },

    hi: {
      chapterBadge: "अध्याय 06 • संपूर्ण NCERT",
      title: "मानव कंकाल तंत्र — संपूर्ण NCERT अध्याय",
      subtitle:
        "206-अस्थि अक्षीय व उपांगीय कंकाल, 4 यांत्रिक सिनोवियल संधियाँ (कोण नियंत्रण सहित), जीवित अस्थि संरचना, 4-चरणीय अस्थि-भंग उपचार व NCERT संयोजी ऊतक लैब",
      jump: {
        guide: "1. मूल अवधारणाएँ",
        skeleton: "2. 206-अस्थि एटलस",
        joints: "3. 4 प्रमुख संधियाँ",
        bone: "4. अस्थि व उपचार",
        tissue: "5. ऊतक लैब",
        vault: "6. सारणी, प्रश्न व मूल्यांकन",
      },
      toggles: {
        pause: "रोकें",
        play: "चलाएँ",
        slowOn: "1× सामान्य",
        slowOff: "0.5× धीमा",
        fsEnter: "स्मार्टबोर्ड",
        fsExit: "बाहर निकलें",
        auto: "स्वतः",
        manual: "मैनुअल",
      },
      panelTitles: {
        skel: "भाग चुनें (ग्लो)",
        bone: "परत चुनें (ग्लो)",
      },
      guide: {
        eyebrow: "भाग 1 • मूल अवधारणाएँ (NCERT कक्षा 9–10)",
        heading: "कंकाल ढाँचा, सहारा एवं संयोजी ऊतक",
        intro:
          "मानव कंकाल तंत्र 206 अस्थियों, लचीली उपास्थि और मज़बूत स्नायु (लिगामेंट) का एक जीवित आंतरिक ढाँचा है। NCERT कक्षा 9 (अध्याय 6: ऊतक) के अनुसार अस्थि और उपास्थि विशेष संयोजी ऊतक हैं जो शरीर को आकार व सुरक्षा देते हैं।",
        cards: [
          {
            tag: "अवधारणा 1 • अस्थि (Bone)",
            title: "कठोर, अलचीला संयोजी ऊतक",
            body: "अस्थि कोशिकाएँ कैल्शियम तथा फॉस्फोरस के यौगिकों से बनी कठोर, अलचीली आधात्री (Matrix) में धँसी होती हैं। यह शरीर को दृढ़ ढाँचा और पेशियों को सहारा देती है।",
          },
          {
            tag: "अवधारणा 2 • उपास्थि (Cartilage)",
            title: "लचीला कुशन व चिकनी संधि सतह",
            body: "उपास्थि की कोशिकाएँ प्रोटीन और शर्करा की ठोस किंतु लचीली आधात्री में दूर-दूर स्थित होती हैं। यह संधियों को चिकना बनाती है और नाक, कान व श्वासनली में मिलती है।",
          },
          {
            tag: "अवधारणा 3 • स्नायु व कंडरा",
            title: "अस्थि-अस्थि व पेशी-अस्थि संयोजन",
            body: "स्नायु (Ligament) अस्थि को अस्थि से जोड़ता है—यह बहुत लचीला व मज़बूत होता है। कंडरा (Tendon) पेशी को अस्थि से जोड़ती है—यह रेशेदार, मज़बूत व सीमित लचीलेपन वाली होती है।",
          },
          {
            tag: "अवधारणा 4 • जीवित अस्थि मज्जा",
            title: "अस्थियों के भीतर रक्त कोशिका निर्माण",
            body: "अस्थियाँ जीवित अंग हैं। स्पंजी अस्थि के भीतर लाल अस्थि मज्जा निरंतर RBC, WBC और प्लेटलेट्स का निर्माण करती है।",
          },
        ],
      },
      skelSec: {
        eyebrow: "भाग 2 • 206-अस्थि कंकाल ढाँचा",
        heading: "अक्षीय (80) एवं उपांगीय (126) कंकाल — सेलेक्ट व ग्लो एटलस",
        subtitle:
          "बाएँ पैनल से किसी भी भाग को चुनें या अक्षीय/उपांगीय फ़िल्टर बदलकर उसकी संरचना व सुरक्षात्मक कार्य देखें",
        filterTitle: "कंकाल विभाग फ़िल्टर",
        filters: {
          all: { btn: "सभी (206)", pill: "संपूर्ण कंकाल • 206 अस्थियाँ" },
          axial: { btn: "अक्षीय (80)", pill: "अक्षीय कंकाल • 80 केंद्रीय अस्थियाँ" },
          appendicular: { btn: "उपांगीय (126)", pill: "उपांगीय कंकाल • 126 पाद व मेखला अस्थियाँ" },
        },
        stats: { total: "कुल अस्थियाँ", axial: "अक्षीय धुरी", app: "पाद व मेखला" },
        readerHeading: "NCERT 206-अस्थि संरचना मार्गदर्शिका",
        regions: {
          skull: { name: "खोपड़ी (22)", div: "axial", hud: "खोपड़ी (22 अस्थियाँ): कपाल (8) मस्तिष्क की रक्षा करता है; चेहरे की 14 अस्थियाँ" },
          spine: { name: "मेरुदंड (26)", div: "axial", hud: "मेरुदंड (26 कशेरुकाएँ): S-आकार की धुरी जो मेरुरज्जु की रक्षा करती है" },
          ribs: { name: "पसली पिंजर (25)", div: "axial", hud: "पसलियाँ (24) + उरोस्थि (1): हृदय व फेफड़ों की रक्षा तथा श्वसन में सहायक" },
          pelvis: { name: "श्रोणि मेखला (2)", div: "appendicular", hud: "श्रोणि मेखला (कूल्हे की हड्डियाँ): ऊपरी शरीर का भार पैरों तक पहुँचाती है" },
          arms: { name: "ऊपरी भुजाएँ (64)", div: "appendicular", hud: "अंस मेखला (4) + भुजाएँ (60): ह्यूमरस, रेडियस, अल्ना व हाथ की अस्थियाँ" },
          legs: { name: "निचले पाद (60)", div: "appendicular", hud: "निचले पाद (60 अस्थियाँ): फीमर (सबसे लंबी अस्थि), पटेला, टिबिया, फिबुला व पैर" },
        },
        hudDefault: "206-अस्थि कंकाल पर चमकते देखने के लिए बाएँ पैनल से कोई भी भाग चुनें",
        notes: [
          {
            title: "1. अक्षीय कंकाल (80 अस्थियाँ) — सुरक्षा व मुख्य अक्ष",
            html: `<p><strong>खोपड़ी (22)</strong> + कर्ण अस्थियाँ (6) + हायॉइड (1) + <strong>मेरुदंड (26)</strong> + <strong>पसलियाँ (24)</strong> + <strong>उरोस्थि (1)</strong> = <strong>80 अस्थियाँ</strong>। यह मस्तिष्क, मेरुरज्जु, हृदय और फेफड़ों की रक्षा करता है।</p>`,
          },
          {
            title: "2. उपांगीय कंकाल (126 अस्थियाँ) — गतिशीलता",
            html: `<p><strong>अंस मेखला (4)</strong>, <strong>ऊपरी भुजाएँ (60)</strong>, <strong>श्रोणि मेखला (2)</strong> और <strong>निचले पाद (60)</strong> = <strong>126 अस्थियाँ</strong>।</p>`,
          },
          {
            title: "3. सबसे लंबी व सबसे छोटी अस्थि",
            html: `<p>जाँघ की <strong>फीमर (Femur)</strong> शरीर की सबसे लंबी व मज़बूत अस्थि है, जबकि मध्य कान की <strong>स्टेपीज़ (Stapes)</strong> सबसे छोटी अस्थि है।</p>`,
          },
        ],
      },
      jointSec: {
        eyebrow: "भाग 3 • यांत्रिक सिनोवियल संधियाँ",
        heading: "चार प्रमुख संधियाँ — जीवंत गति परास एवं उपास्थि यांत्रिकी",
        subtitle:
          "अस्थि सतह, उपास्थि, सिनोवियल द्रव व स्नायु की क्रिया देखें — स्वतः चलाएँ या स्वयं कोण स्लाइडर घुमाएँ",
        selTitle: "संधि का प्रकार चुनें",
        angleTitle: "इंटरैक्टिव गति नियंत्रण",
        autoPill: "स्वतः गति",
        manualPill: "मैनुअल कोण",
        items: {
          ball: {
            btn: "कंदुक-खल्लिका",
            pill: "कंदुक-खल्लिका • 360° बहु-अक्षीय",
            hud: "कंदुक-खल्लिका संधि: गोल सिरा प्याले जैसी गुहा में सभी दिशाओं में घूमता है (कंधा व कूल्हा)",
            card1: {
              tag: "यांत्रिकी • 360° सभी दिशाओं में गति",
              title: "कंदुक-खल्लिका संधि (Ball & Socket — कंधा व कूल्हा)",
              summary:
                "एक अस्थि का गेंद जैसा गोल सिरा दूसरी अस्थि की प्याले जैसी गुहा में फिट होता है। इससे सभी दिशाओं में अधिकतम गति संभव होती है।",
              fact: "उपास्थि और सिनोवियल द्रव अस्थियों के बीच घर्षण को समाप्त करते हैं।",
            },
            card2: {
              tag: "उदाहरण एवं स्थिरता",
              title: "कंधा (गतिशीलता) व कूल्हा (भार वहन)",
              summary:
                "• कंधे की संधि: उथली गुहा हाथ को 360° घुमाने की स्वतंत्रता देती है।\n• कूल्हे की संधि: गहरी गुहा व मज़बूत स्नायु चलते-दौड़ते समय पूरे शरीर का भार सहते हैं।",
              fact: "लचीले स्नायु (Ligaments) संधि को अपनी जगह स्थिर रखते हैं।",
            },
          },
          hinge: {
            btn: "कब्जा संधि",
            pill: "कब्जा संधि • 0°–135° एक-तलीय",
            hud: "कब्जा संधि: दरवाज़े के कब्जे की तरह केवल एक ही तल में मुड़ती है (कोहनी व घुटना)",
            card1: {
              tag: "यांत्रिकी • एक ही तल में गति",
              title: "कब्जा संधि (Hinge Joint — कोहनी व घुटना)",
              summary:
                "यह दरवाज़े के कब्जे की तरह केवल एक ही तल में 0° से ~135° तक मुड़ने और सीधे होने की अनुमति देती है।",
              fact: "बाइसेप्स और ट्राइसेप्स जैसी पेशियाँ कंडरा (Tendon) द्वारा इसे मोड़ती व सीधा करती हैं।",
            },
            card2: {
              tag: "शरीर में उदाहरण",
              title: "कोहनी, घुटना एवं उँगलियों के जोड़",
              summary:
                "कोहनी, घुटने (पटेला द्वारा सुरक्षित) तथा हाथ-पैर की उँगलियों की अस्थियों के बीच पाई जाती है।",
              fact: "चिकनी उपास्थि दौड़ते समय झटकों को अवशोषित करती है।",
            },
          },
          pivot: {
            btn: "धुराग्र संधि",
            pill: "धुराग्र संधि • ±70° घूर्णन",
            hud: "धुराग्र संधि: वलयाकार एटलस, एक्सिस की खूँटी पर दाएँ-बाएँ घूमता है (गर्दन)",
            card1: {
              tag: "यांत्रिकी • अक्षीय घूर्णन",
              title: "धुराग्र संधि (Pivot Joint — गर्दन: एटलस व एक्सिस)",
              summary:
                "एक्सिस कशेरुका की बेलनाकार खूँटी (Dens) एटलस के वलय में फिट होती है, जिससे सिर आसानी से दाएँ-बाएँ घूम सकता है।",
              fact: "इसी संधि के कारण हम सिर हिलाकर 'ना' कह सकते हैं (±70° घूर्णन)।",
            },
            card2: {
              tag: "उदाहरण एवं सुरक्षा",
              title: "गर्दन व अग्रबाहु का घूर्णन",
              summary:
                "गर्दन (एटलस–एक्सिस) तथा अग्रबाहु (रेडियस–अल्ना) में पाई जाती है जिससे हथेली ऊपर-नीचे घूमती है।",
              fact: "अनुप्रस्थ स्नायु मेरुरज्जु की सुरक्षा करते हुए खूँटी को स्थिर रखता है।",
            },
          },
          gliding: {
            btn: "विसर्पी संधि",
            pill: "विसर्पी संधि • समतल फिसलन",
            hud: "विसर्पी संधि: चपटी अस्थियाँ सिनोवियल द्रव पर एक-दूसरे पर फिसलती हैं (कलाई व टखना)",
            card1: {
              tag: "यांत्रिकी • समतल सतह फिसलन",
              title: "विसर्पी संधि (Gliding Joint — कलाई व टखना)",
              summary:
                "छोटी अस्थियों की चपटी सतहें उपास्थि व सिनोवियल द्रव की सहायता से एक-दूसरे के ऊपर आसानी से फिसलती हैं।",
              fact: "कलाई की 8 छोटी कार्पल अस्थियों की संयुक्त फिसलन कलाई को लचीला बनाती है।",
            },
            card2: {
              tag: "उदाहरण एवं कार्य",
              title: "लचीलापन व झटका अवशोषण",
              summary:
                "कलाई (कार्पल्स), टखने (टार्सल्स) और कशेरुकाओं के बीच पाई जाती है।",
              fact: "टखने की विसर्पी संधि ऊबड़-खाबड़ ज़मीन पर संतुलन बनाए रखती है।",
            },
          },
        },
        canvasLabels: {
          cartilage: "संधि उपास्थि",
          synovial: "सिनोवियल द्रव",
          ligament: "स्नायु (Ligament)",
          socket: "गुहा (Socket)",
          ballHead: "गोल सिरा",
          atlas: "एटलस वलय",
          dens: "एक्सिस खूँटी",
          carpals: "कार्पल अस्थियाँ",
        },
      },
      boneSec: {
        eyebrow: "भाग 4 • जीवित अस्थि एवं अस्थि-भंग उपचार",
        heading: "जीवित अस्थि की आंतरिक संरचना एवं 4-चरणीय अस्थि-भंग उपचार",
        subtitle:
          "लंबी अस्थि की 5 जीवित परतें सेलेक्ट-एंड-ग्लो से देखें, फिर टूटी हड्डी के 4 चरणों में जुड़ने की प्रक्रिया समझें",
        anatTitle: "A • जीवित अस्थि का अनुप्रस्थ काट (5 परतें)",
        healTitle: "B • 4-चरणीय अस्थि-भंग उपचार प्रक्रिया",
        healCtrlTitle: "उपचार चरण नियंत्रण",
        layers: {
          cartilage: { name: "संधि उपास्थि", hud: "संधि उपास्थि: सिरों पर चिकनी परत जो संधियों में घर्षण रोकती है" },
          spongy: { name: "स्पंजी अस्थि", hud: "स्पंजी अस्थि: हल्की जालीदार संरचना जो झटकों को सहती है" },
          compact: { name: "सघन अस्थि", hud: "सघन अस्थि: कैल्शियम व फॉस्फोरस युक्त कठोर बाहरी परत" },
          redMarrow: { name: "लाल अस्थि मज्जा", hud: "लाल अस्थि मज्जा: RBC, WBC और प्लेटलेट्स बनाने का केंद्र" },
          yellowMarrow: { name: "पीली अस्थि मज्जा", hud: "पीली अस्थि मज्जा: मध्य गुहा में वसा (ऊर्जा) का भंडारण" },
        },
        boneHudDefault: "अस्थि की किसी भी परत को चमकते देखने के लिए बाएँ पैनल से चुनें",
        boneCard1: {
          tag: "जीवित अंग • सघन व स्पंजी अस्थि",
          title: "कम भार में अधिकतम मज़बूती",
          summary:
            "लंबी अस्थि में बाहर कठोर सघन अस्थि (Compact Bone) और सिरों पर हल्की जालीदार स्पंजी अस्थि (Spongy Bone) होती है।",
          fact: "जीवित अस्थि कोशिकाएँ व्यायाम के अनुसार अस्थि को निरंतर मज़बूत बनाती हैं।",
        },
        boneCard2: {
          tag: "रक्त निर्माण • अस्थि मज्जा",
          title: "लाल बनाम पीली अस्थि मज्जा",
          summary:
            "• लाल अस्थि मज्जा: प्रति सेकंड लाखों नई रक्त कोशिकाएँ (RBC, WBC, प्लेटलेट्स) बनाती है।\n• पीली अस्थि मज्जा: वसा संचित करती है।",
          fact: "अस्थियों के भीतर रक्त वाहिकाएँ जीवित कोशिकाओं को पोषण पहुँचाती हैं।",
        },
        healStages: [
          { btn: "चरण 1", pill: "चरण 1 • रक्त का थक्का (Hematoma)", hud: "चरण 1 (1–3 दिन): टूटी वाहिकाओं से रक्तस्राव होकर सुरक्षात्मक थक्का बनता है" },
          { btn: "चरण 2", pill: "चरण 2 • कोमल उपास्थि कैलस", hud: "चरण 2 (1–3 सप्ताह): उपास्थि कोशिकाएँ टूटे सिरों को कोमल कैलस से जोड़ती हैं" },
          { btn: "चरण 3", pill: "चरण 3 • कठोर अस्थि कैलस", hud: "चरण 3 (3–8 सप्ताह): ऑस्टियोब्लास्ट कैल्शियम जमाकर कठोर अस्थि कैलस बनाते हैं" },
          { btn: "चरण 4", pill: "चरण 4 • अस्थि पुनर्निर्माण", hud: "चरण 4 (महीने): अतिरिक्त अस्थि समतल होकर पुनः मज़बूत अस्थि बन जाती है!" },
        ],
        healCard1: {
          tag: "जैविक मरम्मत • ऑस्टियोब्लास्ट",
          title: "टूटी अस्थि स्वयं कैसे जुड़ती है",
          summary:
            "जीवित संयोजी ऊतक होने के कारण अस्थि स्वयं की मरम्मत कर सकती है—थक्का → कोमल उपास्थि कैलस → कठोर अस्थि कैलस → पूर्ण पुनर्निर्माण।",
          fact: "प्लास्टर (Cast) टूटे सिरों को सीधा रखता है ताकि वे सही आकार में जुड़ें।",
        },
        healCard2: {
          tag: "अस्थि पोषण",
          title: "कैल्शियम, फॉस्फोरस एवं विटामिन D",
          summary:
            "अस्थि की कठोरता के लिए कैल्शियम व फॉस्फोरस तथा उनके अवशोषण के लिए विटामिन D आवश्यक है।",
          fact: "बचपन में विटामिन D की कमी से रिकेट्स (सूखा रोग) होता है।",
        },
      },
      tissueSec: {
        eyebrow: "भाग 5 • NCERT कक्षा 9 अध्याय 6 ऊतक",
        heading: "संयोजी ऊतक लैब — अस्थि बनाम उपास्थि एवं स्नायु बनाम कंडरा",
        subtitle:
          "अस्थि व उपास्थि की सूक्ष्मदर्शी आधात्री तथा स्नायु (अस्थि-अस्थि) व कंडरा (पेशी-अस्थि) की क्रिया की तुलना देखें",
        ctrlTitle: "संयोजी ऊतक तुलना चुनें",
        modes: {
          bc: {
            btn: "अस्थि बनाम उपास्थि",
            pill: "अस्थि बनाम उपास्थि (सूक्ष्मदर्शी)",
            hud: "अस्थि = कठोर कैल्शियम-फॉस्फोरस आधात्री • उपास्थि = लचीली प्रोटीन-शर्करा आधात्री",
            card1: {
              tag: "NCERT कक्षा 9 • अस्थि ऊतक",
              title: "कठोर, अलचीली आधात्री (कैल्शियम व फॉस्फोरस)",
              summary:
                "अस्थि एक मज़बूत व अलचीला ऊतक है। इसकी कोशिकाएँ कैल्शियम और फॉस्फोरस के यौगिकों से बनी कठोर आधात्री में धँसी होती हैं।",
              fact: "अस्थियाँ शरीर को आकार देती हैं और पेशियों को सहारा प्रदान करती हैं।",
            },
            card2: {
              tag: "NCERT कक्षा 9 • उपास्थि ऊतक",
              title: "लचीली आधात्री में दूर-दूर कोशिकाएँ",
              summary:
                "उपास्थि की कोशिकाएँ प्रोटीन और शर्करा की ठोस किंतु लचीली आधात्री में होती हैं। यह नाक, कान, कंठ व श्वासनली में मिलती है।",
              fact: "NCERT गतिविधि: हम कान की उपास्थि मोड़ सकते हैं, पर हाथ की हड्डी नहीं!",
            },
          },
          lt: {
            btn: "स्नायु बनाम कंडरा",
            pill: "स्नायु (अस्थि–अस्थि) बनाम कंडरा (पेशी–अस्थि)",
            hud: "स्नायु = लचीला अस्थि-अस्थि बंध • कंडरा = मज़बूत रेशेदार पेशी-अस्थि डोर",
            card1: {
              tag: "NCERT कक्षा 9 • स्नायु (Ligament)",
              title: "अस्थि को अस्थि से जोड़ता है (अत्यंत लचीला)",
              summary:
                "दो अस्थियों को आपस में जोड़ने वाला ऊतक स्नायु (Ligament) कहलाता है। यह बहुत लचीला व मज़बूत होता है और इसमें आधात्री बहुत कम होती है।",
              fact: "स्नायु संधियों को स्थिर रखते हुए गति की अनुमति देता है।",
            },
            card2: {
              tag: "NCERT कक्षा 9 • कंडरा (Tendon)",
              title: "पेशी को अस्थि से जोड़ती है (रेशेदार व मज़बूत)",
              summary:
                "कंडरा (Tendon) पेशियों को अस्थियों से जोड़ती है। यह मज़बूत रेशेदार ऊतक है जिसका लचीलापन सीमित होता है।",
              fact: "पेशी संकुचन का बल कंडरा के माध्यम से अस्थियों को हिलाता है।",
            },
          },
        },
        canvasLabels: {
          boneSide: "अस्थि (कठोर Ca/P आधात्री)",
          cartSide: "उपास्थि (लचीली आधात्री)",
          osteocyte: "ऑस्टियोसाइट्स",
          chondrocyte: "कॉन्ड्रोसाइट्स",
          ligSide: "स्नायु (अस्थि ↔ अस्थि)",
          tenSide: "कंडरा (पेशी ↔ अस्थि)",
          muscle: "कंकाल पेशी",
          bone: "अस्थि",
        },
      },
      vaultSec: {
        eyebrow: "भाग 6 • पुनरावृत्ति एवं मूल्यांकन",
        heading: "तुलनात्मक सारणी, आधिकारिक NCERT प्रश्न-उत्तर एवं अध्याय मूल्यांकन",
        subtitle: "अस्थि, उपास्थि, स्नायु व कंडरा की तुलना, पाठ्यपुस्तक प्रश्न-उत्तर और 8 प्रश्नों का मूल्यांकन",
        compHeading: "NCERT तुलना: अस्थि बनाम उपास्थि एवं स्नायु बनाम कंडरा",
        compHeaders: ["ऊतक", "संयोजन / स्थान", "आधात्री व लचीलापन", "प्रमुख कार्य"],
        compRows: [
          ["अस्थि (Bone)", "संपूर्ण 206-अस्थि कंकाल", "कठोर, अलचीली; कैल्शियम व फॉस्फोरस", "शरीर का ढाँचा, अंग सुरक्षा व रक्त निर्माण"],
          ["उपास्थि (Cartilage)", "संधि सिरे, नाक, कान, श्वासनली, कंठ", "लचीली; प्रोटीन व शर्करा; दूर-दूर कोशिकाएँ", "संधि सतह को चिकना बनाना व लचीला सहारा"],
          ["स्नायु (Ligament)", "अस्थि को अस्थि से जोड़ता है", "अत्यंत लचीला, मज़बूत, बहुत कम आधात्री", "संधियों को स्थिर रखना"],
          ["कंडरा (Tendon)", "पेशी को अस्थि से जोड़ती है", "रेशेदार, अत्यंत मज़बूत, सीमित लचीलापन", "पेशी बल द्वारा अस्थियों में गति कराना"],
        ],
        qaHeading: "आधिकारिक NCERT प्रश्न (उत्तर देखने के लिए टैप करें)",
        qas: [
          {
            q: "1. अस्थि और उपास्थि में अंतर स्पष्ट कीजिए। (NCERT कक्षा 9)",
            a: "अस्थि कठोर व अलचीली होती है जिसकी आधात्री कैल्शियम व फॉस्फोरस से बनी होती है। उपास्थि लचीली होती है जिसकी आधात्री प्रोटीन व शर्करा की होती है (कान, नाक, श्वासनली व संधि सिरों पर)।",
          },
          {
            q: "2. स्नायु (Ligament) और कंडरा (Tendon) में क्या अंतर है? (NCERT कक्षा 9)",
            a: "स्नायु अस्थि को अस्थि से जोड़ता है और बहुत लचीला होता है। कंडरा पेशी को अस्थि से जोड़ती है और मज़बूत रेशेदार (सीमित लचीलेपन वाली) होती है।",
          },
          {
            q: "3. हम कान की उपास्थि को आसानी से मोड़ सकते हैं, पर हाथ की हड्डी को नहीं—क्यों?",
            a: "उपास्थि की आधात्री प्रोटीन व शर्करा की बनी लचीली होती है, जबकि हाथ की हड्डी कैल्शियम व फॉस्फोरस से बनी कठोर व अलचीली होती है।",
          },
          {
            q: "4. अक्षीय (Axial) और उपांगीय (Appendicular) कंकाल में अंतर बताइए।",
            a: "अक्षीय कंकाल (80 अस्थियाँ) खोपड़ी, मेरुदंड व पसली पिंजर से बना केंद्रीय अक्ष है। उपांगीय कंकाल (126 अस्थियाँ) हाथ-पैर व मेखलाओं से बना गतिशील भाग है।",
          },
          {
            q: "5. कंदुक-खल्लिका संधि और कब्जा संधि में तुलना कीजिए।",
            a: "कंदुक-खल्लिका संधि (कंधा, कूल्हा) सभी दिशाओं में 360° गति देती है, जबकि कब्जा संधि (कोहनी, घुटना) केवल एक ही तल में मुड़ती है।",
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
              q: "अस्थि की कठोर आधात्री किन दो खनिज यौगिकों से बनी होती है?",
              options: ["लोहा व आयोडीन", "कैल्शियम व फॉस्फोरस", "सोडियम व पोटैशियम", "मैग्नीशियम व गंधक"],
              answer: 1,
              explain: "NCERT कक्षा 9 के अनुसार अस्थि की कठोर आधात्री कैल्शियम व फॉस्फोरस से बनी होती है।",
            },
            {
              q: "दो अस्थियों को आपस में जोड़ने वाला लचीला संयोजी ऊतक कौन-सा है?",
              options: ["कंडरा (Tendon)", "स्नायु (Ligament)", "एरियोलर", "वसा ऊतक"],
              answer: 1,
              explain: "स्नायु (Ligament) अस्थि को अस्थि से जोड़ता है।",
            },
            {
              q: "पेशी को अस्थि से जोड़ने वाला रेशेदार ऊतक क्या कहलाता है?",
              options: ["स्नायु", "उपास्थि", "कंडरा (Tendon)", "रक्त"],
              answer: 2,
              explain: "कंडरा (Tendon) पेशी को अस्थि से जोड़ती है।",
            },
            {
              q: "वयस्क मानव कंकाल में अक्षीय और उपांगीय अस्थियों की संख्या कितनी होती है?",
              options: ["80 अक्षीय + 126 उपांगीय", "126 अक्षीय + 80 उपांगीय", "100 + 106", "60 + 146"],
              answer: 0,
              explain: "कुल 206 अस्थियाँ = 80 अक्षीय + 126 उपांगीय।",
            },
            {
              q: "कोहनी और घुटने में कौन-सी संधि पाई जाती है जो केवल एक तल में मुड़ती है?",
              options: ["कंदुक-खल्लिका", "कब्जा संधि (Hinge)", "धुराग्र संधि", "विसर्पी संधि"],
              answer: 1,
              explain: "कब्जा संधि दरवाज़े के कब्जे की तरह एक ही तल में मुड़ती है।",
            },
            {
              q: "गर्दन की धुराग्र संधि (Pivot Joint) किन दो कशेरुकाओं के बीच होती है?",
              options: ["फीमर व टिबिया", "एटलस व एक्सिस", "ह्यूमरस व अल्ना", "पसलियाँ व उरोस्थि"],
              answer: 1,
              explain: "एटलस वलय एक्सिस की खूँटी पर घूमता है।",
            },
            {
              q: "अस्थियों के भीतर नई रक्त कोशिकाएँ (RBC, WBC, प्लेटलेट्स) कहाँ बनती हैं?",
              options: ["उपास्थि", "पीली अस्थि मज्जा", "लाल अस्थि मज्जा", "स्नायु"],
              answer: 2,
              explain: "लाल अस्थि मज्जा में रक्त कोशिकाओं का निर्माण होता है।",
            },
            {
              q: "निम्नलिखित में से किस स्थान पर उपास्थि (Cartilage) नहीं पाई जाती?",
              options: ["कान का बाहरी भाग", "नाक का अग्रभाग", "श्वासनली के वलय", "फीमर का कठोर मध्य भाग"],
              answer: 3,
              explain: "फीमर का मध्य भाग सघन अस्थि (Compact Bone) से बना होता है।",
            },
          ],
        },
      },
    },

    bn: {
      chapterBadge: "অধ্যায় ০৬ • সম্পূর্ণ NCERT",
      title: "মানব কঙ্কালতন্ত্র — সম্পূর্ণ NCERT অধ্যায়",
      subtitle:
        "২০৬-অস্থির অক্ষীয় ও উপাঙ্গীয় কঙ্কাল, ৪টি যান্ত্রিক সিনোভিয়াল অস্থিসন্ধি (কোণ নিয়ন্ত্রণসহ), জীবিত অস্থির গঠন, ৪-ধাপের অস্থিভঙ্গ মেরামত ও NCERT যোগকলা ল্যাব",
      jump: {
        guide: "১. মূল ধারণা",
        skeleton: "২. ২০৬-অস্থি অ্যাটলাস",
        joints: "৩. ৪টি অস্থিসন্ধি",
        bone: "৪. অস্থি ও মেরামত",
        tissue: "৫. যোগকলা ল্যাব",
        vault: "৬. সারণি, প্রশ্নোত্তর ও মূল্যায়ন",
      },
      toggles: {
        pause: "থামান",
        play: "চালান",
        slowOn: "1× স্বাভাবিক",
        slowOff: "0.5× ধীর",
        fsEnter: "স্মার্টবোর্ড",
        fsExit: "বের হন",
        auto: "স্বয়ংক্রিয়",
        manual: "ম্যানুয়াল",
      },
      panelTitles: {
        skel: "অংশ বাছুন (গ্লো)",
        bone: "স্তর বাছুন (গ্লো)",
      },
      guide: {
        eyebrow: "অংশ ১ • মূল ধারণা (NCERT নবম–দশম শ্রেণি)",
        heading: "কঙ্কাল কাঠামো, অবলম্বন ও কঙ্কাল যোগকলা",
        intro:
          "মানব কঙ্কালতন্ত্র ২০৬টি অস্থি, নমনীয় তরুণাস্থি ও দৃঢ় লিগামেন্টের একটি জীবিত অভ্যন্তরীণ কাঠামো। NCERT নবম শ্রেণির (অধ্যায় ৬: কলা) অনুযায়ী অস্থি ও তরুণাস্থি বিশেষ যোগকলা যা দেহকে নির্দিষ্ট আকৃতি ও সুরক্ষা দেয়।",
        cards: [
          {
            tag: "ধারণা ১ • অস্থি (Bone)",
            title: "শক্ত, অনমনীয় যোগকলা",
            body: "অস্থিকোষ (অস্টিওসাইট) ক্যালসিয়াম ও ফসফরাস যৌগসমৃদ্ধ শক্ত, অনমনীয় ধাত্রে (Matrix) প্রোথিত থাকে। এটি দেহের দৃঢ় কাঠামো গঠন করে ও পেশীকে অবলম্বন দেয়।",
          },
          {
            tag: "ধারণা ২ • তরুণাস্থি (Cartilage)",
            title: "নমনীয় কুশন ও মসৃণ সন্ধি পৃষ্ঠ",
            body: "তরুণাস্থির কোষগুলো প্রোটিন ও শর্করার নমনীয় ধাত্রে দূরে দূরে অবস্থান করে। এটি অস্থিসন্ধিকে মসৃণ রাখে এবং নাকের ডগা, কানের পিনা ও শ্বাসনালীতে থাকে।",
          },
          {
            tag: "ধারণা ৩ • লিগামেন্ট ও টেন্ডন",
            title: "অস্থি-অস্থি ও পেশী-অস্থি সংযোগ",
            body: "লিগামেন্ট (Ligament) অস্থিকে অস্থির সাথে যুক্ত করে—এটি অত্যন্ত স্থিতিস্থাপক ও দৃঢ়। টেন্ডন (Tendon) পেশীকে অস্থির সাথে যুক্ত করে—এটি তন্তুময়, শক্তিশালী ও কম নমনীয়।",
          },
          {
            tag: "ধারণা ৪ • জীবিত অস্থিমজ্জা",
            title: "অস্থির ভেতরে রক্তকণিকা তৈরির কারখানা",
            body: "অস্থি একটি জীবিত অঙ্গ। স্পঞ্জি অস্থির ভেতরের লাল অস্থিমজ্জা (Red Bone Marrow) প্রতিনিয়ত RBC, WBC ও অণুচক্রিকা তৈরি করে।",
          },
        ],
      },
      skelSec: {
        eyebrow: "অংশ ২ • ২০৬-অস্থির কঙ্কাল কাঠামো",
        heading: "অক্ষীয় (৮০) ও উপাঙ্গীয় (১২৬) কঙ্কাল — সিলেক্ট ও গ্লো অ্যাটলাস",
        subtitle:
          "বাঁ-পাশের প্যানেল থেকে যেকোনো অংশ বাছুন বা অক্ষীয়/উপাঙ্গীয় ফিল্টার বদলে তার গঠন ও সুরক্ষামূলক ভূমিকা দেখুন",
        filterTitle: "কঙ্কাল বিভাগ ফিল্টার",
        filters: {
          all: { btn: "সব (২০৬)", pill: "সম্পূর্ণ কঙ্কাল • ২০৬টি অস্থি" },
          axial: { btn: "অক্ষীয় (৮০)", pill: "অক্ষীয় কঙ্কাল • ৮০টি কেন্দ্রীয় অস্থি" },
          appendicular: { btn: "উপাঙ্গীয় (১২৬)", pill: "উপাঙ্গীয় কঙ্কাল • ১২৬টি অঙ্গ ও চক্র অস্থি" },
        },
        stats: { total: "মোট অস্থি", axial: "অক্ষীয় অক্ষ", app: "অঙ্গ ও চক্র" },
        readerHeading: "NCERT ২০৬-অস্থির গঠন নির্দেশিকা",
        regions: {
          skull: { name: "করোটি (২২)", div: "axial", hud: "করোটি (২২ অস্থি): ক্রেনিয়াম (৮) মস্তিষ্ক রক্ষা করে; মুখমণ্ডলের ১৪টি অস্থি" },
          spine: { name: "মেরুদণ্ড (২৬)", div: "axial", hud: "মেরুদণ্ড (২৬ কশেরুকা): S-আকৃতির কেন্দ্রীয় অক্ষ যা সুষুম্নাকাণ্ড রক্ষা করে" },
          ribs: { name: "বক্ষপিঞ্জর (২৫)", div: "axial", hud: "পাঁজর (২৪) + স্টার্নাম (১): হৃৎপিণ্ড ও ফুসফুস রক্ষা করে এবং শ্বাসকার্যে সাহায্য করে" },
          pelvis: { name: "শ্রোণিচক্র (২)", div: "appendicular", hud: "শ্রোণিচক্র (নিতম্বের অস্থি): ওপরের দেহের ভার পায়ে স্থানান্তর করে" },
          arms: { name: "ঊর্ধ্বাঙ্গ ও কাঁধ (৬৪)", div: "appendicular", hud: "অংসচক্র (৪) + বাহু (৬০): হিউমেরাস, রেডিয়াস, আলনা ও হাতের অস্থি" },
          legs: { name: "নিম্নাঙ্গ (৬০)", div: "appendicular", hud: "নিম্নাঙ্গ (৬০ অস্থি): ফিমার (দীর্ঘতম অস্থি), প্যাটেলা, টিবিয়া, ফিবুলা ও পায়ের অস্থি" },
        },
        hudDefault: "২০৬-অস্থির কঙ্কালে গ্লো দেখতে বাঁ-পাশের প্যানেল থেকে যেকোনো অংশ বাছুন",
        notes: [
          {
            title: "১. অক্ষীয় কঙ্কাল (৮০টি অস্থি) — সুরক্ষা ও মূল অক্ষ",
            html: `<p><strong>করোটি (২২)</strong> + কর্ণ অস্থি (৬) + হায়য়েড (১) + <strong>মেরুদণ্ড (২৬)</strong> + <strong>পাঁজর (২৪)</strong> + <strong>স্টার্নাম (১)</strong> = <strong>৮০টি অস্থি</strong>। এটি মস্তিষ্ক, সুষুম্নাকাণ্ড, হৃৎপিণ্ড ও ফুসফুস রক্ষা করে।</p>`,
          },
          {
            title: "২. উপাঙ্গীয় কঙ্কাল (১২৬টি অস্থি) — চলন ও গমন",
            html: `<p><strong>অংসচক্র (৪)</strong>, <strong>ঊর্ধ্বাঙ্গ (৬০)</strong>, <strong>শ্রোণিচক্র (২)</strong> এবং <strong>নিম্নাঙ্গ (৬০)</strong> = <strong>১২৬টি অস্থি</strong>।</p>`,
          },
          {
            title: "৩. দীর্ঘতম ও ক্ষুদ্রতম অস্থি",
            html: `<p>ঊরুর <strong>ফিমার (Femur)</strong> মানবদেহের দীর্ঘতম ও সবচেয়ে শক্তিশালী অস্থি, আর মধ্যকর্ণের <strong>স্টেপিস (Stapes)</strong> ক্ষুদ্রতম অস্থি।</p>`,
          },
        ],
      },
      jointSec: {
        eyebrow: "অংশ ৩ • যান্ত্রিক সিনোভিয়াল অস্থিসন্ধি",
        heading: "চারটি সিনোভিয়াল অস্থিসন্ধি — জীবন্ত গতির পরিসর ও তরুণাস্থি যান্ত্রিকতা",
        subtitle:
          "অস্থির গঠন, তরুণাস্থি, সিনোভিয়াল তরল ও লিগামেন্টের কাজ দেখুন — স্বয়ংক্রিয়ভাবে চালান বা নিজেই কোণ স্লাইডার ঘোরান",
        selTitle: "অস্থিসন্ধি নির্বাচন করুন",
        angleTitle: "ইন্টারেক্টিভ গতি নিয়ন্ত্রণ",
        autoPill: "স্বয়ংক্রিয় গতি",
        manualPill: "ম্যানুয়াল কোণ",
        items: {
          ball: {
            btn: "বল ও সকেট",
            pill: "বল ও সকেট • 360° বহু-অক্ষীয়",
            hud: "বল ও সকেট সন্ধি: গোল মস্তক বাটির মতো গর্তে সব দিকে ঘুরতে পারে (কাঁধ ও নিতম্ব)",
            card1: {
              tag: "যান্ত্রিকতা • 360° সব দিকে চলন",
              title: "বল ও সকেট সন্ধি (Ball & Socket — কাঁধ ও নিতম্ব)",
              summary:
                "একটি অস্থির বলের মতো গোল প্রান্ত অন্য অস্থির বাটির মতো গর্তে (সকেট) বসানো থাকে। ফলে হাত বা পা ৩৬০° কোণে সব দিকে ঘোরানো যায়।",
              fact: "তরুণাস্থি ও সিনোভিয়াল তরল অস্থির ঘর্ষণ সম্পূর্ণ দূর করে।",
            },
            card2: {
              tag: "উদাহরণ ও স্থায়িত্ব",
              title: "কাঁধ (সর্বাধিক চলন) ও নিতম্ব (ভার বহন)",
              summary:
                "• কাঁধের সন্ধি: অগভীর সকেট হাতকে সব দিকে ঘোরানোর স্বাধীনতা দেয়।\n• নিতম্বের সন্ধি: গভীর সকেট ও দৃঢ় লিগামেন্ট হাঁটা-দৌড়ানোর সময় দেহের পুরো ভার বহন করে।",
              fact: "স্থিতিস্থাপক লিগামেন্ট সন্ধিকে স্থানচ্যুত হওয়া থেকে রক্ষা করে।",
            },
          },
          hinge: {
            btn: "কব্জা সন্ধি",
            pill: "কব্জা সন্ধি • 0°–135° এক-তলীয়",
            hud: "কব্জা সন্ধি: দরজার কব্জার মতো কেবল একটি তলেই ভাঁজ হয় ও সোজা হয় (কনুই ও হাঁটু)",
            card1: {
              tag: "যান্ত্রিকতা • এক-তলীয় ভাঁজ",
              title: "কব্জা সন্ধি (Hinge Joint — কনুই ও হাঁটু)",
              summary:
                "দরজার কব্জার মতো কেবল একটি নির্দিষ্ট তলে 0° থেকে ~135° পর্যন্ত ভাঁজ হতে ও সোজা হতে পারে।",
              fact: "বাইসেপস ও ট্রাইসেপস পেশী টেন্ডনের মাধ্যমে এই সন্ধি পরিচালনা করে।",
            },
            card2: {
              tag: "দেহে উদাহরণ",
              title: "কনুই, হাঁটু ও আঙুলের গাঁট",
              summary:
                "কনুই, হাঁটু (প্যাটেলা দ্বারা সুরক্ষিত) এবং হাত-পায়ের আঙুলের অস্থিসন্ধিতে দেখা যায়।",
              fact: "মসৃণ তরুণাস্থি দৌড়ানোর সময় আঘাত শোষণ করে।",
            },
          },
          pivot: {
            btn: "পিভট সন্ধি",
            pill: "পিভট সন্ধি • ±70° ঘূর্ণন",
            hud: "পিভট সন্ধি: বলয়াকার অ্যাটলাস, অ্যাক্সিসের খুঁটির চারপাশে ডানে-বাঁয়ে ঘোরে (ঘাড়)",
            card1: {
              tag: "যান্ত্রিকতা • অক্ষীয় ঘূর্ণন",
              title: "পিভট সন্ধি (Pivot Joint — ঘাড়: অ্যাটলাস ও অ্যাক্সিস)",
              summary:
                "অ্যাক্সিস কশেরুকার খুঁটির (Dens) চারপাশে বলয়াকার অ্যাটলাস কশেরুকা ঘুরতে পারে, ফলে মাথা ডানে-বাঁয়ে মসৃণভাবে ঘোরানো যায়।",
              fact: "এই সন্ধির জন্যই আমরা মাথা নেড়ে 'না' বলতে পারি (±70° ঘূর্ণন)।",
            },
            card2: {
              tag: "উদাহরণ ও সুরক্ষা",
              title: "ঘাড় ও অগ্রবাহুর ঘূর্ণন",
              summary:
                "ঘাড় (অ্যাটলাস–অ্যাক্সিস) এবং অগ্রবাহুতে (রেডিয়াস–আলনা) থাকে যার ফলে হাতের তালু ওল্টানো যায়।",
              fact: "লিগামেন্ট সুষুম্নাকাণ্ডকে সুরক্ষিত রেখে খুঁটিকে ধরে রাখে।",
            },
          },
          gliding: {
            btn: "গ্লাইডিং সন্ধি",
            pill: "গ্লাইডিং সন্ধি • সমতল পিছলানো",
            hud: "গ্লাইডিং সন্ধি: চ্যাপ্টা অস্থিগুলো সিনোভিয়াল তরলের ওপর পরস্পরের গায়ে পিছলে চলে (কব্জি ও গোড়ালি)",
            card1: {
              tag: "যান্ত্রিকতা • সমতল পিছলানো",
              title: "গ্লাইডিং সন্ধি (Gliding Joint — কব্জি ও গোড়ালি)",
              summary:
                "ছোট অস্থিগুলোর সমতল পৃষ্ঠ তরুণাস্থি ও সিনোভিয়াল তরলের সাহায্যে পরস্পরের ওপর মসৃণভাবে পিছলে যেতে পারে।",
              fact: "কব্জির ৮টি ক্ষুদ্র কার্পাল অস্থির সম্মিলিত চলনে কব্জি অত্যন্ত নমনীয় হয়।",
            },
            card2: {
              tag: "উদাহরণ ও কাজ",
              title: "নমনীয়তা ও ভারসাম্য",
              summary:
                "কব্জি (কার্পাল), গোড়ালি (টার্সাল) এবং কশেরুকার মাঝে এই সন্ধি থাকে।",
              fact: "অসমান জমিতে হাঁটার সময় গোড়ালির গ্লাইডিং সন্ধি ভারসাম্য রাখে।",
            },
          },
        },
        canvasLabels: {
          cartilage: "তরুণাস্থি",
          synovial: "সিনোভিয়াল তরল",
          ligament: "লিগামেন্ট",
          socket: "সকেট গর্ত",
          ballHead: "বল মস্তক",
          atlas: "অ্যাটলাস বলয়",
          dens: "অ্যাক্সিস খুঁটি",
          carpals: "কার্পাল অস্থি",
        },
      },
      boneSec: {
        eyebrow: "অংশ ৪ • জীবিত অস্থি ও অস্থিভঙ্গ মেরামত",
        heading: "জীবিত অস্থির অভ্যন্তরীণ গঠন ও ৪-ধাপের অস্থিভঙ্গ মেরামত",
        subtitle:
          "সিলেক্ট-অ্যান্ড-গ্লো দিয়ে দীর্ঘ অস্থির ৫টি জীবিত স্তর দেখুন, তারপর ৪টি ধাপে ভাঙা হাড় জোড়া লাগার প্রক্রিয়া বুঝুন",
        anatTitle: "A • জীবিত অস্থির প্রস্থচ্ছেদ (৫টি স্তর)",
        healTitle: "B • ৪-ধাপের অস্থিভঙ্গ মেরামত প্রক্রিয়া",
        healCtrlTitle: "মেরামত ধাপ নিয়ন্ত্রণ",
        layers: {
          cartilage: { name: "সন্ধি তরুণাস্থি", hud: "সন্ধি তরুণাস্থি: অস্থির প্রান্তে মসৃণ আবরণ যা সন্ধিতে ঘর্ষণ আটকায়" },
          spongy: { name: "স্পঞ্জি অস্থি", hud: "স্পঞ্জি অস্থি: হালকা জালিকাকার গঠন যা আঘাত শোষণ করে" },
          compact: { name: "নিবিড় অস্থি", hud: "নিবিড় (Compact) অস্থি: ক্যালসিয়াম ও ফসফরাসসমৃদ্ধ শক্ত বহিরাবরণ" },
          redMarrow: { name: "লাল অস্থিমজ্জা", hud: "লাল অস্থিমজ্জা: RBC, WBC ও অণুচক্রিকা তৈরির জীবিত কারখানা" },
          yellowMarrow: { name: "হলুদ অস্থিমজ্জা", hud: "হলুদ অস্থিমজ্জা: কেন্দ্রীয় গহ্বরে চর্বি (শক্তি) সঞ্চয় করে" },
        },
        boneHudDefault: "অস্থির যেকোনো স্তর গ্লো হতে দেখতে বাঁ-পাশের প্যানেল থেকে বাছুন",
        boneCard1: {
          tag: "জীবিত অঙ্গ • নিবিড় ও স্পঞ্জি অস্থি",
          title: "কম ওজনে সর্বাধিক দৃঢ়তা",
          summary:
            "দীর্ঘ অস্থির বাইরে শক্ত নিবিড় অস্থি (Compact Bone) এবং দুই প্রান্তে হালকা মৌচাকের মতো স্পঞ্জি অস্থি (Spongy Bone) থাকে।",
          fact: "জীবিত অস্থিকোষ ব্যায়াম ও চাপের সাথে অস্থিকে ক্রমাগত শক্তিশালী করে।",
        },
        boneCard2: {
          tag: "রক্তকণিকা গঠন • অস্থিমজ্জা",
          title: "লাল বনাম হলুদ অস্থিমজ্জা",
          summary:
            "• লাল অস্থিমজ্জা: প্রতি সেকেন্ডে লক্ষ লক্ষ নতুন RBC, WBC ও অণুচক্রিকা তৈরি করে।\n• হলুদ অস্থিমজ্জা: সঞ্চিত শক্তির উৎস হিসেবে চর্বি রাখে।",
          fact: "অস্থির ভেতর দিয়ে রক্তনালী প্রবাহিত হয়ে জীবিত কোষে পুষ্টি জোগায়।",
        },
        healStages: [
          { btn: "ধাপ ১", pill: "ধাপ ১ • হেমাটোমা (রক্তপিণ্ড)", hud: "ধাপ ১ (১–৩ দিন): ভাঙা স্থানে রক্ত জমাট বেঁধে সুরক্ষামূলক হেমাটোমা তৈরি হয়" },
          { btn: "ধাপ ২", pill: "ধাপ ২ • নরম তরুণাস্থি ক্যালাস", hud: "ধাপ ২ (১–৩ সপ্তাহ): তরুণাস্থি কোষ ভাঙা প্রান্ত দুটিকে নরম ক্যালাস দিয়ে জুড়ে দেয়" },
          { btn: "ধাপ ৩", pill: "ধাপ ৩ • শক্ত অস্থি ক্যালাস", hud: "ধাপ ৩ (৩–৮ সপ্তাহ): অস্টিওব্লাস্ট ক্যালসিয়াম জমিয়ে শক্ত অস্থি ক্যালাস বানায়" },
          { btn: "ধাপ ৪", pill: "ধাপ ৪ • অস্থি পুনর্গঠন", hud: "ধাপ ৪ (কয়েক মাস): অতিরিক্ত অস্থি মসৃণ হয়ে আগের মতো শক্তিশালী অস্থিতে রূপ নেয়!" },
        ],
        healCard1: {
          tag: "জৈবিক মেরামত • অস্টিওব্লাস্ট",
          title: "ভাঙা হাড় নিজে থেকেই কীভাবে জোড়া লাগে",
          summary:
            "রক্তনালীযুক্ত জীবিত কলা হওয়ায় অস্থি সম্পূর্ণ নিজে থেকেই মেরামত হতে পারে—রক্তপিণ্ড → নরম ক্যালাস → শক্ত অস্থি ক্যালাস → পুনর্গঠন।",
          fact: "প্লাস্টার ভাঙা প্রান্ত দুটিকে সোজা রাখে যাতে হাড় সঠিক আকৃতিতে জোড়া লাগে।",
        },
        healCard2: {
          tag: "শক্ত অস্থির পুষ্টি",
          title: "ক্যালসিয়াম, ফসফরাস ও ভিটামিন D",
          summary:
            "অস্থির দৃঢ়তার জন্য ক্যালসিয়াম ও ফসফরাস এবং অন্ত্র থেকে ক্যালসিয়াম শোষণের জন্য ভিটামিন D অপরিহার্য।",
          fact: "শৈশবে ভিটামিন D-এর অভাবে রিকেটস (নরম ও বাঁকা হাড়) রোগ হয়।",
        },
      },
      tissueSec: {
        eyebrow: "অংশ ৫ • NCERT নবম শ্রেণি অধ্যায় ৬ কলা",
        heading: "যোগকলা ল্যাব — অস্থি বনাম তরুণাস্থি ও লিগামেন্ট বনাম টেন্ডন",
        subtitle:
          "অস্থি ও তরুণাস্থির অণুবীক্ষণিক ধাত্র এবং লিগামেন্ট (অস্থি-অস্থি) ও টেন্ডনের (পেশী-অস্থি) যান্ত্রিক তুলনা দেখুন",
        ctrlTitle: "যোগকলার তুলনা নির্বাচন করুন",
        modes: {
          bc: {
            btn: "অস্থি বনাম তরুণাস্থি",
            pill: "অস্থি বনাম তরুণাস্থি (অণুবীক্ষণিক)",
            hud: "অস্থি = শক্ত ক্যালসিয়াম-ফসফরাস ধাত্র • তরুণাস্থি = নমনীয় প্রোটিন-শর্করা ধাত্র",
            card1: {
              tag: "NCERT নবম শ্রেণি • অস্থি কলা",
              title: "শক্ত, অনমনীয় ধাত্র (ক্যালসিয়াম ও ফসফরাস)",
              summary:
                "অস্থি একটি শক্তিশালী ও অনমনীয় যোগকলা। এর কোষগুলো ক্যালসিয়াম ও ফসফরাস যৌগ দিয়ে গঠিত শক্ত ধাত্রে প্রোথিত থাকে।",
              fact: "অস্থি দেহের মূল কাঠামো তৈরি করে ও পেশীকে অবলম্বন দেয়।",
            },
            card2: {
              tag: "NCERT নবম শ্রেণি • তরুণাস্থি কলা",
              title: "নমনীয় ধাত্রে দূরে দূরে অবস্থানরত কোষ",
              summary:
                "তরুণাস্থির কোষগুলো প্রোটিন ও শর্করার নমনীয় ধাত্রে থাকে। এটি নাকের ডগা, কানের পিনা, স্বরযন্ত্র, শ্বাসনালী ও অস্থিসন্ধির প্রান্তে থাকে।",
              fact: "NCERT পরীক্ষা: আমরা কানের পিনা (তরুণাস্থি) সহজেই ভাঁজ করতে পারি, কিন্তু হাতের হাড় বাঁকাতে পারি না!",
            },
          },
          lt: {
            btn: "লিগামেন্ট বনাম টেন্ডন",
            pill: "লিগামেন্ট (অস্থি–অস্থি) বনাম টেন্ডন (পেশী–অস্থি)",
            hud: "লিগামেন্ট = স্থিতিস্থাপক অস্থি-অস্থি বন্ধনী • টেন্ডন = দৃঢ় তন্তুময় পেশী-অস্থি রজ্জু",
            card1: {
              tag: "NCERT নবম শ্রেণি • লিগামেন্ট",
              title: "অস্থিকে অস্থির সাথে যুক্ত করে (অত্যন্ত স্থিতিস্থাপক)",
              summary:
                "দুটি অস্থিকে পরস্পরের সাথে যুক্তকারী যোগকলা হলো লিগামেন্ট। এটি অত্যন্ত স্থিতিস্থাপক, শক্তিশালী এবং এতে ধাত্রের পরিমাণ খুব কম।",
              fact: "লিগামেন্ট অস্থিসন্ধিকে স্থির রেখে নিয়ন্ত্রিত চলনে সাহায্য করে।",
            },
            card2: {
              tag: "NCERT নবম শ্রেণি • টেন্ডন",
              title: "পেশীকে অস্থির সাথে যুক্ত করে (তন্তুময় ও দৃঢ়)",
              summary:
                "টেন্ডন কঙ্কাল পেশীকে অস্থির সাথে যুক্ত করে। এটি অত্যন্ত শক্তিশালী তন্তুময় কলা যার নমনীয়তা সীমিত।",
              fact: "পেশী সংকোচনের বল টেন্ডনের মাধ্যমে অস্থিকে নড়াচড়া করায়।",
            },
          },
        },
        canvasLabels: {
          boneSide: "অস্থি (শক্ত Ca/P ধাত্র)",
          cartSide: "তরুণাস্থি (নমনীয় ধাত্র)",
          osteocyte: "অস্টিওসাইট",
          chondrocyte: "কন্ড্রোসাইট",
          ligSide: "লিগামেন্ট (অস্থি ↔ অস্থি)",
          tenSide: "টেন্ডন (পেশী ↔ অস্থি)",
          muscle: "কঙ্কাল পেশী",
          bone: "অস্থি",
        },
      },
      vaultSec: {
        eyebrow: "অংশ ৬ • পুনর্বিবেচনা ও মূল্যায়ন",
        heading: "তুলনামূলক সারণি, সরকারি NCERT প্রশ্নোত্তর ও অধ্যায় মূল্যায়ন",
        subtitle: "অস্থি, তরুণাস্থি, লিগামেন্ট ও টেন্ডনের তুলনা, পাঠ্যবইয়ের প্রশ্নোত্তর এবং ৮টি প্রশ্নের মূল্যায়ন",
        compHeading: "NCERT তুলনা: অস্থি বনাম তরুণাস্থি ও লিগামেন্ট বনাম টেন্ডন",
        compHeaders: ["কলা", "সংযোগ / অবস্থান", "ধাত্র ও নমনীয়তা", "প্রধান কাজ"],
        compRows: [
          ["অস্থি (Bone)", "সমগ্র ২০৬-অস্থির কঙ্কাল", "শক্ত, অনমনীয়; ক্যালসিয়াম ও ফসফরাস", "দেহের কাঠামো, অঙ্গ সুরক্ষা ও রক্তকণিকা গঠন"],
          ["তরুণাস্থি (Cartilage)", "সন্ধি প্রান্ত, নাক, কান, শ্বাসনালী, স্বরযন্ত্র", "নমনীয়; প্রোটিন ও শর্করা; কোষ দূরে দূরে", "সন্ধি পৃষ্ঠ মসৃণ করা ও নমনীয় অবলম্বন"],
          ["লিগামেন্ট (Ligament)", "অস্থিকে অস্থির সাথে যুক্ত করে", "অত্যন্ত স্থিতিস্থাপক, দৃঢ়, খুব কম ধাত্র", "অস্থিসন্ধিকে স্থির রাখা"],
          ["টেন্ডন (Tendon)", "পেশীকে অস্থির সাথে যুক্ত করে", "তন্তুময়, অত্যন্ত দৃঢ়, সীমিত নমনীয়তা", "পেশী বল দ্বারা অস্থি সঞ্চালন"],
        ],
        qaHeading: "সরকারি NCERT প্রশ্নোত্তর (উত্তর দেখতে ট্যাপ করুন)",
        qas: [
          {
            q: "১. অস্থি ও তরুণাস্থির মধ্যে পার্থক্য লেখো। (NCERT নবম শ্রেণি)",
            a: "অস্থি শক্ত ও অনমনীয় যোগকলা যার ধাত্র ক্যালসিয়াম ও ফসফরাস দিয়ে তৈরি। তরুণাস্থি নমনীয় যোগকলা যার ধাত্র প্রোটিন ও শর্করার তৈরি (কান, নাক, শ্বাসনালী ও সন্ধি প্রান্তে থাকে)।",
          },
          {
            q: "২. লিগামেন্ট ও টেন্ডনের মধ্যে পার্থক্য কী? (NCERT নবম শ্রেণি)",
            a: "লিগামেন্ট অস্থিকে অস্থির সাথে যুক্ত করে এবং অত্যন্ত স্থিতিস্থাপক। টেন্ডন পেশীকে অস্থির সাথে যুক্ত করে এবং শক্তিশালী তন্তুময় (কম নমনীয়)।",
          },
          {
            q: "৩. আমরা কানের তরুণাস্থি সহজেই ভাঁজ করতে পারি, কিন্তু হাতের হাড় বাঁকাতে পারি না কেন?",
            a: "তরুণাস্থির ধাত্র প্রোটিন ও শর্করায় গঠিত বলে নমনীয়, কিন্তু হাতের অস্থি ক্যালসিয়াম ও ফসফরাসে গঠিত বলে শক্ত ও অনমনীয়।",
          },
          {
            q: "৪. অক্ষীয় কঙ্কাল ও উপাঙ্গীয় কঙ্কালের মধ্যে পার্থক্য লেখো।",
            a: "অক্ষীয় কঙ্কাল (৮০টি অস্থি) করোটি, মেরুদণ্ড ও বক্ষপিঞ্জর নিয়ে গঠিত কেন্দ্রীয় অক্ষ। উপাঙ্গীয় কঙ্কাল (১২৬টি অস্থি) হাত-পা ও চক্র নিয়ে গঠিত চলনশীল অংশ।",
          },
          {
            q: "৫. বল ও সকেট সন্ধি এবং কব্জা সন্ধির তুলনা করো।",
            a: "বল ও সকেট সন্ধি (কাঁধ, নিতম্ব) সব দিকে ৩৬০° ঘুরতে পারে, কিন্তু কব্জা সন্ধি (কনুই, হাঁটু) কেবল একটি তলেই ভাঁজ হয় ও সোজা হয়।",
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
              q: "অস্থির শক্ত, অনমনীয় ধাত্র কোন দুটি খনিজ যৌগে সমৃদ্ধ?",
              options: ["লোহা ও আয়োডিন", "ক্যালসিয়াম ও ফসফরাস", "সোডিয়াম ও পটাশিয়াম", "ম্যাগনেশিয়াম ও সালফার"],
              answer: 1,
              explain: "NCERT নবম শ্রেণি অনুযায়ী অস্থির ধাত্র ক্যালসিয়াম ও ফসফরাস যৌগ দিয়ে গঠিত।",
            },
            {
              q: "কোন স্থিতিস্থাপক যোগকলা একটি অস্থিকে অন্য অস্থির সাথে যুক্ত করে?",
              options: ["টেন্ডন", "লিগামেন্ট", "অ্যারিওলার কলা", "মেদকলা"],
              answer: 1,
              explain: "লিগামেন্ট অস্থিকে অস্থির সাথে যুক্ত করে।",
            },
            {
              q: "পেশীকে অস্থির সাথে যুক্তকারী দৃঢ় তন্তুময় কলাটির নাম কী?",
              options: ["লিগামেন্ট", "তরুণাস্থি", "টেন্ডন", "রক্ত"],
              answer: 2,
              explain: "টেন্ডন পেশীকে অস্থির সাথে যুক্ত করে।",
            },
            {
              q: "প্রাপ্তবয়স্ক মানব কঙ্কালে অক্ষীয় ও উপাঙ্গীয় অস্থির সংখ্যা কত?",
              options: ["৮০ অক্ষীয় + ১২৬ উপাঙ্গীয়", "১২৬ অক্ষীয় + ৮০ উপাঙ্গীয়", "১০০ + ১০৬", "৬০ + ১৪৬"],
              answer: 0,
              explain: "মোট ২০৬টি অস্থি = ৮০টি অক্ষীয় + ১২৬টি উপাঙ্গীয়।",
            },
            {
              q: "কনুই ও হাঁটুতে কোন অস্থিসন্ধি থাকে যা কেবল একটি তলেই ভাঁজ হয়?",
              options: ["বল ও সকেট", "কব্জা সন্ধি (Hinge)", "পিভট সন্ধি", "গ্লাইডিং সন্ধি"],
              answer: 1,
              explain: "কব্জা সন্ধি দরজার কব্জার মতো কেবল একটি তলে ভাঁজ হয়।",
            },
            {
              q: "ঘাড়ের পিভট সন্ধি (Pivot Joint) কোন দুটি কশেরুকার মাঝে থাকে?",
              options: ["ফিমার ও টিবিয়া", "অ্যাটলাস ও অ্যাক্সিস", "হিউমেরাস ও আলনা", "পাঁজর ও স্টার্নাম"],
              answer: 1,
              explain: "অ্যাটলাস বলয় অ্যাক্সিসের খুঁটির চারপাশে ঘোরে।",
            },
            {
              q: "অস্থির ভেতরে নতুন RBC, WBC ও অণুচক্রিকা কোথায় তৈরি হয়?",
              options: ["তরুণাস্থি", "হলুদ অস্থিমজ্জা", "লাল অস্থিমজ্জা", "লিগামেন্ট"],
              answer: 2,
              explain: "লাল অস্থিমজ্জায় (Red Bone Marrow) রক্তকণিকা তৈরি হয়।",
            },
            {
              q: "নিচের কোন স্থানে তরুণাস্থি (Cartilage) থাকে না?",
              options: ["কানের পিনা", "নাকের ডগা", "শ্বাসনালীর বলয়", "ফিমারের শক্ত মধ্যভাগ"],
              answer: 3,
              explain: "ফিমারের মধ্যভাগ নিবিড় অস্থি (Compact Bone) দিয়ে তৈরি।",
            },
          ],
        },
      },
    },
  };

  const ui = {
    skelDiv: "all", // "all" | "axial" | "appendicular"
    skelGlow: "skull",

    joint: "ball", // "ball" | "hinge" | "pivot" | "gliding"
    jointAuto: true,
    jointAngle: 50, // 0..100 slider
    jointPaused: false,
    jointSlow: false,

    boneGlow: "redMarrow",
    bonePaused: false,

    healStage: 0, // 0..3
    healAuto: true,
    healPaused: false,

    tissueMode: "bc", // "bc" | "lt"
    tissuePaused: false,

    openQA: 0,
    quizQ: 0,
    quizOpt: null,
    quizScore: 0,
    quizDone: false,
  };

  function getSD() {
    const lang = BL.getState().lang;
    return SK_DICT[lang] || SK_DICT.en;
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

  function drawSculptedBone(ctx, x1, y1, x2, y2, thickness, isLight) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    const r = thickness / 2;

    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, isLight ? "#f8fafc" : "#f1f5f9");
    g.addColorStop(0.55, isLight ? "#e2e8f0" : "#cbd5e1");
    g.addColorStop(1, isLight ? "#94a3b8" : "#64748b");

    ctx.fillStyle = g;
    ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
    ctx.lineWidth = 1.6;

    ctx.beginPath();
    ctx.moveTo(0, -r * 0.72);
    ctx.quadraticCurveTo(len * 0.5, -r * 0.52, len, -r * 0.78);
    ctx.arc(len, 0, r * 0.85, -Math.PI / 2, Math.PI / 2);
    ctx.quadraticCurveTo(len * 0.5, r * 0.52, 0, r * 0.72);
    ctx.arc(0, 0, r * 0.85, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================
  // RENDER ALL 6 STRUCTURED NCERT SECTIONS
  // =========================================================
  function renderGuide() {
    const sd = getSD();
    const el = document.getElementById("guide-cards");
    if (!el) return;
    el.innerHTML = "";
    sd.guide.cards.forEach((c) => {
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

  function renderSkelPanel() {
    const panel = document.getElementById("skel-label-panel");
    if (!panel) return;
    const sd = getSD();
    const regs = sd.skelSec.regions;
    const keys = ["skull", "spine", "ribs", "pelvis", "arms", "legs"];

    panel.innerHTML = `<div class="label-panel-title">${sd.panelTitles.skel}</div>`;
    keys.forEach((k) => {
      const r = regs[k];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `glow-sel-btn${ui.skelGlow === k ? " active" : ""}`;
      btn.innerHTML = `<span class="sub-dot" style="background:${r.div === "axial" ? "#38bdf8" : "#fbbf24"};"></span><span>${r.name}</span>`;
      btn.addEventListener("click", () => {
        ui.skelGlow = ui.skelGlow === k ? null : k;
        renderSkelPanel();
      });
      panel.appendChild(btn);
    });
  }

  function renderSkelSection() {
    const sd = getSD();
    renderSkelPanel();

    const fObj = sd.skelSec.filters[ui.skelDiv] || sd.skelSec.filters.all;
    const pill = document.getElementById("skel-filter-pill");
    if (pill) pill.textContent = fObj.pill;

    ["all", "axial", "appendicular"].forEach((k) => {
      const lbl = document.getElementById(`lbl-sdiv-${k}`);
      if (lbl) lbl.textContent = sd.skelSec.filters[k].btn;
      const btn = document.getElementById(`btn-sdiv-${k}`);
      if (btn) btn.classList.toggle("active", ui.skelDiv === k);
    });

    const reader = document.getElementById("skel-reader-body");
    if (reader) {
      reader.innerHTML = `<h3 class="detail-title" style="margin-top:0">${sd.skelSec.readerHeading}</h3>`;
      sd.skelSec.notes.forEach((n) => {
        const div = document.createElement("div");
        div.className = "chapter-sec";
        div.innerHTML = `<h3>${n.title}</h3><div style="margin-top:6px;font-size:13.5px;line-height:1.68">${n.html}</div>`;
        reader.appendChild(div);
      });
    }
  }

  function renderJointSection() {
    const sd = getSD();
    const jObj = sd.jointSec.items[ui.joint] || sd.jointSec.items.ball;

    const pill = document.getElementById("joint-active-pill");
    if (pill) pill.textContent = jObj.pill;

    ["ball", "hinge", "pivot", "gliding"].forEach((k) => {
      const lbl = document.getElementById(`lbl-jt-${k}`);
      if (lbl) lbl.textContent = sd.jointSec.items[k].btn;
      const btn = document.getElementById(`btn-jt-${k}`);
      if (btn) btn.classList.toggle("active", ui.joint === k);
    });

    const aPill = document.getElementById("joint-angle-pill");
    if (aPill) {
      aPill.textContent = ui.jointAuto
        ? sd.jointSec.autoPill
        : `${sd.jointSec.manualPill} • ${ui.jointAngle}%`;
    }
    const autoBtn = document.getElementById("btn-joint-auto");
    if (autoBtn) {
      autoBtn.textContent = sd.toggles.auto;
      autoBtn.classList.toggle("active", ui.jointAuto);
    }

    renderDetailCard("joint-card-1", jObj.card1, "⚙️");
    renderDetailCard("joint-card-2", jObj.card2, "🦴");
  }

  function renderBonePanel() {
    const panel = document.getElementById("bone-label-panel");
    if (!panel) return;
    const sd = getSD();
    const ls = sd.boneSec.layers;
    const items = [
      { key: "cartilage", label: ls.cartilage.name, dot: "#38bdf8" },
      { key: "spongy", label: ls.spongy.name, dot: "#fb923c" },
      { key: "compact", label: ls.compact.name, dot: "#e2e8f0" },
      { key: "redMarrow", label: ls.redMarrow.name, dot: "#fb7185" },
      { key: "yellowMarrow", label: ls.yellowMarrow.name, dot: "#facc15" },
    ];

    panel.innerHTML = `<div class="label-panel-title">${sd.panelTitles.bone}</div>`;
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `glow-sel-btn${ui.boneGlow === it.key ? " active" : ""}`;
      btn.innerHTML = `<span class="sub-dot" style="background:${it.dot};"></span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        ui.boneGlow = ui.boneGlow === it.key ? null : it.key;
        renderBonePanel();
      });
      panel.appendChild(btn);
    });
  }

  function renderBoneSection() {
    const sd = getSD();
    renderBonePanel();
    renderDetailCard("bone-card-1", sd.boneSec.boneCard1, "🦴");
    renderDetailCard("bone-card-2", sd.boneSec.boneCard2, "🩸");
    renderDetailCard("heal-card-1", sd.boneSec.healCard1, "🩹");
    renderDetailCard("heal-card-2", sd.boneSec.healCard2, "☀️");

    const stObj = sd.boneSec.healStages[ui.healStage] || sd.boneSec.healStages[0];
    const pill = document.getElementById("heal-stage-pill");
    if (pill) pill.textContent = stObj.pill;

    sd.boneSec.healStages.forEach((s, idx) => {
      const b = document.getElementById(`btn-hs-${idx}`);
      if (b) {
        b.textContent = s.btn;
        b.classList.toggle("active", !ui.healAuto && ui.healStage === idx);
      }
    });
    const autoBtn = document.getElementById("btn-heal-auto");
    if (autoBtn) {
      autoBtn.textContent = sd.toggles.auto;
      autoBtn.classList.toggle("active", ui.healAuto);
    }
  }

  function renderTissueSection() {
    const sd = getSD();
    const mObj = sd.tissueSec.modes[ui.tissueMode] || sd.tissueSec.modes.bc;

    const pill = document.getElementById("tissue-active-pill");
    if (pill) pill.textContent = mObj.pill;

    ["bc", "lt"].forEach((k) => {
      const lbl = document.getElementById(`lbl-tm-${k}`);
      if (lbl) lbl.textContent = sd.tissueSec.modes[k].btn;
      const btn = document.getElementById(`btn-tm-${k}`);
      if (btn) btn.classList.toggle("active", ui.tissueMode === k);
    });

    renderDetailCard("tissue-card-1", mObj.card1, "🔬");
    renderDetailCard("tissue-card-2", mObj.card2, "🧬");
  }

  function renderVaultSection() {
    const sd = getSD();

    const tblWrap = document.getElementById("skeletal-comp-table");
    if (tblWrap) {
      const h = sd.vaultSec.compHeaders;
      const rowsHtml = sd.vaultSec.compRows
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
      sd.vaultSec.qas.forEach((item, idx) => {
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

    const qBoxEl = document.getElementById("sk-quiz-box");
    if (!qBoxEl) return;
    const quizObj = sd.vaultSec.quiz;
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
        <button id="btn-sk-quiz-restart" type="button" class="secondary-cta" style="margin-top:14px">${quizObj.restartBtn}</button>
      `;
      qBoxEl.appendChild(doneBox);
      const rst = document.getElementById("btn-sk-quiz-restart");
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
        <button id="btn-sk-quiz-next" type="button" class="secondary-cta" style="margin-top:10px">${quizObj.nextBtn}</button>
      `;
      qBoxEl.appendChild(fb);
      const nxt = document.getElementById("btn-sk-quiz-next");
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
    const sd = getSD();
    const isFs = Boolean(document.fullscreenElement);
    document.querySelectorAll("[data-fs-label]").forEach((el) => {
      el.textContent = isFs ? sd.toggles.fsExit : sd.toggles.fsEnter;
    });
  }

  function syncSkUI() {
    const sd = getSD();
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("sk-chapter-badge", sd.chapterBadge);
    setText("sk-title", sd.title);
    setText("sk-subtitle", sd.subtitle);

    setText("jmp-guide", sd.jump.guide);
    setText("jmp-skeleton", sd.jump.skeleton);
    setText("jmp-joints", sd.jump.joints);
    setText("jmp-bone", sd.jump.bone);
    setText("jmp-tissue", sd.jump.tissue);
    setText("jmp-vault", sd.jump.vault);

    setText("guide-eyebrow", sd.guide.eyebrow);
    setText("guide-heading", sd.guide.heading);
    setText("guide-intro", sd.guide.intro);

    setText("skel-eyebrow", sd.skelSec.eyebrow);
    setText("skel-heading", sd.skelSec.heading);
    setText("skel-subtitle", sd.skelSec.subtitle);
    setText("lbl-skel-filter-title", sd.skelSec.filterTitle);
    setText("lbl-stat-total", sd.skelSec.stats.total);
    setText("lbl-stat-axial", sd.skelSec.stats.axial);
    setText("lbl-stat-app", sd.skelSec.stats.app);

    setText("joint-eyebrow", sd.jointSec.eyebrow);
    setText("joint-heading", sd.jointSec.heading);
    setText("joint-subtitle", sd.jointSec.subtitle);
    setText("lbl-joint-sel-title", sd.jointSec.selTitle);
    setText("lbl-joint-angle-title", sd.jointSec.angleTitle);

    const spdBtn = document.getElementById("btn-joint-speed");
    if (spdBtn) {
      spdBtn.classList.toggle("active-accent", ui.jointSlow);
      spdBtn.setAttribute("aria-pressed", String(ui.jointSlow));
    }
    setText("lbl-joint-speed", ui.jointSlow ? sd.toggles.slowOn : sd.toggles.slowOff);

    setText("bone-eyebrow", sd.boneSec.eyebrow);
    setText("bone-heading", sd.boneSec.heading);
    setText("bone-subtitle", sd.boneSec.subtitle);
    setText("lbl-bone-anat-title", sd.boneSec.anatTitle);
    setText("lbl-heal-title", sd.boneSec.healTitle);
    setText("lbl-heal-ctrl", sd.boneSec.healCtrlTitle);

    setText("tissue-eyebrow", sd.tissueSec.eyebrow);
    setText("tissue-heading", sd.tissueSec.heading);
    setText("tissue-subtitle", sd.tissueSec.subtitle);
    setText("lbl-tissue-ctrl", sd.tissueSec.ctrlTitle);

    setText("vault-eyebrow", sd.vaultSec.eyebrow);
    setText("vault-heading", sd.vaultSec.heading);
    setText("vault-subtitle", sd.vaultSec.subtitle);
    setText("comp-heading", sd.vaultSec.compHeading);
    setText("qa-heading", sd.vaultSec.qaHeading);

    const syncPause = (id, paused) => {
      const b = document.getElementById(id);
      if (b) {
        b.innerHTML = paused
          ? `▶ <span>${sd.toggles.play}</span>`
          : `⏸ <span>${sd.toggles.pause}</span>`;
      }
    };
    syncPause("btn-joint-pause", ui.jointPaused);
    syncPause("btn-bone-pause", ui.bonePaused);
    syncPause("btn-heal-pause", ui.healPaused);
    syncPause("btn-tissue-pause", ui.tissuePaused);

    syncFullscreenLabels();
    renderGuide();
    renderSkelSection();
    renderJointSection();
    renderBoneSection();
    renderTissueSection();
    renderVaultSection();
  }

  // =========================================================
  // CANVAS 1: 206-BONE AXIAL & APPENDICULAR SKELETON ATLAS
  // =========================================================
  function startSkeletonCanvas() {
    const canvas = document.getElementById("skel-canvas");
    const box = document.getElementById("skel-canvas-box");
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

    let lastTime = performance.now();
    let elapsed = 0;

    function frame(now) {
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const sd = getSD();
        const div = ui.skelDiv;
        const g = ui.skelGlow;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const gold = "#fbbf24";
        const boneFill = isLight ? "#cbd5e1" : "#e2e8f0";
        const textCol = isLight ? "#162235" : "#e6effa";
        const glowPulse = 14 + Math.sin(elapsed * 6) * 5;

        const axialAlpha = div === "appendicular" ? 0.22 : 1;
        const appAlpha = div === "axial" ? 0.22 : 1;
        const isG = (k) => g === k;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // 1. AXIAL: SKULL
        ctx.save();
        ctx.globalAlpha = axialAlpha;
        if (isG("skull")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("skull") ? blue : boneFill;
        ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(200, 54, 21, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Jaw & Eye sockets
        ctx.fillStyle = isLight ? "#1e293b" : "#0f172a";
        drawDot(ctx, 192, 52, 4, ctx.fillStyle);
        drawDot(ctx, 208, 52, 4, ctx.fillStyle);
        ctx.restore();

        // 2. AXIAL: VERTEBRAL COLUMN (SPINE)
        ctx.save();
        ctx.globalAlpha = axialAlpha;
        if (isG("spine")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("spine") ? blue : boneFill;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(200, 78);
        ctx.lineTo(200, 214);
        ctx.stroke();
        for (let vy = 84; vy <= 208; vy += 11) {
          ctx.fillStyle = isG("spine") ? "#bae6fd" : "#94a3b8";
          ctx.fillRect(194, vy, 12, 4);
        }
        ctx.restore();

        // 3. AXIAL: RIB CAGE & STERNUM
        ctx.save();
        ctx.globalAlpha = axialAlpha;
        if (isG("ribs")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("ribs") ? blue : boneFill;
        ctx.lineWidth = 3.2;
        for (let i = 0; i < 6; i++) {
          const ry = 104 + i * 13;
          const rw = 34 + Math.sin((i / 5) * Math.PI) * 14;
          ctx.beginPath();
          ctx.moveTo(200, ry);
          ctx.bezierCurveTo(200 - rw, ry - 4, 200 - rw, ry + 10, 200 - 8, ry + 8);
          ctx.moveTo(200, ry);
          ctx.bezierCurveTo(200 + rw, ry - 4, 200 + rw, ry + 10, 200 + 8, ry + 8);
          ctx.stroke();
        }
        // Sternum
        ctx.fillStyle = isG("ribs") ? "#7dd3fc" : boneFill;
        ctx.fillRect(196, 100, 8, 56);
        ctx.restore();

        // 4. APPENDICULAR: PELVIC GIRDLE
        ctx.save();
        ctx.globalAlpha = appAlpha;
        if (isG("pelvis")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("pelvis") ? gold : boneFill;
        ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(180, 224, 18, 13, -0.35, 0, Math.PI * 2);
        ctx.ellipse(220, 224, 18, 13, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 5. APPENDICULAR: UPPER LIMBS & CLAVICLES
        ctx.save();
        ctx.globalAlpha = appAlpha;
        if (isG("arms")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("arms") ? gold : boneFill;
        ctx.lineWidth = 5.5;
        // Clavicles
        ctx.beginPath();
        ctx.moveTo(200, 96);
        ctx.lineTo(148, 102);
        ctx.moveTo(200, 96);
        ctx.lineTo(252, 102);
        // Left Arm (Humerus -> Forearm)
        ctx.moveTo(148, 104);
        ctx.lineTo(132, 168);
        ctx.lineTo(122, 232);
        // Right Arm
        ctx.moveTo(252, 104);
        ctx.lineTo(268, 168);
        ctx.lineTo(278, 232);
        ctx.stroke();
        // Joint Dots
        [[148, 104], [132, 168], [252, 104], [268, 168]].forEach(([jx, jy]) => {
          drawDot(ctx, jx, jy, 4.5, isG("arms") ? "#fef08a" : "#38bdf8", "#ffffff", 1);
        });
        ctx.restore();

        // 6. APPENDICULAR: LOWER LIMBS (FEMUR, PATELLA, TIBIA/FIBULA)
        ctx.save();
        ctx.globalAlpha = appAlpha;
        if (isG("legs")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("legs") ? gold : boneFill;
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(176, 232);
        ctx.lineTo(170, 304);
        ctx.lineTo(168, 366);
        ctx.moveTo(224, 232);
        ctx.lineTo(230, 304);
        ctx.lineTo(232, 366);
        ctx.stroke();
        // Kneecaps (Patella)
        drawDot(ctx, 170, 304, 5.5, isG("legs") ? "#fef08a" : "#38bdf8", "#ffffff", 1);
        drawDot(ctx, 230, 304, 5.5, isG("legs") ? "#fef08a" : "#38bdf8", "#ffffff", 1);
        ctx.restore();

        // Bottom HUD
        const hudTxt = g && sd.skelSec.regions[g] ? sd.skelSec.regions[g].hud : sd.skelSec.hudDefault;
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = g ? gold : isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
        ctx.lineWidth = g ? 1.3 : 1;
        ctx.beginPath();
        ctx.roundRect(8, 384, 384, 46, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.1px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🦴 ${hudTxt}`, 200, 411);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 2: EXTRAORDINARY 4 MECHANICAL SYNOVIAL JOINTS
  //   - 3D-shaded sculpted bones, glowing articular cartilage,
  //     synovial fluid capsule shimmer, elastic ligaments,
  //     live degree protractors, & Manual Angle Slider support!
  // =========================================================
  function startJointCanvas() {
    const canvas = document.getElementById("joint-canvas");
    const box = document.getElementById("joint-canvas-box");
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
        if (!ui.jointPaused && ui.jointAuto) {
          elapsed += dt * (ui.jointSlow ? 0.45 : 1.0);
        }

        const isLight = BL.getState().theme === "light";
        const sd = getSD();
        const jl = sd.jointSec.canvasLabels;
        const j = ui.joint;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const mint = "#56c99b";
        const gold = "#fbbf24";
        const purple = "#c084fc";
        const textCol = isLight ? "#162235" : "#e6effa";

        // Normalized motion parameter u in [0, 1]
        const u = ui.jointAuto ? (Math.sin(elapsed * 2.0) + 1) / 2 : ui.jointAngle / 100;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (j === "ball") {
          // 1. BALL & SOCKET JOINT (3D Multi-Axial Orbit + Synovial Capsule + Ligaments)
          const cx = 196;
          const cy = 186;
          const theta = ui.jointAuto ? elapsed * 1.8 : (u - 0.5) * Math.PI * 1.4;
          const swingAng = Math.sin(theta) * 0.72;
          const depthZ = Math.cos(theta); // simulates 3D circumduction depth!

          // Synovial Fluid Capsule Aura
          const capG = ctx.createRadialGradient(cx, cy, 12, cx, cy, 62);
          capG.addColorStop(0, "rgba(56,189,248,0.34)");
          capG.addColorStop(1, "rgba(56,189,248,0)");
          ctx.fillStyle = capG;
          ctx.beginPath();
          ctx.arc(cx, cy, 62, 0, Math.PI * 2);
          ctx.fill();

          // Cupped Socket Bone (Pelvis / Scapula)
          ctx.fillStyle = isLight ? "#cbd5e1" : "#94a3b8";
          ctx.strokeStyle = isLight ? "#475569" : "#e2e8f0";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 48, Math.PI * 0.52, Math.PI * 1.48);
          ctx.lineTo(cx - 56, cy - 52);
          ctx.lineTo(cx - 88, cy - 22);
          ctx.lineTo(cx - 88, cy + 22);
          ctx.lineTo(cx - 56, cy + 52);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Glowing Articular Cartilage lining the Socket
          ctx.strokeStyle = blue;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(cx, cy, 43, Math.PI * 0.56, Math.PI * 1.44);
          ctx.stroke();

          // 3D Multi-Axial Orbital Guide Ring
          ctx.strokeStyle = "rgba(56,189,248,0.45)";
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.ellipse(cx + 128, cy, 34, 86, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Rotating Ball Head & Sculpted Femur/Humerus Shaft
          const bx = cx + Math.cos(swingAng) * 134;
          const by = cy + Math.sin(swingAng) * 112;
          drawSculptedBone(ctx, cx + 10, cy, bx, by, 24 + depthZ * 3, isLight);

          // Spherical Ball Head with Articular Cartilage Cap
          const bGrad = ctx.createRadialGradient(cx + 2, cy - 8, 4, cx + 8, cy, 32);
          bGrad.addColorStop(0, "#ffffff");
          bGrad.addColorStop(0.65, "#cbd5e1");
          bGrad.addColorStop(1, "#64748b");
          ctx.fillStyle = bGrad;
          ctx.strokeStyle = blue;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(cx + 8, cy, 30, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Dynamic Elastic Ligaments wrapping across the capsule
          ctx.strokeStyle = gold;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(cx - 12, cy - 42);
          ctx.quadraticCurveTo(cx + 28, cy - 28, cx + 48 + Math.cos(swingAng) * 16, cy - 12 + Math.sin(swingAng) * 18);
          ctx.moveTo(cx - 12, cy + 42);
          ctx.quadraticCurveTo(cx + 28, cy + 28, cx + 48 + Math.cos(swingAng) * 16, cy + 12 + Math.sin(swingAng) * 18);
          ctx.stroke();

          drawPillTag(ctx, 118, 84, jl.socket, blue, isLight, 7.6);
          drawPillTag(ctx, 210, 108, jl.ligament, gold, isLight, 7.6);
          drawPillTag(ctx, 354, 78, "360° Multi-Axial", blue, isLight, 8);
        } else if (j === "hinge") {
          // 2. HINGE JOINT (Elbow/Knee with Live Degree Protractor 0°–135° & Tendon Pull)
          const cx = 220;
          const cy = 224;
          const deg = Math.round(u * 135);
          const rad = (-deg * Math.PI) / 180;

          // Live Degree Protractor Arc
          ctx.strokeStyle = "rgba(86,201,155,0.45)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 96, -Math.PI * 0.78, 0.04);
          ctx.stroke();

          // Swept Angle Sector
          ctx.fillStyle = "rgba(86,201,155,0.14)";
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, 96, rad, 0);
          ctx.closePath();
          ctx.fill();

          // Fixed Upper Bone (Humerus)
          drawSculptedBone(ctx, cx, 78, cx, cy, 28, isLight);

          // Moving Forearm Bone (Ulna/Radius) flexing strictly in 1 plane!
          const fx = cx + Math.cos(rad) * 144;
          const fy = cy + Math.sin(rad) * 144;
          drawSculptedBone(ctx, cx, cy, fx, fy, 24, isLight);

          // Glowing Synovial Capsule & Articular Cartilage at Hinge Pivot
          drawDot(ctx, cx, cy, 26, "rgba(56,189,248,0.22)", blue, 2);
          drawDot(ctx, cx, cy, 14, "#e2e8f0", mint, 2.5);

          // Pulling Tendon from upper arm to forearm
          ctx.strokeStyle = gold;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(cx + 18, 124);
          ctx.lineTo(cx + Math.cos(rad) * 44, cy + Math.sin(rad) * 44);
          ctx.stroke();

          drawPillTag(ctx, 362, 108, `${deg}° (Single Plane)`, mint, isLight, 8.5);
          drawPillTag(ctx, 134, 224, jl.cartilage, blue, isLight, 7.6);
        } else if (j === "pivot") {
          // 3. PIVOT JOINT (Top-Down Atlas Ring Rotating Around Axis Peg + Compass Arc ±70°)
          const cx = 240;
          const cy = 192;
          const rotDeg = Math.round((u - 0.5) * 140); // -70° to +70°
          const rotRad = (rotDeg * Math.PI) / 180;

          // Rotational Compass Arc
          ctx.strokeStyle = "rgba(251,191,36,0.45)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 106, -Math.PI * 0.9, -Math.PI * 0.1);
          ctx.stroke();

          // Rotating Ring-Shaped Atlas Vertebra
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rotRad);
          ctx.fillStyle = isLight ? "rgba(203,213,225,0.85)" : "rgba(226,232,240,0.24)";
          ctx.strokeStyle = isLight ? "#334155" : "#e2e8f0";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 74, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Transverse Processes (Wing-like bone projections rotating visibly!)
          ctx.fillStyle = isLight ? "#cbd5e1" : "#cbd5e1";
          ctx.beginPath();
          ctx.roundRect(-102, -14, 34, 28, 10);
          ctx.roundRect(68, -14, 34, 28, 10);
          ctx.roundRect(-14, -96, 28, 28, 8);
          ctx.fill();
          ctx.stroke();

          // Inner Spinal Canal Hole
          ctx.fillStyle = isLight ? "#f8fafc" : "#071120";
          ctx.beginPath();
          ctx.arc(0, 12, 40, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Transverse Ligament holding the Dens peg tightly
          ctx.strokeStyle = gold;
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.moveTo(-36, -6);
          ctx.quadraticCurveTo(0, 12, 36, -6);
          ctx.stroke();
          ctx.restore();

          // Central Stationary Peg (Dens of Axis) with Cartilage Rim
          drawDot(ctx, cx, cy - 22, 22, "rgba(56,189,248,0.28)", blue, 2.5);
          drawDot(ctx, cx, cy - 22, 15, "#f8fafc", gold, 2);

          drawPillTag(ctx, 240, 62, `${rotDeg > 0 ? "+" : ""}${rotDeg}° Rotation`, gold, isLight, 8.5);
          drawPillTag(ctx, 110, 106, jl.dens, blue, isLight, 7.6);
          drawPillTag(ctx, 376, 106, jl.atlas, gold, isLight, 7.6);
        } else {
          // 4. GLIDING JOINT (Interlocking Faceted Wrist Carpals Sliding on Synovial Cushions)
          const slideX = (u - 0.5) * 44;
          const slideY = Math.sin(u * Math.PI) * 12;

          // Synovial Fluid Cushion Band between Upper & Lower Carpal Rows
          ctx.fillStyle = "rgba(56,189,248,0.22)";
          ctx.strokeStyle = blue;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(76, 168, 328, 34, 14);
          ctx.fill();
          ctx.stroke();

          // Top Row of Faceted Carpal Bones (Sliding smoothly right/left)
          const topX = [118, 200, 282, 362];
          topX.forEach((bx) => {
            ctx.fillStyle = isLight ? "#e2e8f0" : "#cbd5e1";
            ctx.strokeStyle = purple;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(bx - 34 + slideX, 114 - slideY * 0.3, 68, 52, 14);
            ctx.fill();
            ctx.stroke();
            // Articular Cartilage bottom rim
            ctx.strokeStyle = blue;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(bx - 26 + slideX, 166 - slideY * 0.3);
            ctx.lineTo(bx + 26 + slideX, 166 - slideY * 0.3);
            ctx.stroke();
          });

          // Bottom Row of Faceted Carpal Bones (Sliding smoothly in opposite phase)
          const botX = [138, 224, 310];
          botX.forEach((bx) => {
            ctx.fillStyle = isLight ? "#cbd5e1" : "#94a3b8";
            ctx.strokeStyle = purple;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(bx - 38 - slideX * 0.5, 204 + slideY * 0.3, 76, 54, 14);
            ctx.fill();
            ctx.stroke();
            // Articular Cartilage top rim
            ctx.strokeStyle = blue;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(bx - 28 - slideX * 0.5, 204 + slideY * 0.3);
            ctx.lineTo(bx + 28 - slideX * 0.5, 204 + slideY * 0.3);
            ctx.stroke();
          });

          drawPillTag(ctx, 240, 74, jl.carpals, purple, isLight, 8);
          drawPillTag(ctx, 240, 290, `${jl.synovial} + ${jl.cartilage}`, blue, isLight, 7.6);
        }

        // Bottom HUD
        const hudTxt = sd.jointSec.items[j].hud;
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(12, 336, 456, 48, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.8px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`⚙️ ${hudTxt}`, 240, 364);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 3: LIVING BONE CROSS-SECTION (5 SELECT & GLOW LAYERS)
  // =========================================================
  function startBoneCanvas() {
    const canvas = document.getElementById("bone-canvas");
    const box = document.getElementById("bone-canvas-box");
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const LOG_W = 400;
    const LOG_H = 360;
    let width = LOG_W;
    let height = LOG_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = box.getBoundingClientRect();
      width = Math.max(220, r.width || LOG_W);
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
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.bonePaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const sd = getSD();
        const g = ui.boneGlow;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const rose = "#fb7185";
        const gold = "#facc15";
        const orange = "#fb923c";
        const textCol = isLight ? "#162235" : "#e6effa";
        const glowPulse = 14 + Math.sin(elapsed * 7) * 5;
        const isG = (k) => g === k;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // 1. Compact Bone Outer Shaft
        ctx.save();
        if (isG("compact")) { ctx.shadowColor = "#fef08a"; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("compact") ? "#fef08a" : isLight ? "#cbd5e1" : "#e2e8f0";
        ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(146, 108, 108, 178, 22);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 2. Spongy Bone Epiphysis (Top & Bottom Bulbous Ends)
        ctx.save();
        if (isG("spongy")) { ctx.shadowColor = orange; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("spongy") ? orange : "#fdba74";
        ctx.strokeStyle = "#ea580c";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(200, 92, 68, 38, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Honeycomb pores inside spongy bone
        for (let px = 154; px <= 246; px += 18) {
          drawDot(ctx, px, 90 + Math.sin(px) * 10, 4.5, "rgba(124,45,18,0.35)");
        }
        ctx.restore();

        // 3. Articular Cartilage Cap (Glossy Blue Rim on Top)
        ctx.save();
        if (isG("cartilage")) { ctx.shadowColor = blue; ctx.shadowBlur = glowPulse; }
        ctx.strokeStyle = isG("cartilage") ? "#7dd3fc" : blue;
        ctx.lineWidth = isG("cartilage") ? 11 : 8;
        ctx.beginPath();
        ctx.arc(200, 96, 66, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        ctx.restore();

        // 4. Red Bone Marrow (Upper Spongy Core — Animated Blood Cells!)
        ctx.save();
        if (isG("redMarrow")) { ctx.shadowColor = rose; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("redMarrow") ? rose : "rgba(225,29,72,0.72)";
        ctx.beginPath();
        ctx.ellipse(200, 104, 38, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 6; i++) {
          const rx = 172 + ((elapsed * 22 + i * 11) % 56);
          const ry = 104 + Math.sin(elapsed * 4 + i) * 6;
          drawDot(ctx, rx, ry, 2.8, "#fecdd3");
        }
        ctx.restore();

        // 5. Yellow Bone Marrow (Central Medullary Cavity)
        ctx.save();
        if (isG("yellowMarrow")) { ctx.shadowColor = gold; ctx.shadowBlur = glowPulse; }
        ctx.fillStyle = isG("yellowMarrow") ? "#fef08a" : gold;
        ctx.strokeStyle = "#ca8a04";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(174, 134, 52, 136, 16);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Bottom HUD
        const hudTxt = g && sd.boneSec.layers[g] ? sd.boneSec.layers[g].hud : sd.boneSec.boneHudDefault;
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = g ? gold : isLight ? "rgba(15,23,42,0.12)" : "rgba(104,184,230,0.22)";
        ctx.lineWidth = g ? 1.3 : 1;
        ctx.beginPath();
        ctx.roundRect(8, 304, 384, 46, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.1px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🦴 ${hudTxt}`, 200, 331);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 4: 4-STAGE BONE FRACTURE REPAIR
  // =========================================================
  function startHealCanvas() {
    const canvas = document.getElementById("heal-canvas");
    const box = document.getElementById("heal-canvas-box");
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
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.healPaused) {
          elapsed += dt;
          if (ui.healAuto) {
            const autoS = Math.floor(elapsed / 3.4) % 4;
            if (autoS !== ui.healStage) {
              ui.healStage = autoS;
              const sd = getSD();
              const pill = document.getElementById("heal-stage-pill");
              if (pill) pill.textContent = sd.boneSec.healStages[ui.healStage].pill;
            }
          }
        }

        const isLight = BL.getState().theme === "light";
        const sd = getSD();
        const st = ui.healStage;
        const rose = "#fb7185";
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const gold = "#fbbf24";
        const mint = "#56c99b";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const stObj = sd.boneSec.healStages[st];
        drawPillTag(ctx, 200, 24, stObj.pill, st === 0 ? rose : st === 1 ? blue : st === 2 ? gold : mint, isLight, 8.2);

        // Two Bone Halves (Separated in Stage 0, unified in Stage 3)
        const gap = st === 0 ? 12 : st === 1 ? 7 : st === 2 ? 3 : 0;
        drawSculptedBone(ctx, 56, 174, 240 - gap, 174, 46, isLight);
        drawSculptedBone(ctx, 240 + gap, 174, 424, 174, 46, isLight);

        if (st === 0) {
          // Stage 1: Hematoma Blood Clot
          const hg = ctx.createRadialGradient(240, 174, 6, 240, 174, 46);
          hg.addColorStop(0, "rgba(225,29,72,0.85)");
          hg.addColorStop(1, "rgba(225,29,72,0.08)");
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(240, 174, 46, 0, Math.PI * 2);
          ctx.fill();
        } else if (st === 1) {
          // Stage 2: Soft Cartilage Callus Bridge
          ctx.fillStyle = "rgba(56,189,248,0.45)";
          ctx.strokeStyle = blue;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(240, 174, 46, 36, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (st === 2) {
          // Stage 3: Hard Bony Callus (Mineralized)
          ctx.fillStyle = "rgba(251,191,36,0.52)";
          ctx.strokeStyle = gold;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.ellipse(240, 174, 52, 38, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          // Stage 4: Smooth Remodeled Bone + Healing Sparkle
          ctx.strokeStyle = mint;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(240, 134);
          ctx.lineTo(240, 214);
          ctx.stroke();
          drawDot(ctx, 240, 174, 10 + Math.sin(elapsed * 6) * 3, "rgba(86,201,155,0.42)", mint, 1.5);
        }

        // Bottom HUD
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = st === 3 ? mint : gold;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(12, 294, 456, 52, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.8px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🩹 ${stObj.hud}`, 240, 324);

        ctx.restore();
      } catch (err) {}
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    void ro;
  }

  // =========================================================
  // CANVAS 5: NCERT CONNECTIVE TISSUE LAB
  //   Mode "bc": Bone vs. Cartilage Microscopic Matrix
  //   Mode "lt": Ligament (Bone–Bone) vs. Tendon (Muscle–Bone)
  // =========================================================
  function startTissueCanvas() {
    const canvas = document.getElementById("tissue-canvas");
    const box = document.getElementById("tissue-canvas-box");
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
      try {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!ui.tissuePaused) elapsed += dt;

        const isLight = BL.getState().theme === "light";
        const sd = getSD();
        const tl = sd.tissueSec.canvasLabels;
        const m = ui.tissueMode;
        const blue = isLight ? "#0284c7" : "#38bdf8";
        const gold = "#fbbf24";
        const rose = "#fb7185";
        const textCol = isLight ? "#162235" : "#e6effa";

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform((width / LOG_W) * dpr, 0, 0, (height / LOG_H) * dpr, 0, 0);

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (m === "bc") {
          // LEFT: BONE (Concentric Osteon Rings in Hard Ca/P Matrix)
          ctx.fillStyle = isLight ? "rgba(251,191,36,0.12)" : "rgba(251,191,36,0.10)";
          ctx.strokeStyle = gold;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(18, 44, 212, 232, 14);
          ctx.fill();
          ctx.stroke();
          drawPillTag(ctx, 124, 44, tl.boneSide, gold, isLight, 7.6);

          // Concentric Osteon Rings
          [22, 42, 62].forEach((r) => {
            ctx.strokeStyle = "rgba(251,191,36,0.55)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(124, 162, r, 0, Math.PI * 2);
            ctx.stroke();
          });
          drawDot(ctx, 124, 162, 10, rose, "#ffffff", 1.2); // Central Blood Canal
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            drawDot(ctx, 124 + Math.cos(a) * 42, 162 + Math.sin(a) * 42, 4.5, gold, "#713f12", 1);
          }
          drawPillTag(ctx, 124, 254, tl.osteocyte, gold, isLight, 7.4);

          // RIGHT: CARTILAGE (Widely Spaced Chondrocytes in Flexible Matrix)
          ctx.fillStyle = isLight ? "rgba(56,189,248,0.12)" : "rgba(56,189,248,0.12)";
          ctx.strokeStyle = blue;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(250, 44, 212, 232, 14);
          ctx.fill();
          ctx.stroke();
          drawPillTag(ctx, 356, 44, tl.cartSide, blue, isLight, 7.6);

          const flex = Math.sin(elapsed * 2.5) * 6;
          const cells = [
            [302, 114], [388, 108], [346, 162], [296, 206], [404, 198],
          ];
          cells.forEach(([cx, cy]) => {
            drawDot(ctx, cx + flex, cy, 13, "rgba(56,189,248,0.28)", blue, 1.5);
            drawDot(ctx, cx + flex, cy, 5, "#bae6fd");
          });
          drawPillTag(ctx, 356, 254, tl.chondrocyte, blue, isLight, 7.4);
        } else {
          // LEFT: LIGAMENT (Elastic Bone <-> Bone)
          ctx.fillStyle = isLight ? "rgba(251,191,36,0.10)" : "rgba(251,191,36,0.08)";
          ctx.strokeStyle = gold;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(18, 44, 212, 232, 14);
          ctx.fill();
          ctx.stroke();
          drawPillTag(ctx, 124, 44, tl.ligSide, gold, isLight, 7.6);

          const stretch = Math.sin(elapsed * 3.0) * 10;
          drawSculptedBone(ctx, 42, 162, 86 - stretch * 0.4, 162, 28, isLight);
          drawSculptedBone(ctx, 162 + stretch * 0.4, 162, 206, 162, 28, isLight);

          // Elastic Ligament Bands stretching visibly!
          ctx.strokeStyle = gold;
          ctx.lineWidth = 4;
          [-10, 0, 10].forEach((dy) => {
            ctx.beginPath();
            ctx.moveTo(86 - stretch * 0.4, 162 + dy);
            ctx.lineTo(162 + stretch * 0.4, 162 + dy);
            ctx.stroke();
          });

          // RIGHT: TENDON (Strong Fibrous Muscle <-> Bone)
          ctx.fillStyle = isLight ? "rgba(251,113,133,0.10)" : "rgba(251,113,133,0.08)";
          ctx.strokeStyle = rose;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(250, 44, 212, 232, 14);
          ctx.fill();
          ctx.stroke();
          drawPillTag(ctx, 356, 44, tl.tenSide, rose, isLight, 7.6);

          const pull = (Math.sin(elapsed * 3.0) + 1) * 6;
          // Contracting Skeletal Muscle Belly
          ctx.fillStyle = "rgba(225,29,72,0.72)";
          ctx.strokeStyle = rose;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(308, 162, 38 - pull * 0.4, 22 + pull * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // White Fibrous Tendon Cord (Non-stretching!)
          ctx.strokeStyle = "#f8fafc";
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(344 - pull * 0.3, 162);
          ctx.lineTo(392 - pull * 0.3, 162);
          ctx.stroke();

          // Bone being pulled cleanly by Tendon
          drawSculptedBone(ctx, 392 - pull * 0.3, 162, 444 - pull * 0.3, 162, 28, isLight);
          drawPillTag(ctx, 308, 224, tl.muscle, rose, isLight, 7.4);
          drawPillTag(ctx, 418, 224, tl.bone, "#cbd5e1", isLight, 7.4);
        }

        // Bottom HUD
        const hudTxt = sd.tissueSec.modes[m].hud;
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.05)" : "rgba(4,10,20,0.88)";
        ctx.strokeStyle = m === "bc" ? blue : gold;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(12, 294, 456, 52, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 8.8px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = textCol;
        ctx.textAlign = "center";
        ctx.fillText(`🔬 ${hudTxt}`, 240, 324);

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
          syncSkUI();
        });
      }
    };
    bindPause("btn-joint-pause", "jointPaused");
    bindPause("btn-bone-pause", "bonePaused");
    bindPause("btn-heal-pause", "healPaused");
    bindPause("btn-tissue-pause", "tissuePaused");

    const spdBtn = document.getElementById("btn-joint-speed");
    if (spdBtn) {
      spdBtn.addEventListener("click", () => {
        ui.jointSlow = !ui.jointSlow;
        syncSkUI();
      });
    }

    document.querySelectorAll("[data-sdiv]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.skelDiv = b.getAttribute("data-sdiv") || "all";
        renderSkelSection();
      });
    });

    document.querySelectorAll("[data-joint]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.joint = b.getAttribute("data-joint") || "ball";
        renderJointSection();
      });
    });

    const jSlider = document.getElementById("joint-angle-slider");
    if (jSlider) {
      jSlider.addEventListener("input", (e) => {
        ui.jointAuto = false;
        ui.jointAngle = Math.max(0, Math.min(100, Number(e.target.value) || 0));
        renderJointSection();
      });
    }

    const jAutoBtn = document.getElementById("btn-joint-auto");
    if (jAutoBtn) {
      jAutoBtn.addEventListener("click", () => {
        ui.jointAuto = !ui.jointAuto;
        renderJointSection();
      });
    }

    document.querySelectorAll("[data-hstage]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.healAuto = false;
        ui.healStage = Number(b.getAttribute("data-hstage")) || 0;
        renderBoneSection();
      });
    });

    const hAutoBtn = document.getElementById("btn-heal-auto");
    if (hAutoBtn) {
      hAutoBtn.addEventListener("click", () => {
        ui.healAuto = !ui.healAuto;
        renderBoneSection();
      });
    }

    document.querySelectorAll("[data-tmode]").forEach((b) => {
      b.addEventListener("click", () => {
        ui.tissueMode = b.getAttribute("data-tmode") || "bc";
        renderTissueSection();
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
    bindFullscreen("btn-skel-fs", "skel-canvas-box");
    bindFullscreen("btn-joint-fs", "joint-canvas-box");
    bindFullscreen("btn-bone-fs", "bone-canvas-box");
    bindFullscreen("btn-heal-fs", "heal-canvas-box");
    bindFullscreen("btn-tissue-fs", "tissue-canvas-box");
    document.addEventListener("fullscreenchange", syncFullscreenLabels);

    syncSkUI();
    BL.subscribe(syncSkUI);

    startSkeletonCanvas();
    startJointCanvas();
    startBoneCanvas();
    startHealCanvas();
    startTissueCanvas();
  });
})();
