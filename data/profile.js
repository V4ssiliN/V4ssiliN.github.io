/**
 * Données personnelles du portfolio de Vassili Nakov (FR / EN).
 */
export const profile = {
  name: "Vassili Nakov",
  initials: "VN",

  eyebrow: {
    fr: "ENSIMAG - Grenoble INP · Filière MMIS",
    en: "ENSIMAG - Grenoble INP · MMIS Track"
  },

  role: {
    fr: "Étudiant ingénieur informatique",
    en: "Computer Science Engineering Student"
  },

  tagline: {
    fr: "Filière Modélisation Mathématique, Image et Simulation (MMIS) à l'ENSIMAG. Je travaille sur du développement logiciel bas niveau, des applications 2D/3D temps réel et des pipelines de données.",
    en: "Studying Mathematical Modeling, Image, and Simulation (MMIS) at ENSIMAG, working across low-level software, real-time 2D/3D applications, and data engineering."
  },

  about: {
    fr: "Après deux ans de classe préparatoire MP2I/MPI, j'ai intégré l'ENSIMAG pour approfondir l'algorithmique, le génie logiciel et l'informatique graphique. Mes réalisations récentes vont d'un compilateur orienté objet et d'une bibliothèque graphique en C à des jeux sous Unity mêlant vision par ordinateur, physique et génération procédurale, ainsi qu'à l'automatisation de flux SQL Server.",
    en: "After two years of preparatory classes in math, physics, and computer science (MP2I/MPI), I joined ENSIMAG to focus on algorithms, software engineering, and computer graphics. Recent work includes an object-oriented compiler, a 2D GUI library in C, Unity games combining computer vision and custom physics, and SQL Server data pipelines."
  },

  pillars: [
    {
      label: {
        fr: "Génie Logiciel & Système",
        en: "Software & Systems"
      },
      title: {
        fr: "Architecture & Bas Niveau",
        en: "Architecture & Low-Level"
      },
      description: {
        fr: "Conception orientée objet, écriture d'un compilateur complet, gestion manuelle de la mémoire en C/C++ et tests automatisés sous Git.",
        en: "Object-oriented design, full compiler construction, manual memory management in C/C++, and automated Git test suites."
      }
    },
    {
      label: {
        fr: "Image, 3D & Vision",
        en: "Image, 3D & Vision"
      },
      title: {
        fr: "Simulation & Temps Réel",
        en: "Simulation & Real-Time"
      },
      description: {
        fr: "Développement Unity 2D/3D, cinématique inverse analytique, shaders, suivi squelettique OpenCV / MediaPipe et traitement d'images.",
        en: "Unity 2D/3D development, analytical inverse kinematics, custom shaders, OpenCV / MediaPipe skeletal tracking, and image processing."
      }
    },
    {
      label: {
        fr: "Données & IA",
        en: "Data & AI"
      },
      title: {
        fr: "Pipelines, RGPD & Agents IA",
        en: "Pipelines, GDPR & AI Agents"
      },
      description: {
        fr: "Intégration automatisée sous MS SQL Server, pseudonymisation Privacy by Design et prototypage décisionnel assisté par agents d'IA.",
        en: "Automated MS SQL Server ingestion pipelines, Privacy by Design pseudonymization, and AI-assisted BI prototyping."
      }
    }
  ],

  contact: {
    email: "vass.nakov@gmail.com",
    githubUrl: "https://github.com/V4ssiliN",
    githubLabel: "github.com/V4ssiliN",
    linkedinUrl: "https://www.linkedin.com/in/vassili-nakov-ab49553b5",
    linkedinLabel: "linkedin.com/in/vassili-nakov",
    showCvButton: false
  },

  experiences: [
    {
      period: {
        fr: "Nov. 2026 - Mars 2027",
        en: "Nov. 2026 - Mar. 2027"
      },
      role: {
        fr: "Stagiaire Ingénierie des Données, Privacy by Design & Agents IA (FASTTRACK)",
        en: "Data Engineering, Privacy by Design & AI Agents Intern (FASTTRACK)"
      },
      organization: {
        fr: "Université Grenoble Alpes (UGA) - Direction de l'Appui au Pilotage (DAP) & Direction du Numérique",
        en: "Université Grenoble Alpes (UGA) - Decision Support Dept. (DAP) & IT Directorate"
      },
      highlights: {
        fr: [
          "Audit, fiabilisation et automatisation de l'alimentation hebdomadaire de la base ESR Mission sous MS SQL Server (contrôles de volumétrie et de dérive de schéma), avec mise en place d'une pseudonymisation Privacy by Design dans un environnement sécurisé et journalisé.",
          "Rétro-ingénierie des modèles de données et production en cycles courts d'indicateurs et de tableaux de bord assistée par agents d'IA, évaluée face au système décisionnel existant SIROCCO-UGA.",
          "Développement d'un prototype de portail décisionnel avec gestion des droits par périmètre, test de généralisation sur une seconde base non documentée et rédaction d'un guide méthodologique réutilisable."
        ],
        en: [
          "Audited, hardened, and automated the weekly MS SQL Server ingestion pipeline for the ESR Mission database (volumetry and schema-drift checks), implementing a Privacy by Design pseudonymization workflow in a secured, logged environment.",
          "Reverse-engineered data models and ran short-cycle experiments using AI agents to build indicators and dashboards, benchmarked against the existing SIROCCO-UGA BI platform.",
          "Built a decision-support portal prototype with perimeter-based access control, tested the workflow on an undocumented secondary database, and wrote a reusable methodological guide."
        ]
      },
      tags: ["MS SQL Server", "Privacy by Design / GDPR", "AI Agents", "Data Engineering", "BI"]
    },
    {
      period: {
        fr: "Sept. 2026 - Nov. 2026",
        en: "Sep. 2026 - Nov. 2026"
      },
      role: {
        fr: "Stagiaire Développeur Unity 3D / Vision par Ordinateur - Maestro Miroir",
        en: "Unity 3D / Computer Vision Developer Intern - Maestro Miroir"
      },
      organization: {
        fr: "Équipe de développement Dobox (Borne interactive de rééducation neuromotrice)",
        en: "Dobox Development Team (Interactive Neuromotor Rehabilitation Kiosk)"
      },
      relatedProjectId: "maestro-miroir",
      highlights: {
        fr: [
          "Développement sous Unity / C# d'un jeu musical rééducatif sans manette sur 6 niveaux cliniques, avec tutoriel adaptatif, mode unilatéral pour l'hémiplégie et suivi squelettique webcam à 30 FPS sans allocation mémoire via OpenCV, MediaPipe et Unity Sentis.",
          "Implémentation d'un solveur de cinématique inverse (IK) analytique avec butée anatomique des coudes et suivi claviculaire, d'une synthèse MIDI synchronisée via Maestro MPTK, d'un filtre passe-bas temps réel et de shaders HDR sur les bras.",
          "Création d'un éditeur de partitions multi-niveaux dans Unity Editor incluant le rendu MIDI vers WAV asynchrone via FluidSynth, la détection de conflits, l'adaptation automatique des niveaux et un banc de retouche IK 3D."
        ],
        en: [
          "Developed a controller-free musical rehabilitation game in Unity / C# across 6 clinical levels, with a self-paced tutorial, a one-arm hemiplegia mode, and zero-allocation 30 FPS webcam skeletal tracking using OpenCV, MediaPipe, and Unity Sentis.",
          "Built an analytical Inverse Kinematics (IK) solver with anatomical elbow guards and clavicle tracking, smoothed MIDI synthesis via Maestro MPTK, a real-time low-pass filter, and HDR arm shaders.",
          "Created a multi-level score editor inside the Unity Editor with background FluidSynth MIDI-to-WAV rendering, overlap diagnostics, automated level adaptation tools, and a 3D IK pose workbench."
        ]
      },
      tags: ["Unity 3D", "C#", "OpenCV", "MediaPipe (ONNX/Sentis)", "Analytical IK", "Shaders", "MIDI"]
    },
    {
      period: {
        fr: "Juillet 2023",
        en: "July 2023"
      },
      role: {
        fr: "Stagiaire en Traitement et Analyse d'Images",
        en: "Image Processing and Analysis Intern"
      },
      organization: {
        fr: "École des Mines de Saint-Étienne",
        en: "École des Mines de Saint-Étienne"
      },
      highlights: {
        fr: [
          "Implémentation d'algorithmes de filtrage, débruitage, transformée de Fourier 2D, détection de contours et segmentation d'images par K-means."
        ],
        en: [
          "Implemented filtering, denoising, 2D Fourier transform, edge detection, and K-means image segmentation algorithms."
        ]
      },
      tags: ["Image Processing", "2D Fourier", "K-means", "Edge Detection"]
    }
  ],

  education: [
    {
      period: {
        fr: "2024 - Aujourd'hui",
        en: "2024 - Present"
      },
      school: {
        fr: "ENSIMAG - Grenoble INP",
        en: "ENSIMAG - Grenoble INP"
      },
      degree: {
        fr: "Ingénieur Informatique & Mathématiques Appliquées - Filière MMIS",
        en: "Computer Science & Applied Mathematics Engineering - MMIS Track"
      },
      details: {
        fr: "Filière Modélisation Mathématique, Image, Simulation. Cours suivis : algorithmique, génie logiciel, bases de données relationnelles, traitement d'image, graphique 3D et simulation.",
        en: "Mathematical Modeling, Image, Simulation track. Coursework: algorithms, software engineering, relational databases, image processing, 3D graphics, and simulation."
      }
    },
    {
      period: {
        fr: "2022 - 2024",
        en: "2022 - 2024"
      },
      school: {
        fr: "CPGE Lycée Claude Fauriel",
        en: "CPGE Lycée Claude Fauriel"
      },
      degree: {
        fr: "Classes Préparatoires aux Grandes Écoles - Filière MP2I / MPI",
        en: "Preparatory Classes for Grandes Écoles - MP2I / MPI Track"
      },
      details: {
        fr: "Deux ans de formation intensive en mathématiques, physique et informatique fondamentale (algorithmique avancée, structures de données, C et OCaml).",
        en: "Two-year intensive undergraduate program in mathematics, physics, and theoretical computer science (algorithms, data structures, C, and OCaml)."
      }
    }
  ],

  skillCategories: [
    {
      title: {
        fr: "Langages de programmation",
        en: "Programming Languages"
      },
      items: ["C", "C++", "C#", "Python", "Java", "SQL (MS SQL Server)", "JavaScript / React"]
    },
    {
      title: {
        fr: "Moteurs, Outils & Système",
        en: "Engines, Tools & Systems"
      },
      items: [
        "Unity 2D & 3D",
        "ScriptableObjects & Shaders",
        "Unity Editor Scripting",
        "Git",
        "Linux",
        "Blender"
      ]
    },
    {
      title: {
        fr: "Données & Intelligence Artificielle",
        en: "Data & Artificial Intelligence"
      },
      itemsByLang: {
        fr: [
          "Bases de données relationnelles",
          "Intégration & qualité des données",
          "Pseudonymisation & RGPD (Privacy by Design)",
          "Agents d'IA",
          "Visualisation de données"
        ],
        en: [
          "Relational Databases",
          "Data Integration & Quality",
          "Pseudonymization & GDPR (Privacy by Design)",
          "AI Agents",
          "Data Visualization"
        ]
      }
    },
    {
      title: {
        fr: "Image, 3D & Vision par Ordinateur",
        en: "Image, 3D & Computer Vision"
      },
      itemsByLang: {
        fr: [
          "Cinématique inverse (IK) analytique",
          "Vision par ordinateur temps réel",
          "OpenCV",
          "MediaPipe (ONNX / Sentis)",
          "Traitement d'images (Fourier 2D, K-means)"
        ],
        en: [
          "Analytical Inverse Kinematics (IK)",
          "Real-Time Computer Vision",
          "OpenCV",
          "MediaPipe (ONNX / Sentis)",
          "Image Processing (2D Fourier, K-means)"
        ]
      }
    }
  ],

  spokenLanguages: [
    {
      language: {
        fr: "Français",
        en: "French"
      },
      level: {
        fr: "Langue maternelle",
        en: "Native speaker"
      },
      detail: {
        fr: "Langue principale d'études et de travail",
        en: "Primary study and working language"
      }
    },
    {
      language: {
        fr: "Anglais",
        en: "English"
      },
      level: {
        fr: "Niveau C1",
        en: "C1 - Advanced"
      },
      detail: {
        fr: "Certification TOEIC : 980 / 990",
        en: "TOEIC Certification: 980 / 990"
      }
    },
    {
      language: {
        fr: "Italien",
        en: "Italian"
      },
      level: {
        fr: "Niveau B2",
        en: "B2 - Upper Intermediate"
      },
      detail: {
        fr: "Courant à l'écrit et à l'oral",
        en: "Conversational and written fluency"
      }
    }
  ]
};
