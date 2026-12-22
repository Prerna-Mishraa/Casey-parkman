import React from 'react';

export default function Footer({go}) {
    return (
        <footer className="footer">
            <div className="footer-grid">

                <div>
                    <h3>PFIN SERVICES</h3>
                    <p>Performance & Firm Integration</p>
                    <p>© 2026 PFIN Services. All Rights Reserved.</p>

                    <button
                        className="footer-link"
                        onClick={() => go('ethos')}
                    >
                        Our Ethos →
                    </button>
                </div>

                <div>
                    <h4>Business Disclosure</h4>

                    <p>
                        PFIN Services (Performance & Firm 
                        Integration) is a for-profit 
                        B2B management consulting 
                        firm.Entity and DBA claims 
                        should be confirmed against
                        official records before 
                        publication.
                    </p>
                </div>

                <div>
                    <h4>Contact</h4>
                    <p>
                        <a
                            className="footer-contact-link"
                            href="mailto:info@pfin-foundation.com"
                        >
                            info@pfin-foundation.com
                        </a>
                    </p>
                    <p>
                        <a
                            className="footer-contact-link"
                            href="tel:+13073162524"
                        >
                            307-316-2524
                        </a>
                    </p>
                    <address className="footer-address">
                        <a
                            className="footer-contact-link"
                            href="https://www.google.com/maps/search/?api=1&query=2232+Dell+Range+Blvd+Ste+303-1008+Cheyenne%2C+WY+82009"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            2232 Dell Range Blvd Ste 303-1008
                            <br />
                            Cheyenne, WY 82009
                        </a>
                    </address>
                </div>
                <div className="footer-legal">
                    <h4>Legal Services</h4>
                    <button
                        type="button"
                        className="footer-nav-link"
                        onClick={() => go('terms')}
                    >
                        Terms and Conditions
                    </button>
                    <button
                        type="button"
                        className="footer-nav-link"
                        onClick={() => go('privacy')}
                    >
                        Privacy Policy
                    </button>
                </div>

            </div>
        </footer>
    );
}