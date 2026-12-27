/**
 * ============================================================
 *  PORTFOLIO CONFIG — Edit everything here, nowhere else.
 * ============================================================
 */

const CONFIG = {

  /* ── Personal ─────────────────────────────────────────── */
  name:       "Sourasish Ghosh",
  role:       "Applied ML, AI & Python Backend Engineer",
  tagline:    "M.Sc. in Atmospheric Sciences · BS in Data Science (IIT Madras) · Building end-to-end ML pipelines, low-VRAM LLM systems, and production FastAPI backends.",
  avatar:     "assests/CV_photo.jpg",
  email:      "sourasishghosh02@gmail.com",
  location:   "Kolkata, India",
  resumeUrl:  "assests/Sourasish_Ghosh_cv.pdf",

  /* ── Availability Badge ───────────────────────────────── */
  availability: {
    show: true,
    text: "Open to Immediate Joining · ML / AI / Data / Python Backend",
  },

  /* ── Social Links ─────────────────────────────────────── */
  social: {
    github:   "https://github.com/23f3004075",
    linkedin: "https://www.linkedin.com/in/sourasish-ghosh-b8ba36281",
    twitter:  "",
    website:  "",
  },

  /* ── Hero Highlights / Metrics Strip ──────────────────── */
  highlights: [
    { value: "93.85%",   label: "Fraud Recall",     sub: "0.9376 PR AUC · 1.3M rows" },
    { value: "~2.0 GB",  label: "QLoRA VRAM",       sub: "gemma-2-2b-it on RTX 3050" },
    { value: "88.64%",   label: "Thesis Accuracy",  sub: "24-yr ECMWF IFS weather data" },
    { value: "200+",     label: "Countries",        sub: "Excelerate global hiring EDA" },
  ],

  /* ── About ────────────────────────────────────────────── */
  about: `I'm an Applied ML Engineer and Data Scientist with a background in Physics, Atmospheric Science, and Data Science. I build end-to-end systems — from streaming data pipelines and guarded LLM agents to quantized model fine-tuning and production FastAPI services.

  My work spans real-time drone telemetry anomaly detection with Kafka and Redis, multimodal RAG with OpenCLIP and Qdrant, fraud detection at scale, and hybrid scientific ML modeling. I lean toward explicit, debuggable Python architectures engineered for real hardware and latency constraints.

  I've completed internships at Spaceborn (ML & Systems Engineering) and Excelerate (Data Analytics) and am available immediately for full-time fresher roles in Applied ML, AI Engineering, Data Science, or Python Backend Engineering.`,

  /* ── Skills (Grouped by Architecture Layer) ───────────── */
  skills: [
    {
      category: "AI / ML & LLM Systems",
      items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Unsloth", "QLoRA / rsLoRA", "OpenCLIP", "LangGraph", "spaCy / ONNX", "SHAP"],
    },
    {
      category: "Data, Streaming & Vectors",
      items: ["Apache Kafka", "Redis", "Avro", "DuckDB", "PostgreSQL", "Qdrant", "ChromaDB", "SQLGlot", "PySpark", "Pandas"],
    },
    {
      category: "Backend & Full-Stack",
      items: ["FastAPI", "Flask", "SQLAlchemy", "Pydantic v2", "Celery", "Vue.js", "REST APIs", "RBAC", "Streamlit"],
    },
    {
      category: "Infra, Cloud & Edge",
      items: ["Docker", "Linux / WSL2", "GCP", "Azure (AZ-900)", "Render", "ROS 2", "MAVROS", "Git / GitHub"],
    },
    {
      category: "Languages",
      items: ["Python", "SQL", "Java", "Bash", "Fortran", "LaTeX"],
    },
    {
      category: "Analytics & Scientific",
      items: ["Power BI", "Excel", "Librosa", "TensorBoard", "QGIS", "Hypothesis Testing"],
    },
  ],

  /* ── Experience ───────────────────────────────────────── */
  experience: [
    {
      company:  "Spaceborn",
      role:     "Machine Learning & Systems Engineer Intern",
      period:   "Feb 2026 – Apr 2026",
      location: "Remote",
      description: "Worked on real-time telemetry streaming, unsupervised anomaly detection, and autonomous UAV perception pipelines.",
      highlights: [
        "Built an unsupervised Isolation Forest anomaly detection pipeline for live autonomous drone flight telemetry.",
        "Engineered a low-latency bi-directional Apache Kafka, Redis, and Avro telemetry bridge connected to a FastAPI ingestion gateway.",
        "Contributed to ROS 2 obstacle avoidance (APF local planner, UKF tracking, YOLO perception) and fused TF-Luna LIDAR & HC-SR04 sonar via ESP32.",
      ],
      tech: ["Isolation Forest", "Apache Kafka", "Redis", "Avro", "FastAPI", "ROS 2", "YOLO", "MAVROS"],
    },
    {
      company:  "Excelerate",
      role:     "Data Analyst Intern",
      period:   "Dec 2025 – Jan 2026",
      location: "Remote",
      description: "Led a team-based exploratory data analysis and BI visualization initiative on global candidate hiring data.",
      highlights: [
        "Analyzed hiring and conversion workflows spanning 200+ countries to surface yield gaps, geographic dominance, and funnel bottlenecks.",
        "Built ETL scripts, executive KPI frameworks, and interactive Power BI dashboards with operational recommendations.",
      ],
      tech: ["Python", "Excel", "Power BI", "ETL", "KPI Design"],
    },
  ],

  /* ── Projects (Click any tile for full architecture) ──── */
  /* Add exact repo / deployment URLs into `github` and `live` when ready. */
  projects: [
    {
      name:     "Real-Time Financial Fraud Detection Platform",
      category: "ML & Data",
      metric:   "93.85% Recall · 0.9376 PR AUC",
      featured: true,
      summary:  "Low-latency fraud scoring API using XGBoost, Redis 30-day TTL velocity caching, PostgreSQL logging, and SHAP explainability across 1.3M rows.",
      problem:  "Severe class imbalance and stateless scoring miss burst/velocity fraud patterns in real-time payment streams. The goal was high recall under strict API latency while keeping every alert explainable.",
      architecture: [
        "Transaction API (FastAPI)",
        "Velocity Features (Redis 30-day TTL)",
        "XGBoost Scorer",
        "SHAP Explanation",
        "Audit Log (PostgreSQL)",
      ],
      highlights: [
        "Trained and evaluated on a 1.3-million-row transaction dataset, reaching 93.85% recall and 0.9376 PR AUC.",
        "Used Redis with 30-day TTL velocity windows so rolling behavioral features compute fast without heavy SQL scans on the hot path.",
        "Surfaced per-prediction SHAP attributions for analyst review and persisted scoring records in PostgreSQL.",
      ],
      tech:   ["FastAPI", "XGBoost", "Redis", "PostgreSQL", "SHAP", "Python"],
      github: "https://github.com/23f3004075/Real-time-Fraud-Detection-System",
      live:   "",
    },
    {
      name:     "E-Commerce Multimodal RAG System",
      category: "AI / LLM & RAG",
      metric:   "Text + Image Vector RAG",
      featured: true,
      summary:  "Unified semantic product search across text queries and images using OpenCLIP embeddings, Qdrant vector search, SlowAPI rate limiting, and Gemini generation.",
      problem:  "Keyword search fails when shoppers describe products visually or upload reference photos. A shared embedding space bridges both modalities cleanly in a single retrieval service.",
      architecture: [
        "Text / Image Query",
        "OpenCLIP Encoder",
        "Qdrant Vector Search",
        "Gemini Answer Generation",
        "Rate-Limited FastAPI (SlowAPI)",
      ],
      highlights: [
        "Indexed catalog text and imagery into Qdrant using OpenCLIP multimodal embeddings for cross-modal retrieval.",
        "Wrapped retrieval and Gemini synthesis behind FastAPI endpoints protected by SlowAPI rate limiting.",
        "Designed modular indexing and query routes for straightforward catalog updates and debugging.",
      ],
      tech:   ["OpenCLIP", "Qdrant", "FastAPI", "SlowAPI", "Gemini API", "Python"],
      github: "https://github.com/23f3004075/E-Commerce-Multimodal-RAG-System",
      live:   "",
    },
    {
      name:     "Multi-Agent Analyst (NL-to-SQL)",
      category: "AI / LLM & RAG",
      metric:   "AST-Guarded DuckDB",
      featured: true,
      summary:  "Natural-language-to-SQL analytical pipeline with LangGraph orchestration, SQLGlot AST guardrails, DuckDB execution, and Pydantic v2 validation.",
      problem:  "Letting an LLM write raw SQL directly against databases risks destructive queries, schema hallucinations, and brittle response formats.",
      architecture: [
        "User Question",
        "Intent Router (LangGraph)",
        "SQL Generation",
        "SQLGlot AST Guardrail",
        "DuckDB + Pydantic v2 Output",
      ],
      highlights: [
        "Implemented strict SQLGlot AST parsing guardrails to block unsafe statements before executing read-only queries on DuckDB.",
        "Enforced structured outputs with Pydantic v2 schemas and Pandas post-processing.",
        "Incorporated semantic feedback retrieval to refine analytical query accuracy and deployed on Render.",
      ],
      tech:   ["LangGraph", "DuckDB", "SQLGlot", "Pandas", "Pydantic v2", "Render"],
      github: "https://github.com/23f3004075/Multi-Agent-Analyst",
      live:   "",
    },
    {
      name:     "End-to-End QLoRA & rsLoRA Fine-Tuning Pipeline",
      category: "AI / LLM & RAG",
      metric:   "~2.0 GB Active VRAM",
      featured: true,
      summary:  "Benchmarked 4-bit NF4 QLoRA and rank-16 rsLoRA fine-tuning of gemma-2-2b-it via Unsloth engineered to fit comfortably on a 4 GB VRAM laptop GPU.",
      problem:  "Standard LLM fine-tuning overflows consumer 4 GB VRAM GPUs. Needed a reproducible setup balancing low active memory with stable gradient updates.",
      architecture: [
        "Dataset Prep",
        "4-bit NF4 Quantization",
        "rsLoRA Adapter (r=16)",
        "Unsloth Trainer",
        "TensorBoard Benchmarks",
      ],
      highlights: [
        "Cut active VRAM usage to ~2.0 GB for gemma-2-2b-it on an RTX 3050 (4 GB VRAM) laptop GPU using 4-bit NF4 quantization.",
        "Applied rank-16 rsLoRA scaling (4x gradient update scaling vs standard LoRA factor) and tracked training trade-offs in TensorBoard.",
      ],
      tech:   ["Unsloth", "PyTorch", "QLoRA", "rsLoRA", "TensorBoard", "GGUF"],
      github: "https://github.com/23f3004075/End-to-End-QLoRA-and-RSLoRA-LLM-Fine-Tuning-Pipeline-on-Unsloth",
      live:   "",
    },
    {
      name:     "Thesis : Fuzzy–Random Forest: Severe Weather Prediction",
      category: "ML & Data",
      metric:   "93.22% Accuracy",
      featured: false,
      summary:  "M.Sc. dissertation combining Fuzzy Logic and Random Forest across 24 years of Kolkata-region ECMWF IFS meteorological data.",
      problem:  "Extreme meteorological events sit on fuzzy physical boundaries and are heavily underrepresented in multi-decade atmospheric reanalysis records.",
      architecture: [
        "24-yr ECMWF IFS Data",
        "Fuzzy Membership Encoding",
        "Random Forest Classifier",
        "Severe Event Evaluation",
      ],
      highlights: [
        "Achieved 93.22% overall classification accuracy across 24 years of Kolkata-region ECMWF IFS data.",
        "Reached 100% precision and recall on Heat Wave and Cold Wave regimes in test evaluation.",
      ],
      tech:   ["Python", "Scikit-learn", "Random Forest", "Fuzzy Logic", "Time Series"],
      github: "https://github.com/23f3004075/M.Sc-Dissertation-",
      live:   "",
    },
    {
      name:     "Finance Tracking System REST API",
      category: "Backend & Full-Stack",
      metric:   "RBAC · PostgreSQL",
      featured: false,
      summary:  "Structured FastAPI and SQLAlchemy backend implementing strict layered architecture, PostgreSQL schemas, Pydantic validation, and Role-Based Access Control.",
      problem:  "Financial APIs need predictable access boundaries and maintainable layering between HTTP routes, domain rules, and database mutations.",
      architecture: [
        "FastAPI Routers",
        "RBAC Dependency Layer",
        "Pydantic Schemas",
        "CRUD Services",
        "PostgreSQL (SQLAlchemy)",
      ],
      highlights: [
        "Enforced strict separation across Routers, CRUD, Models, and Schemas for clean testability.",
        "Implemented Role-Based Access Control supporting Admin, Analyst, and Viewer permission tiers.",
      ],
      tech:   ["FastAPI", "SQLAlchemy", "PostgreSQL", "Pydantic", "RBAC"],
      github: "https://github.com/23f3004075/Python-based_Finance_Backend_System",
      live:   "",
    },
    {
      name:     "Coughometer – DNN Cough Classifier",
      category: "ML & Data",
      metric:   "Docker · Live API",
      featured: false,
      summary:  "Containerized audio classification web app combining Librosa feature extraction, a DNN classifier, FastAPI backend, and HTML/JS frontend deployed on Render.",
      problem:  "Acoustic screening models need reproducible audio preprocessing and simple container packaging to run reliably behind a web interface.",
      architecture: [
        "Audio Upload (HTML/JS)",
        "Librosa Spectrogram Features",
        "DNN Inference (FastAPI)",
        "Docker Container (Render)",
      ],
      highlights: [
        "Trained on public Coswara and COUGHVID acoustic datasets using Librosa feature pipelines.",
        "Containerized the full inference stack with Docker and deployed on Render for browser testing.",
      ],
      tech:   ["TensorFlow / DNN", "Librosa", "FastAPI", "Docker", "Render"],
      github: "https://github.com/23f3004075/Cough-Monitor-using-D-NN",
      live:   "",
    },
    {
      name:     "Examination Management Portal (MAD-2)",
      category: "Backend & Full-Stack",
      metric:   "Flask + Vue.js SPA",
      featured: false,
      summary:  "Full-stack IIT Madras MAD-2 capstone app featuring a Flask/SQLAlchemy REST backend and reactive Vue.js frontend with instant client-side live search.",
      problem:  "Managing courses, assessments, and student records required snappy filtering and clean state sync between frontend views and relational models.",
      architecture: [
        "Vue.js Frontend",
        "REST API (Flask)",
        "SQLAlchemy ORM",
        "Client-Side Live Search",
      ],
      highlights: [
        "Completed end-to-end architecture and viva evaluation in December 2026.",
        "Built responsive client-side live search over backend-managed course and examination records.",
      ],
      tech:   ["Flask", "SQLAlchemy", "Vue.js", "JavaScript", "SQL"],
      github: "",
      live:   "",
    },
    {
      name:     "BDM: Inventory Optimization for Ektu Baithak Café",
      category: "ML & Data",
      metric:   "R² ≈ 0.96",
      featured: false,
      summary:  "IIT Madras capstone analyzing 12 months of café sales, ABC SKU profitability, break-even metrics, and daily inventory wastage.",
      problem:  "Small hospitality businesses lose margin through over-stocking perishable SKUs and lacking visibility into profit-driving menu items.",
      architecture: [
        "12-mo Sales & Wastage Logs",
        "ABC SKU Classification",
        "Break-Even & Cost Model",
        "Regression Forecasting",
      ],
      highlights: [
        "Modeled demand and revenue drivers via regression achieving R² ≈ 0.96.",
        "Delivered actionable SKU rationalization, reorder thresholds, and wastage-reduction insights.",
      ],
      tech:   ["Python", "Regression", "Forecasting", "ABC Analysis", "Excel"],
      github: "",
      live:   "",
    },
    {
      name:     "Trekking Management Application (MAD-1)",
      category: "Backend & Full-Stack",
      metric:   "Full-Stack CRUD",
      featured: false,
      summary:  "Server-rendered web application built with Flask, SQLAlchemy, Jinja2, Bootstrap, and SQLite for managing trekking itineraries and bookings.",
      problem:  "Needed a lightweight, maintainable relational CRUD portal for coordinating routes, batches, and participant records.",
      architecture: [
        "Jinja2 + Bootstrap UI",
        "Flask Blueprints",
        "SQLAlchemy ORM",
        "SQLite Storage",
      ],
      highlights: [
        "Implemented clean relational schemas and full CRUD management flows for IIT Madras MAD-1.",
      ],
      tech:   ["Flask", "SQLAlchemy", "Jinja2", "Bootstrap", "SQLite"],
      github: "",
      live:   "",
    },
  ],

  /* ── Indie Builds & Technical Writing ─────────────────── */
  builds: [
    {
      badge: "Product Build · KotaraLabs",
      name:  "Zeroleach — PII Scrubbing & DPDPA Compliance Platform",
      description: "Containerized B2B platform designed to detect and redact Personally Identifiable Information for India's DPDPA workflows using spaCy, custom Indic NER ONNX models, FastAPI, Celery, Redis, and Streamlit.",
      tech: ["spaCy", "Indic NER ONNX", "FastAPI", "Celery", "Redis", "Streamlit", "Docker"],
      link: "",
      linkLabel: "",
    },
    {
      badge: "Self-Published · Amazon KDP",
      name:  "Technical Guides & Independent Publishing",
      description: "Authored and published practical guides on AI workflows for professionals alongside fiction titles, released in e-book and paperback editions on Amazon KDP and Google Play Books.",
      tech: ["AI Workflows", "Technical Writing", "Amazon KDP", "Google Play Books"],
      link: "",
      linkLabel: "",
    },
  ],

  /* ── Certifications & Memberships ─────────────────────── */
  certifications: [
    { name: "Microsoft Azure Fundamentals (AZ-900 Series)", issuer: "Microsoft",               year: "Cloud" },
    { name: "Introduction to Cloud using GCP",             issuer: "IIT Madras (Workshop)",   year: "May 2025" },
    { name: "Machine Learning using Python",               issuer: "Simplilearn",             year: "ML" },
    { name: "Introduction to Cloud Computing",             issuer: "Simplilearn",             year: "Cloud" },
    { name: "e-Student Member (Env. & Young Statisticians)", issuer: "Royal Statistical Society", year: "2025" },
  ],

  /* ── Education ────────────────────────────────────────── */
  education: [
    {
      institution: "University of Calcutta",
      degree:      "M.Sc. in Atmospheric Sciences · CGPA: 8.155",
      period:      "2023 – 2025",
    },
    {
      institution: "Indian Institute of Technology Madras",
      degree:      "BS in Data Science and Applications (Distance · Diploma Completed) · CGPA: 7.73",
      period:      "2023 – 2026",
    },
    {
      institution: "Chandernagore College, University of Burdwan",
      degree:      "B.Sc. Physics (Honours) · CGPA: 7.72",
      period:      "2020 – 2023",
    },
  ],

};
