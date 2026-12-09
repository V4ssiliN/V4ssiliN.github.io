/**
 * Liste des projets du portfolio (FR / EN).
 *
 * MÉDIAS SUPPORTÉS :
 * - `image` : miniature sur la carte de la page d'accueil (`.mp4`, `.gif`, `.png`, `.jpg`, `.webp`, `.svg`).
 * - `caseStudy.heroMedia` : média d'ensemble affiché en tête de la fiche technique.
 * - `caseStudy.sections[i].media` : captures ou vidéos contextuelles placées directement
 *   sous l'explication technique correspondante (`span: "half"` affiche deux visuels côte à côte).
 */

export const projectCategories = {
  all: { fr: "Tous", en: "All" },
  "3d-vision": { fr: "Image, 3D & Simulation", en: "2D/3D, Vision & Simulation" },
  software: { fr: "Génie Logiciel & Système", en: "Software & Systems" },
  "data-ai": { fr: "Données & IA", en: "Data & AI" }
};

export const projects = [
  {
    id: "maestro-miroir",
    featured: true,
    category: "3d-vision",
    period: {
      fr: "Sept. - Nov. 2026",
      en: "Sep. - Nov. 2026"
    },
    context: {
      fr: "Stage Développeur (2 mois) - Dobox",
      en: "Developer Internship (2 months) - Dobox"
    },
    title: {
      fr: "Maestro Miroir - Jeu musical de rééducation neuromotrice",
      en: "Maestro Miroir - Neuromotor Rehabilitation Musical Game"
    },
    summary: {
      fr: "Jeu sérieux de direction d'orchestre sans manette développé sous Unity 3D pour la rééducation post-AVC et neuromotrice sur borne interactive. Le patient reproduit en miroir les gestes d'un chef d'orchestre 3D face à une webcam : la précision de sa posture module en direct la clarté de l'orchestre et l'illumination des bras de l'avatar.",
      en: "Controller-free orchestral conducting game built in Unity 3D for post-stroke and neuromotor rehabilitation on an interactive kiosk. Patients mirror a 3D conductor in front of a webcam while the accuracy of their posture modulates orchestral clarity and the illumination of the avatar's arms in real time."
    },
    tags: [
      "Unity 3D",
      "C#",
      "OpenCV",
      "MediaPipe & Sentis",
      "Analytical IK",
      "HDR Shaders",
      "Maestro MPTK (MIDI)",
      "Editor Scripting"
    ],
    image: "assets/images/maestro-miroir-gameplay-loop.mp4",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      subtitle: {
        fr: "Suivi squelettique temps réel, cinématique inverse 3D, filtrage psychoacoustique et outils de création dans Unity Editor",
        en: "Real-time skeletal tracking, 3D inverse kinematics, psychoacoustic filtering, and custom Unity Editor tools"
      },
      heroMedia: {
        src: "assets/images/maestro-miroir-gameplay-loop.mp4",
        caption: {
          fr: "Vue Concert : avatar 3D piloté par solveur IK analytique, shaders HDR rouges ou verts sur les bras, médaillons d'anticipation, suivi webcam MediaPipe et filtre passe-bas temps réel. Activez le son pour entendre l'ouverture du filtre entre 0:06 et 0:15.",
          en: "Concert View: 3D avatar driven by an analytical IK solver, red or green HDR arm shaders, anticipation medallions, MediaPipe webcam tracking, and real-time low-pass audio filter. Unmute to hear the filter open up between 0:06 and 0:15."
        }
      },
      metrics: [
        {
          value: {
            fr: "6 niveaux",
            en: "6 Levels"
          },
          label: {
            fr: "Parcours clinique progressif, tutoriel adaptatif et mode unilatéral à un bras",
            en: "Progressive clinical levels, self-paced tutorial, and one-arm hemiplegia mode"
          }
        },
        {
          value: {
            fr: "Vision 30 FPS",
            en: "30 FPS Vision"
          },
          label: {
            fr: "Suivi squelettique webcam sans manette via OpenCV, MediaPipe et Sentis",
            en: "Markerless webcam skeletal tracking powered by OpenCV, MediaPipe, and Sentis"
          }
        },
        {
          value: {
            fr: "IK 3D & Audio",
            en: "3D IK & Audio"
          },
          label: {
            fr: "Solveur analytique sur l'avatar, shaders HDR et filtre sonore réactif au geste",
            en: "Analytical arm solver, HDR shaders, and low-pass audio filter reacting to posture"
          }
        },
        {
          value: {
            fr: "Outils Editor",
            en: "Editor Tools"
          },
          label: {
            fr: "Éditeur de partitions multi-niveaux avec rendu WAV et banc de poses 3D",
            en: "Multi-level score editor with background WAV rendering and 3D pose workbench"
          }
        }
      ],
      sections: [
        {
          title: {
            fr: "1. Conception clinique & accessibilité motrice",
            en: "1. Clinical design & motor accessibility"
          },
          paragraphs: {
            fr: [
              "Pensé pour la rééducation fonctionnelle (post-AVC, hémiplégie, paralysie cérébrale, mobilité senior), Maestro Miroir évite tout écran de défaite : le morceau va toujours à son terme et la justesse du geste ouvre progressivement le spectre sonore de l'orchestre.",
              "Les partitions combinent trois familles de gestes réparties sur 6 niveaux de difficulté : battues à 2, 3 et 4 temps, nuances Piano, Forte ou Crescendo, et appels aux pupitres. Un mode Tutoriel séparé attend la validation de chaque posture par le patient avant de passer à la suivante, sans contrainte de tempo."
            ],
            en: [
              "Built for functional rehabilitation (post-stroke, hemiplegia, cerebral palsy, senior mobility), Maestro Miroir has no failure screen: the concert always plays through to the end while gesture accuracy opens up the orchestra's frequency spectrum.",
              "Scores combine three families of conducting gestures across 6 difficulty levels: 2-, 3-, and 4-beat patterns, Piano, Forte, or Crescendo dynamics, and section cues. A separate Tutorial mode advances only once the patient holds each target posture, with no tempo pressure."
            ]
          },
          bullets: {
            fr: [
              "Un mode unilatéral sélectionnable dès le sas de calibration redirige et symétrise la partition à la volée pour permettre à un patient hémiplégique de diriger tout le morceau d'un seul bras, gauche ou droit.",
              "Chaque figure dispose d'une variante en amplitude réduite qui évite de lever les mains au-dessus des épaules en cas de douleurs articulaires.",
              "Avant le concert, un sas d'étalonnage valide en séquence 3 postures maintenues quelques secondes : bras au repos, écarté puis levé, tout en vérifiant le cadrage caméra au-delà de 65 % de confiance et l'extension du coude, avec consignes vocales FR/EN."
            ],
            en: [
              "A one-arm mode selected directly during calibration dynamically reroutes and mirrors the score so hemiplegic patients can conduct the entire piece with either their left or right arm.",
              "Every musical figure includes a reduced-amplitude variant that keeps hands below shoulder height for patients with shoulder pain.",
              "Before each session, a calibration airlock validates 3 sequential postures held for a few seconds: arm at rest, spread out, and raised, while checking camera framing above 65% confidence and elbow extension with FR/EN voice guidance."
            ]
          },
          media: [
            {
              src: "assets/images/maestro-miroir-calibration.mp4",
              caption: {
                fr: "Sas d'étalonnage pré-concert : détection automatique du mode unilatéral à un bras puis validation séquentielle de 3 postures maintenues 3 s avec retour squelettique MediaPipe et consignes vocales.",
                en: "Pre-concert calibration airlock: automatic one-arm mode detection followed by sequential validation of 3 postures held for 3 s with MediaPipe skeletal feedback and voice prompts."
              }
            }
          ]
        },
        {
          title: {
            fr: "2. Vision par ordinateur & évaluation géométrique",
            en: "2. Computer vision & geometric scoring"
          },
          paragraphs: {
            fr: [
              "La capture vidéo s'appuie sur OpenCVForUnity et MediaPipe Pose Landmarker exécuté en ONNX via Unity Sentis, avec un retour caméra optionnel affichant en direct les articulations détectées. Les coordonnées transitent par des tableaux préalloués afin de ne générer aucune allocation pour le Garbage Collector en cours de partie.",
              "Le comparateur mesure l'écart angulaire 2D des vecteurs bras et avant-bras avec une zone franche et une tolérance propres à chaque niveau, ce qui rend le score indépendant de la taille du patient, de sa distance à la borne ou de l'usage d'un fauteuil roulant."
            ],
            en: [
              "Video capture runs on OpenCVForUnity and MediaPipe Pose Landmarker executed as ONNX models via Unity Sentis, with an optional camera preview displaying detected joints live. Joint coordinates write into preallocated arrays so the tracking loop triggers zero Garbage Collector allocations during gameplay.",
              "The scoring engine measures the 2D angular error of the upper-arm and forearm vectors with per-level deadzones and tolerances, making evaluation invariant to patient height, distance from the kiosk, or wheelchair use."
            ]
          },
          bullets: {
            fr: [
              "Les nuances tenues sont validées par cumul temporel, avec validation anticipée dès que le quota est atteint, tandis que les battues cycliques vérifient le passage sur chaque temps figé.",
              "Le calcul du score se met automatiquement en pause pendant les courts fondus d'enchaînement entre deux figures, inférieurs à 0,2 s, pour laisser au patient le temps de déplacer ses bras."
            ],
            en: [
              "Sustained dynamics validate through cumulative hold time, with early validation once the target quota is reached, whereas cyclic beat patterns check each discrete beat milestone.",
              "Scoring pauses automatically during short inter-figure crossfades under 0.2 s so normal arm travel time is never penalized."
            ]
          }
        },
        {
          title: {
            fr: "3. Cinématique inverse 3D, shaders HDR & synthèse MIDI",
            en: "3. 3D inverse kinematics, HDR shaders & MIDI audio"
          },
          paragraphs: {
            fr: [
              "L'avatar 3D est animé en temps réel par un solveur de cinématique inverse (IK) analytique à 2 segments associé à une interpolation sphérique des poignets et des clavicules.",
              "Les fichiers MIDI sont synthétisés en direct via Maestro MPTK sur une horloge continue asservie qui lisse la gigue du thread audio tout en suivant les variations de tempo de la partition."
            ],
            en: [
              "The 3D conductor is animated in real time by a 2-bone analytical Inverse Kinematics (IK) solver paired with spherical rotation interpolation on the wrists and clavicles.",
              "MIDI files are synthesized live through Maestro MPTK against a smoothed slave clock that removes audio-thread jitter while following score tempo changes."
            ]
          },
          bullets: {
            fr: [
              "Le solveur IK résout le triangle du bras par la loi des cosinus, projette le coude orthogonalement et intègre une sécurité anatomique par produit scalaire empêchant le coude de plier vers le haut.",
              "Un filtre passe-bas modulé sur une échelle logarithmique en octaves, de 450 Hz pour un son étouffé à 18 kHz pour un son clair, réagit à la précision du joueur avec un tampon d'une seconde à chaque changement de figure.",
              "Un shader dédié illumine chaque bras de l'épaule jusqu'au bout des doigts du rouge au vert émeraude HDR, accompagné de jauges latérales et de médaillons d'anticipation."
            ],
            en: [
              "The IK solver computes exact joint angles via the law of cosines, projects the elbow pole orthogonally, and enforces a dot-product anatomical guard so elbows never bend upward.",
              "An octave-logarithmic low-pass filter ranging from 450 Hz muffled to 18 kHz clear responds to player accuracy, buffered by a 1-second grace window on figure transitions.",
              "A custom skeletal shader lights each arm from shoulder to fingertips across a red-to-HDR-emerald gradient alongside bilateral gauges and anticipation medallions."
            ]
          }
        },
        {
          title: {
            fr: "4. Suite d'outils d'édition dans Unity Editor",
            en: "4. Custom authoring tools in Unity Editor"
          },
          paragraphs: {
            fr: [
              "Pour concevoir et décliner de nouveaux morceaux sur les 6 niveaux cliniques sans recompiler le projet, j'ai développé une suite d'outils directement intégrée à l'éditeur Unity."
            ],
            en: [
              "To author new songs across all 6 clinical levels without rebuilding the project, I built custom authoring tools integrated directly into the Unity Editor."
            ]
          },
          bullets: {
            fr: [
              "Choreography Editor : frise multi-pistes sur 6 niveaux et 2 bras extrayant la carte de tempo MIDI avec placement magnétique sur les temps, rendu audio WAV en tâche de fond via FluidSynth pour l'écoute hors Play Mode et diagnostic visuel des chevauchements.",
              "Actions d'adaptation rapide par piste : copie inter-niveaux, bascule gaucher/droitier ou alternance automatique des bras, réduction ou augmentation d'amplitude, inversion et suppression des figures de moins de 1,5 s.",
              "Maestro Pose Adjuster : banc de retouche IK 3D hors Play Mode permettant de manipuler en Scene View les cibles des mains et des coudes, de calculer automatiquement l'orientation des clavicules et d'exporter les postures en ScriptableObject ou en JSON."
            ],
            en: [
              "Choreography Editor: multi-track timeline across 6 levels and 2 arms with MIDI tempo-grid beat snapping, background FluidSynth MIDI-to-WAV rendering for Edit-mode scrubbing, and visual overlap diagnostics.",
              "Per-track batch adaptation actions: cross-level copy/paste, left/right or alternating arm routing, amplitude reduction or expansion, mirroring, and removal of cues shorter than 1.5 s.",
              "Maestro Pose Adjuster: Edit-mode 3D IK workbench to manipulate Scene View hand and elbow targets, automatically compute clavicle angles from T-Pose, and export poses as ScriptableObjects or JSON."
            ]
          },
          media: [
            {
              src: "assets/images/maestro-miroir-timeline-editor.png",
              caption: {
                fr: "Choreography Editor : frise multi-pistes sur les 6 niveaux cliniques, grille de tempo MIDI, écoute hors Play Mode et barre d'actions d'adaptation en lot.",
                en: "Choreography Editor: 6-level multi-track timeline, MIDI tempo grid, Edit-mode audio scrubbing, and batch adaptation toolbar."
              }
            },
            {
              src: "assets/images/maestro-miroir-pose-adjuster.png",
              caption: {
                fr: "Maestro Pose Adjuster : cibles IK 3D des mains en Scene View, ancrages sur squelette Mixamo, calcul automatique des clavicules et menu d'export des postures.",
                en: "Maestro Pose Adjuster: 3D hand IK targets in Scene View, Mixamo skeleton bindings, automated clavicle solver, and pose export menu."
              }
            }
          ]
        }
      ]
    }
  },
  {
    id: "roll-king",
    featured: false,
    category: "3d-vision",
    period: {
      fr: "2025 - Présent",
      en: "2025 - Present"
    },
    context: {
      fr: "Projet personnel - En cours (Mobile & PC)",
      en: "Personal Project - In Progress (Mobile & PC)"
    },
    title: {
      fr: "Roll King - Action-platformer 2D hybride & génération procédurale",
      en: "Roll King - Hybrid 2D Action-Platformer & Procedural Generation"
    },
    summary: {
      fr: "Jeu d'action et d'adresse 2D sous Unity mêlant sauts de précision entre roues tournantes et arènes de combat au tir à l'arc. Le projet s'appuie sur une machine à états hiérarchique maison, un double pathfinding A* combinant sauts balistiques analytiques au sol et grille aérienne asynchrone, ainsi qu'une génération procédurale pondérée par lois gaussiennes.",
      en: "2D action-platformer in Unity combining precision jumps across spinning wheels with locked archery combat arenas. Built on a custom Hierarchical State Machine, dual A* pathfinding combining analytical ground jumps with an asynchronous aerial grid, and Gaussian-weighted procedural generation."
    },
    tags: [
      "Unity 2D",
      "C#",
      "Hierarchical FSM",
      "Async A*",
      "Ballistic Physics",
      "Box-Muller Procedural",
      "SpriteLibrary & Shaders",
      "Editor Tooling"
    ],
    image: "assets/images/roll-king-gameplay-loop.mp4",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      subtitle: {
        fr: "Machine à états hiérarchique, double pathfinding A* balistique et multithreadé, génération procédurale gaussienne et rig 2D modulaire",
        en: "Hierarchical state machine, ballistic and multithreaded dual A* pathfinding, Gaussian procedural generation, and modular 2D character rigging"
      },
      heroMedia: {
        src: "assets/images/roll-king-gameplay-loop.mp4",
        caption: {
          fr: "Boucle hybride roues et arène : marche sur les roues à vitesse linéaire constante, saut radial chargé avec aperçu parabolique, fermeture de l'arène par des pieux, combat à l'arc et réouverture sur les roues suivantes.",
          en: "Hybrid wheel and arena loop: constant-linear-speed walking on spinning wheels, charged radial jump with parabolic preview, stake-locked arena archery combat, and transition back onto wheels."
        }
      },
      metrics: [
        {
          value: {
            fr: "Physique hybride",
            en: "Hybrid Physics"
          },
          label: {
            fr: "Marche sans dérive sur roues tournantes, saut radial chargé et visée balistique",
            en: "Drift-free walking on spinning wheels, charged radial jumps, and ballistic aiming"
          }
        },
        {
          value: {
            fr: "États modulaires",
            en: "State Hierarchy"
          },
          label: {
            fr: "Machine à états hiérarchique partagée entre le joueur et les ennemis",
            en: "Hierarchical state machine shared across the player and enemy AI"
          }
        },
        {
          value: {
            fr: "Mode infini",
            en: "Endless Mode"
          },
          label: {
            fr: "Génération procédurale des roues, arènes et vagues à difficulté progressive",
            en: "Procedural wheel, arena, and wave generation with continuous difficulty scaling"
          }
        },
        {
          value: {
            fr: "Rig 2D & Outils",
            en: "2D Rig & Tools"
          },
          label: {
            fr: "Personnage multi-couches synchronisé, silhouette temps réel et inspecteurs Editor",
            en: "Synchronized multi-layer rig, real-time silhouette rendering, and custom inspectors"
          }
        }
      ],
      sections: [
        {
          title: {
            fr: "1. Gameplay hybride & physique à deux régimes",
            en: "1. Hybrid gameplay & dual-mode physics"
          },
          paragraphs: {
            fr: [
              "Jouable aussi bien en mode infini procédural que sur des niveaux construits à la main, Roll King alterne des franchissements sur 5 familles de roues (normales, sur rails, magiques avec rotation caméra, moulins à pales) et des plateformes-arènes verrouillées par des pieux le temps d'éliminer une vague d'ennemis.",
              "Dès que le joueur atterrit sur une arène, la physique et l'interface basculent automatiquement : la marche sur les roues et le saut radial chargé laissent place à un déplacement platformer 2D à gravité renforcée et à un arc contrôlé par une fronde tactile inversée."
            ],
            en: [
              "Playable in both endless procedural runs and hand-crafted stages, Roll King alternates between 5 wheel families (standard, rail-mounted, camera-rotating magic wheels, and multi-blade windmills) and combat arenas sealed by wooden stakes until the enemy wave is cleared.",
              "Landing on an arena switches both physics and touch controls automatically: walking on wheels and radial charged jumps give way to heavier 2D platformer movement and a ranged bow aimed with an inverted virtual slingshot."
            ]
          },
          bullets: {
            fr: [
              "Pour marcher sans dérive physique sur une roue qui tourne et se déplace sur un rail, le personnage est rattaché à un repère intermédiaire tournant à ω = v / R, conservant ainsi la même vitesse linéaire quel que soit le rayon.",
              "Un même module d'aperçu balistique sert au saut chargé et au tir à l'arc : il intègre la gravité par pas d'Euler sur 20 repères recyclés et teste les collisions par lancer de rayons 2D tout en ignorant la roue porteuse au décollage.",
              "Sur mobile, le bouton de saut adapte son comportement au contexte : appui instantané sur plateforme, maintien sur roue avec annulation si le doigt glisse hors du bouton, et relâchement sans tir sous 10 % de tension à l'arc."
            ],
            en: [
              "To walk without physics drift along a wheel that simultaneously spins and translates on a rail, the player attaches to an intermediate transform rotating at ω = v / R, keeping linear speed constant across any radius.",
              "A shared ballistic preview module serves both charged jumps and bow shots, stepping Euler gravity integration across 20 pooled markers with 2D raycast collision checks while ignoring the launch wheel on takeoff.",
              "On mobile, the jump button adapts to context: instant tap on arenas, press-and-hold on wheels with slide-off cancellation, and bow shot cancellation when released below 10% pull."
            ]
          },
          media: [
            {
              src: "assets/images/roll-king-duel.png",
              caption: {
                fr: "Duel d'archers sur arène multi-paliers : visée tactile en fronde inversée, trajectoire balistique échantillonnée par raycasts et échange de projectiles.",
                en: "Multi-tier arena archery duel: inverted virtual slingshot aiming, raycast-sampled parabolic trajectory preview, and live projectile exchange."
              }
            }
          ]
        },
        {
          title: {
            fr: "2. Machine à états hiérarchique (HSM)",
            en: "2. Hierarchical State Machine (HSM)"
          },
          paragraphs: {
            fr: [
              "Le joueur et l'ensemble des ennemis partagent la même architecture d'états hiérarchiques. Chaque état est un composant autonome qui possède sa propre sous-machine et propage récursivement les mises à jour logiques et physiques le long de la branche active.",
              "Ce découpage permet de réutiliser les mêmes briques élémentaires comme le vol, la charge de saut, l'attaque ou les dégâts à plusieurs endroits de la hiérarchie tout en gardant chaque comportement modulaire et réglable dans l'Inspector."
            ],
            en: [
              "Both the player and all enemy types share the same hierarchical state architecture. Each state is a self-contained component that owns an internal sub-machine and recursively propagates logic and physics updates down the active branch.",
              "This structure lets player modes and enemy behaviors reuse the same leaf building blocks such as airborne motion, jump charging, attacks, and damage while keeping parameters editable in the Unity Inspector."
            ]
          },
          bullets: {
            fr: [
              "Les transitions d'IA combinent patrouille sur ancres dédiées, détection de ligne de vue et bascule dynamique en poursuite ou en attaque à distance.",
              "Quand le joueur saute au-dessus d'une arène, un raycast vertical maintient une cible projetée au sol afin que les ennemis terrestres poursuivent leur placement sans s'interrompre."
            ],
            en: [
              "AI transitions combine waypoint patrolling, line-of-sight checks, and dynamic switching into melee or ranged pursuit.",
              "While the player is airborne above an arena, a downward raycast updates a ground-projected target so ground enemies keep tracking horizontal movement smoothly."
            ]
          }
        },
        {
          title: {
            fr: "3. Double pathfinding A* : sauts analytiques & calcul asynchrone",
            en: "3. Dual A* pathfinding: analytical jumps & async grid"
          },
          paragraphs: {
            fr: [
              "Les arènes multi-paliers mêlent ennemis terrestres au corps-à-corps ou à l'arc et chauves-souris volantes, chacun piloté par un solveur A* adapté à sa cinématique et visualisable en direct par Gizmos en Scene View."
            ],
            en: [
              "Multi-tier arenas combine ground melee fighters and archers with flying bats, each driven by a dedicated A* solver matched to its movement model and visualized live via Scene View Gizmos."
            ]
          },
          bullets: {
            fr: [
              "Au sol, chaque lien de saut résout analytiquement sa parabole dès l'éditeur à partir de la hauteur d'apogée, de la durée de vol et de la vitesse horizontale requise, vérifie l'absence d'obstacle Tilemap sur 20 segments et évite les demi-tours parasites par test de produit scalaire.",
              "Dans les airs, la grille de navigation cyan est extraite automatiquement des cellules libres de la Tilemap avec accès en temps constant O(1) par dictionnaire, filtrage des coupes diagonales autour des rebords et exécution de A* sur un thread secondaire via Task.Run."
            ],
            en: [
              "On the ground, each jump link solves its exact launch parabola at edit time from apex height, flight duration, and horizontal velocity, checks clearance across 20 Tilemap segments, and prevents backtracking using a dot-product check.",
              "In the air, the cyan navigation grid is extracted automatically from empty Tilemap cells into an O(1) dictionary with diagonal corner-cutting prevention, running A* off the main thread via Task.Run."
            ]
          },
          media: [
            {
              src: "assets/images/roll-king-scene-view.mp4",
              caption: {
                fr: "Scene View en cours de partie : grille aérienne cyan générée autour de la Tilemap pour le pathfinding asynchrone de la chauve-souris et paraboles de saut analytiques entre nœuds pour l'archer au sol.",
                en: "Scene View during gameplay: cyan aerial grid generated around Tilemap obstacles for the bat's asynchronous A* pursuit and analytical jump parabolas between nodes for the ground archer."
              }
            }
          ]
        },
        {
          title: {
            fr: "4. Difficulté procédurale gaussienne, rig 2D modulaire & outils Editor",
            en: "4. Gaussian difficulty scaling, modular 2D rig & Editor tools"
          },
          paragraphs: {
            fr: [
              "En mode infini, la difficulté progresse continûment avec le score : réduction des rayons, accélération angulaire, effacement graduel des points d'aide à la visée et introduction de roues spéciales : roues sur rails, moulins à pales et roues magiques entraînant la rotation complète de la caméra tout en maintenant la gravité monde sur les sauts."
            ],
            en: [
              "In endless mode, difficulty scales continuously with the score: smaller wheel radii, faster rotation and rail speeds, gradual removal of aiming dots, and specialized obstacles: rail-mounted wheels, multi-blade windmills, and magic wheels that rotate the entire camera while preserving world-space jump gravity."
            ]
          },
          bullets: {
            fr: [
              "Les tirages s'appuient sur une loi normale générée par transformation de Box-Muller : sélection des arènes par courbe en cloche centrée sur le score courant, génération des vagues par budget de difficulté défini dans des ScriptableObjects et règles de transition interdisant les enchaînements injustes en sortie d'arène.",
              "Le personnage est assemblé en couches modulaires synchronisées depuis un unique indice de frame via SpriteLibrary et SpriteResolver, complétées par un pool de recyclage pour les flèches et une caméra secondaire de silhouette rendue en demi-résolution dans une RenderTexture.",
              "Des inspecteurs personnalisés dans Unity Editor automatisent l'instanciation des ennemis, le câblage de leurs ancres de patrouille et le référencement des SpriteRenderers."
            ],
            en: [
              "Procedural sampling relies on a Box-Muller normal distribution: arenas are weighted by a bell curve centered on the current score, enemy waves spend a difficulty budget defined in ScriptableObjects, and transition rules prevent unfair wheel sequences right after an arena.",
              "Characters are assembled from layered body slots synchronized by a single frame index through SpriteLibrary and SpriteResolver, paired with projectile pooling for arrows and a secondary half-resolution RenderTexture camera for occluded silhouettes.",
              "Custom Unity Editor inspectors automate enemy spawning, patrol waypoint wiring, and child SpriteRenderer collection."
            ]
          },
          media: [
            {
              src: "assets/images/roll-king-magic-wheel.mp4",
              caption: {
                fr: "Roue magique : rotation continue de la caméra solidaire de la roue et remise à l'endroit fluide au décollage.",
                en: "Magic wheel: continuous camera rotation locked to the wheel with a smooth return upright on takeoff."
              }
            },
            {
              src: "assets/images/roll-king-traveling-wheel.png",
              span: "half",
              caption: {
                fr: "Roue mobile sur rail : marche sur les roues sans dérive pendant la translation.",
                en: "Rail-mounted wheel: drift-free walking on the wheel during horizontal translation."
              }
            },
            {
              src: "assets/images/roll-king-mill.png",
              span: "half",
              caption: {
                fr: "Moulin procédural à pales : atterrissage possible uniquement sur les pales.",
                en: "Procedural multi-blade windmill: players can only land on the blades."
              }
            },
            {
              src: "assets/images/roll-king-sprite-library.png",
              caption: {
                fr: "Rig 2D modulaire & hiérarchie d'arène dans Unity Editor : couches SpriteLibrary / SpriteResolver synchronisées, caméra de silhouette et ancres d'apparition d'ennemis.",
                en: "Modular 2D rig & arena hierarchy in Unity Editor: synchronized SpriteLibrary / SpriteResolver layers, silhouette camera, and enemy spawn anchors."
              }
            }
          ]
        }
      ]
    }
  },
  {
    id: "compilateur-deca",
    featured: false,
    category: "software",
    period: {
      fr: "Janvier 2026",
      en: "January 2026"
    },
    context: {
      fr: "Projet Génie Logiciel - ENSIMAG",
      en: "Software Engineering Project - ENSIMAG"
    },
    title: {
      fr: "Compilateur pour le langage orienté objet Deca",
      en: "Compiler for the Deca Object-Oriented Language"
    },
    summary: {
      fr: "Compilateur développé en Java par une équipe de cinq étudiants en cinq sprints Agile : analyse lexicale et syntaxique sous ANTLR4, vérification statique des types, de la portée et de l'héritage, génération de code assembleur avec contrôles à l'exécution, 248 tests automatisés et profilage énergétique.",
      en: "Java compiler built by a five-student Agile team across five sprints: ANTLR4 lexing and parsing, static type, scope, and inheritance checking, assembly code generation with runtime safety guards, 248 automated test cases, and energy profiling."
    },
    tags: [
      "Java",
      "ANTLR4",
      "Compilation",
      "Static Analysis",
      "JaCoCo & Testing",
      "Agile"
    ],
    image: "assets/images/deca-compiler-ast.png",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      subtitle: {
        fr: "Chaîne de compilation complète vers assembleur en Java, validation automatisée multi-étapes, suivi de couverture JaCoCo et analyse d'efficience énergétique",
        en: "Multi-stage Java compiler targeting assembly, automated multi-pass validation, JaCoCo coverage tracking, and energy efficiency profiling"
      },
      heroMedia: {
        src: "assets/images/deca-compiler-ast.png",
        caption: {
          fr: "Schéma simplifié de la chaîne de compilation : construction de l'arbre syntaxique abstrait à partir du source, vérification statique des types puis traduction en code assembleur.",
          en: "Simplified view of the compiler pipeline: building the abstract syntax tree from source code, static type checking, and lowering to assembly code."
        }
      },
      metrics: [
        {
          value: {
            fr: "Java → ASM",
            en: "Java to ASM"
          },
          label: {
            fr: "Chaîne complète : analyse lexicale, syntaxique, typage objet et génération assembleur",
            en: "Full pipeline covering lexing, parsing, object type checking, and assembly generation"
          }
        },
        {
          value: {
            fr: "248 tests",
            en: "248 Tests"
          },
          label: {
            fr: "Programmes valides et cas d'erreur automatisés sur chaque passe",
            en: "Valid programs and error cases automated across every compiler stage"
          }
        },
        {
          value: {
            fr: "84-96 %",
            en: "84-96%"
          },
          label: {
            fr: "Couverture JaCoCo mesurée sur les composants principaux du compilateur",
            en: "JaCoCo code coverage across the core compiler components"
          }
        },
        {
          value: {
            fr: "Profilage",
            en: "Profiling"
          },
          label: {
            fr: "Mesure des cycles d'exécution, accès mémoire et temps de compilation",
            en: "Measurement of execution cycles, memory access ratio, and compile time"
          }
        }
      ],
      sections: [
        {
          title: {
            fr: "1. Chaîne de compilation & vérification statique",
            en: "1. Multi-stage pipeline & static verification"
          },
          paragraphs: {
            fr: [
              "Réalisé en deuxième année à l'ENSIMAG au sein d'une équipe de cinq étudiants, ce projet couvre l'ensemble d'une chaîne de compilation en Java pour le langage orienté objet Deca.",
              "J'ai travaillé sur la vérification contextuelle, la suite de tests automatisés et la génération de code assembleur."
            ],
            en: [
              "Built during our second year at ENSIMAG by a five-student team, this Java project implements a multi-stage compiler for the Deca object-oriented language.",
              "I worked on contextual verification, the automated test suite, and assembly code generation."
            ]
          },
          bullets: {
            fr: [
              "Analyse lexicale et syntaxique sous ANTLR4 construisant un arbre syntaxique abstrait, avec une option de décompilation permettant de reconstruire le source pour valider la grammaire.",
              "Vérification contextuelle couvrant la résolution des portées, la compatibilité des types, les règles de visibilité, les classes, les champs et l'héritage.",
              "Génération de code assembleur pour expressions, structures de contrôle et objets, avec gestion contrainte du nombre de registres, vérifications d'erreurs à l'exécution et option de compilation parallèle."
            ],
            en: [
              "ANTLR4 lexical and syntax analysis producing an abstract syntax tree, paired with a decompilation mode to verify parsing accuracy.",
              "Contextual verification covering scope resolution, type compatibility, visibility rules, classes, fields, and inheritance.",
              "Assembly code generation for expressions, control flow, and objects under configurable register limits, with runtime error guards and parallel multi-file compilation."
            ]
          }
        },
        {
          title: {
            fr: "2. Validation automatisée, couverture & travail en équipe",
            en: "2. Automated validation, coverage & team workflow"
          },
          paragraphs: {
            fr: [
              "Le projet s'est déroulé sur cinq sprints courts avec branches fonctionnelles sous Git et suivi des tâches partagé. Pour éviter les angles morts, les tests d'une fonctionnalité étaient rédigés par un autre membre que son auteur.",
              "Les 248 cas de test automatisés valident chaque étape indépendamment, des erreurs lexicales et syntaxiques jusqu'à l'exécution des programmes compilés et la détection des erreurs à l'exécution."
            ],
            en: [
              "Development ran across five short sprints using Git feature branches and a shared task board. To catch edge cases early, tests for each feature were written by a teammate other than its author.",
              "The 248 automated test cases validate every pass independently, from lexical and syntax errors through compiled program output and runtime error detection."
            ]
          },
          bullets: {
            fr: [
              "Couverture suivie sous Maven avec JaCoCo au-dessus de l'objectif de 80 % sur le cœur du compilateur : 84 % sur l'analyse lexicale et syntaxique, 90 % sur la vérification contextuelle et 96 % sur la génération de code.",
              "Contrôles complémentaires de qualité par analyse statique intégrée au build Maven et scripts de non-régression exécutables par passe."
            ],
            en: [
              "Coverage tracked under Maven with JaCoCo above our 80% target on the core pipeline: 84% on lexing and parsing, 90% on contextual verification, and 96% on code generation.",
              "Additional quality checks through static analysis integrated into the Maven build and per-stage regression scripts."
            ]
          }
        },
        {
          title: {
            fr: "3. Profilage énergétique & travaux d'extension",
            en: "3. Energy profiling & multi-file extension"
          },
          paragraphs: {
            fr: [
              "En parallèle du développement fonctionnel, nous avons mené une démarche d'analyse énergétique portant à la fois sur le code assembleur produit et sur le processus de compilation et de validation.",
              "Le projet a également donné lieu à des travaux exploratoires autour d'une extension de compilation séparée et d'édition de liens destinée aux projets multi-fichiers."
            ],
            en: [
              "Alongside core compiler development, we conducted an energy analysis examining both the generated assembly code and the compilation and testing workflow.",
              "The team also carried out exploratory work on a separate-compilation and linking extension for multi-file projects."
            ]
          },
          bullets: {
            fr: [
              "Script de profilage automatisé relevant le temps de compilation, le nombre d'instructions générées, les cycles d'exécution et la part d'accès mémoire afin d'orienter les choix de génération de code.",
              "Exécution ciblée des scripts de test par étape et arrêt dès la première passe en erreur pour limiter les compilations superflues pendant le développement."
            ],
            en: [
              "Automated profiling script measuring compile time, generated instruction count, execution cycles, and memory access ratio to guide code generation trade-offs.",
              "Targeted per-stage test runs and early failure stops to avoid unnecessary recompilations during development."
            ]
          }
        }
      ]
    }
  },
  {
    id: "bibliotheque-gui-c",
    featured: false,
    category: "software",
    period: {
      fr: "Mai 2025",
      en: "May 2025"
    },
    context: {
      fr: "Projet Programmation Bas Niveau - ENSIMAG",
      en: "Low-Level Systems Project - ENSIMAG"
    },
    title: {
      fr: "Bibliothèque d'interface graphique 2D en C",
      en: "2D Graphical User Interface Library in C"
    },
    summary: {
      fr: "Bibliothèque d'interface graphique 2D écrite en C en équipe : tracé direct sur tampon de pixels avec polylignes, arcs, remplissage de polygones concaves et transparence alpha, arbre de composants comprenant cadres, boutons en relief et fenêtres toplevel, et placement relatif par ancres.",
      en: "Team-built 2D GUI library in C with direct pixel-buffer rendering for polylines, circular arcs, concave polygons, and alpha compositing, a widget hierarchy of frames, beveled buttons, and resizable toplevel windows, and an anchor-based relative layout engine."
    },
    tags: [
      "C",
      "2D Software Rasterizer",
      "Scanline & Clipping",
      "Widget Hierarchy",
      "Layout Engine",
      "Memory Management"
    ],
    image: "assets/images/gui-c-toplevel-workspace.mp4",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      subtitle: {
        fr: "Rastérisation logicielle sur tampon de pixels, hiérarchie de widgets en C, placement relatif et découpage récursif",
        en: "Pixel-buffer software rasterization, widget hierarchy in C, relative layout, and recursive viewport clipping"
      },
      heroMedia: {
        src: "assets/images/gui-c-toplevel-workspace.mp4",
        silent: true,
        caption: {
          fr: "Espace de travail rendu par la bibliothèque C : redimensionnement d'une fenêtre toplevel avec découpage temps réel des panneaux fixes, adaptation des boutons ancrés, déplacement de fenêtre et changement de relief au clic.",
          en: "Desktop workspace rendered by the C library: toplevel window resizing with live clipping of fixed panels, proportional reflow of anchored buttons, window dragging, and 3D button relief toggling."
        }
      },
      metrics: [
        {
          value: {
            fr: "Rendu logiciel",
            en: "Software Render"
          },
          label: {
            fr: "Tracé direct en mémoire 32 bits : segments, arcs, polygones concaves et alpha",
            en: "Direct 32-bit pixel-buffer drawing for lines, arcs, concave polygons, and alpha"
          }
        },
        {
          value: {
            fr: "Arbre de widgets",
            en: "Widget Tree"
          },
          label: {
            fr: "Architecture orientée objet en C : cadres, boutons en relief et fenêtres toplevel",
            en: "Object-oriented design in C with frames, beveled buttons, and toplevel windows"
          }
        },
        {
          value: {
            fr: "Placement relatif",
            en: "Relative Layout"
          },
          label: {
            fr: "Gestionnaire de géométrie combinant pixels fixes, ratios et 9 ancres",
            en: "Geometry manager combining fixed pixel offsets, relative ratios, and 9 anchors"
          }
        },
        {
          value: {
            fr: "C bas niveau",
            en: "Low-Level C"
          },
          label: {
            fr: "Découpage récursif des conteneurs et gestion manuelle de la mémoire",
            en: "Recursive container viewport clipping and manual heap memory management"
          }
        }
      ],
      sections: [
        {
          title: {
            fr: "1. Rastérisation logicielle 2D & découpage rectangulaire",
            en: "1. 2D software rasterization & viewport clipping"
          },
          paragraphs: {
            fr: [
              "Développée en équipe en fin de première année à l'ENSIMAG, cette bibliothèque construit une pile graphique 2D au-dessus d'un tampon linéaire de pixels en mémoire, sans moteur de dessin externe.",
              "Chaque primitive écrit directement dans le tampon et respecte un rectangle de découpage pour rester confinée aux zones visibles de l'écran ou des conteneurs parents."
            ],
            en: [
              "Built as a first-year team project at ENSIMAG, this library implements a 2D graphics stack on top of a linear pixel buffer in memory without an external drawing engine.",
              "Every primitive writes directly to the buffer and respects a rectangular clipping region so drawing stays inside visible screen areas and parent containers."
            ]
          },
          bullets: {
            fr: [
              "Tracé en arithmétique entière de segments et polylignes dans toutes les directions, y compris les cas horizontaux, verticaux et diagonaux, complété par des arcs de cercle et des contours arrondis.",
              "Remplissage par balayage horizontal pour les polygones concaves, copie de surfaces avec mélange alpha et rendu anticrénelé de polices TrueType."
            ],
            en: [
              "Integer-arithmetic line and polyline rasterization in every direction, including horizontal, vertical, and diagonal slopes, alongside parametric circular arcs and rounded contours.",
              "Horizontal scanline filling for arbitrary concave polygons, alpha-blended surface compositing, and anti-aliased TrueType text blitting."
            ]
          },
          media: [
            {
              src: "assets/images/gui-c-polygon-scanline.mp4",
              silent: true,
              caption: {
                fr: "Remplissage progressif par balayage horizontal sur un polygone concave, un octogone translucide avec mélange alpha et une forme arrondie paramétrique.",
                en: "Progressive horizontal scanline fill across a concave polygon, a translucent alpha-blended octagon, and a parametric rounded shape."
              }
            },
            {
              src: "assets/images/gui-c-primitives-clipping.png",
              caption: {
                fr: "Primitives 2D bas niveau : éventail de polylignes sur les 8 octants, arcs paramétriques et confinement du remplissage à une zone de découpage rectangulaire.",
                en: "Low-level 2D primitives: 8-octant polyline starburst, parametric circular arcs, and polygon fills confined to a rectangular clipping region."
              }
            }
          ]
        },
        {
          title: {
            fr: "2. Hiérarchie de widgets & styles de relief",
            en: "2. Widget hierarchy & 3D relief styling"
          },
          paragraphs: {
            fr: [
              "Au-dessus du moteur de dessin, l'interface s'organise en arbre de composants selon une approche orientée objet en C. Chaque classe de widget partage le même cycle de vie : allocation, configuration, rendu récursif et libération mémoire.",
              "Trois classes composent l'interface : des cadres conteneurs, des boutons et des fenêtres flottantes toplevel."
            ],
            en: [
              "Above the rasterizer, interfaces are structured as a component tree using an object-oriented design in C. Every widget class shares the same lifecycle: allocation, configuration, recursive drawing, and memory cleanup.",
              "Three widget classes compose desktop views: container frames, buttons, and floating toplevel windows."
            ]
          },
          bullets: {
            fr: [
              "Personnalisation de l'apparence : relief relevé, enfoncé ou plat, épaisseur des bordures, rayon d'arrondi, couleurs et étiquettes textuelles.",
              "Fenêtres toplevel avec barre de titre, bouton de fermeture et poignée de redimensionnement, pouvant contenir des panneaux et des sous-fenêtres imbriqués."
            ],
            en: [
              "Configurable appearance across widgets: raised, sunken, or flat 3D relief, border width, corner radius, colors, and text labels.",
              "Toplevel windows have a title bar, a close button, and a resize grip, and can host nested panels and child windows."
            ]
          },
          media: [
            {
              src: "assets/images/gui-c-buttons-reliefs.png",
              caption: {
                fr: "Composants rendus par la bibliothèque : reliefs relevé, enfoncé et plat, rayons d'arrondi variés, bordures biseautées, puits imbriqués et sous-fenêtre toplevel.",
                en: "Components rendered by the library: raised, sunken, and flat reliefs, varying corner radii, beveled borders, nested wells, and a child toplevel window."
              }
            }
          ]
        },
        {
          title: {
            fr: "3. Placement relatif, découpage récursif & gestion mémoire",
            en: "3. Relative layout, recursive clipping & memory management"
          },
          paragraphs: {
            fr: [
              "Un gestionnaire de géométrie calcule l'emplacement écran de chaque composant à partir de décalages absolus en pixels et de proportions relatives à la zone utile de son parent."
            ],
            en: [
              "A geometry manager computes each widget's screen bounds from absolute pixel offsets and relative percentages of its parent's content area."
            ]
          },
          bullets: {
            fr: [
              "Neuf points d'ancrage cardinaux épinglent ou étirent automatiquement les contrôles enfants quand une fenêtre toplevel est déplacée ou redimensionnée.",
              "Les rectangles de découpage sont intersectés récursivement du parent vers les enfants afin qu'aucun composant ne déborde de son conteneur.",
              "Chaque classe gère ses allocations et sa libération mémoire en C, avec un développement mené en équipe sous Git par branches fonctionnelles."
            ],
            en: [
              "Nine cardinal anchor points keep child controls pinned or stretch them proportionally when a parent toplevel window moves or resizes.",
              "Clipping rectangles intersect recursively from parent to children so inner widgets never bleed past their container bounds.",
              "Each widget class handles its own heap allocation and cleanup in C, developed in a team using feature branches under Git."
            ]
          }
        }
      ]
    }
  },
  {
    id: "terrain-procedural-3d",
    featured: false,
    category: "3d-vision",
    period: {
      fr: "2023 - 2024",
      en: "2023 - 2024"
    },
    context: {
      fr: "TIPE - CPGE MP2I / MPI",
      en: "Undergraduate Research (TIPE) - CPGE"
    },
    title: {
      fr: "Génération procédurale de terrain 3D, érosion & métriques de jouabilité",
      en: "3D Procedural Terrain Generation, Erosion & Playability Metrics"
    },
    summary: {
      fr: "Suite de génération et d'analyse de terrains 3D potentiellement infinis sous Unity : cartes de hauteurs par bruit de Perlin fractal avec découpage dynamique en chunks et niveaux de détail (LOD), simulation d'érosion thermique et calcul algorithmique d'un score de jouabilité combinant analyse des pentes et détection des zones marchables par parcours en largeur (BFS).",
      en: "Procedural 3D terrain generation and analysis suite in Unity: fractal Perlin heightmaps with dynamic chunk streaming and Levels of Detail (LOD), thermal erosion simulation, and an algorithmic playability score combining slope analysis with Breadth-First Search (BFS) walkable-area detection."
    },
    tags: [
      "Unity 3D",
      "C#",
      "Perlin Noise & LOD",
      "Thermal Erosion",
      "BFS Graph Metrics",
      "Editor Scripting"
    ],
    image: "assets/images/tipe-terrain-generation.mp4",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      subtitle: {
        fr: "Bruit fractal multi-octaves, streaming par chunks à LOD dynamiques, érosion thermique et évaluation algorithmique du Level Design sous Unity",
        en: "Multi-octave fractal noise, dynamic LOD chunk streaming, thermal erosion, and algorithmic Level Design evaluation in Unity"
      },
      heroMedia: {
        src: "assets/images/tipe-terrain-generation.mp4",
        silent: true,
        caption: {
          fr: "Pipeline procédural sous Unity : bruit de Perlin mono-octave puis fractal multi-octaves, assignation des biomes par altitude, élévation du maillage 3D, masque insulaire circulaire et lissage par érosion thermique.",
          en: "Procedural pipeline in Unity: single-octave to multi-octave fractal Perlin noise, elevation-based biome coloring, 3D mesh extrusion, circular island falloff mask, and cliff smoothing via thermal erosion."
        }
      },
      metrics: [
        {
          value: {
            fr: "Monde infini",
            en: "Infinite World"
          },
          label: {
            fr: "Bruit de Perlin multi-octaves et chunks dynamiques à niveaux de détail",
            en: "Multi-octave Perlin noise with dynamic chunk streaming and adaptive LOD"
          }
        },
        {
          value: {
            fr: "Érosion thermique",
            en: "Thermal Erosion"
          },
          label: {
            fr: "Lissage itératif des falaises selon un angle critique de talus",
            en: "Iterative cliff smoothing governed by a critical talus angle"
          }
        },
        {
          value: {
            fr: "Jouabilité",
            en: "Playability"
          },
          label: {
            fr: "Score combinant analyse des pentes et détection des zones marchables connexes",
            en: "Score combining slope analysis with connected walkable-area detection"
          }
        },
        {
          value: {
            fr: "Outils d'analyse",
            en: "Analysis Tools"
          },
          label: {
            fr: "Courbes 2D, nappes 3D de sensibilité et répartition de végétation dans Unity",
            en: "2D sensitivity curves, 3D response surfaces, and vegetation placement in Unity"
          }
        }
      ],
      sections: [
        {
          title: {
            fr: "1. Bruit de Perlin fractal, maillage procédural & monde infini",
            en: "1. Fractal Perlin noise, procedural mesh & infinite chunking"
          },
          paragraphs: {
            fr: [
              "Développé en binôme avec Alexandre Sely dans le cadre du TIPE en CPGE MP2I/MPI, ce projet réunit sous Unity un générateur de reliefs 3D paramétrique et un système d'exploration libre à la première personne via un contrôleur physique dédié.",
              "Les cartes de hauteurs superposent plusieurs octaves de bruit de Perlin dont la persistance règle la décroissance d'amplitude et la lacunarité l'augmentation de fréquence, avec un masque d'atténuation circulaire optionnel permettant d'isoler le relief sous forme d'île."
            ],
            en: [
              "Built in pair with Alexandre Sely as an undergraduate research project during CPGE MP2I/MPI, this Unity suite combines a parametric 3D terrain generator with first-person exploration through a custom physics controller.",
              "Heightmaps stack multiple octaves of Perlin noise where persistence controls amplitude decay and lacunarity controls frequency growth, with an optional circular falloff mask to shape isolated islands."
            ]
          },
          bullets: {
            fr: [
              "Construction procédurale du maillage 3D convertissant la carte de hauteurs 2D en tableaux de sommets et de triangles indexés, avec remappage du relief par courbe d'altitude et coloration par biomes.",
              "Découpage dynamique d'un monde potentiellement infini en chunks instanciés autour du joueur avec niveaux de détail (LOD) adaptatifs pour préserver la fluidité d'affichage."
            ],
            en: [
              "Procedural 3D mesh construction converting the 2D heightmap into vertex arrays and indexed triangles, remapping elevation along a height curve and applying biome colors.",
              "Dynamic streaming of a potentially infinite world divided into chunks around the player with adaptive Levels of Detail (LOD) to maintain smooth frame rates."
            ]
          }
        },
        {
          title: {
            fr: "2. Simulation d'érosion thermique",
            en: "2. Thermal erosion simulation"
          },
          paragraphs: {
            fr: [
              "Un bruit fractal pur produit souvent des crêtes trop abruptes ou artificielles. Pour rapprocher la topographie d'un relief géologique naturel, nous avons implémenté un modèle itératif d'érosion thermique simulant l'éboulement gravitationnel de la roche."
            ],
            en: [
              "Raw fractal noise tends to produce overly sharp, synthetic ridges. To obtain more plausible geological landforms, we implemented an iterative thermal erosion model simulating gravitational rock slumping."
            ]
          },
          bullets: {
            fr: [
              "À chaque itération, les écarts de hauteur locaux dépassant l'angle critique d'équilibre du talus entraînent le transfert d'une fraction de matière vers les sommets voisins plus bas.",
              "La mise à jour automatique dans l'Inspector permet d'observer en direct l'adoucissement des falaises et l'accumulation des sédiments lors du réglage des paramètres."
            ],
            en: [
              "At each iteration, local height differences exceeding the critical talus angle transfer a configurable fraction of material down to lower neighboring vertices.",
              "Live auto-updating in the Unity Inspector makes cliff smoothing and talus accumulation immediately visible while tuning noise and erosion sliders."
            ]
          }
        },
        {
          title: {
            fr: "3. Score de jouabilité & outils d'analyse dans Unity Editor",
            en: "3. Playability score & Unity Editor analysis tools"
          },
          paragraphs: {
            fr: [
              "Afin d'objectiver la qualité d'un terrain généré pour le Level Design, un module d'évaluation combine des critères de réalisme topographique et d'accessibilité réelle pour un joueur."
            ],
            en: [
              "To quantify how suitable a generated map is for actual gameplay and Level Design, an evaluation module combines topographical realism metrics with player navigability checks."
            ]
          },
          bullets: {
            fr: [
              "Calcul de la carte des pentes et de cartes métriques intermédiaires, couplé à un parcours en largeur (BFS) sur graphe détectant les composantes connexes marchables afin d'éviter qu'un joueur n'apparaisse bloqué dans une cuvette isolée.",
              "Tracé directement dans le moteur de courbes de sensibilité 2D et de nappes 3D mesurant l'évolution du score de jouabilité selon la persistance et la lacunarité.",
              "Développement d'une fenêtre Editor dédiée évaluant l'aptitude locale du relief selon la pente et l'altitude pour répartir la végétation, complétée par l'intégration d'un convertisseur open-source de maillage vers Terrain Unity par lancer de rayons."
            ],
            en: [
              "Computes slope maps and intermediate sub-metric maps alongside a Breadth-First Search (BFS) graph traversal that detects connected walkable regions so players never spawn trapped inside isolated craters.",
              "Plots 2D sensitivity curves and 3D response surfaces directly in the engine to measure how the playability score varies across persistence and lacunarity.",
              "Includes a custom Editor window evaluating local terrain fitness from slope and altitude for procedural vegetation placement, paired with an open-source raycast converter from custom meshes to native Unity Terrain objects."
            ]
          }
        }
      ]
    }
  }

  /* =========================================================================
     EXEMPLE À COPIER-COLLER POUR AJOUTER UN NOUVEAU PROJET :
     =========================================================================
  ,{
    id: "mon-nouveau-projet",
    featured: false,
    category: "data-ai", // "3d-vision" | "software" | "data-ai"
    period: {
      fr: "Mars 2027",
      en: "March 2027"
    },
    context: {
      fr: "Projet / Stage",
      en: "Project / Internship"
    },
    title: {
      fr: "Titre du projet en français",
      en: "Project title in English"
    },
    summary: {
      fr: "Description concise du projet, des choix techniques et des résultats.",
      en: "Concise description of the project, technical choices, and outcomes."
    },
    tags: ["Python", "SQL", "AI Agents"],
    image: "", // Optionnel : ".png", ".gif" ou ".mp4" dans "assets/images/"
    githubUrl: "https://github.com/V4ssiliN/mon-depot",
    demoUrl: ""
  }
  */
];
