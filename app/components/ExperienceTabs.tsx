"use client";

import { useState } from "react";
import Image from "next/image";

type ExperienceItem = {
    role: string;
    company: string;
    date: string;
    description: string[];
    logo?: string;
    link?: { url: string; label: string };
    links?: { url: string; label: string }[];
};

type ExperienceTabsProps = {
    work: ExperienceItem[];
    education: ExperienceItem[];
};

function getInitials(name: string): string {
    return name
        .split(" ")
        .filter((w) => w.length > 0)
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

export default function ExperienceTabs({ work, education }: ExperienceTabsProps) {
    const [activeTab, setActiveTab] = useState<"work" | "education">("work");
    const items = activeTab === "work" ? work : education;

    return (
        <div>
            <div className="tablist" role="tablist">
                <button
                    role="tab"
                    aria-selected={activeTab === "work"}
                    className={`tab-button ${activeTab === "work" ? "tab-active" : ""}`}
                    onClick={() => setActiveTab("work")}
                >
                    Work
                </button>
                <button
                    role="tab"
                    aria-selected={activeTab === "education"}
                    className={`tab-button ${activeTab === "education" ? "tab-active" : ""}`}
                    onClick={() => setActiveTab("education")}
                >
                    Education
                </button>
            </div>

            <div key={activeTab} className="tab-content" role="tabpanel" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {items.map((exp, idx) => (
                    <div key={idx} className="exp-item">
                        <div className="exp-logo">
                            {exp.logo ? (
                                <Image
                                    src={exp.logo}
                                    alt={`${exp.company} logo`}
                                    width={48}
                                    height={48}
                                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                />
                            ) : (
                                <span className="exp-logo-fallback">{getInitials(exp.company)}</span>
                            )}
                        </div>
                        <div className="exp-details">
                            <h3 style={{ marginBottom: "0.2rem" }}>{exp.role}</h3>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                                <span className="item-title">{exp.company}</span>
                                <span className="item-meta">{exp.date}</span>
                            </div>
                            <ul className="exp-bullets">
                                {exp.description.map((bullet, i) => (
                                    <li key={i}>{bullet}</li>
                                ))}
                            </ul>
                            {exp.link && (
                                <a
                                    href={exp.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="exp-link-button"
                                >
                                    {exp.link.label} →
                                </a>
                            )}
                            {exp.links && exp.links.length > 0 && (
                                <div className="exp-links">
                                    {exp.links.map((link, i) => (
                                        <a
                                            key={i}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="exp-link-button"
                                        >
                                            {link.label} →
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
