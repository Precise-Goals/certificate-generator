import React from 'react';
import '../App.css';

export default function Footer() {
    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="footer-left">
                    <h2>CertGen</h2>
                    <div className="footer-desc">
                        A precise and elegant tool for generating certificates in bulk.
                        Designed for simplicity and performance.
                    </div>
                </div>
                <div className="footer-right">
                    <div className="footer-col">
                        <h3>Profile</h3>
                        <span style={{ color: '#fff', fontWeight: 500 }}>Sarthak Tulsidas Patil</span>
                        <a href="mailto:sarthakpatil.ug@gmail.com">sarthakpatil.ug@gmail.com</a>
                    </div>
                    <div className="footer-col">
                        <h3>Resources</h3>
                        <a href="#">Templates</a>
                        <a href="#">Documentation</a>
                        <a href="#">Privacy Policy</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="copyright">
                    &copy; {new Date().getFullYear()} <a href="https://github.com/Precise-Goals" target="_blank" rel="noopener noreferrer">Precise-Goals</a>. All rights reserved.
                </div>
                <div className="socials">
                    <a href="https://github.com/Precise-Goals" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
            </div>
        </footer>
    );
}
