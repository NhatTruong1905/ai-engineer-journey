export type Stage = {
  id: string;
  number: string;
  title: string;
  description: string;
  order: number;
  estimatedWeeks: number;
  weeks: string;
  branch: string;
  project: string;
  deliverable: string;
  milestones: string[];
};
export type Topic = {
  id: string;
  stageId: string;
  branch: string;
  title: string;
  description: string;
  prerequisites: string[];
  resources: string[];
  acceptanceCriteria: string[];
  estimatedHours: number;
};

export const sources: Record<string, { title: string; url: string }> = {
  python: { title: 'Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
  git: { title: 'Pro Git', url: 'https://git-scm.com/book/en/v2' },
  linux: {
    title: 'Learning the shell',
    url: 'https://linuxcommand.org/lc3_learning_the_shell.php',
  },
  sql: {
    title: 'PostgreSQL tutorial',
    url: 'https://www.postgresql.org/docs/current/tutorial.html',
  },
  api: { title: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
  pytest: { title: 'pytest documentation', url: 'https://docs.pytest.org/en/stable/' },
  math: {
    title: 'Machine Learning Crash Course',
    url: 'https://developers.google.com/machine-learning/crash-course/',
  },
  numpy: { title: 'NumPy user guide', url: 'https://numpy.org/doc/stable/user/' },
  pandas: { title: 'Pandas user guide', url: 'https://pandas.pydata.org/docs/user_guide/' },
  ml: { title: 'scikit-learn user guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
  torch: { title: 'PyTorch tutorials', url: 'https://docs.pytorch.org/tutorials/' },
  hf: {
    title: 'Hugging Face LLM course',
    url: 'https://huggingface.co/learn/llm-course/chapter1/1',
  },
  openai: { title: 'OpenAI API documentation', url: 'https://developers.openai.com/api/docs' },
  graph: { title: 'LangChain & LangGraph documentation', url: 'https://docs.langchain.com/' },
  vector: { title: 'pgvector documentation', url: 'https://github.com/pgvector/pgvector' },
  docker: { title: 'Docker learning center', url: 'https://docs.docker.com/learn/' },
  mcp: {
    title: 'Model Context Protocol introduction',
    url: 'https://modelcontextprotocol.io/docs/getting-started/intro',
  },
  github: { title: 'GitHub getting started', url: 'https://docs.github.com/en/get-started' },
};

export const stages: Stage[] = [
  {
    id: 's1',
    number: '01',
    title: 'Python & Engineering',
    description: 'Build a solid software engineering foundation.',
    order: 1,
    estimatedWeeks: 4,
    weeks: '1–4',
    branch: 'Foundation',
    project: 'Learning Topics REST API',
    deliverable: 'Build and explain a REST API with CRUD, validation and tests.',
    milestones: [
      'Design topic data model',
      'Implement CRUD and validation',
      'Test and explain the API',
    ],
  },
  {
    id: 's2',
    number: '02',
    title: 'Machine Learning & Deep Learning',
    description: 'Understand data, models and honest evaluation.',
    order: 2,
    estimatedWeeks: 6,
    weeks: '5–10',
    branch: 'Foundation',
    project: 'Classification Experiment',
    deliverable: 'Train a classifier, compare a baseline and report held-out test metrics.',
    milestones: [
      'Prepare data and split sets',
      'Train baseline and classifier',
      'Report test metrics and limitations',
    ],
  },
  {
    id: 's3',
    number: '03',
    title: 'LLMs & APIs',
    description: 'Connect language models to reliable applications.',
    order: 3,
    estimatedWeeks: 4,
    weeks: '11–14',
    branch: 'Core AI',
    project: 'Structured AI Mentor',
    deliverable: 'Explain learning topics with structured output and explicit error handling.',
    milestones: [
      'Design structured output schema',
      'Implement server-side API and retries',
      'Evaluate outputs and cost',
    ],
  },
  {
    id: 's4a',
    number: '04A',
    title: 'RAG & Agents',
    description: 'Ground answers in documents and build controlled workflows.',
    order: 4,
    estimatedWeeks: 8,
    weeks: '15–22',
    branch: 'Software · priority',
    project: 'Grounded Learning Assistant',
    deliverable:
      'Answer from learning documents with citations; propose plans without changing learner progress.',
    milestones: [
      'Ingest and retrieve documents',
      'Evaluate cited answers',
      'Add approval-based agent workflows',
    ],
  },
  {
    id: 's4b',
    number: '04B',
    title: 'Model Engineering',
    description: 'Explore data preparation, adaptation and inference trade-offs.',
    order: 4,
    estimatedWeeks: 8,
    weeks: '15–22',
    branch: 'Data / Model',
    project: 'Small-model Fine-tuning Study',
    deliverable:
      'Compare a small-model baseline and fine-tuning with recorded quality, cost and resource use.',
    milestones: [
      'Prepare licensed dataset and baseline',
      'Run a small LoRA experiment',
      'Compare quality, cost and inference',
    ],
  },
  {
    id: 's5',
    number: '05',
    title: 'Production & Evaluations',
    description: 'Ship observable, secure and measurable AI systems.',
    order: 5,
    estimatedWeeks: 6,
    weeks: '23–28',
    branch: 'Production',
    project: 'Production AI Deployment',
    deliverable:
      'Deploy an AI application with monitoring, an evaluation suite and an operations guide.',
    milestones: [
      'Containerize and configure CI',
      'Add evaluation and observability',
      'Deploy and document recovery',
    ],
  },
  {
    id: 's6',
    number: '06',
    title: 'Portfolio & Get Hired',
    description: 'Turn practical work into verifiable engineering evidence.',
    order: 6,
    estimatedWeeks: 4,
    weeks: '29–32',
    branch: 'Career',
    project: 'AI Engineering Portfolio',
    deliverable:
      'Publish reproducible projects, architecture diagrams, demos and evaluation reports.',
    milestones: [
      'Polish reproducible projects',
      'Write portfolio and CV',
      'Practice technical interviews',
    ],
  },
];

// IDs are explicit and independent of display titles so learner backups survive copy edits.
const rows: Record<string, [string, string, string, string[], string, number][]> = {
  s1: [
    [
      'python-basics',
      'Python syntax, collections, functions, modules, exceptions',
      'Write small programs with lists, dictionaries, functions and useful error handling.',
      ['python'],
      'Write a CLI that stores learning topics and handles invalid input.',
      12,
    ],
    [
      'python-engineering',
      'OOP, type hints, virtual environments, dependency management',
      'Structure typed Python modules and reproduce their environment.',
      ['python'],
      'Model a Topic class, annotate its functions and recreate a clean virtual environment.',
      10,
    ],
    [
      'git-workflow',
      'Git, GitHub, branches, pull requests',
      'Track changes and review focused branches through pull requests.',
      ['git', 'github'],
      'Create a branch, inspect a diff and explain a pull request.',
      6,
    ],
    [
      'linux-terminal',
      'Linux, terminal, environment variables',
      'Navigate files, run processes and configure programs through the shell.',
      ['linux'],
      'Run a script from the terminal with a documented environment variable.',
      6,
    ],
    [
      'sql-foundations',
      'SQL, PostgreSQL, joins, indexes, transactions',
      'Store relational data and reason about query results and atomic updates.',
      ['sql'],
      'Write a join, inspect a query plan and demonstrate commit versus rollback.',
      10,
    ],
    [
      'http-fastapi',
      'HTTP, JSON, REST API, FastAPI, pytest',
      'Expose validated topic data through HTTP and test successful and invalid requests.',
      ['api', 'pytest'],
      'Implement and test topic CRUD, including validation and 404 responses.',
      14,
    ],
  ],
  s2: [
    [
      'ml-math',
      'Linear algebra, probability, statistics, gradient descent',
      'Connect vectors, uncertainty and optimization to model training.',
      ['math'],
      'Explain a gradient update and compute basic summary statistics on a dataset.',
      14,
    ],
    [
      'data-analysis',
      'NumPy, Pandas, data cleaning, visualization',
      'Inspect missing values, transform arrays and explain data through plots.',
      ['numpy', 'pandas'],
      'Create a reproducible cleaning notebook and justify each transformation.',
      12,
    ],
    [
      'classical-ml',
      'Regression, classification, clustering, scikit-learn',
      'Choose supervised and unsupervised baselines and build reusable pipelines.',
      ['ml'],
      'Compare a baseline with a trained estimator using an appropriate metric.',
      14,
    ],
    [
      'evaluation',
      'Train/validation/test split, data leakage, overfitting, metrics',
      'Separate model selection from final evaluation and detect leakage.',
      ['ml'],
      'Show a leakage-safe split and report both validation and held-out test metrics.',
      10,
    ],
    [
      'neural-networks',
      'Neural networks, loss, backpropagation, optimizers',
      'Understand how parameters learn from a differentiable loss.',
      ['torch', 'math'],
      'Explain loss and backpropagation and diagnose an overfitting training curve.',
      14,
    ],
    [
      'pytorch',
      'PyTorch, training loop, inference',
      'Build a training loop and reproducible inference path.',
      ['torch'],
      'Save and reload a trained model and reproduce predictions in eval mode.',
      16,
    ],
  ],
  s3: [
    [
      'transformers',
      'Transformer, attention, tokenization, embeddings',
      'Explain how text is tokenized, embedded and processed by attention.',
      ['hf'],
      'Inspect tokenization and explain attention and embedding shapes.',
      12,
    ],
    [
      'llm-limits',
      'Context window, decoding, hallucination, model limitations',
      'Reason about context budgets, sampling and unreliable generated claims.',
      ['hf'],
      'Compare decoding settings and document a failure caused by context limits.',
      8,
    ],
    [
      'inference',
      'Hugging Face, hosted vs local inference',
      'Compare inference environments for latency, privacy, resources and cost.',
      ['hf'],
      'Run an available small model and record hosted versus local trade-offs.',
      10,
    ],
    [
      'structured-prompts',
      'Prompt engineering, structured outputs',
      'Specify tasks and validate machine-readable model responses.',
      ['openai'],
      'Validate responses against a schema and handle invalid or refused outputs.',
      8,
    ],
    [
      'llm-apis',
      'OpenAI API or compatible provider, streaming, retries, rate limits',
      'Build server-side model calls with bounded retries and safe error states.',
      ['openai'],
      'Demonstrate streaming and test timeout, rate-limit and retry behavior.',
      12,
    ],
    [
      'llm-operations',
      'Token usage, cost tracking, secret management',
      'Measure requests and keep credentials out of clients and source control.',
      ['openai'],
      'Report token costs and explain how server-side secrets are supplied safely.',
      6,
    ],
  ],
  s4a: [
    [
      'document-ingestion',
      'Document ingestion, parsing, chunking, metadata',
      'Turn documents into traceable chunks with reliable source metadata.',
      ['graph'],
      'Parse sample documents and compare chunk strategies with preserved source IDs.',
      12,
    ],
    [
      'vector-search',
      'Embeddings, vector databases, pgvector',
      'Store embeddings and retrieve similar passages in PostgreSQL.',
      ['vector'],
      'Index a small corpus and explain similarity search and embedding dimensions.',
      12,
    ],
    [
      'retrieval',
      'Retrieval, hybrid search, reranking',
      'Combine retrieval signals and evaluate ranked evidence.',
      ['graph', 'vector'],
      'Compare semantic and hybrid retrieval on labeled queries.',
      12,
    ],
    [
      'rag',
      'RAG pipeline, citations, retrieval evaluation',
      'Generate grounded answers whose citations refer to retrieved evidence.',
      ['graph'],
      'Measure retrieval and answer quality and reject unsupported answers.',
      14,
    ],
    [
      'langgraph',
      'LangChain, LangGraph, workflow state',
      'Represent explicit state transitions and recoverable agent execution.',
      ['graph'],
      'Build a stateful workflow with a tested recovery path.',
      12,
    ],
    [
      'agent-tools',
      'Tool calling, MCP, agent workflows',
      'Connect typed tools to bounded workflows with observable results.',
      ['mcp', 'graph'],
      'Validate tool arguments and handle tool failures without inventing results.',
      14,
    ],
    [
      'agent-safety',
      'Human approval, prompt injection defense, tool permissions',
      'Constrain tool access and require approval for consequential operations.',
      ['mcp', 'graph'],
      'Test an untrusted-document injection and verify an approval boundary.',
      10,
    ],
  ],
  s4b: [
    [
      'model-data',
      'Dataset preparation, quality, licensing, train/test separation',
      'Prepare a licensed dataset with documented quality and leakage checks.',
      ['hf'],
      'Write a dataset card and demonstrate deduplication across splits.',
      12,
    ],
    [
      'fine-tuning',
      'Fine-tuning, LoRA/PEFT, comparison with prompting and RAG',
      'Choose adaptation only after establishing prompt and retrieval baselines.',
      ['hf'],
      'Compare a small LoRA run with a baseline and document resource costs.',
      16,
    ],
    [
      'quantization',
      'Quantization, inference, GPU/CPU trade-offs',
      'Measure inference memory, latency and quality under resource constraints.',
      ['hf'],
      'Benchmark available quantization settings and report quality trade-offs.',
      12,
    ],
    [
      'model-evals',
      'Model evaluation before and after fine-tuning',
      'Use the same held-out tasks to compare adaptation results honestly.',
      ['hf', 'ml'],
      'Report before/after evaluation with failure examples and limitations.',
      10,
    ],
  ],
  s5: [
    [
      'deployment',
      'Docker, CI/CD, cloud deployment',
      'Package the application and automate reproducible delivery.',
      ['docker', 'github'],
      'Build a container and run a CI pipeline with a documented deployment procedure.',
      14,
    ],
    [
      'testing',
      'Unit, integration and end-to-end tests',
      'Test domain logic, integration boundaries and real user workflows.',
      ['pytest', 'github'],
      'Demonstrate meaningful unit, integration and browser regression tests.',
      12,
    ],
    [
      'ai-evals',
      'LLM eval datasets, groundedness, task success, regression tests',
      'Create versioned cases that measure groundedness and task outcomes.',
      ['openai', 'graph'],
      'Run a repeatable evaluation suite and investigate a regression.',
      14,
    ],
    [
      'observability',
      'Logging, tracing, monitoring, latency, cost',
      'Trace failures and quantify performance without exposing private content.',
      ['openai', 'docker'],
      'Trace a request and report latency and cost with redacted logs.',
      10,
    ],
    [
      'security',
      'Authentication, authorization, rate limiting, privacy',
      'Protect data using verified identity, scoped permissions and request limits.',
      ['api', 'sql'],
      'Test unauthorized access and document data retention and rate limits.',
      12,
    ],
    [
      'mlops',
      'MLOps basics, versioning, rollback, backup',
      'Version model artifacts and practice recovering a working release.',
      ['docker', 'github'],
      'Restore a backup and demonstrate a documented release rollback.',
      10,
    ],
  ],
  s6: [
    [
      'portfolio-projects',
      'Complete end-to-end AI projects',
      'Polish practical projects with reproducible inputs and honest limitations.',
      ['github'],
      'A fresh checkout can run a documented project and reproduce an evaluation.',
      16,
    ],
    [
      'system-design',
      'AI system design, trade-offs, scalability',
      'Explain system boundaries, budgets, failure modes and scaling choices.',
      ['graph', 'docker'],
      'Present an architecture and defend its latency, cost and reliability trade-offs.',
      10,
    ],
    [
      'project-story',
      'README, architecture diagram, demo, evaluation report',
      'Communicate the problem, solution and evidence clearly.',
      ['github'],
      'Publish a README, architecture diagram, runnable demo and evaluation report.',
      10,
    ],
    [
      'career-profile',
      'CV, GitHub portfolio, LinkedIn',
      'Describe verifiable engineering outcomes and the work you performed.',
      ['github'],
      'Link project evidence from a concise CV and portfolio.',
      6,
    ],
    [
      'interviews',
      'Python, SQL, ML, LLM and system design interview preparation',
      'Practice explaining solutions and reasoning through engineering decisions.',
      ['python', 'sql', 'ml', 'hf'],
      'Record a practice interview and identify concrete areas to improve.',
      12,
    ],
  ],
};

export const topics: Topic[] = stages.flatMap((stage) =>
  rows[stage.id].map(([id, title, description, resources, criterion, estimatedHours], i) => ({
    id,
    stageId: stage.id,
    branch: stage.branch,
    title,
    description,
    resources,
    estimatedHours,
    prerequisites:
      i > 0
        ? [rows[stage.id][i - 1][0]]
        : stage.id === 's1'
          ? []
          : stage.id === 's4a' || stage.id === 's4b'
            ? ['llm-operations']
            : stage.id === 's5'
              ? ['agent-safety', 'model-evals']
              : stage.id === 's6'
                ? ['mlops']
                : [rows[stages[stages.indexOf(stage) - 1].id].at(-1)![0]],
    acceptanceCriteria: [
      criterion,
      'Explain your approach and attach evidence in a note or project before marking completed.',
    ],
  })),
);

export const stageTopics = (id: string) => topics.filter((topic) => topic.stageId === id);
