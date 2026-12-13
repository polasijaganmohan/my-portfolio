import React from 'react';
import './FeaturedProjects.css';
import { BsGridFill } from 'react-icons/bs';
import { FiArrowRight, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { FaLeaf, FaLaptopCode } from 'react-icons/fa6';

interface ProjectItem {
  title: string;
  showTitleArrow?: boolean;
  description: string;
  tags: string[];
  link: string;
  bannerStyle: React.CSSProperties;
  bannerContent: React.ReactNode;
}

const PROJECTS: ProjectItem[] = [
  {
    title: 'TradeVista',
    showTitleArrow: true,
    description: 'Real-time Stock Market Dashboard with React & TypeScript.',
    tags: ['React', 'TypeScript', 'Charts'],
    link: '#projects',
    bannerStyle: {
      background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
    },
    bannerContent: (
      <div className="banner-mock trade-mock">
        <span className="mock-brand">Vista</span>
        <FiTrendingUp size={24} color="#38bdf8" />
      </div>
    ),
  },
  {
    title: 'Linksphere',
    description: 'Social Media Platform with Reels and Video Sharing.',
    tags: ['React Native', 'Firebase', 'Social'],
    link: '#projects',
    bannerStyle: {
      background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 55%, #f97316 100%)',
    },
    bannerContent: (
      <div className="banner-mock social-mock">
        <div className="social-circle">
          <FiUsers size={22} color="#ffffff" />
        </div>
      </div>
    ),
  },
  {
    title: 'Bhagya Lakshmi Herbs',
    description: 'Herbal Products Business Website.',
    tags: ['React', 'Next.js', 'E-commerce'],
    link: '#projects',
    bannerStyle: {
      background: 'linear-gradient(135deg, #dcfce7 0%, #86efac 100%)',
    },
    bannerContent: (
      <div className="banner-mock herb-mock">
        <div className="herb-circle">
          <FaLeaf size={22} color="#15803d" />
        </div>
      </div>
    ),
  },
  {
    title: 'Portfolio Website',
    description: 'Modern Portfolio with Animations.',
    tags: ['React', 'Tailwind CSS', 'Framer'],
    link: '#projects',
    bannerStyle: {
      background: 'linear-gradient(135deg, #1e1b4b 0%, #2563eb 100%)',
    },
    bannerContent: (
      <div className="banner-mock portfolio-mock">
        <FaLaptopCode size={26} color="#93c5fd" />
      </div>
    ),
  },
];

export const FeaturedProjects: React.FC = () => {
  return (
    <section id="projects" className="fp-section">
      <div className="fp-container">
        {/* Section Header */}
        <div className="fp-header">
          <div className="fp-title-group">
            <div className="fp-icon-box">
              <BsGridFill size={16} color="#4f46e5" />
            </div>
            <div>
              <h2>Featured Projects</h2>
              <p>Some of my notable projects</p>
            </div>
          </div>

            {/* <a href="#projects" className="view-all-btn">
              View All Projects →
            </a> */}
        </div>

        {/* 4-Column Project Grid */}
        <div className="fp-grid">
          {PROJECTS.map((project) => (
            <div key={project.title} className="project-card">
              {/* Left Thumbnail */}
              <div className="project-thumb" style={project.bannerStyle}>
                {project.bannerContent}
              </div>

              {/* Right Content */}
              <div className="project-info">
                <h3>
                  {project.title}
                  {project.showTitleArrow && <span className="title-arrow"> &gt;</span>}
                </h3>

                <p>{project.description}</p>

                <div className="project-footer">
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="project-link-btn"
                    aria-label={`View ${project.title}`}
                  >
                    <FiArrowRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
