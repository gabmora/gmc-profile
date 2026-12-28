import React from 'react';
import './CV.css';
import {
    FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaExternalLinkAlt
} from 'react-icons/fa';

function CV() {
    return (
        <div className="cv-page">

            <header className="cv-header">
                <div className="cv-name-row">
                    <img src="/Untitled design.png" alt="Gabriela Morales" className="cv-photo" />
                    <div>
                        <h1 className="cv-name">Gabriela Morales</h1>
                        <p className="cv-title">Full-stack engineer &middot; AI lead</p>
                    </div>
                </div>
                <button type="button" onClick={() => window.print()} className="cv-print-btn">
                    Save as PDF
                </button>
            </header>

            <div className="cv-contact-strip">
                <a href="mailto:gabrielamoralescg@gmail.com">
                    <FaEnvelope /> gabrielamoralescg@gmail.com
                </a>
                <a href="https://github.com/gabmora" target="_blank" rel="noopener noreferrer">
                    <FaGithub /> github.com/gabmora
                </a>
                <a href="https://www.linkedin.com/in/gabriela-morales-19bb21202/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin /> LinkedIn
                </a>
                <span><FaMapMarkerAlt /> South Carolina Lowcountry (ET)</span>
                <a href="https://gmcaballero.com" target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt /> gmcaballero.com
                </a>
            </div>

            <div className="cv-body">

                {/* Summary */}
                <section className="cv-section">
                    <h2 className="cv-section-title">Summary</h2>
                    <p className="cv-summary">
                        Full-stack engineer who builds the systems small businesses run on, and leads AI full-time at a financial services firm. I have designed, shipped and maintained production software for manufacturing, field service and retail, after starting in enterprise consulting at Capgemini.
                    </p>
                </section>

                {/* Skills */}
                <section className="cv-section">
                    <h2 className="cv-section-title">Technical Skills</h2>
                    <div className="cv-skills-grid">
                        <div className="cv-skill-group">
                            <div className="cv-skill-label">Frontend</div>
                            <div className="cv-skill-tags">React.js · React Native · TypeScript · Expo · Tailwind CSS</div>
                        </div>
                        <div className="cv-skill-group">
                            <div className="cv-skill-label">Backend</div>
                            <div className="cv-skill-tags">Node.js · Express.js · C# / ASP.NET · Python · REST · JWT</div>
                        </div>
                        <div className="cv-skill-group">
                            <div className="cv-skill-label">Data &amp; Cloud</div>
                            <div className="cv-skill-tags">SQL Server · MySQL · Postgres / Supabase · AWS · Azure · Railway</div>
                        </div>
                        <div className="cv-skill-group">
                            <div className="cv-skill-label">Integrations</div>
                            <div className="cv-skill-tags">OpenAI · Amazon Bedrock · VAPI Voice AI · Sage Intacct · Stripe · Clover · Shopify</div>
                        </div>
                    </div>
                </section>

                {/* Experience */}
                <section className="cv-section">
                    <h2 className="cv-section-title">Experience</h2>
                    <div className="cv-timeline">

                        <div className="cv-item">
                            <div className="cv-item-meta">
                                <div className="cv-item-period">2026 — Present</div>
                                <div className="cv-item-org">Financial services firm</div>
                                <div className="cv-item-role">AI Lead</div>
                                <div className="cv-item-location">Name withheld for privacy</div>
                            </div>
                            <div className="cv-item-body">
                                <p>Lead AI for the firm: set direction, build the systems, guide the people working on them and train staff.</p>
                                <ul className="cv-bullets">
                                    <li><strong>Transaction coding</strong>: AI workflows that read statements and activity files for about 1,100 bank, credit card and investment accounts each month and code the transactions, with math checks, human review and one-click posting to Sage Intacct; cut the monthly work from three people for eight days to one person for about two</li>
                                    <li><strong>Client onboarding</strong>: redesigned the onboarding process and built it end to end, replacing emails, calls and a retyped Excel questionnaire with one online form that fills in the internal app, plus a Box folder for client documents that feeds their knowledge base</li>
                                    <li><strong>Internal app</strong>: lead developer of the firm's internal application, and sole support for dozens of help tickets a week</li>
                                    <li><strong>Check data</strong>: tools that pull check details from bank websites when statements leave them out, saving hours of manual lookup</li>
                                    <li><strong>In progress</strong>: per-client knowledge bases built from their documents, feeding an Amazon Bedrock chatbot for clients and staff</li>
                                </ul>
                                <div className="cv-tech">Python · OpenAI · Amazon Bedrock · React · Sage Intacct · Box</div>
                            </div>
                        </div>

                        <div className="cv-item">
                            <div className="cv-item-meta">
                                <div className="cv-item-period">Nov 2024 — Present</div>
                                <div className="cv-item-org">DiNi Wigs</div>
                                <div className="cv-item-role">Independent Engineer</div>
                                <div className="cv-item-location">Remote</div>
                            </div>
                            <div className="cv-item-body">
                                <p>Designed and built DiNiTracker, the system that runs a wig maker with three locations in the US and Israel, replacing a legacy ASP.NET application.</p>
                                <ul className="cv-bullets">
                                    <li><strong>Production</strong>: work orders tracked by room, task, worker and due date, from consultation to pickup</li>
                                    <li><strong>Payments</strong>: Clover terminals, tokenized cards on file, and pay-by-text invoice links</li>
                                    <li><strong>Customers and inventory</strong>: profiles, order history, appointment calendars, messaging and multi-location inventory</li>
                                    <li><strong>Operations</strong>: database performance tuning, incident recovery, and separate development, staging and production environments</li>
                                </ul>
                                <div className="cv-tech">React · Node.js · Express · SQL Server · Azure · Cloudflare · Railway · Clover API</div>
                            </div>
                        </div>

                        <div className="cv-item">
                            <div className="cv-item-meta">
                                <div className="cv-item-period">2026 — Present</div>
                                <div className="cv-item-org">KNE HVAC</div>
                                <div className="cv-item-role">Independent Engineer</div>
                                <div className="cv-item-location">Bluffton, SC</div>
                            </div>
                            <div className="cv-item-body">
                                <p>Built an AI voice agent and CRM for a working heating and cooling company.</p>
                                <ul className="cv-bullets">
                                    <li><strong>Voice agent</strong>: answers the business line, recognizes returning customers, checks availability, books visits and transfers emergencies</li>
                                    <li><strong>CRM</strong>: customers, properties, equipment history, jobs, maintenance reports, and technician suggestions by distance and availability</li>
                                    <li><strong>Quote to paid</strong>: online quote acceptance and Stripe invoices that update the job when paid</li>
                                    <li><strong>In progress</strong>: technician mobile app with AI photo diagnosis</li>
                                </ul>
                                <div className="cv-tech">React · TypeScript · Node.js · Express · Supabase · VAPI · OpenAI · Stripe · Expo</div>
                            </div>
                        </div>

                        <div className="cv-item">
                            <div className="cv-item-meta">
                                <div className="cv-item-period">May 2024 — Nov 2024</div>
                                <div className="cv-item-org">OscarSoles LLC</div>
                                <div className="cv-item-role">Data Engineer, Contract</div>
                                <div className="cv-item-location">Remote</div>
                            </div>
                            <div className="cv-item-body">
                                <p>Connected GOAT, Shopify and Poizon into one MySQL pipeline with automated SKU tracking and inventory sync.</p>
                                <div className="cv-tech">Python · MySQL · Shopify API</div>
                            </div>
                        </div>

                        <div className="cv-item">
                            <div className="cv-item-meta">
                                <div className="cv-item-period">May 2022 — Jan 2024</div>
                                <div className="cv-item-org">Capgemini</div>
                                <div className="cv-item-role">Technology Analyst</div>
                                <div className="cv-item-location">Remote</div>
                            </div>
                            <div className="cv-item-body">
                                <p>Embedded consultant at Fortune 500 financial services clients. Delivered data infrastructure, cloud configuration, and reporting systems under strict enterprise security requirements.</p>
                                <ul className="cv-bullets">
                                    <li>
                                        <strong>BNY Mellon</strong> — led cloud environment configuration and AWS infrastructure setup for enterprise-grade security applications.
                                    </li>
                                    <li>
                                        <strong>Vanguard</strong> — built automated data pipelines and Power BI reporting systems for operational analytics teams.
                                    </li>
                                </ul>
                                <div className="cv-tech">Python · AWS · Azure · Power BI · SQL · Git</div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Education */}
                <section className="cv-section">
                    <h2 className="cv-section-title">Education</h2>
                    <div className="cv-item">
                        <div className="cv-item-meta">
                            <div className="cv-item-period">Dec 2021</div>
                            <div className="cv-item-org">University of South Carolina</div>
                        </div>
                        <div className="cv-item-body">
                            <div className="cv-item-role">B.S. Computer Science and Technology</div>
                        </div>
                    </div>
                </section>

                {/* Certifications */}
                <section className="cv-section">
                    <h2 className="cv-section-title">Certifications</h2>
                    <div className="cv-cert-list">
                        <div className="cv-cert">
                            <span className="cv-cert-badge">AWS</span>
                            Solutions Architect — Associate
                        </div>
                        <div className="cv-cert">
                            <span className="cv-cert-badge">AWS</span>
                            Cloud Practitioner
                        </div>
                        <div className="cv-cert">
                            <span className="cv-cert-badge">DAML</span>
                            Daml Fundamentals
                        </div>
                    </div>
                </section>

            </div>

            <footer className="cv-footer">
                <a href="/" className="cv-back">&#8592; Home</a>
                <span className="cv-footer-name">Gabriela Morales &middot; gmcaballero.com &middot; 2026</span>
            </footer>

        </div>
    );
}

export default CV;
