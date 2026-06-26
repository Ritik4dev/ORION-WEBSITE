/**
 * BMS Internationalization (i18n) Module
 * Supports English and Hindi languages
 */

const translations = {
    en: {
        nav: {
            systems: "SYSTEMS",
            telemetry: "TELEMETRY",
            diagnostics: "DIAGNOSTICS",
            team: "TEAM",
            resources: "RESOURCES",
            contact: "CONTACT",
            deploy: "DEPLOY",
            arView: "AR VIEW"
        },
        hero: {
            view: "VIEW: WIREFRAME_RIG_02",
            title: "Bridge monitoring system",
            subtitle: "An AI-powered reverse-thrust robot that autonomously climbs bridge surfaces — detecting cracks with 80% accuracy, measuring dimensions, and classifying severity using the local Sharingan pipeline. Zero human entry. Real-time wireless alerts.",
            explore: "EXPLORE SYSTEM",
            meetTeam: "MEET THE TEAM",
            downloadAssets: "DOWNLOAD ASSETS",
            footer: "CM SHRI SCHOOL // ROBOTICS BOOTCAMP TECH 4 FUTURE 2026"
        },
        marquee: {
            precision: "MECHANICAL PRECISION GUARANTEED",
            aiDetection: "AI CRACK DETECTION ACTIVE",
            yolo: "YOLOv8m-seg NEURAL NET DEPLOYED",
            team: "TEAM CHANDRASHEKHAR // CM SHRI SCHOOL",
            telemetry: "ESP32 TELEMETRY SYNCED",
            cost: "₹15,000 BUILD // MIT OPEN SOURCE",
            thrust: "REVERSE THRUST ADHESION ENABLED"
        },
        telemetry: {
            title: "Risk profile",
            subtitle: "STRUCTURAL INTEGRITY METRICS // INDIA BRIDGE DATABASE",
            failures: "FAILURES RECORDED",
            failuresPeriod: "(1980-2020)",
            collapsed: "BRIDGES COLLAPSED",
            collapsedPeriod: "(LAST 5 YEARS)",
            totalBridges: "TOTAL NH BRIDGES",
            totalBridgesPeriod: "(INDIA DATABASE)",
            inspectionCycle: "INSPECTION CYCLE",
            inspectionCyclePeriod: "(MANUAL AVG)",
            consequences: "CONSEQUENCES",
            rootCauses: "ROOT CAUSES",
            economicLoss: "ECONOMIC LOSS",
            economicLossDesc: "Repair and reconstruction costs often run into crores of rupees. Business activity suffers immediate impact.",
            socialDisruption: "SOCIAL DISRUPTION",
            socialDisruptionDesc: "Communities lose primary access routes, affecting schools, hospitals, and daily markets.",
            casualties: "CASUALTIES",
            casualtiesDesc: "Loss of life is the most devastating consequence. Collapses occur with zero warning.",
            supplyChain: "SUPPLY CHAIN",
            supplyChainDesc: "Goods transportation halts, causing shortages and price inflation in the affected region.",
            procedural: "INADEQUATE INSPECTION",
            proceduralDesc: "Structural damage goes undetected due to inconsistent monitoring cycles.",
            environmental: "ENVIRONMENTAL FACTORS",
            environmentalDesc: "Monsoon flooding, erosion, and corrosion weaken foundations.",
            overloading: "OVERLOADING",
            overloadingDesc: "Bridges handle loads beyond rated capacity, causing micro-fractures.",
            aging: "AGING STRUCTURES",
            agingDesc: "Legacy infrastructure built before modern safety standards."
        },
        systems: {
            title: "How BMS operates",
            subtitle: "SIX-PHASE AUTONOMOUS INSPECTION SEQUENCE",
            phases: [
                { title: "Deploy", desc: "Placed at bridge entry point. Operator sets pathway coordinates. Systems run auto-diagnostics check prior to traversal engagement." },
                { title: "Adhere", desc: "2200KV BLDC motor spins propeller to generate downward reverse thrust. Firm adhesion to concrete, steel, or overhead surfaces." },
                { title: "Traverse", desc: "Four N20 geared DC motors drive high-grip silicon rubber tyres. Traverses along inspection path maintaining active reverse thrust." },
                { title: "Capture", desc: "High-res onboard camera captures continuous video frames. Real-time stream is routed straight to the local ESP32 microcontrollers." },
                { title: "Analyse", desc: "Sharingan AI downsamples frames, screens anomalies, and segments cracks with YOLOv8m-seg, classifying severity and mm width." },
                { title: "Alert", desc: "Danger-class alerts wirelessly trigger operator module. Structured reports compiled and saved to local JSON database." }
            ]
        },
        diagnostics: {
            title: "Sharingan intelligence",
            subtitle: "LOCAL CONCRETE ANOMALY DETECTION, METROLOGY & THREADING",
            accuracy: "CRACK SEGMENTATION INFERENCE ACCURACY",
            description: "Sharingan operates locally on the edge camera interface, executing a dual-thread pipeline. It completely bypasses high-compute modules when no damage is scanned, maintaining real-time processing on embedded hardware.",
            stage1: "STAGE 1: LIGHTWEIGHT PRE-SCREENER (UNDER 1ms)",
            stage1Desc: "Converts RGB to grayscale, downsamples to 160x120, applies a 5x5 Gaussian noise filter, and extracts dark contours. If pixel surface ratio is \u2264 0.8%, Stage 2 deep learning is completely bypassed.",
            stage2: "STAGE 2: DEEP YOLOv8m-seg SEGMENTER",
            stage2Desc: "Triggered only if ratio > 0.8%. Uses custom model weights trained on 4,029 annotated concrete crack images to produce binary mask arrays.",
            metrology: "METROLOGY & COMPLIANCE (ACI 224R-01)",
            metrologyDesc: "Calculates length, average width, area, and orientation angle in real-world millimeters using camera focal calibration, sorting alerts based on civil engineering codes.",
            severity: {
                ignorable: "IGNORABLE",
                normal: "NORMAL",
                danger: "\u26a0 DANGER"
            },
            flowchart: {
                input: "INPUT STREAM",
                camera: "Camera feed",
                stage1: "STAGE 1 (\u22640.8%)",
                prescreener: "Pre-screener",
                stage2: "STAGE 2 (>0.8%)",
                yolo: "YOLOv8m-seg",
                report: "REPORT",
                esp32: "ESP32 alert"
            },
            processBtn: "Process Image",
            rawSurface: "Unprocessed raw surface",
            hudOverlay: "Sharingan real-time HUD overlay",
            inferenceBadge: "INFERENCE: ACTIVE"
        },
        journey: {
            title: "The prototype journey",
            subtitle: "HARDWARE ITERATIONS & FIELD FAILURES",
            v1: {
                label: "[ ITERATION_1: CLOSED ]",
                status: "FAILED",
                title: "Version 1 \u2014 Electromagnetic adhesion",
                desc: "Initially built to stick onto steel bridge reinforcement beams using powerful electromagnets. The system suffered from massive current draw, draining the main battery in under 4 minutes. Additionally, the motor mounts were structurally inadequate (carved out by hand), resulting in vibration stress. During high-load testing, the L298N motor driver exploded under stress, forcing a complete mechanical redesign.",
                drawback: "PRIMARY DRAWBACK",
                drawbackVal: "POWER OVERLOAD",
                fatality: "FATALITY CAUSE",
                fatalityVal: "DRIVER EXPLODED"
            },
            v2: {
                label: "[ ITERATION_2: ACTIVE ]",
                status: "SUCCESS \u2713",
                title: "Version 2 \u2014 Reverse thrust mechanism",
                desc: "Moved to an aerodynamic adhesion design. A central 2200KV BLDC motor spins a propeller to generate continuous downward pressure. The design is material-agnostic (works on concrete and steel). We initially used a 2-blade propeller, which lacked sufficient air displacement to hold the robot on steep angles. Upgraded to a high-pitch 3-blade propeller, generating the exact thrust needed to climb vertical walls.",
                adhesion: "ADHESION FORCE",
                adhesionVal: "REVERSE THRUST",
                propeller: "PROPELLER SPEC",
                propellerVal: "5-INCH 3-BLADE"
            },
            images: {
                v1: "Robo v1",
                v2: "FIG 2. ELECTROMAGNET ASSEMBLY",
                ai: "FIG 3. AI DETECTION OUTPUT",
                cad: "FIG 4. CHASSIS ISOMETRIC"
            }
        },
        specs: {
            title: "The hardware specifications",
            subtitle: "COMPONENTS MANIFEST // KINETIC ENGINEERING DATA",
            tabs: {
                core: "CORE SPECS",
                bom: "BILL OF MATERIALS",
                roadmap: "SENSOR ROADMAP"
            },
            core: {
                locomotion: "Locomotion system",
                locomotionDesc: "4\u00d7 N20 High-Torque DC Motors (12V) driving silicon rubber tyres. Regulated by a dual-channel L298N H-Bridge motor driver module for directional pathing.",
                adhesion: "Adhesion mechanism",
                adhesionDesc: "Aerodynamic reverse thrust. A2212 2200KV BLDC motor driven by a 30A ESC generates a continuous perpendicular downward force, holding the chassis onto concrete/steel surfaces.",
                controllers: "Dual controllers",
                controllersDesc: "Dual ESP32 Dev Boards. Unit-01 (onboard) controls BLDC throttle, motors, camera stream. Unit-02 (operator) manages joystick overrides and handles diagnostic GPRS logs.",
                vision: "Sharingan vision AI",
                visionDesc: "Edge processing. Integrates a lightweight pre-screener (<1ms grayscale downsampling + adaptive threshold) with YOLOv8m-seg to perform pixel-level concrete crack detection."
            },
            bom: {
                headers: ["#", "COMPONENT", "QTY", "TECHNICAL SPECIFICATIONS", "COST (\u20b9)"],
                items: [
                    ["1", "Motor Driver L298N", "1", "Dual H-bridge, 10A motor driver module", "150"],
                    ["2", "N20 DC Motor", "4", "12V high-torque, mini metal gear motors", "400"],
                    ["3", "ESP32 Dev Board", "2", "Dual-unit control module (operator + robot)", "600"],
                    ["4", "Joystick Module", "2", "Dual-axis analog override modules", "100"],
                    ["5", "BLDC Motor 2200KV", "1", "A2212 motor for reverse thrust adhesion", "1,500"],
                    ["6", "Simonk ESC 30A", "1", "Brushless speed controller with 5V/2A BEC", "800"],
                    ["7", "Chassis (Custom)", "1", "3D printed PLA + lightweight aluminium frame", "2,500"],
                    ["8", "Silicon Tyres", "4", "High-traction rubber wheels (44mm diameter)", "600"],
                    ["9", "Toggle Switch", "2", "KCD3 SPST switches (BLDC + main line)", "50"],
                    ["10", "Camera Module", "1", "1080p high-resolution vision feed sensor", "1,800"],
                    ["11", "LiPo Battery 3S", "1", "11.1V 3300mAh high-discharge pack", "2,500"],
                    ["12", "Propeller", "1", "5-inch 3-blade propeller matching BLDC motor", "300"],
                    ["13", "PCB + Wiring", "\u2014", "Custom prototyping boards, jumpers, shrink tubes", "600"],
                    ["14", "PLA Filament", "\u2014", "Biodegradable spool for structural supports", "900"],
                    ["15", "Misc Hardware", "\u2014", "Screws, standoffs, backing foam, zip ties", "700"]
                ],
                total: "Total build cost",
                totalVal: "\u20b915,000"
            },
            roadmap: {
                current: "Current sensing logic",
                currentItems: [
                    { name: "1080p Optical Camera", desc: "Feeds raw frames at 60fps to Sharingan AI pre-screener and YOLOv8m-seg model." }
                ],
                future: "Roadmap v2.0 sensors",
                futureItems: [
                    { name: "GPRS & GPS Module", desc: "For geolocation tagging of concrete crack anomalies in national database." },
                    { name: "6-Axis IMU Sensor", desc: "Measures real-time orientation, incline, and bridge deck vibrations." },
                    { name: "Thermal Sensing Array", desc: "Detects subsurface moisture patches and structural heat anomalies." },
                    { name: "Mini LiDAR / 3D Depth Camera", desc: "Generates 3D depth-map mesh models of bridge concrete facades." }
                ]
            }
        },
        dashboard: {
            title: "Live diagnostics",
            subtitle: "REAL-TIME STRUCTURAL HEALTH TELEMETRY STREAM",
            dashboardTitle: "BMS_DASHBOARD // UNIT-01",
            live: "LIVE",
            metrics: {
                cracks: "CRACKS SCANNED",
                cracksVal: "+2 SCAN RUN",
                avgWidth: "AVG CRACK WIDTH",
                lastScan: "LAST SCAN: 3.1 mm",
                coverage: "DECK COVERAGE",
                confidence: "AI INF_CONFIDENCE",
                yoloReady: "YOLOv8m-seg READY"
            },
            vibration: "STRUCTURAL VIBRATION FEED // PILLAR B-7",
            alert: {
                title: "DANGER CRACK DETECTED // PILLAR B-7",
                details: "WIDTH: 3.1MM | LENGTH: 14.2MM | SEVERITY: DANGER",
                action: "ACTION REQUIREMENT: IMMEDIATE STRUCTURAL INSPECTION REQUIRED"
            }
        },
        impact: {
            title: "Mission impact",
            subtitle: "UN SUSTAINABLE DEVELOPMENT GOALS & REAL WORLD USE CASES",
            safety: {
                title: "Human Safety",
                desc1: "By removing human inspectors from dangerous elevated positions, the Bridge Monitoring Robot directly reduces occupational injury and fatality risk in the infrastructure inspection sector.",
                scope: "Target Scope",
                scopeVal: "1,70,000+",
                scopeDesc: "Bridges across India",
                risk: "Risk Factor",
                riskVal: "CRITICAL",
                riskDesc: "Elevated labor hazards",
                desc2: "In India, thousands of inspection personnel operate in hazardous conditions annually \u2014 automation of this task represents a meaningful step toward safer labor practices and a futuristic industrial ecosystem."
            },
            scalability: {
                title: "Scalability & National Impact",
                desc: "Deploying even a small fleet of monitoring robots across high-risk structures would dramatically improve national infrastructure safety. At scale, the per-inspection cost drops significantly.",
                lives: "Lives Saved",
                livesVal: "THOUSANDS",
                damages: "Damages Averted",
                damagesVal: "BILLIONS OF \u20b9"
            },
            economic: {
                title: "Economic Benefits",
                items: [
                    { title: "01. Preventive Maintenance", desc: "Catching damage early costs a fraction of post-collapse reconstruction." },
                    { title: "02. Reduced Labor Costs", desc: "One robot replaces a team of inspectors for each inspection cycle." },
                    { title: "03. Liability Reduction", desc: "Documented inspection records reduce liability exposure for authorities." },
                    { title: "04. Transport Continuity", desc: "Fewer unexpected closures keep supply chains and transport running." }
                ]
            },
            statement: "At a production cost of only \u20b915,000 per unit, the Bridge Monitoring System provides a path to deploying fleets of inspection robots across national and state highway networks, increasing scanning frequency, saving human lives, and reducing inspection budgets by over 70%.",
            sdgs: [
                { num: "9", title: "Industry, Innovation & Infrastructure", desc: "BMS deploys local AI-driven edge technology to automate structural health monitoring, updating century-old manual practices with high-precision computer vision." },
                { num: "11", title: "Sustainable Cities & Communities", desc: "Continuous scanning of aging concrete decks protects metropolitan corridors from collapse, maintaining uninterrupted supply chain and transit operations." },
                { num: "3", title: "Good Health & Well-Being", desc: "By removing inspection personnel from hazardous scaffolding setups over water or high traffic, BMS directly mitigates high-altitude occupational risks." },
                { num: "17", title: "Partnerships for the Goals", desc: "Released openly under permissive MIT licensing, BMS allows academic and civic bodies to collaborate, adapt, and build upon the traversal framework freely." }
            ]
        },
        team: {
            title: "Team Chandra Shekhar",
            subtitle: "CM SHRI SCHOOL // ROBOTICS BOOTCAMP TECH 4 FUTURE 2026",
            roleLeader: "TEAM LEADER",
            roleHardware: "HARDWARE LEAD",
            roleCad: "CAD & DOCUMENTATION",
            roleMember: "HARDWARE",
            roleResearch: "HW \u00b7 SW \u00b7 RESEARCH",
            ritik: "Project direction, system integration & competition strategy",
            bhavesh: "Circuit design, component wiring, motor driver integration",
            ansh: "3D models, chassis design, technical reports & diagrams",
            mayank: "Mechanical assembly, chassis fabrication, component testing",
            rajesh: "Firmware coding, AI integration, sensor testing & research",
            mentors: "MENTORS // GUIDANCE SYSTEM",
            om: "PRIMARY MENTOR",
            devendra: "CO-MENTOR",
            omQuote: "The Bridge Monitoring System represents the kind of engineering thinking we hope to inspire \u2014 real problems, real solutions, real cost constraints.",
            devendraDesc: "Technical advisor supporting hardware development and system validation throughout the bootcamp."
        },
        resources: {
            title: "Resources & downloads",
            subtitle: "OPEN SOURCE CAD, FIRMWARE & AI MODELS",
            cadTitle: "CAD files",
            cadDesc: "3D assembly files \u2014 robot chassis, mounts, structural plates.",
            cadBtn: "Download STEP package",
            aiTitle: "AI weights",
            aiDesc: "YOLOv8m-seg trained weights. Dataset info and configs included.",
            aiBtn: "Download model weights",
            videoTitle: "Demo video",
            videoDesc: "Full traversal demonstration of BMS v1.0 climbing concrete deck walls.",
            videoBtn: "Watch traversal demo",
            githubTitle: "Team Chandrashekhar / BMS",
            githubLicense: "MIT LICENSE // OPEN SOURCE",
            githubDesc: "All code repositories, CAD drawings, trained AI weights, and documentation in one single master repository.",
            githubBtn: "Visit GitHub"
        },
        faq: {
            title: "Frequently asked questions",
            subtitle: "SYSTEM DOCUMENTATION // FIELD QUERIES"
        },
        contact: {
            title: "Get in touch",
            subtitle: "REACH OUT // CM SHRI SCHOOL, REWA",
            namePlaceholder: "FULL NAME",
            emailPlaceholder: "EMAIL ADDRESS",
            msgPlaceholder: "YOUR MESSAGE",
            submitBtn: "SEND MESSAGE",
            toast: "MESSAGE RECEIVED // WE WILL RESPOND WITHIN 48 HOURS"
        }
    },

    hi: {
        nav: {
            systems: "सिस्टम",
            telemetry: "टेलीमेट्री",
            diagnostics: "डायग्नोस्टिक्स",
            team: "टीम",
            resources: "संसाधन",
            contact: "संपर्क",
            deploy: "डिप्लॉय",
            arView: "एआर व्यू"
        },
        hero: {
            view: "दृश्य: वायरफ्रेम_रिग_02",
            title: "ब्रिज मॉनिटरिंग सिस्टम",
            subtitle: "एक AI-संचालित रिवर्स-थ्रस्ट रोबोट जो स्वायत्त रूप से पुल की सतहों पर चढ़ता है — 80% सटीकता से दरारों का पता लगाता है, आयाम मापता है, और स्थानीय Sharingan पाइपलाइन का उपयोग करके गंभीरता वर्गीकृत करता है। शून्य मानव प्रवेश। रियल-टाइम वायरलेस अलर्ट।",
            explore: "सिस्टम एक्सप्लोर करें",
            meetTeam: "टीम से मिलें",
            downloadAssets: "डाउनलोड करें",
            footer: "सीएम श्री स्कूल // रोबोटिक्स बूटकैम्प टेक 4 फ्यूचर 2026"
        },
        marquee: {
            precision: "यांत्रिक सटीकता गारंटीकृत",
            aiDetection: "AI क्रैक डिटेक्शन सक्रिय",
            yolo: "YOLOv8m-seg न्यूरल नेट तैनात",
            team: "टीम चंद्रशेखर // सीएम श्री स्कूल",
            telemetry: "ESP32 टेलीमेट्री समक्रमित",
            cost: "₹15,000 बिल्ड // MIT ओपन सोर्स",
            thrust: "रिवर्स थ्रस्ट आसंजन सक्षम"
        },
        telemetry: {
            title: "जोखिम प्रोफ़ाइल",
            subtitle: "संरचनात्मक अखंडता मीट्रिक // भारत ब्रिज डेटाबेस",
            failures: "विफलताएं दर्ज",
            failuresPeriod: "(1980-2020)",
            collapsed: "पुल ढह गए",
            collapsedPeriod: "(पिछले 5 वर्ष)",
            totalBridges: "कुल NH पुल",
            totalBridgesPeriod: "(भारत डेटाबेस)",
            inspectionCycle: "निरीक्षण चक्र",
            inspectionCyclePeriod: "(मैन्युअल औसत)",
            consequences: "परिणाम",
            rootCauses: "मूल कारण",
            economicLoss: "आर्थिक हानि",
            economicLossDesc: "मरम्मत और पुनर्निर्माण की लागत अक्सर करोड़ों रुपये होती है। व्यावसायिक गतिविधि तुरंत प्रभावित होती है।",
            socialDisruption: "सामाजिक व्यवधान",
            socialDisruptionDesc: "समुदाय प्राथमिक पहुंच मार्ग खो देते हैं, जिससे स्कूल, अस्पताल और दैनिक बाजार प्रभावित होते हैं।",
            casualties: "हताहत",
            casualtiesDesc: "जीवन की हानि सबसे विनाशकारी परिणाम है। पुल बिना किसी चेतावनी के ढह जाते हैं।",
            supplyChain: "आपूर्ति श्रृंखला",
            supplyChainDesc: "माल परिवहन ठप हो जाता है, जिससे प्रभावित क्षेत्र में कमी और मूल्य वृद्धि होती है।",
            procedural: "अपर्याप्त निरीक्षण",
            proceduralDesc: "असंगत निगरानी चक्रों के कारण संरचनात्मक क्षति का पता नहीं चल पाता।",
            environmental: "पर्यावरणीय कारक",
            environmentalDesc: "मानसूनी बाढ़, कटाव और जंग नींव को कमजोर करते हैं।",
            overloading: "ओवरलोडिंग",
            overloadingDesc: "पुल रेटेड क्षमता से अधिक भार संभालते हैं, जिससे माइक्रो-फ्रैक्चर होते हैं।",
            aging: "पुरानी संरचनाएं",
            agingDesc: "आधुनिक सुरक्षा मानकों से पहले बनाया गया पुराना बुनियादी ढांचा।"
        },
        systems: {
            title: "BMS कैसे काम करता है",
            subtitle: "छह-चरण स्वायत्त निरीक्षण अनुक्रम",
            phases: [
                { title: "तैनाती", desc: "पुल प्रवेश बिंदु पर रखा गया। ऑपरेटर पथ निर्देशांक सेट करता है। यात्रा में शामिल होने से पहले सिस्टम ऑटो-डायग्नोस्टिक्स चलाता है।" },
                { title: "आसंजन", desc: "2200KV BLDC मोटर नीचे की ओर रिवर्स थ्रस्ट उत्पन्न करने के लिए प्रोपेलर घुमाती है। कंक्रीट, स्टील या ओवरहेड सतहों पर मजबूत आसंजन।" },
                { title: "भ्रमण", desc: "चार N20 गियर्ड DC मोटर हाई-ग्रिप सिलिकॉन रबर टायर चलाते हैं। सक्रिय रिवर्स थ्रस्ट बनाए रखते हुए निरीक्षण पथ पर चलता है।" },
                { title: "कैप्चर", desc: "हाई-रेज़ ऑनबोर्ड कैमरा लगातार वीडियो फ्रेम कैप्चर करता है। रियल-टाइम स्ट्रीम सीधे स्थानीय ESP32 माइक्रोकंट्रोलर को भेजी जाती है।" },
                { title: "विश्लेषण", desc: "Sharingan AI फ्रेम को डाउनसैंपल करता है, विसंगतियों की जांच करता है, और YOLOv8m-seg के साथ दरारों को सेगमेंट करता है, गंभीरता और मिमी चौड़ाई वर्गीकृत करता है।" },
                { title: "अलर्ट", desc: "खतरे वर्ग के अलर्ट वायरलेस रूप से ऑपरेटर मॉड्यूल को ट्रिगर करते हैं। संरचित रिपोर्ट संकलित और स्थानीय JSON डेटाबेस में सहेजी जाती हैं।" }
            ]
        },
        diagnostics: {
            title: "Sharingan बुद्धिमत्ता",
            subtitle: "स्थानीय कंक्रीट विसंगति पहचान, मेट्रोलॉजी और थ्रेडिंग",
            accuracy: "क्रैक सेग्मेंटेशन अनुमान सटीकता",
            description: "Sharingan स्थानीय रूप से एज कैमरा इंटरफ़ेस पर काम करता है, एक दोहरी-थ्रेड पाइपलाइन निष्पादित करता है। जब कोई क्षति स्कैन नहीं होती है तो यह उच्च-गणना मॉड्यूल को पूरी तरह से बायपास करता है, एम्बेडेड हार्डवेयर पर रियल-टाइम प्रोसेसिंग बनाए रखता है।",
            stage1: "चरण 1: लाइटवेट प्री-स्क्रीनर (1ms से कम)",
            stage1Desc: "RGB को ग्रेस्केल में बदलता है, 160x120 पर डाउनसैंपल करता है, 5x5 गाऊसी शोर फ़िल्टर लगाता है, और गहरे रंग की आकृति निकालता है। यदि पिक्सेल सतह अनुपात ≤ 0.8% है, तो चरण 2 डीप लर्निंग पूरी तरह से बायपास हो जाता है।",
            stage2: "चरण 2: डीप YOLOv8m-seg सेग्मेंटर",
            stage2Desc: "केवल तभी ट्रिगर होता है जब अनुपात > 0.8% हो। 4,029 एनोटेट कंक्रीट क्रैक छवियों पर प्रशिक्षित कस्टम मॉडल वेट का उपयोग करके बाइनरी मास्क ऐरे तैयार करता है।",
            metrology: "मेट्रोलॉजी और अनुपालन (ACI 224R-01)",
            metrologyDesc: "कैमरा फोकल कैलिब्रेशन का उपयोग करके वास्तविक दुनिया के मिलीमीटर में लंबाई, औसत चौड़ाई, क्षेत्र और अभिविन्यास कोण की गणना करता है, सिविल इंजीनियरिंग कोड के आधार पर अलर्ट को सॉर्ट करता है।",
            severity: {
                ignorable: "नगण्य",
                normal: "सामान्य",
                danger: "⚠ खतरा"
            },
            flowchart: {
                input: "इनपुट स्ट्रीम",
                camera: "कैमरा फ़ीड",
                stage1: "चरण 1 (≤0.8%)",
                prescreener: "प्री-स्क्रीनर",
                stage2: "चरण 2 (>0.8%)",
                yolo: "YOLOv8m-seg",
                report: "रिपोर्ट",
                esp32: "ESP32 अलर्ट"
            },
            processBtn: "चित्र प्रोसेस करें",
            rawSurface: "बिना प्रोसेस की गई सतह",
            hudOverlay: "Sharingan रियल-टाइम HUD ओवरले",
            inferenceBadge: "अनुमान: सक्रिय"
        },
        journey: {
            title: "प्रोटोटाइप यात्रा",
            subtitle: "हार्डवेयर पुनरावृत्तियां और क्षेत्र विफलताएं",
            v1: {
                label: "[ पुनरावृत्ति_1: बंद ]",
                status: "विफल",
                title: "संस्करण 1 — विद्युत चुम्बकीय आसंजन",
                desc: "शक्तिशाली विद्युत चुम्बकों का उपयोग करके स्टील ब्रिज रीइन्फोर्समेंट बीम पर चिपकने के लिए बनाया गया। सिस्टम भारी करंट ड्रॉ से ग्रस्त था, जिससे मुख्य बैटरी 4 मिनट से भी कम समय में खत्म हो गई। इसके अतिरिक्त, मोटर माउंट संरचनात्मक रूप से अपर्याप्त थे, जिसके परिणामस्वरूप कंपन तनाव हुआ। उच्च-लोड परीक्षण के दौरान, L298N मोटर ड्राइवर तनाव में फट गया, जिससे पूर्ण यांत्रिक पुन: डिजाइन के लिए मजबूर होना पड़ा।",
                drawback: "प्राथमिक कमी",
                drawbackVal: "पावर ओवरलोड",
                fatality: "विफलता कारण",
                fatalityVal: "ड्राइवर फटा"
            },
            v2: {
                label: "[ पुनरावृत्ति_2: सक्रिय ]",
                status: "सफल ✓",
                title: "संस्करण 2 — रिवर्स थ्रस्ट तंत्र",
                desc: "एक वायुगतिकीय आसंजन डिजाइन में स्थानांतरित। एक केंद्रीय 2200KV BLDC मोटर निरंतर नीचे की ओर दबाव उत्पन्न करने के लिए प्रोपेलर घुमाती है। डिजाइन सामग्री-अज्ञेय है (कंक्रीट और स्टील पर काम करता है)। हमने शुरू में 2-ब्लेड प्रोपेलर का उपयोग किया, जिसमें खड़ी कोणों पर रोबोट को पकड़ने के लिए पर्याप्त वायु विस्थापन नहीं था। हाई-पिच 3-ब्लेड प्रोपेलर में अपग्रेड किया गया, जो ऊर्ध्वाधर दीवारों पर चढ़ने के लिए आवश्यक सटीक थ्रस्ट उत्पन्न करता है।",
                adhesion: "आसंजन बल",
                adhesionVal: "रिवर्स थ्रस्ट",
                propeller: "प्रोपेलर विशिष्टता",
                propellerVal: "5-इंच 3-ब्लेड"
            },
            images: {
                v1: "रोबो v1",
                v2: "चित्र 2. विद्युत चुम्बक असेंबली",
                ai: "चित्र 3. AI पहचान आउटपुट",
                cad: "चित्र 4. चेसिस आइसोमेट्रिक"
            }
        },
        specs: {
            title: "हार्डवेयर विशिष्टताएं",
            subtitle: "घटक घोषणापत्र // गतिज इंजीनियरिंग डेटा",
            tabs: {
                core: "मुख्य विशिष्टताएं",
                bom: "सामग्री बिल",
                roadmap: "सेंसर रोडमैप"
            },
            core: {
                locomotion: "गतिशीलता प्रणाली",
                locomotionDesc: "4× N20 हाई-टॉर्क DC मोटर (12V) सिलिकॉन रबर टायर चलाते हैं। दिशात्मक पथ के लिए डुअल-चैनल L298N H-Bridge मोटर ड्राइवर मॉड्यूल द्वारा नियंत्रित।",
                adhesion: "आसंजन तंत्र",
                adhesionDesc: "वायुगतिकीय रिवर्स थ्रस्ट। 30A ESC द्वारा संचालित A2212 2200KV BLDC मोटर एक सतत लंबवत नीचे की ओर बल उत्पन्न करती है, जो चेसिस को कंक्रीट/स्टील सतहों पर रखती है।",
                controllers: "दोहरे नियंत्रक",
                controllersDesc: "डुअल ESP32 डेव बोर्ड। यूनिट-01 (ऑनबोर्ड) BLDC थ्रॉटल, मोटर, कैमरा स्ट्रीम को नियंत्रित करता है। यूनिट-02 (ऑपरेटर) जॉयस्टिक ओवरराइड और डायग्नोस्टिक GPRS लॉग संभालता है।",
                vision: "Sharingan विज़न AI",
                visionDesc: "एज प्रोसेसिंग। पिक्सेल-स्तरीय कंक्रीट क्रैक डिटेक्शन करने के लिए लाइटवेट प्री-स्क्रीनर को YOLOv8m-seg के साथ एकीकृत करता है।"
            },
            bom: {
                headers: ["#", "घटक", "मात्रा", "तकनीकी विशिष्टताएं", "लागत (₹)"],
                items: [
                    ["1", "मोटर ड्राइवर L298N", "1", "डुअल H-ब्रिज, 10A मोटर ड्राइवर मॉड्यूल", "150"],
                    ["2", "N20 DC मोटर", "4", "12V हाई-टॉर्क, मिनी मेटल गियर मोटर", "400"],
                    ["3", "ESP32 डेव बोर्ड", "2", "डुअल-यूनिट नियंत्रण मॉड्यूल (ऑपरेटर + रोबोट)", "600"],
                    ["4", "जॉयस्टिक मॉड्यूल", "2", "डुअल-एक्सिस एनालॉग ओवरराइड मॉड्यूल", "100"],
                    ["5", "BLDC मोटर 2200KV", "1", "रिवर्स थ्रस्ट आसंजन के लिए A2212 मोटर", "1,500"],
                    ["6", "Simonk ESC 30A", "1", "5V/2A BEC के साथ ब्रशलेस स्पीड कंट्रोलर", "800"],
                    ["7", "चेसिस (कस्टम)", "1", "3D प्रिंटेड PLA + हल्के एल्युमिनियम फ्रेम", "2,500"],
                    ["8", "सिलिकॉन टायर", "4", "हाई-ट्रैक्शन रबर व्हील (44mm व्यास)", "600"],
                    ["9", "टॉगल स्विच", "2", "KCD3 SPST स्विच (BLDC + मुख्य लाइन)", "50"],
                    ["10", "कैमरा मॉड्यूल", "1", "1080p हाई-रेज़ोल्यूशन विज़न फ़ीड सेंसर", "1,800"],
                    ["11", "LiPo बैटरी 3S", "1", "11.1V 3300mAh हाई-डिस्चार्ज पैक", "2,500"],
                    ["12", "प्रोपेलर", "1", "BLDC मोटर से मेल खाने वाला 5-इंच 3-ब्लेड प्रोपेलर", "300"],
                    ["13", "PCB + वायरिंग", "—", "कस्टम प्रोटोटाइपिंग बोर्ड, जंपर्स, श्रिंक ट्यूब", "600"],
                    ["14", "PLA फिलामेंट", "—", "संरचनात्मक समर्थन के लिए बायोडिग्रेडेबल स्पूल", "900"],
                    ["15", "विविध हार्डवेयर", "—", "स्क्रू, स्टैंडऑफ़, बैकिंग फोम, ज़िप टाईज़", "700"]
                ],
                total: "कुल निर्माण लागत",
                totalVal: "₹15,000"
            },
            roadmap: {
                current: "वर्तमान सेंसिंग लॉजिक",
                currentItems: [
                    { name: "1080p ऑप्टिकल कैमरा", desc: "Sharingan AI प्री-स्क्रीनर और YOLOv8m-seg मॉडल को 60fps पर कच्चे फ्रेम फ़ीड करता है।" }
                ],
                future: "रोडमैप v2.0 सेंसर",
                futureItems: [
                    { name: "GPRS और GPS मॉड्यूल", desc: "राष्ट्रीय डेटाबेस में कंक्रीट क्रैक विसंगतियों के भू-स्थान टैगिंग के लिए।" },
                    { name: "6-एक्सिस IMU सेंसर", desc: "रियल-टाइम ओरिएंटेशन, झुकाव और ब्रिज डेक कंपन मापता है।" },
                    { name: "थर्मल सेंसिंग ऐरे", desc: "सबसर्फ़ेस नमी पैच और संरचनात्मक ताप विसंगतियों का पता लगाता है।" },
                    { name: "मिनी LiDAR / 3D डेप्थ कैमरा", desc: "ब्रिज कंक्रीट फ़ेसेड के 3D डेप्थ-मैप मेश मॉडल उत्पन्न करता है।" }
                ]
            }
        },
        dashboard: {
            title: "लाइव डायग्नोस्टिक्स",
            subtitle: "रियल-टाइम संरचनात्मक स्वास्थ्य टेलीमेट्री स्ट्रीम",
            dashboardTitle: "BMS_DASHBOARD // यूनिट-01",
            live: "लाइव",
            metrics: {
                cracks: "दरारें स्कैन की गईं",
                cracksVal: "+2 स्कैन रन",
                avgWidth: "औसत दरार चौड़ाई",
                lastScan: "अंतिम स्कैन: 3.1 mm",
                coverage: "डेक कवरेज",
                confidence: "AI अनुमान_विश्वास",
                yoloReady: "YOLOv8m-seg तैयार"
            },
            vibration: "संरचनात्मक कंपन फ़ीड // पिलर B-7",
            alert: {
                title: "खतरनाक दरार का पता चला // पिलर B-7",
                details: "चौड़ाई: 3.1MM | लंबाई: 14.2MM | गंभीरता: खतरा",
                action: "कार्रवाई आवश्यकता: तत्काल संरचनात्मक निरीक्षण आवश्यक"
            }
        },
        impact: {
            title: "मिशन प्रभाव",
            subtitle: "UN सतत विकास लक्ष्य और वास्तविक दुनिया उपयोग मामले",
            safety: {
                title: "मानव सुरक्षा",
                desc1: "मानव निरीक्षकों को खतरनाक ऊंचे स्थानों से हटाकर, ब्रिज मॉनिटरिंग रोबोट बुनियादी ढांचा निरीक्षण क्षेत्र में व्यावसायिक चोट और मृत्यु के जोखिम को सीधे कम करता है।",
                scope: "लक्ष्य क्षेत्र",
                scopeVal: "1,70,000+",
                scopeDesc: "भारत भर में पुल",
                risk: "जोखिम कारक",
                riskVal: "गंभीर",
                riskDesc: "उच्च श्रम खतरे",
                desc2: "भारत में, हजारों निरीक्षण कर्मी प्रतिवर्ष खतरनाक स्थितियों में काम करते हैं — इस कार्य का स्वचालन सुरक्षित श्रम प्रथाओं और एक भविष्यवादी औद्योगिक पारिस्थितिकी तंत्र की दिशा में एक सार्थक कदम है।"
            },
            scalability: {
                title: "स्केलेबिलिटी और राष्ट्रीय प्रभाव",
                desc: "उच्च जोखिम वाली संरचनाओं पर निगरानी रोबोट के एक छोटे बेड़े को भी तैनात करने से राष्ट्रीय बुनियादी ढांचे की सुरक्षा में नाटकीय रूप से सुधार होगा। पैमाने पर, प्रति-निरीक्षण लागत काफी कम हो जाती है।",
                lives: "जीवन बचाए गए",
                livesVal: "हजारों",
                damages: "क्षति टली",
                damagesVal: "अरबों ₹"
            },
            economic: {
                title: "आर्थिक लाभ",
                items: [
                    { title: "01. निवारक रखरखाव", desc: "क्षति को जल्दी पकड़ने की लागत ढहने के बाद पुनर्निर्माण का एक अंश है।" },
                    { title: "02. कम श्रम लागत", desc: "एक रोबोट प्रत्येक निरीक्षण चक्र के लिए निरीक्षकों की एक टीम को बदल देता है।" },
                    { title: "03. देयता में कमी", desc: "दस्तावेजी निरीक्षण रिकॉर्ड प्राधिकरणों के लिए देयता जोखिम को कम करते हैं।" },
                    { title: "04. परिवहन निरंतरता", desc: "कम अनपेक्षित बंदी आपूर्ति श्रृंखला और परिवहन को चालू रखती हैं।" }
                ]
            },
            statement: "केवल ₹15,000 प्रति यूनिट की उत्पादन लागत पर, ब्रिज मॉनिटरिंग सिस्टम राष्ट्रीय और राज्य राजमार्ग नेटवर्क पर निगरानी रोबोट के बेड़े तैनात करने, स्कैनिंग आवृत्ति बढ़ाने, मानव जीवन बचाने और निरीक्षण बजट को 70% से अधिक कम करने का मार्ग प्रदान करता है।",
            sdgs: [
                { num: "9", title: "उद्योग, नवाचार और बुनियादी ढांचा", desc: "BMS संरचनात्मक स्वास्थ्य निगरानी को स्वचालित करने के लिए स्थानीय AI-संचालित एज तकनीक तैनात करता है, सदियों पुरानी मैन्युअल प्रथाओं को उच्च-सटीक कंप्यूटर विज़न से अपडेट करता है।" },
                { num: "11", title: "टिकाऊ शहर और समुदाय", desc: "पुराने कंक्रीट डेक की निरंतर स्कैनिंग महानगरीय गलियारों को ढहने से बचाती है, निर्बाध आपूर्ति श्रृंखला और परिवहन संचालन बनाए रखती है।" },
                { num: "3", title: "अच्छा स्वास्थ्य और कल्याण", desc: "निरीक्षण कर्मियों को पानी या उच्च यातायात पर खतरनाक मचान सेटअप से हटाकर, BMS सीधे उच्च-ऊंचाई वाले व्यावसायिक जोखिमों को कम करता है।" },
                { num: "17", title: "लक्ष्यों के लिए साझेदारी", desc: "उदार MIT लाइसेंसिंग के तहत खुले तौर पर जारी, BMS शैक्षणिक और नागरिक निकायों को स्वतंत्र रूप से ट्रैवर्सल फ्रेमवर्क पर सहयोग, अनुकूलन और निर्माण करने की अनुमति देता है।" }
            ]
        },
        team: {
            title: "टीम चंद्रशेखर",
            subtitle: "सीएम श्री स्कूल // रोबोटिक्स बूटकैम्प टेक 4 फ्यूचर 2026",
            roleLeader: "टीम लीडर",
            roleHardware: "हार्डवेयर लीड",
            roleCad: "CAD और दस्तावेज़ीकरण",
            roleMember: "हार्डवेयर",
            roleResearch: "HW · SW · अनुसंधान",
            ritik: "परियोजना दिशा, सिस्टम एकीकरण और प्रतियोगिता रणनीति",
            bhavesh: "सर्किट डिज़ाइन, घटक वायरिंग, मोटर ड्राइवर एकीकरण",
            ansh: "3D मॉडल, चेसिस डिज़ाइन, तकनीकी रिपोर्ट और आरेख",
            mayank: "मैकेनिकल असेंबली, चेसिस फैब्रिकेशन, घटक परीक्षण",
            rajesh: "फर्मवेयर कोडिंग, AI एकीकरण, सेंसर परीक्षण और अनुसंधान",
            mentors: "मेंटर्स // मार्गदर्शन प्रणाली",
            om: "प्राथमिक मेंटर",
            devendra: "सह-मेंटर",
            omQuote: "ब्रिज मॉनिटरिंग सिस्टम उस प्रकार की इंजीनियरिंग सोच का प्रतिनिधित्व करता है जिसे हम प्रेरित करने की उम्मीद करते हैं — वास्तविक समस्याएं, वास्तविक समाधान, वास्तविक लागत बाधाएं।",
            devendraDesc: "बूटकैम्प के दौरान हार्डवेयर विकास और सिस्टम वैलिडेशन का समर्थन करने वाले तकनीकी सलाहकार।"
        },
        resources: {
            title: "संसाधन और डाउनलोड",
            subtitle: "ओपन सोर्स CAD, फर्मवेयर और AI मॉडल",
            cadTitle: "CAD फ़ाइलें",
            cadDesc: "3D असेंबली फ़ाइलें — रोबोट चेसिस, माउंट, स्ट्रक्चरल प्लेट्स।",
            cadBtn: "STEP पैकेज डाउनलोड करें",
            aiTitle: "AI वेट",
            aiDesc: "YOLOv8m-seg प्रशिक्षित वेट। डेटासेट जानकारी और कॉन्फ़िग शामिल।",
            aiBtn: "मॉडल वेट डाउनलोड करें",
            videoTitle: "डेमो वीडियो",
            videoDesc: "कंक्रीट डेक की दीवारों पर चढ़ते BMS v1.0 का पूर्ण प्रदर्शन।",
            videoBtn: "डेमो देखें",
            githubTitle: "टीम चंद्रशेखर / BMS",
            githubLicense: "MIT लाइसेंस // ओपन सोर्स",
            githubDesc: "सभी कोड रिपॉजिटरी, CAD ड्रॉइंग, प्रशिक्षित AI वेट और दस्तावेज़ीकरण एक मास्टर रिपॉजिटरी में।",
            githubBtn: "GitHub पर जाएं"
        },
        faq: {
            title: "अक्सर पूछे जाने वाले प्रश्न",
            subtitle: "सिस्टम दस्तावेज़ीकरण // क्षेत्र प्रश्न"
        },
        contact: {
            title: "संपर्क करें",
            subtitle: "संपर्क करें // सीएम श्री स्कूल, रीवा",
            namePlaceholder: "पूरा नाम",
            emailPlaceholder: "ईमेल पता",
            msgPlaceholder: "आपका संदेश",
            submitBtn: "संदेश भेजें",
            toast: "संदेश प्राप्त हुआ // हम 48 घंटे के भीतर जवाब देंगे"
        }
    }
};
