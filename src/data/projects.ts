export interface PipelineStage {
  step: string;
  label: string;
  detail: string;
}

export interface ProjectDetail {
  slug: 'finshield' | 'manuscriptlens' | 'coldforge';
  index: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  stackLabel: string;
  accent: 'primary' | 'secondary';
  githubUrl?: string;
  problem: string;
  approach: string[];
  stages: PipelineStage[];
  stack: string[];
  codeSnippet: {
    filename: string;
    runtime: string;
    code: string;
  };
  evaluationFocus: string[];
}

export const FLAGSHIP_PROJECTS: ProjectDetail[] = [
  {
    slug: 'manuscriptlens',
    index: '01',
    category: 'AI / OCR / NLP / RAG',
    title: 'ManuscriptLens AI',
    shortTitle: 'ManuscriptLens AI',
    tagline: 'Historical Devanagari manuscript digitization and semantic question answering.',
    summary:
      'Historical Devanagari manuscript digitization and semantic search platform combining OpenCV preprocessing, EasyOCR text extraction, FAISS vector indexing, and RAG-based question answering.',
    stackLabel: 'OpenCV · FAISS · LLMs',
    accent: 'primary',
    problem:
      'Historical Devanagari manuscripts are preserved mostly as scanned imagery, making full-text lookup, topic exploration, and grounded question answering slow and fragile.',
    approach: [
      'Preprocessed scanned manuscript imagery with OpenCV to prepare document regions for text extraction.',
      'Extracted Devanagari text content using EasyOCR.',
      'Indexed extracted text passages inside a FAISS vector store for fast semantic similarity retrieval.',
      'Connected retrieval with Retrieval-Augmented Generation (RAG) so LLM answers stay grounded in manuscript passages, paired with OCR evaluation using CER/WER.',
    ],
    stages: [
      { step: '01', label: 'Preprocess', detail: 'Image preparation and cleanup via OpenCV.' },
      { step: '02', label: 'EasyOCR', detail: 'Devanagari character and line extraction.' },
      { step: '03', label: 'FAISS Index', detail: 'Semantic vector storage and similarity lookup.' },
      { step: '04', label: 'RAG QA', detail: 'Context-grounded question answering with LLMs.' },
    ],
    stack: ['Python', 'OpenCV', 'EasyOCR', 'FAISS', 'RAG', 'LLMs', 'LangChain', 'Semantic Search'],
    codeSnippet: {
      filename: 'manuscriptlens_nli.py',
      runtime: 'PYTORCH · RAG',
      code: `import faiss, torch
from transformers import AutoTokenizer

def verify_claim(q_vec, index, nli, k=4):
    scores, ids = index.search(q_vec, k)
    ctx = [docs[i] for i in ids[0] if i != -1]
    with torch.no_grad():
        logits = nli(ctx, q_vec).logits
    return {
        "entailment": round(logits.softmax(-1)[2], 3),
        "top_score": round(float(scores[0][0]), 3),
    }`,
    },
    evaluationFocus: [
      'OCR readability evaluation using CER/WER across historical Devanagari scans',
      'Semantic retrieval relevance via FAISS similarity search',
      'Grounded RAG answers anchored to indexed source passages',
      'Verification alignment with cross-encoder / NLI signals',
    ],
  },
  {
    slug: 'finshield',
    index: '02',
    category: 'Machine Learning / FinTech',
    title: 'FinShield — Fraud Detection System',
    shortTitle: 'FinShield',
    tagline: 'End-to-end fraud detection pipeline built for skewed financial transaction data.',
    summary:
      'An end-to-end machine learning pipeline designed to identify fraudulent financial transactions using feature engineering, SMOTE class balancing, and threshold fine-tuning to reduce false positives.',
    stackLabel: 'Scikit-learn · SMOTE',
    accent: 'secondary',
    githubUrl: 'https://github.com/SakshiKumari271/fraud-detection-system',
    problem:
      'Real-world financial transaction datasets are heavily imbalanced — legitimate transactions vastly outnumber fraudulent ones. Naive accuracy metrics hide missed fraud events, while aggressive classifiers flood review teams with false positives.',
    approach: [
      'Performed exploratory data analysis with Pandas, NumPy, Matplotlib, and Seaborn to expose class skew, outliers, and feature distributions.',
      'Applied data cleaning, data scaling, transformation, and domain-relevant feature engineering from raw transaction attributes.',
      'Balanced the minority fraud class using SMOTE via Imbalanced-learn inside a disciplined training workflow.',
      'Fine-tuned classification decision thresholds using Precision, Recall, F1-score, and ROC-AUC instead of defaulting to accuracy or 0.5 cutoffs.',
    ],
    stages: [
      { step: '01', label: 'EDA', detail: 'Class skew, outliers, and distribution diagnostics.' },
      { step: '02', label: 'Feature Eng.', detail: 'Scaling, encoding, and behavioral signal derivation.' },
      { step: '03', label: 'SMOTE', detail: 'Synthetic minority oversampling for class balance.' },
      { step: '04', label: 'ROC-AUC', detail: 'Threshold tuning on precision, recall, and F1-score.' },
    ],
    stack: [
      'Python',
      'Scikit-learn',
      'Imbalanced-learn',
      'SMOTE',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'ROC-AUC',
      'F1-score',
    ],
    codeSnippet: {
      filename: 'finshield_pipeline.py',
      runtime: 'PYTHON 3.12',
      code: `from imblearn.over_sampling import SMOTE
from sklearn.metrics import roc_auc_score

def evaluate_threshold(probs, y_true, t=0.42):
    preds = [1 if p >= t else 0 for p in probs]
    match preds:
        case [] : return {"status": "empty"}
        case _  : return {
            "roc_auc": roc_auc_score(y_true, probs),
            "flagged": sum(preds)
        }`,
    },
    evaluationFocus: [
      'Precision & Recall trade-off calibration',
      'F1-score tracking on imbalanced test splits',
      'ROC-AUC discrimination across decision thresholds',
      'False positive reduction for practical review load',
    ],
  },
  {
    slug: 'coldforge',
    index: '03',
    category: 'Team Project · Backend / Generative AI',
    title: 'ColdForge — Outreach Platform',
    shortTitle: 'ColdForge',
    tagline: 'Role: Backend Developer — AI-powered outreach backend with verification, permutation, and bulk CSV ingestion.',
    summary:
      'Team project (Role: Backend Developer): Flask REST APIs for SMTP email verification, email permutation, bulk CSV processing, and LangChain + OpenAI/Groq cold email generation.',
    stackLabel: 'Flask · LangChain · SMTP',
    accent: 'primary',
    problem:
      'Outbound outreach workflows frequently break down between dirty recipient CSV lists, unverified addresses, and generic templated messages that lack personalization.',
    approach: [
      'Exposed structured Flask REST API endpoints with input validation and predictable error handling.',
      'Built bulk CSV ingestion pipelines to normalize and process outreach target lists.',
      'Integrated SMTP email verification, email permutation, and seamless frontend integration with validation and error handling.',
      'Orchestrated personalized message drafting with LangChain connected to OpenAI and Groq inference APIs.',
    ],
    stages: [
      { step: '01', label: 'CSV Ingest', detail: 'Bulk parsing and input validation via REST APIs.' },
      { step: '02', label: 'SMTP Verify', detail: 'Pre-flight email address verification checks.' },
      { step: '03', label: 'LangChain', detail: 'Prompt orchestration across OpenAI and Groq.' },
      { step: '04', label: 'Flask API', detail: 'Structured response delivery and error handling.' },
    ],
    stack: ['Python', 'Flask', 'REST APIs', 'LangChain', 'OpenAI / Groq', 'SMTP', 'CSV Processing'],
    codeSnippet: {
      filename: 'coldforge_api.py',
      runtime: 'FLASK REST',
      code: `from flask import Blueprint, request, jsonify

outreach_bp = Blueprint("outreach", __name__)

@outreach_bp.post("/generate")
def generate_draft():
    payload = request.get_json(silent=True) or {}
    recipient = payload.get("email", "").strip()
    if not recipient:
        return jsonify({"error": "email is required"}), 400
    return jsonify({"recipient": recipient, "status": "queued"})`,
    },
    evaluationFocus: [
      'REST API input validation and clean HTTP status handling',
      'Reliable bulk CSV normalization before downstream steps',
      'Flexible provider switching across OpenAI and Groq via LangChain',
    ],
  },
];

export interface SupportingProject {
  title: string;
  domain: string;
  description: string;
  tech: string[];
}

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    title: 'FinTech Agentic RAG',
    domain: 'AI & Automation',
    description: 'Retrieval-Augmented Generation exploration grounded in indexed financial domain documents.',
    tech: ['RAG', 'Python', 'LLMs'],
  },
  {
    title: 'Mini ATS Screening System',
    domain: 'Programming & Logic',
    description: 'Data-structure-oriented screening utility focused on lookup speed and algorithmic clarity.',
    tech: ['Python', 'Data Structures'],
  },
  {
    title: 'CSV Cleaner CLI',
    domain: 'Data Analysis',
    description: 'Lightweight command-line utility for reading, sanitizing, and filtering malformed CSV records.',
    tech: ['Python', 'File Handling', 'List Comprehensions'],
  },
  {
    title: 'Expense Tracker CLI',
    domain: 'Programming & Logic',
    description: 'CLI utility using structural pattern matching (match-case), tuples, and sets for clean command routing.',
    tech: ['Python', 'Match-Case', 'Tuples & Sets'],
  },
];
