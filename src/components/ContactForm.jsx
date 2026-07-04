"use client";

import { useState } from "react";
import {
    FiZap,
    FiCpu,
    FiMonitor,
    FiClipboard,
    FiTool,
    FiRefreshCw,
    FiShield,
    FiHeadphones,
    FiLayers,
    FiWifi,
    FiUpload,
    FiCheckCircle,
    FiSend,
} from "react-icons/fi";

/*=========================================
SERVICE OPTIONS — shared by the quick chips
and the "Service Required" dropdown
=========================================*/

const serviceOptions = [
    { icon: FiZap, label: "Electrical Panels" },
    { icon: FiCpu, label: "PLC Automation" },
    { icon: FiMonitor, label: "SCADA Development" },
    { icon: FiClipboard, label: "EPC Projects" },
    { icon: FiTool, label: "Electrical Contracting" },
    { icon: FiRefreshCw, label: "VFD Repair" },
    { icon: FiShield, label: "AMC Services" },
    { icon: FiHeadphones, label: "Technical Support" },
    { icon: FiLayers, label: "Panel Upgradation" },
    { icon: FiWifi, label: "Industry 4.0 Solutions" },
];

const industryOptions = [
    "Paper & Pulp",
    "Food Processing",
    "Pharmaceutical",
    "Chemical",
    "Textile",
    "Packaging",
    "Steel & Metals",
    "Renewable Energy",
    "Hospitality & Commercial",
    "Government & Institutional",
    "Other",
];

const contactTimeOptions = ["Morning", "Afternoon", "Evening", "Anytime"];

export default function ContactForm() {

    const [selectedService, setSelectedService] = useState("");
    const [fileName, setFileName] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Wire this up to your API route / email service.
        setSubmitted(true);
    };

    return (
        <div className="contact-form-wrap">

            {/*=========================================
QUICK SERVICE SELECTOR — "How Can We Help?"
==========================================*/}

            <div className="service-select">

                <h3>How Can We Help?</h3>
                <p>Tap a service to pre-fill the form below.</p>

                <div className="service-select__grid">
                    {
                        serviceOptions.map((opt) => {

                            const Icon = opt.icon;
                            const active = selectedService === opt.label;

                            return (
                                <button
                                    type="button"
                                    key={opt.label}
                                    className={`service-chip ${active ? "is-active" : ""}`}
                                    onClick={() => setSelectedService(opt.label)}
                                >
                                    <Icon />
                                    <span>{opt.label}</span>
                                </button>
                            );

                        })
                    }
                </div>

            </div>

            {/*=========================================
INQUIRY FORM — "Request A Consultation"
==========================================*/}

            <div className="inquiry-form">

                <h3>Request A Consultation</h3>

                {
                    submitted ? (

                        <div className="inquiry-form__success">
                            <FiCheckCircle />
                            <h4>Thank you — your request has been received.</h4>
                            <p>Our engineering team will get back to you shortly.</p>
                        </div>

                    ) : (

                        <form onSubmit={handleSubmit}>

                            <div className="row g-3">

                                <div className="col-md-6">
                                    <label>Full Name</label>
                                    <input type="text" name="fullName" required placeholder="Your full name" />
                                </div>

                                <div className="col-md-6">
                                    <label>Company Name</label>
                                    <input type="text" name="companyName" placeholder="Your company" />
                                </div>

                                <div className="col-md-6">
                                    <label>Designation</label>
                                    <input type="text" name="designation" placeholder="Your role" />
                                </div>

                                <div className="col-md-6">
                                    <label>Email Address</label>
                                    <input type="email" name="email" required placeholder="you@company.com" />
                                </div>

                                <div className="col-md-6">
                                    <label>Mobile Number</label>
                                    <input type="tel" name="mobile" required placeholder="+91" />
                                </div>

                                <div className="col-md-6">
                                    <label>Industry Type</label>
                                    <select name="industry" defaultValue="">
                                        <option value="" disabled>Select your industry</option>
                                        {
                                            industryOptions.map(ind => (
                                                <option key={ind} value={ind}>{ind}</option>
                                            ))
                                        }
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label>Project Location</label>
                                    <input type="text" name="location" placeholder="City, State" />
                                </div>

                                <div className="col-md-6">
                                    <label>Service Required</label>
                                    <select
                                        name="service"
                                        value={selectedService}
                                        onChange={(e) => setSelectedService(e.target.value)}
                                    >
                                        <option value="" disabled>Select a service</option>
                                        {
                                            serviceOptions.map(opt => (
                                                <option key={opt.label} value={opt.label}>{opt.label}</option>
                                            ))
                                        }
                                    </select>
                                </div>

                                <div className="col-12">
                                    <label>Project Details</label>
                                    <textarea
                                        name="details"
                                        rows={4}
                                        placeholder="Tell us briefly about your project or requirement"
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label>File Upload</label>
                                    <label className="file-upload">
                                        <FiUpload />
                                        <span>{fileName || "Attach drawings, specs, or documents"}</span>
                                        <input
                                            type="file"
                                            name="attachment"
                                            onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                                        />
                                    </label>
                                </div>

                                <div className="col-md-6">
                                    <label>Preferred Contact Time</label>
                                    <select name="contactTime" defaultValue="">
                                        <option value="" disabled>Select a time</option>
                                        {
                                            contactTimeOptions.map(t => (
                                                <option key={t} value={t}>{t}</option>
                                            ))
                                        }
                                    </select>
                                </div>

                            </div>

                            <button type="submit" className="inquiry-form__submit">
                                Request Expert Consultation
                                <FiSend />
                            </button>

                        </form>

                    )
                }

            </div>

        </div>
    );

}