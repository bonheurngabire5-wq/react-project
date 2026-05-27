import React, { useState } from 'react';
import { FaFacebookF, FaYoutube, FaGlobe, FaCoins, FaChevronDown } from "react-icons/fa";
import { FaXTwitter, FaInstagram } from "react-icons/fa6";
import '../style.css/nav.css'

function Footer() {
    const [language, setLanguage] = useState("English");
    const [currency, setCurrency] = useState("Rwanda (USD $)");

    return (
        <footer className="alan">
            {/* Top Footer Section: 4-Column Layout */}
            <div className="sub-alan">

                {/* Column 1: Our Story & Socials */}
                <div className="footer-col">
                    <h2>Our story</h2>
                    <p>
                        Miniture is one of the biggest international fashion companies, one of the world’s largest distribution groups.
                    </p>
                    <div className="prison-break">
                        <div className="social-circle"><FaFacebookF /></div>
                        <div className="social-circle"><FaXTwitter /></div>
                        <div className="social-circle"><FaInstagram /></div>
                        <div className="social-circle"><FaYoutube /></div>
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="footer-col">
                    <h2>Quick links</h2>
                    <ul className="footer-nav">
                        <li><a href="#accent">Accent Chairs</a></li>
                        <li><a href="#dining-chair">Dinning Chair</a></li>
                        <li><a href="#dining-room">Dining Room</a></li>
                        <li><a href="#kids">Kid's Furniture</a></li>
                    </ul>
                </div>

                {/* Column 3: Information Links */}
                <div className="footer-col">
                    <h2>Information</h2>
                    <ul className="footer-nav">
                        <li><a href="#privacy">Privacy policy</a></li>
                        <li><a href="#refund">Refund policy</a></li>
                        <li><a href="#shipping">Shipping & Return</a></li>
                        <li><a href="#terms" className="highlight-link">Term & conditions</a></li>
                    </ul>
                </div>

                {/* Column 4: Newsletter Submission Form */}
                <div className="footer-col">
                    <h2>Let’s get in touch</h2>
                    <div className="newsletter-wrapper">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="email-field"
                        />
                        <button type="submit" className="email-submit-btn">
                            <span className="arrow-icon">&rarr;</span>
                        </button>
                    </div>
                </div>

            </div>

            {/* Bottom Footer Section: Divider line, Copyright, and Pill Selectors */}
            <div className="footer-bottom-bar">
                
                <div className="footer-copyright">
                    © 2026 Miniture. Powered by Shopify
                </div>

                <div className="footer-selectors">
                    {/* Language Dropdown Select */}
                    <button className="pill-button">
                        <FaGlobe className="pill-icon" />
                        <span>{language}</span>
                        <FaChevronDown className="chevron-icon" />
                    </button>

                    {/* Currency Dropdown Select */}
                    <button className="pill-button">
                        <FaCoins className="pill-icon" />
                        <span>{currency}</span>
                        <FaChevronDown className="chevron-icon" />
                    </button>
                </div>

            </div>
        </footer>
    );
}

export default Footer;