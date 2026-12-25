import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.research': 'Research',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'nav.card': 'Card',
    'nav.cv': 'CV',

    // Hero
    'hero.badge': 'AGENTIC AI • M.SC. DATA SCIENCE @ TRIER',
    'hero.subtitle1': 'Agentic AI specialist',
    'hero.subtitle2': 'systems engineer',
    'hero.bio': "Master's student in Data Science at Trier University, Germany. Passionate engineer who loves to build things that work.",
    'hero.btn.projects': 'Explore Projects',
    'hero.btn.resume': 'Resume (PDF)',
    'hero.scroll': 'Scroll Down',

    // Hero metrics
    'metric.1.val': 'DoctorAssist.ai',
    'metric.1.label': 'Software Developer',
    'metric.1.desc': 'Past employment • FastAPI & React',

    'metric.2.val': '2 Publications',
    'metric.2.label': 'IEEE & IJISAE Co-Author',
    'metric.2.desc': 'Deep Learning & AI Robotics Research',

    'metric.3.val': 'M.Sc. Data Science',
    'metric.3.label': 'Universität Trier',
    'metric.3.desc': 'Germany • Advanced Studies',

    'metric.4.val': '8.52 CGPA',
    'metric.4.label': 'B.Tech CSE (AI)',
    'metric.4.desc': 'Adi Shankara Institute (APJAKTU)',

    // About
    'about.tag': '01 // EXECUTIVE SUMMARY',
    'about.title1': 'Engineering AI',
    'about.title2': '& Scalable Systems',
    'about.p1': "Master's student in Data Science at Trier University, Germany. Agentic AI specialist and systems engineer dedicated to building intelligent systems that work reliably in production.",
    'about.p2': 'Previously a software developer at DoctorAssist.ai, with hands-on experience in multi-agent reasoning workflows and document intelligence pipelines. Co-author of peer-reviewed deep learning research indexed in IEEE and IJISAE.',

    // Research
    'research.tag': '02 // RESEARCH & HONORS',
    'research.title1': 'Publications &',
    'research.title2': 'Honors',
    'research.peer': 'Peer-Reviewed Publications',
    'research.honors': 'Honors & Hackathon Recognitions',

    // Projects
    'projects.tag': '03 // FEATURED PROJECTS',
    'projects.title1': 'Curated',
    'projects.title2': 'Systems',
    'projects.desc': 'Practical AI applications, multi-agent reasoning sandboxes, and production backend services.',
    'projects.btn.live': 'Live',

    // Skills
    'skills.tag': '04 // TECHNICAL SKILLS MATRIX',
    'skills.title1': 'Skills &',
    'skills.title2': 'Tooling',
    'skills.lang.title': 'Language Proficiencies',

    // Resume
    'resume.tag': '05 // CAREER RECORD',
    'resume.title1': 'Experience &',
    'resume.title2': 'Education',
    'resume.tab.exp': 'Work Experience',
    'resume.tab.edu': 'Education',
    'resume.tab.cert': 'Certifications',

    // Contact
    'contact.tag': '06 // CONNECT & INITIATE',
    'contact.title1': 'Get in',
    'contact.title2': 'Touch',
    'contact.desc': 'Open for technical software engineering roles, research collaborations, or intelligent systems development.',
    'contact.form.title': 'Direct Message',
    'contact.form.sub': 'Transmissions delivered straight to active inbox',
    'contact.form.name': 'Name *',
    'contact.form.email': 'Email *',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message *',
    'contact.form.submit': 'Send Message',
    'contact.form.submitting': 'Transmitting via SMTP...',
    'contact.success.title': 'Transmission Confirmed',
    'contact.success.sub': 'Your email has been dispatched via Google SMTP directly to Richard Biju Melath.',
    'contact.success.sub.relay': 'Your message was accepted by the FormSubmit relay and is being forwarded to Richard Biju Melath.',
    'contact.success.ticket': 'Dispatch ID',
    'contact.success.recipient': 'Recipient',
    'contact.success.time': 'Timestamp',
    'contact.success.status': 'Status',
    'contact.success.delivered': 'Delivered via Google SMTP (250 OK)',
    'contact.success.delivered.relay': 'Accepted by FormSubmit relay',
    'contact.error.title': 'Message Not Sent',
    'contact.success.reset': 'Send Another Message',

    // Visiting Card
    'card.modal.title': 'DIGITAL vCard',
    'card.modal.scan': 'Scan for Digital Visiting Card',
    'card.btn.save': 'Save Contact (.vcf)',
    'card.btn.download': 'Download Card (.html)',
    'card.btn.copied': 'Copied',
    'card.btn.copy': 'Copy Info',
    'card.btn.share': 'Share',
    'card.btn.open': 'Open Full Card Page',
  },
  de: {
    // Nav
    'nav.home': 'Startseite',
    'nav.about': 'Über mich',
    'nav.research': 'Forschung',
    'nav.projects': 'Projekte',
    'nav.skills': 'Fähigkeiten',
    'nav.experience': 'Werdegang',
    'nav.contact': 'Kontakt',
    'nav.card': 'Visitenkarte',
    'nav.cv': 'Lebenslauf',

    // Hero
    'hero.badge': 'AGENTIC AI • M.SC. DATA SCIENCE @ TRIER',
    'hero.subtitle1': 'Spezialist für Agentic AI',
    'hero.subtitle2': 'Systemingenieur',
    'hero.bio': 'Masterstudent in Data Science an der Universität Trier. Leidenschaftlicher Entwickler, der funktionierende Systeme baut.',
    'hero.btn.projects': 'Projekte entdecken',
    'hero.btn.resume': 'Lebenslauf (PDF)',
    'hero.scroll': 'Nach unten scrollen',

    // Hero metrics
    'metric.1.val': 'DoctorAssist.ai',
    'metric.1.label': 'Softwareentwickler',
    'metric.1.desc': 'Frühere Anstellung • FastAPI & React',

    'metric.2.val': '2 Publikationen',
    'metric.2.label': 'IEEE & IJISAE Koautor',
    'metric.2.desc': 'Deep Learning & KI-Robotik Forschung',

    'metric.3.val': 'M.Sc. Data Science',
    'metric.3.label': 'Universität Trier',
    'metric.3.desc': 'Deutschland • Masterstudium',

    'metric.4.val': '8.52 CGPA',
    'metric.4.label': 'B.Tech CSE (KI)',
    'metric.4.desc': 'Adi Shankara Institut (APJAKTU)',

    // About
    'about.tag': '01 // PROFILÜBERSICHT',
    'about.title1': 'KI & Skalierbare',
    'about.title2': 'Systeme',
    'about.p1': 'Masterstudent in Data Science an der Universität Trier. Spezialist für Agentic AI und Systemingenieur mit Leidenschaft für robuste, produktionsreife Lösungen.',
    'about.p2': 'Zuvor Softwareentwickler bei DoctorAssist.ai, mit praktischer Erfahrung in Multi-Agenten-Reasoning-Systemen und Dokumenten-Intelligenz. Koautor begutachteter Forschungspublikationen in IEEE und IJISAE.',

    // Research
    'research.tag': '02 // FORSCHUNG & AUSZEICHNUNGEN',
    'research.title1': 'Publikationen &',
    'research.title2': 'Erfolge',
    'research.peer': 'Begutachtete Publikationen (Peer-Reviewed)',
    'research.honors': 'Auszeichnungen & Hackathon-Erfolge',

    // Projects
    'projects.tag': '03 // AUSGEWÄHLTE PROJEKTE',
    'projects.title1': 'Entwickelte',
    'projects.title2': 'Systeme',
    'projects.desc': 'Praktische KI-Anwendungen, Multi-Agenten-Reasoning-Systeme und produktive Backend-Dienste.',
    'projects.btn.live': 'Live-Demo',

    // Skills
    'skills.tag': '04 // TECHNISCHE KOMPETENZEN',
    'skills.title1': 'Fähigkeiten &',
    'skills.title2': 'Werkzeuge',
    'skills.lang.title': 'Sprachkenntnisse',

    // Resume
    'resume.tag': '05 // WERDEGANG & AUSBILDUNG',
    'resume.title1': 'Erfahrung &',
    'resume.title2': 'Bildung',
    'resume.tab.exp': 'Berufserfahrung',
    'resume.tab.edu': 'Bildungsweg',
    'resume.tab.cert': 'Zertifikate',

    // Contact
    'contact.tag': '06 // KONTAKTAUFNAHME',
    'contact.title1': 'Kontakt',
    'contact.title2': 'Aufnehmen',
    'contact.desc': 'Offen für Software-Engineering-Positionen, Forschungskooperationen und KI-Systementwicklung.',
    'contact.form.title': 'Direkte Nachricht',
    'contact.form.sub': 'Nachrichten werden direkt an das aktive Postfach übermittelt',
    'contact.form.name': 'Name *',
    'contact.form.email': 'E-Mail-Adresse *',
    'contact.form.subject': 'Betreff',
    'contact.form.message': 'Nachricht *',
    'contact.form.submit': 'Nachricht senden',
    'contact.form.submitting': 'Wird über SMTP gesendet...',
    'contact.success.title': 'Nachricht Übermittelt',
    'contact.success.sub': 'Ihre E-Mail wurde über Google SMTP direkt an Richard Biju Melath zugestellt.',
    'contact.success.sub.relay': 'Ihre Nachricht wurde vom FormSubmit-Relay angenommen und wird an Richard Biju Melath weitergeleitet.',
    'contact.success.ticket': 'Übermittlungs-ID',
    'contact.success.recipient': 'Empfänger',
    'contact.success.time': 'Zeitstempel',
    'contact.success.status': 'Status',
    'contact.success.delivered': 'Erfolgreich zugestellt via Google SMTP (250 OK)',
    'contact.success.delivered.relay': 'Vom FormSubmit-Relay angenommen',
    'contact.error.title': 'Nachricht nicht gesendet',
    'contact.success.reset': 'Weitere Nachricht senden',

    // Visiting Card
    'card.modal.title': 'DIGITALE VISITENKARTE',
    'card.modal.scan': 'Scannen für digitale Visitenkarte',
    'card.btn.save': 'Kontakt speichern (.vcf)',
    'card.btn.download': 'Karte herunterladen (.html)',
    'card.btn.copied': 'Kopiert',
    'card.btn.copy': 'Daten kopieren',
    'card.btn.share': 'Teilen',
    'card.btn.open': 'Vollständige Kartenseite öffnen',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'de' || saved === 'en') return saved;
    // Check browser language
    if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('de')) {
      return 'de';
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('portfolio_lang', lang);
  };

  const toggleLanguage = () => {
    const next = language === 'en' ? 'de' : 'en';
    setLanguage(next);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
