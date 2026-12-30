export interface SkillItem {
  name: string;
  cat: SkillCategory;
  desc: string;
  project: string;
}

export type SkillCategory =
  | 'All'
  | 'Programming & Logic'
  | 'Machine Learning'
  | 'Deep Learning & NLP'
  | 'Data Analysis'
  | 'AI & Automation'
  | 'Development Tools'
  | 'CS Fundamentals';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming & Logic',
  'Machine Learning',
  'Deep Learning & NLP',
  'Data Analysis',
  'AI & Automation',
  'Development Tools',
  'CS Fundamentals',
];

export const SKILL_DATA: SkillItem[] = [
  // Programming & Logic
  { name: 'Python', cat: 'Programming & Logic', desc: 'Primary language for backend systems, CLI utilities, data pipelines, and machine learning workflows.', project: 'FinShield, ManuscriptLens AI, ColdForge' },
  { name: 'C++', cat: 'Programming & Logic', desc: 'Strong foundation in compiled systems programming, memory awareness, and algorithmic problem solving.', project: 'Core CS & Algorithmic Practice' },
  { name: 'Object-Oriented Programming', cat: 'Programming & Logic', desc: 'Designing modular, maintainable class hierarchies and encapsulated abstractions (NPTEL IIT Roorkee).', project: 'Python & C++ Systems' },
  { name: 'Data Structures', cat: 'Programming & Logic', desc: 'Selecting optimal structures for lookup speed, memory footprint, and algorithmic clarity.', project: 'Mini ATS Screening System' },
  { name: 'File Handling', cat: 'Programming & Logic', desc: 'Reading, sanitizing, and streaming structured and unstructured files safely without external bloat.', project: 'CSV Cleaner CLI' },
  { name: 'List Comprehensions', cat: 'Programming & Logic', desc: 'Writing concise, readable Pythonic transformations for data filtering and mapping.', project: 'CSV Cleaner CLI & FinShield' },
  { name: 'Match-Case', cat: 'Programming & Logic', desc: 'Structural pattern matching in Python 3.10+ for clean command routing and state handling.', project: 'Expense Tracker CLI' },
  { name: 'Tuples and Sets', cat: 'Programming & Logic', desc: 'Immutable records and O(1) uniqueness checks for clean state and deduplication.', project: 'Expense Tracker CLI' },

  // Machine Learning
  { name: 'Scikit-learn', cat: 'Machine Learning', desc: 'Building supervised classification pipelines, scalers, and cross-validation workflows.', project: 'FinShield — Fraud Detection' },
  { name: 'Imbalanced-learn', cat: 'Machine Learning', desc: 'Handling skewed real-world datasets where minority class events are rare but critical.', project: 'FinShield — Fraud Detection' },
  { name: 'SMOTE', cat: 'Machine Learning', desc: 'Synthetic Minority Over-sampling Technique to balance fraudulent vs. legitimate transactions.', project: 'FinShield — Fraud Detection' },
  { name: 'Feature Engineering', cat: 'Machine Learning', desc: 'Deriving domain-meaningful signals from raw transaction timestamps and behavioral attributes.', project: 'FinShield — Fraud Detection' },
  { name: 'Anomaly Detection', cat: 'Machine Learning', desc: 'Identifying rare, out-of-distribution patterns in financial and operational telemetry.', project: 'FinShield — Fraud Detection' },
  { name: 'Model Evaluation', cat: 'Machine Learning', desc: 'Threshold fine-tuning and rigorous validation beyond naive accuracy metrics.', project: 'FinShield — Fraud Detection' },
  { name: 'Precision and Recall', cat: 'Machine Learning', desc: 'Balancing false positives against missed detections based on real business cost.', project: 'FinShield — Fraud Detection' },
  { name: 'F1-score', cat: 'Machine Learning', desc: 'Harmonic mean evaluation for imbalanced classification tasks.', project: 'FinShield — Fraud Detection' },
  { name: 'ROC-AUC', cat: 'Machine Learning', desc: 'Evaluating classifier discrimination across all decision thresholds.', project: 'FinShield — Fraud Detection' },
  { name: 'Cross-Validation', cat: 'Machine Learning', desc: 'Stratified split validation to measure model generalization reliably on skewed datasets.', project: 'FinShield — Fraud Detection' },
  { name: 'Threshold Tuning', cat: 'Machine Learning', desc: 'Calibrating decision cutoffs to align classifier alerts with real review capacity.', project: 'FinShield — Fraud Detection' },
  { name: 'Class Balancing', cat: 'Machine Learning', desc: 'Mitigating extreme majority-class bias through resampling and cost-aware metrics.', project: 'FinShield — Fraud Detection' },

  // Deep Learning & NLP
  { name: 'PyTorch', cat: 'Deep Learning & NLP', desc: 'Deep learning framework for tensor operations, neural architectures, and model inference.', project: 'ManuscriptLens AI & Sentiment Research' },
  { name: 'Hugging Face Transformers', cat: 'Deep Learning & NLP', desc: 'Working with pretrained transformer encoders for text classification and NLI verification.', project: 'ManuscriptLens AI & JETIR NLP Research' },
  { name: 'DeBERTa-v3', cat: 'Deep Learning & NLP', desc: 'Disentangled attention transformer architecture for nuanced language understanding.', project: 'ManuscriptLens AI & NLI Verification' },
  { name: 'Natural Language Inference', cat: 'Deep Learning & NLP', desc: 'Determining entailment, contradiction, and neutrality between premise-hypothesis pairs.', project: 'ManuscriptLens AI & NLP Research' },
  { name: 'ONNX', cat: 'Deep Learning & NLP', desc: 'Portable open model format for cross-runtime neural network deployment.', project: 'ManuscriptLens AI & Model Optimization' },
  { name: 'ONNX Runtime', cat: 'Deep Learning & NLP', desc: 'High-performance inference engine for accelerating transformer models in production.', project: 'ManuscriptLens AI & Model Optimization' },
  { name: 'Sentence Embeddings', cat: 'Deep Learning & NLP', desc: 'Dense semantic vector representations powering similarity lookup over extracted text.', project: 'ManuscriptLens AI' },
  { name: 'Semantic Search', cat: 'Deep Learning & NLP', desc: 'Meaning-based passage retrieval using vector similarity instead of brittle keyword matching.', project: 'ManuscriptLens AI & FinTech Agentic RAG' },
  { name: 'Prompt Engineering', cat: 'Deep Learning & NLP', desc: 'Designing grounded, structured prompts for factual synthesis and controlled LLM outputs.', project: 'ManuscriptLens AI & ColdForge' },

  // Data Analysis
  { name: 'Pandas', cat: 'Data Analysis', desc: 'Tabular data manipulation, grouping, joins, and exploratory cleaning.', project: 'FinShield & Data Pipelines' },
  { name: 'NumPy', cat: 'Data Analysis', desc: 'Vectorized numerical computation and array operations.', project: 'FinShield & ManuscriptLens AI' },
  { name: 'Matplotlib', cat: 'Data Analysis', desc: 'Constructing diagnostic plots, ROC curves, and distribution charts.', project: 'FinShield — Fraud Detection' },
  { name: 'Seaborn', cat: 'Data Analysis', desc: 'Statistical data visualization for correlation heatmaps and feature distributions.', project: 'FinShield — Fraud Detection' },
  { name: 'Data Cleaning', cat: 'Data Analysis', desc: 'Handling missing values, malformed records, and inconsistent schemas.', project: 'FinShield, ColdForge & CSV Cleaner CLI' },
  { name: 'Data Transformation', cat: 'Data Analysis', desc: 'Scaling, encoding, and normalizing raw inputs for downstream ML models.', project: 'FinShield — Fraud Detection' },
  { name: 'Exploratory Data Analysis', cat: 'Data Analysis', desc: 'Uncovering class skew, outliers, and feature relationships before modeling.', project: 'FinShield — Fraud Detection' },

  // AI & Automation
  { name: 'n8n', cat: 'AI & Automation', desc: 'Visual workflow automation connecting APIs, webhooks, and operational triggers.', project: 'Iverton AI Internship' },
  { name: 'LangChain', cat: 'AI & Automation', desc: 'Orchestrating LLM prompts, chains, and retrieval-augmented pipelines.', project: 'ManuscriptLens AI & ColdForge' },
  { name: 'AI APIs', cat: 'AI & Automation', desc: 'Integrating OpenAI and Groq inference endpoints with validation and error handling.', project: 'ColdForge' },
  { name: 'Workflow Automation', cat: 'AI & Automation', desc: 'Eliminating repetitive manual steps across outreach, QA, and data processing.', project: 'Iverton AI & ColdForge' },
  { name: 'RAG', cat: 'AI & Automation', desc: 'Retrieval-Augmented Generation grounding LLM answers in indexed documents.', project: 'ManuscriptLens AI & FinTech Agentic RAG' },
  { name: 'FAISS', cat: 'AI & Automation', desc: 'Fast vector similarity search for semantic document retrieval.', project: 'ManuscriptLens AI' },
  { name: 'OpenCV', cat: 'AI & Automation', desc: 'Image preprocessing pipelines for scanned document cleanup and OCR readiness.', project: 'ManuscriptLens AI' },
  { name: 'EasyOCR', cat: 'AI & Automation', desc: 'Multilingual optical character recognition extracting Devanagari text from manuscript scans.', project: 'ManuscriptLens AI' },
  { name: 'Document Intelligence', cat: 'AI & Automation', desc: 'End-to-end ingestion, OCR extraction, indexing, and grounded Q&A over archival documents.', project: 'ManuscriptLens AI' },
  { name: 'Vector Databases', cat: 'AI & Automation', desc: 'Storing and querying dense embeddings for low-latency semantic retrieval.', project: 'ManuscriptLens AI & FinTech Agentic RAG' },
  { name: 'Agentic Workflows', cat: 'AI & Automation', desc: 'Multi-step tool-assisted reasoning pipelines combining retrieval, verification, and generation.', project: 'FinTech Agentic RAG & Iverton AI' },

  // Development Tools
  { name: 'Flask', cat: 'Development Tools', desc: 'Lightweight Python web framework for building REST APIs and backend services.', project: 'ColdForge' },
  { name: 'Streamlit', cat: 'Development Tools', desc: 'Rapid interactive data and ML application interfaces in pure Python.', project: 'ML & AI Prototypes' },
  { name: 'Git', cat: 'Development Tools', desc: 'Version control with structured branching and clean commit history.', project: 'All Public Repositories' },
  { name: 'GitHub', cat: 'Development Tools', desc: 'Collaborative code hosting, branching/merging workflows, documentation, and open-source publishing.', project: 'github.com/SakshiKumari271' },
  { name: 'VS Code', cat: 'Development Tools', desc: 'Primary development environment for Python, TypeScript, and debugging.', project: 'Daily Engineering Workflow' },
  { name: 'Virtual Environments', cat: 'Development Tools', desc: 'Isolated Python dependency management via venv for reproducible builds.', project: 'All Python Projects' },
  { name: 'REST APIs', cat: 'Development Tools', desc: 'Designing structured HTTP endpoints with input validation and error handling.', project: 'ColdForge' },

  // CS Fundamentals
  { name: 'Operating Systems', cat: 'CS Fundamentals', desc: 'Understanding concurrency, scheduling, and system-level resource management (NPTEL IIT Kharagpur).', project: 'Core CS Foundation' },
  { name: 'Memory Management', cat: 'CS Fundamentals', desc: 'Virtual memory, paging, allocation, and efficiency trade-offs.', project: 'Core CS Foundation' },
  { name: 'Process Management', cat: 'CS Fundamentals', desc: 'Process states, threads, synchronization, and CPU scheduling.', project: 'Core CS Foundation' },
  { name: 'SDLC', cat: 'CS Fundamentals', desc: 'Structured software lifecycle from requirements through QA and functional testing.', project: 'Iverton AI & Team Projects' },
  { name: 'UI/UX Principles', cat: 'CS Fundamentals', desc: 'Visual hierarchy, accessible contrast, and intentional interaction design.', project: 'THE WEB Portfolio' },
];
