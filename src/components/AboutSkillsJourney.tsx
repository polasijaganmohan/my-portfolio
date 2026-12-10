import React from 'react';
import './AboutSkillsJourney.css';
import { FaUser, FaRocket, FaLaptopCode, FaNodeJs } from 'react-icons/fa6';
import { FaReact } from 'react-icons/fa';
import {
  SiTypescript,
  SiJavascript,
  SiExpress,
  SiFirebase,
  SiTailwindcss,
} from 'react-icons/si';
import { GiTrophyCup } from 'react-icons/gi';

const SKILLS = [
  { name: 'React.js', Icon: FaReact, color: '#06b6d4', size: 26 },
  { name: 'React Native', Icon: FaReact, color: '#3b82f6', size: 26 },
  { name: 'TypeScript', Icon: SiTypescript, color: '#2563eb', size: 24 },
  { name: 'JavaScript', Icon: SiJavascript, color: '#eab308', size: 24 },
  { name: 'Node.js', Icon: FaNodeJs, color: '#16a34a', size: 26 },
  { name: 'Express.js', Icon: SiExpress, color: '#1e293b', size: 24 },
  { name: 'Firebase', Icon: SiFirebase, color: '#f59e0b', size: 24 },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#0ea5e9', size: 26 },
];

const JOURNEY_STATS = [
  { value: '4+', label: 'Years Experience' },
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

            <a href="#experience" className="learn-more-btn">
              Learn More →
            </a>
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
