"use client";

import { useMemo, useState } from "react";
import {
    FiChevronDown,
    FiSearch,
    FiInfo,
    FiZap,
    FiCpu,
    FiClipboard,
    FiRefreshCw,
    FiAward,
    FiLifeBuoy,
} from "react-icons/fi";

/*=========================================
FAQ DATA — lives inside the client component
because icon components (functions) cannot be
passed as props from a Server Component.
=========================================*/

const faqCategories = [

    {
        key: "general",
        label: "General Company",
        icon: FiInfo,
        questions: [
            {
                q: "What does KEEW Control specialize in?",
                a: "KEEW Control specializes in industrial automation, electrical panel manufacturing, PLC and SCADA systems, EPC projects, industrial electrical contracting, VFD solutions, and smart Industry 4.0 technologies.",
            },
            {
                q: "How long has KEEW Control been in business?",
                a: "KEEW Control was established in 1987 and has over 38 years of industrial engineering experience.",
            },
            {
                q: "Where is KEEW Control located?",
                a: "Our headquarters and manufacturing facility are located in Kashipur, Uttarakhand, India.",
            },
            {
                q: "Do you serve clients outside Uttarakhand?",
                a: "Yes. We execute projects across India.",
            },
            {
                q: "Which industries do you serve?",
                a: "We serve paper, food processing, pharmaceutical, chemical, textile, packaging, steel, renewable energy, hospitality, healthcare, and infrastructure sectors.",
            },
        ],
    },

    {
        key: "panels",
        label: "Electrical Panels",
        icon: FiZap,
        questions: [
            {
                q: "What types of electrical panels do you manufacture?",
                a: "We manufacture PCC Panels, MCC Panels, APFC Panels, AMF Panels, PLC Panels, VFD Panels, Synchronization Panels, and Intelligent MCCs.",
            },
            {
                q: "Do you offer customized panel solutions?",
                a: "Yes. Every panel can be engineered according to project requirements.",
            },
            {
                q: "Are your panels IEC compliant?",
                a: "Yes. Our panels are designed according to IEC standards including IEC 61439.",
            },
            {
                q: "What is a PCC Panel?",
                a: "A Power Control Center (PCC) panel is used for centralized control and distribution of electrical power within industrial facilities.",
            },
            {
                q: "What is an MCC Panel?",
                a: "A Motor Control Center (MCC) panel controls and protects multiple motors from a centralized location.",
            },
            {
                q: "What is an APFC Panel?",
                a: "Automatic Power Factor Correction panels improve power factor and reduce electricity penalties.",
            },
            {
                q: "What is an Intelligent MCC?",
                a: "An Intelligent Motor Control Center provides real-time monitoring, diagnostics, and predictive maintenance capabilities.",
            },
        ],
    },

    {
        key: "automation",
        label: "Automation",
        icon: FiCpu,
        questions: [
            {
                q: "What is PLC automation?",
                a: "PLC automation uses Programmable Logic Controllers to automate industrial machinery and processes.",
            },
            {
                q: "Which PLC brands do you support?",
                a: "Siemens, Schneider Electric, ABB, Mitsubishi, Delta, and other leading brands.",
            },
            {
                q: "What is SCADA?",
                a: "SCADA stands for Supervisory Control and Data Acquisition. It provides centralized monitoring and control of industrial systems.",
            },
            {
                q: "Can you upgrade old automation systems?",
                a: "Yes. We provide automation modernization and retrofit services.",
            },
            {
                q: "Do you provide HMI development?",
                a: "Yes. We design and develop custom HMI interfaces.",
            },
            {
                q: "Can your systems support remote monitoring?",
                a: "Yes. We provide IoT-enabled remote monitoring solutions.",
            },
            {
                q: "What is Industry 4.0?",
                a: "Industry 4.0 refers to smart manufacturing using automation, IoT, data analytics, and connected systems.",
            },
            {
                q: "Do you offer industrial networking services?",
                a: "Yes. We design and implement industrial communication networks.",
            },
        ],
    },

    {
        key: "epc",
        label: "EPC & Projects",
        icon: FiClipboard,
        questions: [
            {
                q: "What is a turnkey EPC project?",
                a: "A turnkey EPC project includes Engineering, Procurement, Construction, Testing, and Commissioning under a single contract.",
            },
            {
                q: "Do you provide complete project execution?",
                a: "Yes. We manage projects from concept to commissioning.",
            },
            {
                q: "Do you handle electrical installation?",
                a: "Yes. We provide installation and commissioning services.",
            },
            {
                q: "Can you execute government projects?",
                a: "Yes. We are an A-Class Government Contractor.",
            },
            {
                q: "Do you provide project consultation?",
                a: "Yes. Our engineering team assists with planning and solution design.",
            },
        ],
    },

    {
        key: "vfd",
        label: "VFD",
        icon: FiRefreshCw,
        questions: [
            {
                q: "What is a VFD?",
                a: "A Variable Frequency Drive controls motor speed and improves energy efficiency.",
            },
            {
                q: "Do you repair VFDs?",
                a: "Yes. We provide component-level VFD repair services.",
            },
            {
                q: "Which VFD brands do you repair?",
                a: "Siemens, ABB, Danfoss, Schneider, Mitsubishi, Delta, Yaskawa, and many others.",
            },
            {
                q: "Do repaired VFDs come with a warranty?",
                a: "Yes. We provide warranties ranging from 3 to 6 months.",
            },
            {
                q: "Can you diagnose PCB-level faults?",
                a: "Yes. Our VFD Repair Centre specializes in PCB-level diagnostics and repairs.",
            },
        ],
    },

    {
        key: "certification",
        label: "Certification",
        icon: FiAward,
        questions: [
            {
                q: "Is KEEW Control ISO certified?",
                a: "Yes. We are ISO 9001:2015 certified.",
            },
            {
                q: "What is TTA certification?",
                a: "TTA stands for Type Tested Assembly, ensuring compliance with IEC 61439 standards.",
            },
            {
                q: "Why are TTA panels important?",
                a: "They offer enhanced safety, reliability, and independently verified performance.",
            },
            {
                q: "Are your panels tested before delivery?",
                a: "Yes. Every panel undergoes comprehensive testing and inspection.",
            },
        ],
    },

    {
        key: "support",
        label: "Support",
        icon: FiLifeBuoy,
        questions: [
            {
                q: "Do you provide annual maintenance contracts?",
                a: "Yes. We offer customized AMC solutions.",
            },
            {
                q: "Do you provide emergency support?",
                a: "Yes. We offer technical assistance and emergency support services.",
            },
            {
                q: "Do you provide shutdown support?",
                a: "Yes. We support planned maintenance shutdowns and upgrades.",
            },
            {
                q: "Do you offer commissioning services?",
                a: "Yes. We provide complete testing and commissioning support.",
            },
            {
                q: "Can you provide spare parts?",
                a: "Yes. We supply replacement components and spares.",
            },
            {
                q: "Do you provide technical training?",
                a: "Yes. Operator and maintenance team training can be included as part of project delivery.",
            },
            {
                q: "How can I request a quotation?",
                a: "You can contact our sales team by phone, email, or website inquiry form.",
            },
            {
                q: "How quickly can you respond to inquiries?",
                a: "Most inquiries receive an initial response within one business day.",
            },
            {
                q: "Do you offer site visits?",
                a: "Yes. Site inspections and technical assessments can be arranged.",
            },
            {
                q: "Why choose KEEW Control?",
                a: "Because we combine 38+ years of experience, in-house manufacturing, automation expertise, certified quality systems, and nationwide project execution capabilities.",
            },
        ],
    },

];

