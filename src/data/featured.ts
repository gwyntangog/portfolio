export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
  wip?: string;
  note?: string;
}

export interface PersonalProject {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
  wip?: string;
}

export interface TeachingSession {
  title: string;
  course: string;
  semester: string;
  description: string;
  materials?: string;
  image?: string;
  caption?: string;
}

export interface ResearchOutput {
  title: string;
  lab?: string;
  type: 'Poster' | 'Award' | 'Brief' | 'Paper';
  description: string;
  link?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: "Evaluating LLMs as Human Simulators",
    description: "My MEng thesis with Prof. Chara Podimata. I built Python pipelines that compare LLM survey responses with human ANES and OpinionQA distributions on fidelity, consistency, and demographic sensitivity, and ran GPU experiments with Llama and HumanLM personas.",
    tech: ["Python", "LLMs", "Pandas", "GPU", "Coding agents"],
    github: "https://github.com/gwyntangog/thesis_experiments",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/thesis_fidelity.png`,
    wip: "true",
  },
  {
    title: "Momijiyama and Hōsa Library Pipeline",
    description: "For Prof. Wiebke Denecke's comparative study of the Momijiyama and Hōsa libraries, I scraped 1,115 Hōsa catalogue records, translated 1,283 archival Japanese provenance records with the Claude API, and visualized edition origin, provenance language, and transfer routes.",
    tech: ["Python", "Claude API", "Pandas", "Matplotlib", "Web scraping"],
    github: "https://github.com/gwyntangog/shogunal_library",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/momijiyama_editions.png`,
  },
  {
    title: "Material Substitution Interview Chatbot",
    description: "A chatbot grounded in interviews with companies across the critical minerals value chain. Ask about copper substitution, how firms respond to prices, and what specific companies said. Responses draw on interviews conducted in 2025–2026.",
    tech: ["Astro", "JavaScript", "LLMs", "HTML", "CSS"],
    github: "https://github.com/gwyntangog/msl_interview_chat",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/msl_interview_bot.png`,
    live: "https://gwyntangog.github.io/msl_interview_chat/",
  },
  {
    title: "RAICA Scratch AI Analysis Toolkit",
    description: "For MIT RAISE, I built a Python toolkit that parsed 141 student Scratch AI projects from 17 cohorts (2021–2025). Each project is represented as a forest of block trees, then summarized for computational-thinking concepts and AI-output use.",
    tech: ["Python", "Pandas", "Scratch", "Data analysis"],
    note: "No images due to confidentiality.",
  },
  {
    title: "Material Substitution Data Dashboard",
    description: "A dashboard that shows how the demand for products predominantly made of copper change with material prices. Makes use of synthetic interview data to create utility functions.",
    tech: ["Python", "Pandas", "Matplotlib", "Javascript","HTML","CSS"],
    github: "https://github.com/gwyntangog/msl_analysis",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/msl_dashboard.png`,
    live: "https://gwyntangog.github.io/msl_analysis/",
  },
  {
    title: "Light Touch Support Program Analytics Dashboard",
    description: "For my internship, I performed data analysis on recent reporting data from the Engine Room's Light Touch Support program. Wrote automation scripts for repetitive data analysis tasks. Made and deployed an interactive data analysis dashboard.",
    tech: ["Python", "Dash", "JavaScript"],
    github: "https://github.com/gwyntangog/LITS_data_analytics",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/lits_dashboard.png`,
    live: "https://lits-analyst.onrender.com/"
  },
];

export const personalProjects: PersonalProject[] = [
  {
    title: "Gwyn's PokeBlog",
    description: "A personal blog for Pokémon league nights, tournaments, and card shows. Posts include match records, event notes, and photos from around Boston.",
    tech: ["Astro", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/gwyntangog/pokeblog",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/pokeblog.png`,
    live: "https://gwyntangog.github.io/pokeblog/",
  },
  {
    title: "Trade Tracker",
    description: "A private ledger for Pokémon card trades, purchases, and sales. It tracks cash in and out, keeps a trade binder, and stores history separately from the cards themselves.",
    tech: ["TypeScript", "Node.js", "SQLite", "HTML", "CSS"],
    github: "https://github.com/gwyntangog/tradetracker",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/tradetracker.png`,
    live: "https://tradetracker.up.railway.app/",
    wip: "true",
  },
  {
    title: "Pokemon Cards Expected Value Calculator",
    description: "A dashboard that shows you the expected value you get from opening packs, how many packs you need to open to pull a card of a specific rarity, and how many packs you expect to open when chasing a card. I made this to discourage myself from the gambling side of pokemon.",
    tech: ["Javascript", "HTML", "CSS", "API", "Fullstack","Frontend","Backend"],
    github: "https://github.com/gwyntangog/ev_calc",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/pokemon_ev_calc.png`,
    live: "https://pokemon-ev-calculator.onrender.com/",
    wip: "true",
  },
  {
    title: "Journal Cooking",
    description: "Developed a recipe-sharing website in a team as part of the MIT Web Lab class. The process covered brain storming, mock-ups, and programming.",
    tech: ["JavaScript", "CSS", "React"],
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/journal_cooking.png`,
    github: "https://github.com/weblab-class/Gyuu03-littlenotebook-airconbear",
  },
];

export const teaching: TeachingSession[] = [
  {
    title: "Exam Review Session",
    course: "6.1200 Math for Computer Science",
    semester: "Fall 2025",
    description: "Led a class-wide review session covering proof techniques. I started this tradition during my first semester as a teaching assistant.",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/612Teaching.jpeg`,
    materials: "https://www.youtube.com/watch?v=djMiglg9qqw",
    caption: "Watch the video here!",
  },
];

export const research: ResearchOutput[] = [
  {
    title: "Assessment of Gamification Data to inform Concrete Delivery Professional Shortage",
    type: "Poster",
    description: "I analyzed data from several concrete companies using gamification to measure its impacts on driver productivity, retention, and recruitment using Python. I made a research poster and presented it to industry stakeholders.",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/gamification.png`,
    link: "https://drive.google.com/file/d/1RqNX0FYlklpnejkK-74roY5JqA5cg5Tj/view?usp=drive_link",
  },
  {
    title: "Site-Specific Carbon Uptake Estimation of Crushed Concrete at End-of-Life",
    type: "Poster",
    description: "I performed data cleaning and modeling to analyze the amount of carbon uptake in a specific cement stockpile yard. I made a research poster and presented results to industry stakeholders.",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/carbonuptake.png`,
    link: "https://drive.google.com/file/d/1OfOODrRrusjJKFxdST8uftOiSRQCJJMI/view?usp=drive_link",
  },
  {
    title: "Outstanding UROP Student Award",
    type: "Award",
    description: "The Outstanding UROP Student Awards recognize students for exceptional contributions as undergraduate researchers. Recipients are selected based on nominations submitted by UROP supervisors and mentors.",
    image: `${import.meta.env.BASE_URL}/assets/thumbnails/urop_award.png`,
    link: "https://urop.mit.edu/mentors/outstanding-student/student-recipients/",
  },
];
