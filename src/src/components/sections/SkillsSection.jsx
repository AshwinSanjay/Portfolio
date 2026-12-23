import React, { useState, useRef, useMemo } from 'react';
import {
  Code2,
  Globe,
  Server,
  Database,
  Wrench,
  Layers,
  Webhook,
  RefreshCw,
  MonitorSmartphone,
  Blocks,
  Plug,
} from 'lucide-react';
import {
  SiJavascript,
  SiHtml5,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';

const CATEGORY_ORDER = [
  'Programming',
  'Frontend',
  'Backend',
  'Databases',
  'Tools',
  'Core Concepts',
];

const DEFAULT_SKILLS = [
  { _id: 'sk_1', name: 'JavaScript (ES6+)', category: 'Programming' },
  { _id: 'sk_2', name: 'HTML5', category: 'Programming' },
  { _id: 'sk_3', name: 'CSS3', category: 'Programming' },
  { _id: 'sk_4', name: 'Python (Basic)', category: 'Programming' },
  { _id: 'sk_5', name: 'React.js', category: 'Frontend' },
  { _id: 'sk_6', name: 'Tailwind CSS', category: 'Frontend' },
  { _id: 'sk_7', name: 'Bootstrap', category: 'Frontend' },
  { _id: 'sk_8', name: 'Node.js', category: 'Backend' },
  { _id: 'sk_9', name: 'Express.js', category: 'Backend' },
  { _id: 'sk_10', name: 'MongoDB', category: 'Databases' },
  { _id: 'sk_11', name: 'MySQL', category: 'Databases' },
  { _id: 'sk_12', name: 'Git', category: 'Tools' },
  { _id: 'sk_13', name: 'GitHub', category: 'Tools' },
  { _id: 'sk_14', name: 'VS Code', category: 'Tools' },
  { _id: 'sk_15', name: 'REST APIs', category: 'Core Concepts' },
  { _id: 'sk_16', name: 'CRUD Operations', category: 'Core Concepts' },
  { _id: 'sk_17', name: 'Responsive Web Design', category: 'Core Concepts' },
  { _id: 'sk_18', name: 'Component-Based Architecture', category: 'Core Concepts' },
  { _id: 'sk_19', name: 'API Integration', category: 'Core Concepts' },
];

const SKILL_ICON_MAP = {
  'javascript (es6+)': { Icon: SiJavascript, color: '#F7DF1E', label: 'JavaScript logo' },
  html5: { Icon: SiHtml5, color: '#E34F26', label: 'HTML5 logo' },
  css3: { Icon: FaCss3Alt, color: '#38BDF8', label: 'CSS3 logo' },
  'python (basic)': { Icon: SiPython, color: '#4B8BBE', label: 'Python logo' },
  'react.js': { Icon: SiReact, color: '#61DAFB', label: 'React.js logo' },
  'tailwind css': { Icon: SiTailwindcss, color: '#06B6D4', label: 'Tailwind CSS logo' },
  bootstrap: { Icon: SiBootstrap, color: '#8B5CF6', label: 'Bootstrap logo' },
  'node.js': { Icon: SiNodedotjs, color: '#5FA04E', label: 'Node.js logo' },
  'express.js': { Icon: SiExpress, color: '#F5F5F5', label: 'Express.js logo' },
  mongodb: { Icon: SiMongodb, color: '#47A248', label: 'MongoDB logo' },
  mysql: { Icon: SiMysql, color: '#4EA1D3', label: 'MySQL logo' },
  git: { Icon: SiGit, color: '#F05032', label: 'Git logo' },
  github: { Icon: SiGithub, color: '#F5F5F5', label: 'GitHub logo' },
  'vs code': { Icon: VscVscode, color: '#38A3FF', label: 'VS Code logo' },
  'rest apis': { Icon: Webhook, color: '#FF4D58', label: 'REST APIs icon' },
  'crud operations': { Icon: RefreshCw, color: '#FF4D58', label: 'CRUD Operations icon' },
  'responsive web design': {
    Icon: MonitorSmartphone,
    color: '#FF4D58',
    label: 'Responsive Web Design icon',
  },
  'component-based architecture': {
    Icon: Blocks,
    color: '#FF4D58',
    label: 'Component-Based Architecture icon',
  },
  'api integration': { Icon: Plug, color: '#FF4D58', label: 'API Integration icon' },
};

const renderSkillIcon = (skillName = '') => {
  const key = skillName.trim().toLowerCase();
  const entry = SKILL_ICON_MAP[key] || {
    Icon: Code2,
    color: '#FF1F2D',
    label: `${skillName || 'Skill'} icon`,
  };
  const { Icon, color, label } = entry;

  return (
    <span
      role="img"
      aria-label={label}
      className="w-4 h-4 shrink-0 inline-flex items-center justify-center transition-transform duration-200 group-hover/pill:scale-110"
      style={{ color }}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
    </span>
  );
};

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Programming':
      return <Code2 className="w-5 h-5 text-red-bright" aria-hidden="true" />;
    case 'Frontend':
      return <Globe className="w-5 h-5 text-red-bright" aria-hidden="true" />;
    case 'Backend':
      return <Server className="w-5 h-5 text-red-bright" aria-hidden="true" />;
    case 'Databases':
      return <Database className="w-5 h-5 text-red-bright" aria-hidden="true" />;
    case 'Tools':
      return <Wrench className="w-5 h-5 text-red-bright" aria-hidden="true" />;
    default:
      return <Layers className="w-5 h-5 text-red-bright" aria-hidden="true" />;
  }
};

