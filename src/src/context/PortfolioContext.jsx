import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  fetchSettings,
  fetchAbout,
  fetchSkills,
  fetchProjects,
  fetchCertificates,
  fetchEducation,
  trackAnalytics,
} from '../services/api';

const PortfolioContext = createContext();

// Resilient fallback data aligned with freelance profile
const FALLBACK_SETTINGS = {
  heroGreeting: "Hello, I'm",
  name: "Ashwin Sanjay R",
  roles: ["Freelance Full Stack Developer", "MERN Stack Specialist", "Web App & API Developer"],
  tagline: "Freelance Full Stack Developer building fast, scalable web applications, startup MVPs, and custom business platforms with React, Node.js, Express, MongoDB, and MySQL.",
  portraitUrl: "/assets/ashwin-portrait-crimson.jpg",
  bgWord: "",
  cvUrl: "/assets/Ashwin_Sanjay_Resume.pdf",
  location: "Chennai, India (Remote Worldwide)",
  phone: "+91 9342011411",
  languages: ["Tamil", "English"],
  openToWork: true,
  socials: {
    github: "https://github.com/AshwinSanjay",
    linkedin: "https://linkedin.com/in/ashwin-sanjay-m22",
    email: "ashwinsanjaym22@gmail.com"
  },
  seo: {
    title: "Ashwin Sanjay R | Freelance Full Stack & MERN Developer",
    description: "Freelance Full Stack & MERN Stack Developer crafting custom web applications, startup MVPs, REST APIs, and responsive business websites."
  },
  themeAccent: "#D90F1E"
};

export const PortfolioProvider = ({ children }) => {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [about, setAbout] = useState(null);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(import.meta.env.VITE_API_URL));

  const loadData = async () => {
    if (!import.meta.env.VITE_API_URL) {
      setLoading(false);
      return;
    }

    try {
      const [sData, aData, skData, prData, cData, eData] = await Promise.allSettled([
        fetchSettings(),
        fetchAbout(),
        fetchSkills(),
        fetchProjects(),
        fetchCertificates(),
        fetchEducation(),
      ]);

      if (sData.status === 'fulfilled' && sData.value) setSettings(sData.value);
      if (aData.status === 'fulfilled' && aData.value) setAbout(aData.value);
      if (skData.status === 'fulfilled' && skData.value) setSkills(skData.value);
      if (prData.status === 'fulfilled' && prData.value) setProjects(prData.value);
      if (cData.status === 'fulfilled' && cData.value) setCertificates(cData.value);
      if (eData.status === 'fulfilled' && eData.value) setEducation(eData.value);
    } catch (err) {
      console.error('Error loading portfolio data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!import.meta.env.VITE_API_URL) return;
    loadData();
    trackAnalytics({ type: 'view' });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        settings,
        about,
        skills,
        projects,
        certificates,
        education,
        loading,
        refreshData: loadData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);

