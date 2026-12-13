import React from 'react';
import {
  FaMobileAlt,
  FaCode,
  FaLayerGroup,
  FaServer,
  FaBell,
  FaShieldAlt,
  FaWrench,
  FaGitAlt,
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: <FaMobileAlt className="w-5 h-5 text-indigo-600" />,
    skills: [
      'React Native',
      'iOS',
      'Android',
      'Cross-Platform Development',
      'Dynamic UI',
      'Reusable Components',
      'Mobile App Maintenance',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: <FaCode className="w-5 h-5 text-indigo-600" />,
    skills: ['JavaScript (ES6+)', 'Python', 'Java', 'Angular 8', 'React.js'],
  },
  {
    id: 'state',
    title: 'State & UI Management',
    icon: <FaLayerGroup className="w-5 h-5 text-indigo-600" />,
    skills: ['Redux', 'Redux Toolkit', 'Context API', 'Tailwind CSS', 'Responsive Design', 'Flexbox'],
  },
  {
    id: 'backend',
    title: 'API & Backend Integration',
    icon: <FaServer className="w-5 h-5 text-indigo-600" />,
    skills: [
      'REST APIs',
      'JSON',
      'AWS Lambda',
      'DynamoDB',
      'Amazon S3',
      'CloudWatch',
      'Azure API Management',
      'SSO / OAuth',
    ],
  },
  {
    id: 'services',
    title: 'Mobile Services & Features',
    icon: <FaBell className="w-5 h-5 text-indigo-600" />,
    skills: [
      'Firebase',
      'Firebase Cloud Messaging (FCM)',
      'Deep Linking',
      'Dynamic Linking',
      'Offline Support & Realm',
      'Local Notifications',
      'Payment Integration',
      'Fitbit Integration',
    ],
  },
  {
    id: 'debugging',
    title: 'Debugging & Engineering',
    icon: <FaShieldAlt className="w-5 h-5 text-indigo-600" />,
    skills: [
      'Debugging',
      'Troubleshooting',
      'Production Support',
      'Requirement Analysis',
      'Code Reusability',
      'Shared Components',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Release',
    icon: <FaWrench className="w-5 h-5 text-indigo-600" />,
    skills: [
      'VS Code',
      'WebStorm',
      'Xcode',
      'Android Studio',
      'Postman',
      'Jira',
      'GitHub',
      'Bitbucket',
      'Jenkins',
      'App Center',
      'Android APK Builds',
      'iOS IPA Builds',
      'Enterprise Distribution',
    ],
  },
  {
    id: 'practices',
    title: 'Development Practices',
    icon: <FaGitAlt className="w-5 h-5 text-indigo-600" />,
    skills: [
      'SDLC',
      'Agile',
      'Scrum',
      'Kanban',
      'CI/CD',
      'Application Maintenance',
      'Build & Release Support',
    ],
  },
];

const MyCoreSkills = () => {
  return (
    <section id="myCoreSkills" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 bg-indigo-100/80 border border-indigo-200/70 text-indigo-700 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3">
            <HiSparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Technical Skills &amp; Expertise
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Comprehensive skillset across Mobile Development, Full-Stack Engineering, Cloud &amp; DevOps
          </p>
        </div>

        {/* Responsive 4-Column Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-2xl border border-indigo-100/80 p-5 shadow-[0_6px_24px_rgb(79,70,229,0.04)] hover:shadow-md hover:border-indigo-200 transition flex flex-col"
            >
              {/* Card Icon */}
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-4">
                {category.icon}
              </div>

              {/* Category Title */}
              <h3 className="text-base font-bold text-slate-900 mb-3.5">{category.title}</h3>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-medium bg-slate-100/90 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200/70 px-2.5 py-1 rounded-md transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyCoreSkills;