export const SkillsSection = ({ skills = [] }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  const allSkills = skills.length > 0 ? skills : DEFAULT_SKILLS;

  const groupedCategories = useMemo(() => {
    const groups = CATEGORY_ORDER.map((category) => ({
      category,
      items: allSkills.filter(
        (s) => (s.category || '').toLowerCase() === category.toLowerCase()
      ),
    })).filter((g) => g.items.length > 0);

    if (activeFilter === 'All') return groups;
    return groups.filter((g) => g.category === activeFilter);
  }, [allSkills, activeFilter]);

  useSectionReveal(sectionRef, motionEnabled, () => {
    createStaggerReveal(headerRef.current, {
      y: 20,
      duration: 0.55,
      trigger: sectionRef.current,
      start: 'top 88%',
    });

    const cards = gridRef.current?.querySelectorAll('.skill-group-card');
    if (cards && cards.length > 0) {
      createStaggerReveal(cards, {
        y: 22,
        scale: 0.96,
        duration: 0.55,
        stagger: 0.07,
        trigger: gridRef.current,
        start: 'top 88%',
      });
    }

    const pills = gridRef.current?.querySelectorAll('.skill-pill');
    if (pills && pills.length > 0) {
      createStaggerReveal(pills, {
        y: 8,
        scale: 0.94,
        duration: 0.38,
        stagger: 0.02,
        delay: 0.12,
        trigger: gridRef.current,
        start: 'top 86%',
      });
    }
  });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Ambient Crimson Glow */}
      <div
        className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-red-primary/10 blur-[160px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 04 // TECHNICAL SKILLS */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-1.5 sm:mb-2">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright">
                04 // TECHNICAL SKILLS
              </span>
            </div>

            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-wider text-white leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              Skills &amp; Stack
            </h2>
            <div className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]" />
          </div>

          {/* Filter Tabs (Single Horizontal Row on Mobile, Wrapped on Desktop) */}
          <div
            className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1 sm:mx-0 sm:px-0"
            role="group"
            aria-label="Filter technical skills"
          >
            {['All', ...CATEGORY_ORDER].map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  aria-pressed={isActive}
                  className={`shrink-0 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright ${
                    isActive
                      ? 'bg-red-primary text-white font-bold shadow-[0_0_16px_rgba(217,15,30,0.45)]'
                      : 'bg-[#0E0E10] text-[#B4B4BC] hover:text-white border border-white/10 hover:border-white/25'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Restrained Responsive Skill Group Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
        >
          {groupedCategories.map((group, idx) => {
            const isGroupSelected = selectedGroup === group.category;
            return (
              <div key={group.category} className="skill-group-card h-full">
                <div
                  onClick={(e) => {
                    if (e.target.closest('button, a')) return;
                    setSelectedGroup((prev) =>
                      prev === group.category ? null : group.category
                    );
                  }}
                  data-selected={isGroupSelected ? 'true' : 'false'}
                  className="group interactive-card relative h-full overflow-hidden rounded-xl sm:rounded-2xl bg-[#0D0D0F]/95 border border-white/10 p-3.5 sm:p-6 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.55)] cursor-pointer"
                >
                  {/* Top Crimson Rim Highlight & Corner Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-primary via-red-bright to-transparent origin-left transition-transform duration-300 ${
                      isGroupSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-red-primary/15 blur-3xl transition-opacity duration-300 ${
                      isGroupSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2.5 sm:gap-3 pb-2.5 mb-3 sm:pb-4 sm:mb-5 border-b border-white/10 group-hover:border-red-primary/30 transition-colors">
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-red-primary/10 border border-red-primary/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-primary/20 group-hover:border-red-bright/60 group-hover:shadow-[0_0_16px_rgba(217,15,30,0.4)] transition-all duration-300">
                          {getCategoryIcon(group.category)}
                        </div>
                        <div>
                          <span className="hidden sm:block text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] group-hover:text-red-bright transition-colors">
                            0{idx + 1}
                          </span>
                          <h3 className="font-display text-lg sm:text-2xl font-bold uppercase tracking-wide text-white group-hover:text-red-bright transition-colors leading-none">
                            {group.category}
                          </h3>
                        </div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-mono text-[#B4B4BC] group-hover:text-white transition-colors">
                        {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                      </span>
                    </div>

                    <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                      {group.items.map((skill) => {
                        const isSkillSelected = selectedSkill === skill.name;
                        return (
                          <li key={skill._id || skill.name}>
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedSkill((prev) =>
                                  prev === skill.name ? null : skill.name
                                )
                              }
                              aria-pressed={isSkillSelected}
                              data-selected={isSkillSelected ? 'true' : 'false'}
                              className="skill-pill group/pill interactive-pill inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] sm:text-sm font-body text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright cursor-pointer"
                            >
                              {renderSkillIcon(skill.name)}
                              <span>{skill.name}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
