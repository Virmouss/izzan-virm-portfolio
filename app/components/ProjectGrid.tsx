"use client";

import { useState } from "react";
import Image from "next/image";

type Project = {
    title: string;
    description: string;
    link: string;
    tags: string[];
    images: string[];
};

type ProjectGridProps = {
    projects: Project[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [currentImage, setCurrentImage] = useState(0);

    const openModal = (project: Project) => {
        setSelectedProject(project);
        setCurrentImage(0);
    };

    const closeModal = () => {
        setSelectedProject(null);
        setCurrentImage(0);
    };

    return (
        <>
            <div className="grid-2">
                {projects.map((project, idx) => (
                    <button
                        key={idx}
                        className="card"
                        onClick={() => openModal(project)}
                        style={{ textAlign: "left", cursor: "pointer" }}
                    >
                        <h3>{project.title}</h3>
                        <p>{project.description.slice(0, 80)}...</p>
                        <div style={{ marginTop: "1rem" }}>
                            {project.tags.map((tag) => (
                                <span key={tag} className="badge">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </button>
                ))}
            </div>

            {/* Modal Overlay */}
            {selectedProject && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                        {/* Close button */}
                        <button className="modal-close" onClick={closeModal} aria-label="Close">
                            ✕
                        </button>

                        <div className="modal-body">
                            {/* Left: Images */}
                            <div className="modal-images">
                                <div className="modal-image-main">
                                    <Image
                                        src={selectedProject.images[currentImage]}
                                        alt={`${selectedProject.title} screenshot`}
                                        width={600}
                                        height={400}
                                        style={{ width: "100%", height: "auto", borderRadius: "var(--radius)" }}
                                    />
                                </div>
                                {selectedProject.images.length > 1 && (
                                    <div className="modal-image-thumbs">
                                        {selectedProject.images.map((img, idx) => (
                                            <button
                                                key={idx}
                                                className={`modal-thumb ${idx === currentImage ? "modal-thumb-active" : ""}`}
                                                onClick={() => setCurrentImage(idx)}
                                            >
                                                <Image
                                                    src={img}
                                                    alt={`Thumbnail ${idx + 1}`}
                                                    width={80}
                                                    height={50}
                                                    style={{ width: "100%", height: "auto", borderRadius: "4px" }}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Right: Description */}
                            <div className="modal-info">
                                <h3>{selectedProject.title}</h3>
                                <div className="modal-tags">
                                    {selectedProject.tags.map((tag) => (
                                        <span key={tag} className="badge">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="modal-description">{selectedProject.description}</p>
                                <div className="modal-action">
                                    <a
                                        href={selectedProject.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="modal-link-button"
                                    >
                                        View Project →
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
