import React from 'react';
import './ExperienceContact.css';
import { FaBriefcase, FaGraduationCap, FaQuoteLeft } from 'react-icons/fa6';
import { IoMailOutline } from 'react-icons/io5';

export const ExperienceContact: React.FC = () => {
  return (
    <section id="experience" className="ec-section">
      <div className="ec-container">
        {/* Card 1: Experience & Education */}
        <div className="ec-card exp-edu-card">
          <div className="ec-card-header">
            <div className="ec-header-icon">
              <FaBriefcase size={15} color="#1e1b4b" />
            </div>
            <h3>Experience &amp; Education</h3>
          </div>

          <div className="exp-edu-list">
            <div className="exp-edu-item">
              <div className="item-left">
                <span className="item-dot blue-dot" />
                <div>
                  <h4>Software Developer</h4>
                  <p>React Native &amp; Web Development</p>
                </div>
              </div>
              <span className="item-date">2019 – 2025</span>
            </div>

            <div className="exp-edu-item">
              <div className="item-left">
                <span className="item-dot indigo-dot">
                  <FaGraduationCap size={11} color="#4f46e5" />
                </span>
                <div>
                  <h4>MCA - Masters in Computer Applications</h4>
                  <p>Post Graduate</p>
                </div>
              </div>
              <span className="item-date">2018 – 2022</span>
            </div>
          </div>
        </div>

        {/* Card 2: Testimonial Quote */}
        <div id="testimonials" className="ec-card testimonial-card">
          <div className="quote-content">
            <FaQuoteLeft size={20} color="#4f46e5" className="quote-icon" />
            <p className="quote-text">
              A dedicated developer who turns ideas into innovative solutions.
              Great skills in React and modern web technologies!
            </p>
            <span className="quote-author">— Team Member</span>
          </div>

          <div className="quote-avatar-wrapper">
            <img
              src="/profile-photo.png"
              alt="Team Member"
              className="quote-avatar"
            />
          </div>
        </div>

        {/* Card 3: Let's Work Together CTA */}
        <div id="contact" className="ec-card cta-card">
          <div className="cta-icon-box">
            <IoMailOutline size={20} color="#ffffff" />
          </div>

          <div className="cta-content">
            <h3>Let&apos;s Work Together!</h3>
            <p>
              Feel free to reach out for collaborations or any opportunities.
            </p>
            <a href="mailto:jaganmohan@example.com" className="send-msg-btn">
              Send Message →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
