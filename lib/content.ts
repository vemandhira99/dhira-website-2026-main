
// This file acts as a centralized content repository.
// In the future, this object can be replaced by a fetch call to a Headless CMS (Sanity, Strapi, Contentful, etc.)
// ensuring strict separation of "View" (Components) and "Data" (Content).

export const CONTENT = {
    hero: {
        manifestoBadge: "Stop Building. Start Driving.",
        tagline: "DHIRA: Powering Leadership Momentum through a Shared Intelligence Layer",
        headline: {
            typewriter: "Turn Complexity Into",
            static: "Clarity"
        },
        subHeadline: [
            "You wouldn't build an engine just to drive to work.",
            "So why build a data stack just to get an answer?"
        ],
        cta: {
            primary: "Start Engine",
            secondary: "Explore Use Cases",
            scrollHint: "Scroll to Explore"
        },
        dashboardTeaser: {
            badges: ["SAP", "SALESFORCE", "ORACLE"],
            unifiedText: "Unified View",
            chartText: "Real-Time Dashboard"
        }
    },
    mainframe: {
        header: {
            sources: ["SAP", "SALESFORCE", "ORACLE"],
            unifiedLabel: "Unified View",
            liveBadge: "LIVE",
            confidence: "98.4% Confidence",
            verifiedTime: "Verified 2m ago"
        },
        charts: {
            grossMargin: {
                title: "Gross Margin Trend",
                legend: {
                    historical: "Historical",
                    forecasted: "Forecasted"
                },
                warning: {
                    label: "Variance: -4.2%",
                    threshold: 45
                }
            },
            departmentHealth: {
                title: "Department Health",
                alert: "Logistics Latency",
                data: [
                    { subject: 'Sales', A: 95, fullMark: 100 },
                    { subject: 'Finance', A: 98, fullMark: 100 },
                    { subject: 'Logistics', A: 65, fullMark: 100 },
                    { subject: 'HR', A: 92, fullMark: 100 },
                    { subject: 'Marketing', A: 90, fullMark: 100 },
                    { subject: 'IT', A: 99, fullMark: 100 },
                ]
            },
            pricing: {
                title: "AI Dynamic Pricing",
                stat: "+$14.2k",
                statLabel: "saved daily",
                legend: {
                    baseline: "Baseline",
                    optimized: "AI Optimized"
                }
            }
        },
        logs: [
            "[AUTO-HEAL] Anomaly detected in APAC Supply Chain data -> Normalized (0.04s).",
            "[COMPLIANCE] PII Masked for 4,200 Customer Records (GDPR).",
            "[INGESTION] 14/14 Sources Active. Latency: 12ms.",
            "[SYSTEM] Cross-Domain Correlation Engine: ACTIVE.",
            "[SECURITY] Zero Trust Architecture: Verified.",
            "[SYNC] Oracle Financials -> Salesforce Ledger: COMPLETED."
        ],
        chat: {
            userQuery: "Why is the 30-day margin trend slipping despite record bookings?",
            processing: "Analyzing Cross-Domain Correlation...",
            insight: {
                intro: "Correlation detected:",
                highlight: "15% spike",
                detail: "in APAC Supplier Latency started 12 days ago. This is driving up freight costs and eroding margins."
            },
            action: {
                label: "Recommended Action",
                value: "Re-route 20% to Secondary Partner"
            },
            placeholder: "Ask Akashic about margin impact..."
        },
        profile: {
            name: "Yash K.",
            role: "CEO • Online",
            initials: "YK"
        }
    },
    solutionOrbit: {
        header: {
            badge: "The Solution",
            titleStart: "The",
            titleHighlight: "Akashic",
            titleEnd: "Core",
            description: "A living nervous system that connects the sensory inputs of your business to the decision-making brain. Instantly.",
            cta: "Deploy Intelligence"
        },
        centerLabel: "AKASHIC",
        modules: [
            {
                id: "unified-truth",
                iconKey: "GitMerge",
                headline: "Unified Commercial Truth",
                subtext: "Eliminate the 'Silo Tax.' We align Finance, Sales, and Logistics into a single, conflict-free reality.",
                color: "blue",
                angle: 270,
            },
            {
                id: "foresight",
                iconKey: "TrendingUp",
                headline: "Automated Foresight",
                subtext: "Shift from reactive reporting to proactive steering. We project P&L outcomes 30 days out to identify risks early.",
                color: "violet",
                angle: 315,
            },
            {
                id: "decisioning",
                iconKey: "Zap",
                headline: "Zero-Latency Decisioning",
                subtext: "No tickets, no delays. Convert raw complexity into board-ready action plans instantly.",
                color: "amber",
                angle: 0,
            },
            {
                id: "revenue-radar",
                iconKey: "Radar",
                headline: "Autonomous Revenue Radar",
                subtext: "Stop leaving money on the table. The AI constantly scans for margin leakage and hidden cross-sell opportunities.",
                color: "emerald",
                angle: 45,
            },
            {
                id: "war-gaming",
                iconKey: "Swords",
                headline: "Strategic War-Gaming",
                subtext: "Don't guess. Simulate. Test pricing shifts and supply shocks virtually before risking real capital.",
                color: "rose",
                angle: 135,
            },
            {
                id: "governance",
                iconKey: "Shield",
                headline: "Sovereign Governance",
                subtext: "Democratize insights, not data. Role-based airgaps ensure the CEO sees the vision while PII remains invisible.",
                color: "cyan",
                angle: 180,
            },
            {
                id: "lineage",
                iconKey: "Fingerprint",
                headline: "Audit-Proof Lineage",
                subtext: "Total traceability. Click any metric to see its DNA—tracing the path all the way back to the raw invoice.",
                color: "indigo",
                angle: 225,
            },
        ]
    },
    footer: {
        preFooter: {
            heading: {
                start: "Stop Guessing.",
                end: "Start Steering."
            },
            subtext: [
                "The dashboard is ready. The engineering is proven.",
                "The pilot takes 6 weeks."
            ],
            cta: "Book Your 6-Week Pilot",
            secondaryCta: "Read Case Studies"
        },
        columns: {
            brand: {
                name: "DHIRA",
                description: "Digital Human Interfaces & Robotic Agents.",
                status: "System Operational"
            },
            platform: {
                title: "Platform",
                links: ['Intelligence', 'Orchestration', 'Security', 'Compliance']
            },
            company: {
                title: "Company",
                links: ['About', 'Careers', 'Blog', 'Contact']
            },
            recognition: {
                title: "Recognition",
                description: "Certified by major government and international standards bodies."
            }
        },
        copyright: {
            text: "© 2026 DHIRA Software Labs Pvt. Ltd.",
            reserved: "All rights reserved.",
            links: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" }
            ],
            madeIn: "Made in India"
        }
    },
    problemSection: {
        headline: "Organizations didn’t become data-rich by accident.\nThey became decision-poor by design.",
        paragraph: "Enterprises optimize for data generation while neglecting how decisions are actually aligned and evolved.",
        evidenceTitle: "The Structural Diagnostic",
        evidencePoints: [
            "Local optimization across hundreds of disconnected systems.",
            "Leadership time lost to reconciling conflicting data inputs.",
            "Static historical summaries failing in dynamic conditions.",
            "Insights are produced, reviewed, and then lost—never compounding."
        ],
        credibilityLine: "Observed across global transformation programs and maturity assessments.",
        consequenceParagraph: "Slower strategic cycles, fragmented accountability, and a reactive posture."
    },
    velocityTunnel: {
        badge: "Velocity Protocol",
        headline: {
            start: "Momentum is",
            highlight: "Engineered."
        },
        description: "We don't ask for faith. We ask for 6 weeks.\nOur protocol is designed to validate value before you scale.",
        phases: [
            {
                id: "01",
                label: "PRECISION AUDIT",
                title: "We Map The Terrain.",
                body: "We scan your entire data landscape to identify the single highest-value leverage point. No guesswork.",
                color: "from-blue-600 to-indigo-600",
                glow: "shadow-blue-500/20",
                border: "group-hover:border-blue-500/50",
                text: "group-hover:text-blue-400"
            },
            {
                id: "02",
                label: "RAPID PROTOTYPE",
                title: "The 4-Week Pilot.",
                body: "In 4 weeks, we deploy a functional pilot. We validate ROI with live data before you commit to the full build.",
                color: "from-amber-400 to-yellow-500",
                glow: "shadow-yellow-500/40",
                border: "group-hover:border-yellow-500/80",
                text: "group-hover:text-yellow-400"
            },
            {
                id: "03",
                label: "POPULATION SCALE",
                title: "Global Velocity.",
                body: "Once proven, we hit the accelerator. We expand the engineering mesh to handle 100M+ concurrency.",
                color: "from-emerald-500 to-green-500",
                glow: "shadow-emerald-500/20",
                border: "group-hover:border-emerald-500/50",
                text: "group-hover:text-emerald-400"
            },
        ],
        cta: "ACCELERATION PROTOCOL ONLINE"
    },
    moduleEcosystem: {
        layer1: {
            title: "Akashic Core",
            badge: "The Hybrid Foundation",
            description: "The backbone of your data infrastructure. Ingest, store, and process data at any scale with zero friction.",
            theme: "emerald",
            modules: [
                {
                    id: "pipeline",
                    title: "Akashic Data Pipeline",
                    description: "Universal connectors. Batch & Streaming ingestion.",
                    specs: ["200+ Connectors", "Sub-second Latency", "Auto-Schema Drift"]
                },
                {
                    id: "warehouse",
                    title: "Akashic Data Warehouse",
                    description: "Hybrid storage engine. Zero-copy virtualization.",
                    specs: ["Separated Compute/Storage", "ACID Compliance", "Time Travel"]
                },
                {
                    id: "unstructured",
                    title: "Akashic Unstructured",
                    description: "Process Docs/Video into queryable tables.",
                    specs: ["OCR & Vision", "Vector Embeddings", "Semantic Chunking"]
                },
                {
                    id: "workflow",
                    title: "Akashic Workflow Builder",
                    description: "Visual orchestration for complex logic.",
                    specs: ["DAG Visualization", "Retry Policies", "Event Triggers"]
                }
            ]
        },
        layer2: {
            title: "Akashic Governance",
            badge: "The Trust Layer",
            description: "Ensure data quality, security, and compliance without slowing down innovation.",
            theme: "violet",
            modules: [
                {
                    id: "governance",
                    title: "Akashic Governance",
                    description: "Active Metadata, Lineage & Policy.",
                    specs: ["Column-level Lineage", "RBAC & ABAC", "Automated Tagging"]
                },
                {
                    id: "master-data",
                    title: "Akashic Master Data",
                    description: "Entity Resolution & Golden Records.",
                    specs: ["Fuzzy Matching", "Merge Rules", "Survivorship"]
                }
            ]
        },
        layer3: {
            title: "Akashic Intelligence",
            badge: "The Brain",
            description: "Turn trusted data into predictive insights and automated actions.",
            theme: "blue",
            modules: [
                {
                    id: "ml",
                    title: "Akashic ML",
                    description: "Model Training, Registry & MLOps.",
                    specs: ["AutoML", "Model Monitoring", "Feature Store"]
                },
                {
                    id: "insights",
                    title: "Akashic Insights",
                    description: "GenAI Search (RAG) & Natural Language Query.",
                    specs: ["Hallucination Guardrails", "Citation Support", "Multi-modal"]
                },
                {
                    id: "bi",
                    title: "Akashic BI",
                    description: "Pixel-perfect Dashboards & Visual Analytics.",
                    specs: ["Interactive Widgets", "Drill-down", "Email Reports"]
                }
            ]
        }
    },
    strategize: {
        hero: {
            title: "The Architecture of Sovereign Intelligence.",
            subtitle: "Digital Transformation was about efficiency. Intelligent Transformation is about Command. In 2026, you either own your intelligence, or you lease your future.",
            body: "For the last decade, the enterprise has been \"digitizing\"—pixels replaced paper, and silos moved to the cloud. But data without intelligence is merely overhead. We have reached a critical crossroads: Organizations will either become \"AI-Leased\" (dependent on generic, third-party black boxes) or \"AI-Sovereign\" (owning their unique, proprietary intelligence).\n\nDHIRA is the architect of sovereignty. We don’t just provide tools; we provide the engineering rigor to turn your raw data into a permanent, uncopyable competitive advantage. We transition your organization from a reactive \"System of Record\" to a proactive \"Engine of Intelligence.\" By utilizing real-time orchestration and decentralized meshes, we enable AI to operate safely at the absolute edge of your business—where the high-stakes decisions are made."
        },
        readinessAudit: {
            step: "Step 01",
            title: "The AI Readiness Audit",
            subtitle: "Silence the noise. We identify high-fidelity signals in your data ecosystem to build a foundation for autonomous decisioning.",
            strategicImperative: "Building AI on top of fragmented, \"dirty\" data is like building a skyscraper on a swamp—it will eventually collapse under its own weight. Most organizations are currently burdened by \"Data Debt\"—information that is duplicated, inconsistent, or non-compliant. Our Audit is a deep-tissue diagnostic. We find the \"truth\" in your silos before you commit capital to code. We ask the critical questions: Can we trust this record? Is this data biased? If an AI makes a trillion-dollar decision based on this, can we defend it to the Board?",
            engineeringLogic: "We utilize the Akashic Rules Engine to execute high-velocity schema validation and automated profiling across your entire stack. We don't just look at files; we evaluate \"Lineage\" (where data came from) and \"Feature Readiness\" (how ready it is for an LLM). This diagnostic is inspired by our work on population-scale systems like Co-WIN, where data accuracy was a matter of national life and death.",
            businessOutcome: "You move from \"Hope-Based AI\" to \"Evidence-Based AI.\" You receive a Strategic Readiness Scorecard that prioritizes the 20% of your data assets that will drive 80% of your market impact, saving millions in wasted engineering cycles."
        },
        sovereignBlueprint: {
            step: "Step 02",
            title: "The Sovereign Blueprint",
            subtitle: "Intelligence is your most valuable asset. Our architecture ensures your \"Corporate Brain\" remains private, protected, and under your absolute command.",
            strategicImperative: "In the 2026 economy, the refinery—the AI—shouldn't belong to a vendor. If you pipe your proprietary business logic into a public AI cloud, you are effectively leaking your future. A Sovereign Blueprint is your architectural declaration of independence. It ensures your AI agents work exclusively for you, within your own secure perimeter. This is about \"Data Dignity\"—protecting your institutional secrets while complying with global mandates like GDPR and local laws like India’s DPDPA.",
            engineeringLogic: "We design a Decentralized Data Mesh powered by the Akashic ADW (Analytical Data Warehouse). This architecture decouples your storage from your computation, allowing you to scale across any cloud provider (AWS, Azure, GCP) or on-premise. We implement Attribute-Based Access Control (ABAC)—a \"Zero-Trust\" layer where every data point knows exactly which AI agent is authorized to touch it.",
            businessOutcome: "A cloud-agnostic, future-proof infrastructure. You eliminate vendor lock-in. Whether you change your cloud provider or your scale, your \"Corporate Brain\" remains intact, secure, and entirely your own."
        },
        governanceFramework: {
            step: "Step 03",
            title: "The Governance Framework",
            subtitle: "Accountability by Design. We bridge the \"Explainability Gap\" by building a transparent, audit-ready rule of law for your algorithms.",
            strategicImperative: "Trust is the hard currency of the AI era. When an AI flags a high-risk medical emergency or prevents a fraudulent transaction, a \"black box\" is unacceptable. Stakeholders and regulators demand to know: Why was this decision made? Our Governance Framework removes the mystery. We build the \"Guardrails\" that ensure your AI is fair, unbiased, and compliant. We bridge the gap between human wisdom and machine speed by establishing \"Human-in-the-loop\" protocols.",
            engineeringLogic: "We integrate BPMN 2.0 and DMN 1.3 standards (Decision Model and Notation) directly into the platform. Your business rules are not buried in unreadable code; they are visual, auditable models. We implement Lineage-Driven Governance, where every AI output is digitally fingerprinted with the exact data points and model versions that created it, ensuring total transparency and \"Explainable AI\" (XAI).",
            businessOutcome: "Elimination of Reputational Risk. You gain an Audit-Ready AI Ecosystem. When the Board or a Regulator asks for proof of ethical alignment, you can provide a granular, data-backed report with a single click."
        }
    },
    engineer: {
        hero: {
            header: "Engineering for the Infinite.",
            subheader: "Ideas are commodities; execution at population scale is a rare craft. Build systems that don't just work—build systems that endure.",
            body: "The graveyard of digital transformation is filled with \"successful pilots\" that failed to scale. In the 2026 economy, a prototype is not a product. To move from a laboratory experiment to a market-dominant enterprise, you require an infrastructure that is resilient by design and autonomous by nature.\n\nDHIRA brings the pedigree of population-scale engineering. Having delivered national-level Digital Public Infrastructure (DPI) handling billions of transactions, we understand that \"Engineering @Scale\" is not just about writing code—it is about orchestrating complexity. We build the \"Highway of Intelligence\" that allows your enterprise to move at the speed of thought, ensuring your technology stack is never the bottleneck to your ambition."
        },
        platformDeployment: {
            step: "Step 01",
            header: "Platform Deployment",
            subheader: "Deploy the Analytical Backbone. Our core engine is the single point of truth for your entire enterprise.",
            functionalPov: "Imagine a central \"Engine Room\" that powers every light, machine, and sensor in a massive city. That is the Akashic Core. Instead of having twenty different, disconnected tools that don't talk to each other, we deploy a single, unified \"Intelligence Stack.\" This stack handles everything from cleaning your data to predicting your future, ensuring that every department in your company is drinking from the same \"well of truth.\"",
            technicalPov: "We deploy the Kubernetes-native Akashic Core within your sovereign perimeter. This involves orchestrating the Rules Engine (ETL) to ingest data from 23+ disparate sources into the Analytical Data Warehouse (ADW). By utilizing microservices architecture and containerized environments, we ensure horizontal scalability—meaning your platform grows automatically as your data volume explodes, maintaining sub-second query performance.",
            businessOutcome: "Accelerated Time-to-Value. You bypass 18–24 months of custom integration work. Within weeks, your organization has a production-ready analytical backbone with 99.9% reliability, ready to support mission-critical AI workloads."
        },
        legacyModernization: {
            step: "Step 02",
            header: "Legacy Modernization",
            subheader: "Respect the past, but don't be imprisoned by it. We bridge your legacy systems into the AI era without disruption.",
            functionalPov: "You cannot simply throw away the systems (ERP, CRM, Legacy DBs) that have run your business for decades. They are your history and your memory. However, you cannot build a 2026 AI on 1996 technology. We build \"Intelligent Bridges.\" We wrap your old systems in a modern shell so they can feed your new AI brain. It is like upgrading a vintage car with a jet engine—you keep the soul of your business but gain modern, explosive power.",
            technicalPov: "We implement API-First Orchestration and Change Data Capture (CDC) protocols on your legacy monoliths. By creating a \"Digital Twin\" of your legacy data within the Akashic environment, we allow your AI agents to query old records without putting a load on your production databases. This \"Hot-Swappable\" migration strategy ensures that the transition to modern architecture happens with zero downtime.",
            businessOutcome: "Zero-Downtime Evolution. You leapfrog a decade of technical debt without stopping your daily operations. Your legacy data is transformed from a \"Storage Cost\" into an \"Intelligence Asset.\""
        },
        customAIAccelerators: {
            step: "Step 03",
            header: "Custom AI Accelerators",
            subheader: "Generic AI is a commodity. Proprietary AI is a moat. We build the specialized agents that drive your unique market edge.",
            functionalPov: "Using a generic chatbot to run a complex business is a recipe for mediocrity. Your business has a \"Secret Sauce\"—specific rules, unique language, and proprietary logic. We build Specialized Agents (Accelerators) that are experts in your world. Whether it is predicting high-risk healthcare outcomes or detecting subtle financial fraud, these agents are tuned to your specific KPIs. They don't just \"chat\"; they act.",
            technicalPov: "We utilize the Akashic ML laboratory to build and tune domain-specific models (XGBoost, Random Forests, Custom LLMs). Using Retrieval-Augmented Generation (RAG), we connect these models to your private knowledge base. This ensures the AI never \"hallucinates\"—it only provides answers based on your verified, sovereign data. These accelerators are then deployed as secure API endpoints, ready to be consumed by your web and mobile applications.",
            businessOutcome: "Competitive Dominance. You deploy \"Moat-as-a-Service.\" You possess specialized technology that your competitors cannot simply buy off-the-shelf, creating a widening gap between you and the rest of the market."
        }
    },
    deliveryUnified: {
        hero: {
            header: "Vision to Sovereign Scale.",
            subheader: "Intelligence is not a project; it is a permanent organizational state. We bridge the gap between strategic intent and engineering reality.",
        },
        friction: {
            header: "The Death Valley of AI.",
            subheader: "Most AI initiatives fail because they are built on 'Digital Sand'—fragmented data, black-box logic, and shaky compliance.",
            body: "Organizations today face three existential frictions:\n\nData Debt: Silos that hide the truth.\n\nLegacy Gravity: Old systems that refuse to move.\n\nRegulatory Risk: Algorithms that cannot be explained.\n\nDHIRA encounters these challenges at the source, neutralizing them through a dual-pillar delivery model that moves you from diagnostic certainty to autonomous execution."
        },
        focus: {
            header: "We Engineer Intelligent Solutions That Drive Your Business Forward",
            subheader: "DHIRA Product Engineering is more than development—it’s your partner in bringing ambitious digital initiatives to life. We specialize in creating sophisticated, data-driven, and AI-enhanced digital products, platforms, and systems.",
            philosophy: {
                title: "Our Core Philosophy",
                items: [
                    {
                        title: "Innovation-Led",
                        desc: "We thrive on solving complex challenges and building what's next."
                    },
                    {
                        title: "Outcome-Obsessed",
                        desc: "Every line of code and design choice is geared towards achieving your desired business impact."
                    },
                    {
                        title: "Expertly Crafted",
                        desc: "Our seasoned teams bring deep expertise in modern technologies, AI, and robust software architecture."
                    },
                    {
                        title: "Collaborative Partnership",
                        desc: "We work as an extension of your team, ensuring transparency and alignment throughout the lifecycle."
                    }
                ]
            },
            engagement: {
                title: "Flexible Engagement",
                items: [
                    {
                        title: "With Akashic",
                        desc: "Rapidly develop specialized, real-time, intelligent applications by leveraging the capabilities of our Akashic Platform."
                    },
                    {
                        title: "Beyond Akashic",
                        desc: "Design and construct entirely new, bespoke digital platforms and products from the ground up, tailored to your unique specifications."
                    },
                    {
                        title: "For You & Your Customers",
                        desc: "Create innovative tools and systems that enhance your operations or become new offerings for your market."
                    }
                ]
            }
        },
        strategize: {
            title: "STRATEGIZE (The Blueprint)",
            stages: [
                {
                    id: "01",
                    label: "AI Readiness Audit",
                    narrative: "Building AI on top of fragmented, 'dirty' data is building on a swamp. Our Audit is a deep-tissue diagnostic to find the 'truth' in your silos before you commit capital to code.",
                    engineeringCore: "Utilizing the Akashic Rules Engine for high-velocity schema validation and lineage-readiness profiling.",
                    businessImpact: "Evidence-Based AI Scorecard. Prioritize the 20% of data that drives 80% of market impact."
                },
                {
                    id: "02",
                    label: "Sovereign Blueprint",
                    narrative: "Intelligence is your most valuable asset. A Sovereign Blueprint ensures your AI agents work exclusively for you, within your own secure perimeter. This is Data Dignity.",
                    engineeringCore: "Decentralized Data Mesh powered by Akashic ADW, decoupling storage from computation with Attribute-Based Access Control (ABAC).",
                    businessImpact: "Cloud-Agnostic Infrastructure. Eliminate vendor lock-in; your 'Corporate Brain' remains secure and private."
                },
                {
                    id: "03",
                    label: "Governance Framework",
                    narrative: "Trust is the currency of the AI era. We bridge the 'Explainability Gap' by building a transparent, audit-ready rule of law for your algorithms.",
                    engineeringCore: "Integration of BPMN 2.0 and DMN 1.3 standards. Lineage-Driven Governance ensures every output is digitally fingerprinted.",
                    businessImpact: "Reputational Risk Neutralization. Gain an Audit-Ready AI Ecosystem with one-click compliance reporting."
                }
            ]
        },
        engineer: {
            title: "ENGINEER (The Infrastructure)",
            stages: [
                {
                    id: "01",
                    label: "Platform Deployment",
                    narrative: "Deploy the Analytical Backbone. Our core engine is the single point of truth for your entire enterprise, orchestrating complexity into a unified Intelligence Stack.",
                    engineeringCore: "Kubernetes-native deployment of the Akashic Core, ingesting data from 23+ sources into a high-performance ADW.",
                    businessImpact: "Accelerated Time-to-Value. Bypass 24 months of integration. Gain a production-ready backbone in weeks."
                },
                {
                    id: "02",
                    label: "Legacy Modernization",
                    narrative: "Respect the past, but don't be imprisoned by it. We wrap legacy systems in a modern shell so they feed your AI brain without stopping daily operations.",
                    engineeringCore: "API-First Orchestration and Change Data Capture (CDC). Creating 'Digital Twins' of legacy data within Akashic for zero-downtime evolution.",
                    businessImpact: "Technical Debt Neutralization. Transform legacy storage costs into intelligence assets with zero disruption."
                },
                {
                    id: "03",
                    label: "Custom Accelerators",
                    narrative: "Generic AI is a commodity. Proprietary AI is a moat. We build the specialized, expert agents tuned to your specific KPIs and secret sauce.",
                    engineeringCore: "Domain-specific model tuning (Custom LLMs) using RAG to ensure zero hallucinations. Deployed as secure, high-precision API endpoints.",
                    businessImpact: "Competitive Dominance. Deploy 'Moat-as-a-Service' with specialized technology your competitors cannot buy off-the-shelf."
                }
            ]
        },
        advantage: {
            header: "The Institutional Rigor.",
            subheader: "Why Global Leaders Partner with DHIRA for Intelligent Transformation.",
            items: [
                {
                    title: "Institutional Wisdom",
                    desc: "Our architects bring 125+ years of combined leadership experience building national-scale DPIs (Co-WIN, eMigrate, DIKSHA). We understand the stakes of population-scale reliability."
                },
                {
                    title: "The Akashic Multiplier",
                    desc: "We do not build from a blank slate. Our proprietary Akashic Platform handles the foundational \"heavy lifting,\" accelerating your intelligent roadmap by 18-24 months."
                },
                {
                    title: "Zero-Debt Engineering",
                    desc: "We don't just \"push code.\" We build robust, secure, and modular solutions using modern architectural principles that are designed to stand the test of time and scale."
                },
                {
                    title: "Relentless Impact Focus",
                    desc: "We measure our success by your Business Outcomes. Every engineering cycle is mapped directly to your mission-critical KPIs, ensuring technology serves the strategy, not the other way around."
                }
            ]
        },
        impact: {
            header: "Intelligence in Action.",
            subheader: "How We Deliver Tangible Value Across Complex Global Domains.",
            cards: [
                {
                    category: "Healthcare (Maternal Health)",
                    title: "Reducing Risk in Real-Time",
                    desc: "Transformed state-wide health systems by predicting high-risk pregnancies with 96.2% model accuracy, reducing risk-to-emergency triage alerts to under 2 minutes."
                },
                {
                    category: "Logistics & Wellness",
                    title: "Modernizing Care Management",
                    desc: "Engineered a comprehensive patient wellness platform for a digital health pioneer, streamlining care management and user engagement via secure cloud modernization."
                },
                {
                    category: "FinTech Innovation",
                    title: "Zero-Trust Cloud Foundation",
                    desc: "Architected a secure, compliant cloud foundation for a high-growth startup, enabling rapid market entry with 99.9% uptime and zero-trust security."
                },
                {
                    category: "Retail Intelligence",
                    title: "ML-Driven Decision Assets",
                    desc: "Deployed automated inventory and order management accelerators, transforming fragmented retail silos into real-time, ML-driven decision assets."
                }
            ]
        },
        cta: {
            header: "Have an Idea? Let's Architect the Future.",
            subheader: "Whether you have a detailed product specification or a high-level strategic concept, our experts are ready to map your path to Sovereign Intelligence.",
            actions: [
                {
                    title: "Initiate Strategy",
                    desc: "Define your roadmap with our advisory team.",
                    button: "Schedule a Product Strategy Session"
                },
                {
                    title: "Audit Our Pedigree",
                    desc: "Deep-dive into our history of population-scale success.",
                    link: "View Detailed Case Studies"
                },
                {
                    title: "Discover the Process",
                    desc: "Learn how we bridge the gap from Vision to Value.",
                    link: "Explore the DHIRA Methodology"
                }
            ]
        }
    },
    akashicCore: {
        label: "A Necessary Shift",
        headline: "The challenge isn’t understanding data.\nIt’s operationalizing decisions.",
        subHighlights: [
            {
                title: "Capturing Decision Context",
                text: "Moving beyond reporting to capture the why behind every decision — so institutional logic is preserved across teams and over time."
            },
            {
                title: "Unified Operational Intelligence",
                text: "Creating a shared intelligence layer where business rules, data quality, and strategic intent converge — enabling consistent execution across the organization."
            },
            {
                title: "Introducing Akashic",
                primaryStatement: "The System That Turns Decisions Into Action.",
                supportingParagraph: "Akashic integrates across systems to preserve context — not just insights.\n\nIt anchors decisions to data, governing rules, and outcomes, creating a shared intelligence that evolves with the business.",
                clarifyingParagraph: "By unifying governance, quality, and reasoning into a single layer, Akashic allows teams to execute and strategize using a common, natural language.",
                bridgeLine: "This is how organizations move from reporting data to thinking as one system."
            }
        ],
        visual: {
            centerLabel: "Akashic",
            centerSubLabel: "Organizational Intelligence Core",
            nodes: [
                "Business Decisions",
                "Operational Execution",
                "Data Governance",
                "Data Quality & Trust",
                "Analytics & Insights",
                "AI-Assisted Reasoning"
            ],
            baseLayer: "Continuous Organizational Memory",
            caption: "A single intelligence layer connecting decisions, data, and execution"
        },
        ctas: {
            primary: "See how Akashic works",
            secondary: "Explore the platform"
        }
    },
    proofAtScale: {
        eyebrow: "When Intelligence Meets Reality",
        headline: "Built for Population Scale",
        supportingLine: "Intelligence that cannot scale is theory. We engineer decision systems that remain resilient under national and enterprise-level load.",
        metrics: [
            { label: "Live Concurrency", value: "100M+" },
            { label: "Uptime", value: "99.999%" },
            { label: "Latency", value: "< 12ms" }
        ],
        grid: [
            {
                title: "DPI-Grade Resilience",
                body: "Engineered for zero downtime. Battle-tested on national digital platforms serving over 100 million users simultaneously."
            },
            {
                title: "Akashic as an Accelerator",
                body: "We deploy the Akashic Core to bypass the first 12 months of ingestion, governance, and reasoning — accelerating intelligence deployment without forcing platform lock-in."
            },
            {
                title: "Future-Proof Architecture",
                body: "Modular, cloud-native systems designed for continuous evolution. No throwaway code. No brittle foundations."
            },
            {
                title: "Trusted Impact",
                body: "Powering national digital public infrastructure and global enterprises where failure is not an option."
            }
        ],
        cta: {
            text: "See How We Deliver at Scale",
            href: "/delivery"
        }
    }
};
