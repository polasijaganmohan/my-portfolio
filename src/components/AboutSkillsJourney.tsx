import React from 'react';
import './AboutSkillsJourney.css';
import {
  FaReact,
  FaAws,
  FaGitAlt,
} from 'react-icons/fa';

import {
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
   SiFirebase,
} from 'react-icons/si';
import { FaUser, FaRocket, FaLaptopCode } from 'react-icons/fa6';
import { GiTrophyCup } from 'react-icons/gi';
import { Link } from 'react-router';

const SKILLS = [
  { name: 'React.js', Icon: FaReact, color: '#61DAFB', size: 26 },
  { name: 'React Native', Icon: FaReact, color: '#087EA4', size: 26 },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6', size: 24 },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', size: 24 },
  { name: 'AWS', Icon: FaAws, color: '#FF9900', size: 28 },
  { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28', size: 24 },
  { name: 'CI/CD', Icon: FaGitAlt, color: '#F05032', size: 26 },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4', size: 26 },
   
];

const JOURNEY_STATS = [
  { value: '6', label: 'Years Experience' },
  { value: '10+', label: 'Projects' },
  { value: '100%', label: 'Dedication' },
];

export const AboutSkillsJourney: React.FC = () => {
  return (
    <section id="about" className="asj-section">
      <div className="asj-container">
        {/* Card 1: About Me */}
        <div className="asj-card about-card">
          <div className="about-text">
            <div className="card-header">
              <FaUser size={16} color="#2563eb" />
              <h3>About Me</h3>
            </div>

            <p style={{ fontSize: '14px' }}>
              I am a passionate React Native &amp; Web Developer with strong
              experience in building responsive applications, real-time
              dashboards and scalable solutions. I love learning new
              technologies and turning ideas into powerful digital products.
            </p>
              
            <Link to="/aboutScreen" className="learn-more-btn">
              Learn More →
            </Link>
            
          </div>

          <div className="about-graphic">
            <div className="laptop-box">
              <FaLaptopCode size={52} color="#ffffff" />
            </div>
          </div>
        </div>

        {/* Card 2: My Skills */}
        <div id="skills" className="asj-card skills-card">
          <div className="card-header">
            <FaRocket size={16} color="#2563eb" />
            <h3>My Skills</h3>
          </div>

          <div className="skills-grid">
            {SKILLS.map(({ name, Icon, color, size }) => (
              <div className="skill-item" key={name}>
                <Icon size={size} color={color} />
                <span>{name}</span>
              </div>
            ))}
          </div>
              
            <Link to="/myCoreSkills" className="learn-more-btn">
              Learn More →
            </Link>
        </div>

        {/* Card 3: My Journey */}
        <div className="asj-card journey-card">
          <div className="card-header journey-header">
            <GiTrophyCup size={20} color="#facc15" />
            <h3>My Journey</h3>
          </div>

          <div className="journey-stats">
            {JOURNEY_STATS.map((stat, index) => (
              <React.Fragment key={stat.label}>
                <div className="stat-box">
                  <h4>{stat.value}</h4>
                  <p>{stat.label}</p>
                </div>
                {index < JOURNEY_STATS.length - 1 && (
                  <div className="stat-divider" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
