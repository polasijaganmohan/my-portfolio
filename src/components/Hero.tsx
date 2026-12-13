import React from 'react';
import './Hero.css';
import { IoArrowForwardOutline, IoRocketOutline } from 'react-icons/io5';
import { IoIosMail } from 'react-icons/io';
import { FaGithub, FaGlobe, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaBriefcase, FaGraduationCap, FaLocationDot, FaXTwitter } from 'react-icons/fa6';
import { PiHandWavingFill } from 'react-icons/pi';
import profileImg from '../assets/jaganMohan.png'

export const Hero: React.FC = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-container">
                {/* Left Content Column */}
                <div className="hero-content">
                    <div className="hero-badge">
                        <PiHandWavingFill size={17} style={{ color: '#4f46e5', fill: '#4f46e5' }} />
                        <span>Welcome to my Portfolio</span>
                    </div>

                    <h1 className="hero-title">
                        Hi, I'm <br />
                        <span className="highlight-name">Jagan Mohan Polasi</span>
                    </h1>
 
                    <h2 className="hero-subtitle">React Native & Full-Stack Developer</h2>

                    <p className="hero-description">
                        I build scalable, offline-first mobile and web applications with React Native, React.js, 
                        JavaScript, and AWS—delivering production-grade solutions across Healthcare, Logistics, and EdTech..
                    </p>

                    <div className="hero-buttons">
                        <a href="#projects" className="btn-primary">
                            <IoRocketOutline size={18} color="#ffffff" />
                            View My Projects
                            <IoArrowForwardOutline size={18} color="#ffffff" />

                        </a>
                        <a href="#contact" className="btn-secondary">
                            <IoIosMail size={18} color="#1b1717" />
                            Contact Me
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="hero-socials">
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <FaLinkedinIn size={16} />
                        </a>
                        <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                            <FaGithub size={17} />
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                            <FaYoutube size={17} />
                        </a>
                        <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
                            <FaXTwitter size={15} />
                        </a>
                        <a href="https://yourwebsite.com" target="_blank" rel="noreferrer" aria-label="Website">
                            <FaGlobe size={16} />
                        </a>
                    </div>
                </div>

                {/* Right Visual / Profile Column */}
                <div className="hero-visual">
                    {/* <div className="hero-tagline">
                        <span>Code</span>
                        <span>Innovate</span>
                        <span className="tagline-accent">Grow</span>

                    </div> */}
                    <div className="hero-tagline">
                        <span>Code</span>
                        <span>Innovate</span>
                        <span className="tagline-accent">
                            Grow
                            <svg
                                className="tagline-underline"
                                viewBox="0 0 80 14"
                                fill="none"
                                xmlns="http://w3.org"
                            >
                                <path
                                    d="M2 10C22 3 58 2 78 8"
                                    stroke="url(#taglineGrad)"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <defs>
                                    <linearGradient id="taglineGrad" x1="2" y1="8" x2="78" y2="8" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#4f46e5" />
                                        <stop offset="1" stopColor="#3b82f6" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </span>
                    </div>

                    <div className="profile-image-wrapper">
                        {/* Replace with your actual image path in src/assets/ */}
                        <img
                            src={profileImg}
                            alt="Jagan Mohan Polasi"
                            className="profile-image"
                        />
                    </div>

                    {/* Floating Info Cards */}
                    <div className="floating-cards">
                        <div className="info-card">
                            <div className="card-icon blue-bg">
                                <FaBriefcase size={17} style={{ color: '#2563eb', fill: '#2563eb' }} />
                            </div>
                            <div>
                                <h4>6+ Years</h4>   
                                <p>Experience</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon purple-bg">
                                <FaGraduationCap size={19} style={{ color: '#7c3aed', fill: '#7c3aed' }} />
                            </div>
                            <div>
                                <h4>MCA</h4>
                                <p>Computer Science</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon teal-bg">
                                <FaLocationDot size={18} style={{ color: '#2563eb', fill: '#2563eb' }} />
                            </div>
                            <div>
                                <h4>Telangana</h4>
                                <p>Hyderabad</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
