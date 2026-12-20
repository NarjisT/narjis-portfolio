import mirrorAiImg from '../assets/images/mirror-ai.svg'
import teacherPortalImg from '../assets/images/teacher-portal.svg'
import farmaAiImg from '../assets/images/farma-ai.jpg'
import sunflowerImg from '../assets/images/sunflower-disease.jpg'
import artisanConnectImg from '../assets/images/artisanconnect.jpg'
import motivexImg from '../assets/images/motivex.jpg'
import petcareImg from '../assets/images/petcare.jpg'
import geoClusteringImg from '../assets/images/geo-clustering.jpg'
import disasterShieldImg from '../assets/images/disastershield.jpg'

export const projectCategoryOrder = [
  'AI & Machine Learning',
  'Full-Stack Development',
  'Geospatial Intelligence & Social Impact',
]

/**
 * Only verified repository links and implemented features from project inspection are included.
 * Mirror AI's GitHub URL can be added to `github` once the repository is published.
 */
export const projects = [
  // ---- AI & MACHINE LEARNING ----
  {
    id: 'mirror-ai',
    index: '01',
    name: 'MIRROR AI',
    category: 'Computer Vision · Artificial Intelligence',
    categoryGroup: 'AI & Machine Learning',
    featured: true,
    impactNote: 'Featured CV Project',
    description:
      'Mirror AI is a camera-based AI visual assistant designed to understand everyday surroundings through computer vision. It explores real-time object recognition, visual understanding and interactive AI-powered feedback.',
    highlights: [
      'Real-time YOLO object detection & bounding boxes',
      'Detects everyday objects (cups, books, laptops, cats)',
      'ByteTrack persistent tracking IDs & motion trails',
      'EasyOCR printed text extraction from camera feed',
      'Optional VLM scene understanding & visual Q&A',
      'Composite recording, snapshots & SQLite history',
    ],
    stack: [
      'Python',
      'OpenCV',
      'Ultralytics YOLO',
      'ByteTrack',
      'EasyOCR',
      'FastAPI',
      'React',
      'SQLite',
      'Optional VLM',
    ],
    github: null,
    repoPendingLabel: 'Repository Link Coming Soon',
    image: mirrorAiImg,
    imageAlt:
      'Warm minimalist illustration of the Mirror AI camera interface detecting a cup, book, laptop, and cat with corner-bracket bounding boxes and a visual assistant dashboard.',
  },
  {
    id: 'teacher-portal-ai-grading',
    index: '02',
    name: 'Teacher Portal for AI Grading System',
    category: 'Artificial Intelligence · EdTech · Web Development',
    categoryGroup: 'AI & Machine Learning',
    impactNote: 'Local AI · EdTech',
    description:
      'An AI-oriented educational platform designed around teacher workflows and automated grading. The project explores how artificial intelligence can support assessment processes and make academic evaluation more efficient.',
    highlights: [
      'Rubric-based short-answer grading via local Ollama (qwen3:4b)',
      'Assessment & criterion rubric creation workflow',
      'Teacher approval, override & preserved AI score audit trail',
      'Hindi (Devanagari) & mixed Hindi-English answer grading',
      'Bulk CSV grading with results export',
      'Searchable submission history',
    ],
    stack: [
      'React',
      'Vite',
      'TypeScript',
      'Node.js',
      'Express',
      'Ollama (qwen3:4b)',
      'Prisma',
      'SQLite',
    ],
    github: 'https://github.com/NarjisT/Teacher-portal-for-AI-Grading-System',
    image: teacherPortalImg,
    imageAlt:
      'Warm minimalist illustration of layered ivory rubric assessment cards, sage checkmarks, terracotta highlight bookmark, and a wooden stylus representing Teacher Portal for AI Grading System.',
  },
  {
    id: 'farma-ai',
    index: '03',
    name: 'FARMA AI',
    category: 'AI & Smart Agriculture',
    categoryGroup: 'AI & Machine Learning',
    description:
      'An AI-powered smart farming application designed to help farmers make informed decisions through crop disease detection, fertilizer recommendations, weather alerts, market-price predictions and direct farmer-to-consumer connections.',
    highlights: [
      'Crop disease detection',
      'Fertilizer recommendations',
      'Weather alerts & price predictions',
      'Farmer-to-consumer connections',
    ],
    stack: ['AI/ML', 'Computer Vision', 'Smart Agriculture'],
    github: 'https://github.com/NarjisT/FARMA',
    image: farmaAiImg,
    imageAlt:
      'Minimalist aerial editorial illustration of sage terraced crop fields, botanical silhouettes, and terracotta sun circle representing FARMA AI.',
  },
  {
    id: 'sunflower-disease-classification',
    index: '04',
    name: 'Sunflower Disease Classification',
    category: 'Deep Learning',
    categoryGroup: 'AI & Machine Learning',
    impactNote: '~74% Accuracy',
    description:
      'Developed an image-classification prototype to identify sunflower diseases using deep learning.',
    highlights: [
      'Approximately 400 images',
      'InceptionV3 architecture',
      'Approximately 74% accuracy',
      'Image-classification prototype',
    ],
    stack: ['Python', 'Deep Learning', 'InceptionV3'],
    github: null,
    image: sunflowerImg,
    imageAlt:
      'Warm botanical editorial plate illustration of a sunflower bloom and sage leaves framed by delicate viewfinder brackets.',
  },

  // ---- FULL-STACK DEVELOPMENT ----
  {
    id: 'artisanconnect',
    index: '05',
    name: 'ArtisanConnect',
    category: 'Full-Stack Development',
    categoryGroup: 'Full-Stack Development',
    description:
      'A digital marketplace designed to connect local artisans with buyers, helping artisans showcase their products and reach a wider audience.',
    highlights: [
      'Buyer & artisan interfaces',
      'Artisan dashboards',
      'Product & order management',
      'User authentication & JWT',
      'REST API integration',
      'MongoDB database',
    ],
    stack: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'JWT',
    ],
    github: 'https://github.com/NarjisT/ArtisanConnect',
    image: artisanConnectImg,
    imageAlt:
      'Warm minimalist editorial illustration of ceramic pottery vessels, folded linen, and market arch silhouettes representing ArtisanConnect.',
  },
  {
    id: 'motivex',
    index: '06',
    name: 'MotiveX',
    category: 'Full-Stack Development',
    categoryGroup: 'Full-Stack Development',
    description:
      'A motivational platform that delivers an inspirational quote to registered users every Monday through automated email functionality.',
    highlights: [
      'Weekly automated email delivery',
      'User registration',
      'REST API endpoint',
      'Monday quote scheduling',
    ],
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'Django',
      'Django REST Framework',
    ],
    github: null,
    image: motivexImg,
    imageAlt:
      'Minimalist still-life illustration of an open cream paper envelope with an ivory card, terracotta wax seal dot, and olive sprig.',
  },
  {
    id: 'petcare',
    index: '07',
    name: 'PetCare',
    category: 'Full-Stack Development',
    categoryGroup: 'Full-Stack Development',
    description:
      'A web application designed to support stray-animal adoption and lost-pet reporting, with image uploads for easier identification.',
    highlights: [
      'Stray-animal adoption listings',
      'Lost-pet reporting',
      'Image uploads for identification',
      'MongoDB-backed storage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    github: 'https://github.com/NarjisT/pet-care-website',
    image: petcareImg,
    imageAlt:
      'Warm minimalist illustration of an arched house silhouette, sage botanical branch, and gentle pet silhouettes under a terracotta sun dot.',
  },

  // ---- GEOSPATIAL INTELLIGENCE & SOCIAL IMPACT ----
  {
    id: 'auto-rickshaw-geo-clustering',
    index: '08',
    name: 'Auto-Rickshaw Geo-Clustering',
    category: 'Machine Learning & Geospatial Intelligence',
    categoryGroup: 'Geospatial Intelligence & Social Impact',
    description:
      'Explored geographic patterns in Uber trip-location data using machine learning clustering techniques.',
    highlights: [
      'Uber April 2014 dataset',
      'K-Means clustering',
      'DBSCAN clustering',
      'Haversine distance & Streamlit',
    ],
    stack: ['Python', 'K-Means', 'DBSCAN', 'Haversine Distance', 'Streamlit'],
    github: null,
    image: geoClusteringImg,
    imageAlt:
      'Minimalist poster illustration of a city street grid with soft sage, beige, and terracotta clustering ellipses filled with precision dots.',
  },
  {
    id: 'disastershield-ai',
    index: '09',
    name: 'DisasterShield AI / SETU',
    category: 'AI & Disaster Intelligence',
    categoryGroup: 'Geospatial Intelligence & Social Impact',
    impactNote: 'Social Impact',
    description:
      'An AI-powered multi-hazard disaster management platform designed to support disaster risk assessment, geographical intelligence, emergency preparedness and intelligent resource coordination.',
    highlights: [
      'Disaster risk assessment',
      'Geographical intelligence',
      'Emergency preparedness',
      'Intelligent resource coordination',
    ],
    stack: ['AI/ML', 'Geospatial Intelligence', 'Multi-Hazard Coordination'],
    github: 'https://github.com/NarjisT/AI-powered-disaster-intelligence-',
    image: disasterShieldImg,
    imageAlt:
      'Architectural cartography illustration with sage topographic contours, dashed network lines, and terracotta focal nodes representing DisasterShield AI / SETU.',
  },
]