export default function FaqAccordion() {

    const [activeKey, setActiveKey] = useState(faqCategories[0].key);
    const [openId, setOpenId] = useState(`${faqCategories[0].key}-0`);
    const [search, setSearch] = useState("");

    const isSearching = search.trim().length > 0;

    const searchResults = useMemo(() => {

        if (!isSearching) return [];

        const term = search.trim().toLowerCase();

        return faqCategories.flatMap((cat) =>
            cat.questions
                .map((item, i) => ({ ...item, catKey: cat.key, catLabel: cat.label, id: `${cat.key}-${i}` }))
                .filter(
                    (item) =>
                        item.q.toLowerCase().includes(term) ||
                        item.a.toLowerCase().includes(term)
                )
        );

    }, [search, isSearching]);

    const activeCategory = faqCategories.find((c) => c.key === activeKey);

    const toggle = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <div className="faq-app">

            {/* Search */}
            <div className="faq-search">
                <FiSearch />
                <input
                    type="text"
                    placeholder="Search a question — e.g. VFD warranty, SCADA, ISO..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {
                isSearching ? (

                    <div className="faq-results">

                        <span className="faq-results__count">
                            {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} found
                        </span>

                        <div className="faq-accordion">
                            {
                                searchResults.map((item) => (
                                    <div className="faq-item" key={item.id}>

                                        <button
                                            type="button"
                                            className={`faq-item__q ${openId === item.id ? "is-open" : ""}`}
                                            onClick={() => toggle(item.id)}
                                        >
                                            <span className="faq-item__tag">{item.catLabel}</span>
                                            <span className="faq-item__text">{item.q}</span>
                                            <FiChevronDown className="faq-item__chevron" />
                                        </button>

                                        <div className={`faq-item__a ${openId === item.id ? "is-open" : ""}`}>
                                            <p>{item.a}</p>
                                        </div>

                                    </div>
                                ))
                            }

                            {
                                searchResults.length === 0 &&
                                <p className="faq-results__empty">
                                    No questions matched your search. Try a different term.
                                </p>
                            }
                        </div>

                    </div>

                ) : (

                    <>
                        {/* Category tabs */}
                        <div className="faq-tabs">
                            {
                                faqCategories.map((cat) => {

                                    const Icon = cat.icon;

                                    return (
                                        <button
                                            type="button"
                                            key={cat.key}
                                            className={`faq-tab ${activeKey === cat.key ? "is-active" : ""}`}
                                            onClick={() => {
                                                setActiveKey(cat.key);
                                                setOpenId(`${cat.key}-0`);
                                            }}
                                        >
                                            <Icon />
                                            <span>{cat.label}</span>
                                            <em>{cat.questions.length}</em>
                                        </button>
                                    );

                                })
                            }
                        </div>

                        {/* Accordion for active category */}
                        <div className="faq-accordion">
                            {
                                activeCategory.questions.map((item, i) => {

                                    const id = `${activeCategory.key}-${i}`;

                                    return (
                                        <div className="faq-item" key={id}>

                                            <button
                                                type="button"
                                                className={`faq-item__q ${openId === id ? "is-open" : ""}`}
                                                onClick={() => toggle(id)}
                                            >
                                                <span className="faq-item__num">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                                <span className="faq-item__text">{item.q}</span>
                                                <FiChevronDown className="faq-item__chevron" />
                                            </button>

                                            <div className={`faq-item__a ${openId === id ? "is-open" : ""}`}>
                                                <p>{item.a}</p>
                                            </div>

                                        </div>
                                    );

                                })
                            }
                        </div>
                    </>

                )
            }

        </div>
    );

}