import React from 'react';
import '../App.css'; // Ensure we have access to variables

export default function Hero() {
    const scrollToWorkspace = () => {
        const workspace = document.querySelector('.main-layout');
        if (workspace) {
            workspace.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero-section">
            <div className="hero-background">
                <div className="abstract-shape shape-1"></div>
                <div className="abstract-shape shape-2"></div>
            </div>
            <div className="hero-content">
                <h1 className="hero-title">Certificate <span className="hero-highlight">Generator</span></h1>
                <p className="hero-subtitle">
                    Create elegant, professional certificates in bulk.
                    Simply upload your design, add names, and export with precision.
                </p>
                <button className="btn-hero" onClick={scrollToWorkspace}>
                    Start Creating
                </button>
            </div>
        </section>
    );
}
