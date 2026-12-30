const mail = 'yassine.kharrat@imt-atlantique.net'
const paperTitle = 'SOCRates: Rating Hallucinations in LLM-Generated Security Operation Center Reporting'
const sections = {experience:'Experience', work:'Projects', education:'Education', skills:'Skills', research:'Research', achievements:'Achievements', community:'Community', about:'About'}
const professionalCases = [
 {
  id:'addvocate', name:'Orchestrating a sales assistant',
  hook:'A sales assistant that could finish a request even when one of its tools failed.',
  problem:'A single ReAct agent had to choose among more than 30 tools. Asking it to prepare a meeting meant reading CRM records, finding notes and checking follow-ups in sequence. One failed call could stop the whole request.',
  design:'I split the work across six specialists. A planner builds a dependency graph, then a runner starts independent tasks together and retries failed steps. The CRM agent can change a deal, while the meeting agent only sees the tools it needs to read and summarize a call.',
  detail:'Redis holds active state and PostgreSQL stores the conversation. At 70% of the context window, a rolling summary frees space. Exact and semantic retrieval in Qdrant combine with a Neo4j graph to distinguish people and deals with similar names.',
  result:'Median latency on complex requests fell from 11.8 to 2.0 seconds. Restricting each specialist’s tools cut tool-selection hallucinations by 90%.',
  scale:'83% lower median latency', stack:'Python, FastAPI, NestJS, Redis, PostgreSQL, Qdrant, Neo4j'
 },
 {
  id:'regnology', name:'Model distillation for financial reporting',
  hook:'Teaching a small model to migrate financial reporting procedures to SQLX.',
  problem:'The migration to Abacus360 meant rewriting calculation logic in a proprietary SQL dialect. Even with the target language documentation in context, a retrieval-only baseline converted just half of the test procedures successfully.',
  design:'I built a ReAct teacher around GPT-4o, with a FAISS index of grammar, schemas and mappings. I turned successful conversions into a graph of small rewrite rules and worked examples for a smaller model to use locally.',
  detail:'The expensive reasoning happens when a rule is learned. Later conversions can reuse that rule. The trade-off is maintaining the graph as the target grammar and financial schemas change.',
  result:'Across 500 procedures, conversion success rose from 50% with plain RAG to 93% with the student. The student’s latency was about 75% lower than the teacher’s.',
  scale:'93% success on 500 procedures',stack:'Python, LangChain, GPT-4o, FAISS, SQL, SQLX'
 },
]
const projects = [
 {
  id:'monkedh', name:'Monkedh',tag:'Multimodal AI',client:'ESPRIT × Ministry of Health · 2025',
  hook:'Combining a camera feed and a conversation into one emergency handoff.',
  problem:'A bystander trying to describe a scene may miss details visible on camera. Our six-person team worked with the Ministry of Health on a prototype that lets someone speak hands-free while a phone captures the scene.',
  design:'We paired a quantized SmolVLM model for quick visual checks with LLaVA for more detailed scene analysis. A separate audio pipeline transcribes speech and tracks vocal cues. A retrieval agent searches the Tunisian first-aid protocols indexed in Qdrant.',
  detail:'A streaming path processes motion separately from slower model calls. The handoff brings observations and the transcript into a single incident summary for the dispatcher.',
  result:'We integrated video, speech and protocol retrieval in a working triage prototype. Clinical accuracy and patient outcomes were outside the scope of this project.',
  scale:'Live audio and video triage prototype',stack:'SmolVLM, LLaVA, Whisper, CrewAI, Qdrant, WebRTC, FastAPI',repo:'youssefbenlallahom/emergency-first-aid-app'
 },
 {
  id:'pharmai',name:'PharmAI',tag:'Computer vision',client:'ESPRIT × Cogepha · 2025',
  hook:'From a handwritten prescription to a pharmacist’s review.',
  problem:'A pharmacy receives information in several forms, including handwritten instructions and product packaging. Our team of five worked with Cogepha to bring those inputs into one review flow.',
  design:'We used a convolutional network for packaging and LLaVA with image preprocessing for prescriptions. A retrieval assistant then looks up medication information for the pharmacist to check.',
  detail:'We kept inventory forecasting separate. An XGBoost model uses demand history to predict stock shortages independently of prescription interpretation.',
  result:'A partner pharmacist tested the prototype in a pharmacy. The pharmacist remains responsible for reviewing the extracted text and any flagged interactions.',
  scale:'Prescription reading and review',stack:'LLaVA, OpenCV, Azure AI Foundry, LangChain, FastAPI, XGBoost',repo:'mazighahmed/AI_Project_pharmAI'
 },
 {
  id:'nexaura',name:'Nexaura',tag:'Knowledge systems',client:'ESPRIT · 2025–26',
  hook:'A way for founders to trace a compliance question back to Tunisian law.',
  problem:'A founder may use different language from the relevant article of the Startup Act. A paragraph that sounds similar can still refer to a different obligation.',
  design:'Our ComplianceGuard module uses Qdrant to find related passages and Neo4j to connect legal concepts. A corrective retrieval step checks the evidence before drafting an answer.',
  detail:'Separate agents handle market research, team composition and sustainability. They keep market estimates and candidate profiles outside the legal evidence base.',
  result:'The integrated platform combines compliance research, competitor analysis and team matching in one workspace for founders.',
  scale:'Graph retrieval for the Startup Act',stack:'GraphRAG, Neo4j, Qdrant, FastAPI, Next.js',repo:'Roua-Khalfet/Nexaura'
 },
 {
  id:'integricar',name:'IntegriCar',tag:'Insurance AI',client:'Dauphine × EY · 2025',
  hook:'Turning vehicle photos into a first estimate for an insurance adjuster.',
  problem:'An adjuster needs to identify the damaged part, classify the damage and find the matching price before reviewing a claim.',
  design:'We trained the visual pipeline to segment 23 vehicle parts and six kinds of damage. The estimate uses a Tunisian price schedule, while a separate retrieval agent handles questions about insurance rules.',
  detail:'Separating visual detection from pricing lets an adjuster review the identified parts before relying on a cost estimate.',
  result:'Our hackathon prototype took under two minutes for a sample assessment, compared with a 30-minute manual workflow. The team placed second.',
  scale:'2nd place · Dauphine × EY',stack:'YOLO11, GPT-4o Vision, CrewAI, RAG',repo:'yassine-kharrat/hackathon-EY-Dauphine',photo:'dauphine'
 },
 {
  id:'eaglescout',name:'EagleScout',tag:'Security analytics',client:'CYBERIA · EagleScouts',
  hook:'Helping security teams prioritize findings while keeping infrastructure data local.',
  problem:'An isolated severity score misses the business context of the affected system. The challenge was to preserve that context without sending private infrastructure records to an external service.',
  design:'We represented relationships between assets as a local graph. Hybrid search combines exact terms and semantic matches to surface the relevant evidence alongside each finding.',
  detail:'The reporting layer groups evidence by compliance requirement so reviewers can trace a recommendation back to the system it concerns.',
  result:'The team placed second at CYBERIA with a local-first prototype for security review.',
  scale:'2nd place · CYBERIA',stack:'Python, NetworkX, BM25, vector search',repo:'sarrabousnina/CyberIA_Hack_EagleScout',photo:'cyberia'
 },
 {
  id:'furniverse',name:'Furniverse',tag:'Recommendations',client:'Team project · E-commerce',
  hook:'Finding furniture by appearance, language and the pieces people buy together.',
  problem:'A shopper may know the color of a room and have a reference photo, but lack the vocabulary to describe a style.',
  design:'We encoded images and text with CLIP, co-purchase relationships with Node2Vec and dominant colors with K-means. Qdrant stores each representation for retrieval.',
  detail:'Combining rankings at query time lets the engine handle a text-only search and a photo-led search without forcing customers to provide every input.',
  result:'The prototype combines four signals in one recommendation list, including complementary pieces that look different from the reference item.',
  scale:'Four signals for visual search',stack:'CLIP, Node2Vec, K-means, Qdrant',repo:'sarrabousnina/Furniverse'
 }
]
const jobs = [
 {
  id:'kaust', company:'KAUST', role:'AI Researcher', date:'Jun – Dec 2026', place:'Thuwal, Saudi Arabia', type:'Internship, then part-time',
  summary:'I studied how to spot unsupported claims in AI-generated security reports at the CyberSaR Lab.',
  highlight:'First author', caption:'SOCRates · ACM TRUST 2027 submission',
  focus:'I worked on LLM reliability at King Abdullah University of Science and Technology. My role included running evaluation jobs on a GPU cluster and writing the SOCRates manuscript as first author.',
  skills:'Python, PyTorch, Transformers, Slurm, HPC'
 },
 {
  id:'addvocate', company:'Addvocate.ai', role:'AI Engineer', date:'Sep 2025 – May 2026', place:'Paris, France · Remote', type:'Internship, then part-time',
  summary:'I rebuilt a production sales assistant around six specialist agents that can work in parallel.',
  highlight:'11.8 s → 2.0 s', caption:'Median latency on complex requests'
 },
 {
  id:'regnology', company:'Regnology', role:'AI R&D Intern', date:'Jun – Jul 2025', place:'Tunis, Tunisia', type:'AI R&D engineering internship',
  summary:'I taught a smaller model to migrate financial reporting procedures to a proprietary SQL dialect.',
  highlight:'50% → 93%', caption:'Conversion success on 500 procedures'
 },
 {
  id:'vermeg', company:'Vermeg', role:'Software & Data Engineering Intern', date:'Jun – Jul 2024', place:'Tunis, Tunisia', type:'Engineering internship',
  summary:'I built a pipeline to validate financial data and a REST API to ingest and query it.',
  highlight:'Banking data', caption:'ETL and API development',
  focus:'I cleaned and typed incoming financial records with Pandas and Pydantic. I exposed the pipeline through FastAPI, packaged it in Docker and added unit and regression tests to GitLab CI.',
  skills:'Python, Pandas, Pydantic, FastAPI, Docker, Pytest, GitLab CI'
 }
]
const capabilities = [
 {
  id:'agents',title:'Agentic AI & LLM Engineering',brands:'langchain crewai gpt',
  methods:['Multi-agent systems', 'Agent orchestration', 'ReAct', 'Tool calling', 'RAG', 'LLM inference', 'LLM evaluation', 'Reliability & robustness'],
  story:'I redesigned Addy, a sales assistant, around six specialist agents. Limiting each agent to its own tools cut tool-selection hallucinations by 90%.',
  examples:[['experience/addvocate','Addvocate.ai'],['research','SOCRates']]
 },
 {
  id:'ml',title:'Machine Learning & NLP',brands:'pytorch huggingface scikitlearn',
  methods:['Deep learning', 'Transformers', 'NLP & NLU', 'Model evaluation', 'Computer vision', 'Multimodal learning'],
  story:'For Monkedh, we combined a phone’s camera feed with a caller’s words to give emergency dispatchers a clearer picture of the scene.',
  examples:[['work/monkedh','Monkedh'],['work/pharmai','PharmAI']]
 },
 {
  id:'backend',title:'Backend & Distributed Systems',brands:'python typescript nodedotjs nestjs fastapi',
  methods:['REST APIs', 'Background jobs', 'Distributed workflows', 'Retries & recovery', 'Data validation', 'Automated testing'],
  story:'I built a runner that retries failed calls while other tasks keep going. At Addvocate.ai, median latency on complex requests fell from 11.8 to 2 seconds.',
  examples:[['experience/vermeg','Vermeg'],['experience/addvocate','Addvocate.ai']]
 },
 {
  id:'data',title:'Data & Knowledge Systems',brands:'postgresql redis qdrant neo4j faiss',
  methods:['Hybrid retrieval', 'Knowledge graphs', 'Vector search', 'Reciprocal rank fusion'],
  story:'In Nexaura, we paired vector search with a knowledge graph to trace a founder’s question back to the relevant article of Tunisia’s Startup Act.',
  examples:[['work/nexaura','Nexaura'],['experience/regnology','Regnology']]
 },
 {
  id:'cloud',title:'Cloud, DevOps & HPC',brands:'docker kubernetes gitlab ansible opentofu openstack slurm nvidia',
  methods:['Containerization', 'CI/CD', 'Infrastructure as code', 'Cloud orchestration', 'HPC', 'Multi-GPU workloads'],
  story:'At KAUST, I used Slurm to schedule model evaluations across GPUs. At IMT Atlantique, I study cloud infrastructure and network orchestration.',
  examples:[['experience/kaust','KAUST'],['education','IMT Atlantique']]
 }
]
const awards=[
 {
  file:'dauphine',title:'EY × Dauphine',rank:'2nd of 18 teams',date:'Dec 2025',project:'integricar',
  topic:"Motor insurance claims",
  caption:"IntegriCar estimates repair costs from car photos using Tunisian prices. On a sample claim, our prototype cut assessment time from 30 minutes to under two minutes.",
  detail:"At Hack for Smart Insurance with AI, we wanted adjusters to be able to check the estimate part by part. We trained a vision model to recognize 23 vehicle parts and six kinds of damage. A separate pricing step let the adjuster review each repair cost against the local price schedule.",
  source:['Team post on LinkedIn','https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7408945937924079617/']
 },
 {
  file:'gaica',title:'Global AI Congress Africa',rank:"1st in Smart Mobility",date:'Nov 2025',
  topic:"Real-time license plate recognition",
  caption:"At the AI Camera Challenge in Sousse, our team Five Pickles built a system that reads license plates in real time. We optimized the model on NVIDIA hardware to keep up with live video.",
  detail:"We had to get every stage working together, from taking in a camera frame to returning a plate number. The NVIDIA AI Innovation Hub in Sousse gave us access to the hardware, and we used Brev to train and test the model during the challenge.",
  source:['ESPRIT announcement','https://fr.linkedin.com/posts/esprit_2_deux-%C3%A9quipes-desprit-d%C3%A9crochent-%F0%9D%90%9D%F0%9D%90%9E%F0%9D%90%AE%F0%9D%90%B1-activity-7399462007512477696-Vt8R']
 },
 {
  file:'cyberia',title:'CYBERIA',rank:'2nd place',date:'Apr 2026',project:'eaglescout',
  topic:"Prioritizing security alerts",
  caption:"EagleScout helps security teams decide which alerts to investigate first. It checks new advisories against a company’s own network map while keeping that map on-site.",
  detail:"Sarra Bousnina and I wanted to show why the same alert can matter more to one organization than another. We filtered incoming advisories by keyword and meaning, then used a local model to explain which critical systems the issue could affect.",
  source:['View on GitHub','https://github.com/sarrabousnina/CyberIA_Hack_EagleScout']
 },
 {
  file:'international',title:'International Social Hackathon',rank:"1st in Tunisia",date:'Feb 2026',
  topic:"Online safety for teenagers",
  caption:"Elevate helps parents spot cyberbullying across messages, images and audio. First place in Tunisia earned our team a funded spot to compete in Italy.",
  detail:"The Erasmus+ EuromedEve challenge at IT Business School asked how generative AI could help young people. We designed Elevate around a problem families face when bullying crosses between messages, pictures and voice notes. Parents could review alerts from all three in one place."
 },
 {
  file:'cure',title:'IEEE Ctrl+Cure',rank:'1st place',date:'Jul 2025',
  topic:"AI for drug discovery",
  caption:"Sarra Bousnina and I spent a weekend at INSAT building Your Lab Twin, a virtual lab assistant to help drug discovery researchers plan experiments.",
  detail:"The IEEE student branches at INSAT and ISI set the weekend’s theme, Hack for Drug Discovery. We focused on a researcher’s decision before entering the lab. What experiment should I run next?"
 },
 {
  file:'startup',title:'De l’Idée à la Startup',rank:'1st place',date:'Jan 2025',
  topic:"Personalized learning",
  caption:"In 72 hours, we built AivyLearn. Students got an AI tutor that adapted to their pace, while teachers could grade scanned exams and see who needed help.",
  detail:"At Polytech Intl, we drew on our own experiences in classrooms where everyone followed the same lesson at the same speed. We connected individual practice to a teacher dashboard so teachers could spend less time marking papers and more time helping students.",
  source:['My LinkedIn post','https://www.linkedin.com/posts/kharrat-yassine_edtech-ai-hackathon-activity-7290105177531973632-SpGF']
 },
 {
  file:'finnova',title:'AIESEC Finnovo 1.0',rank:'2nd place',date:'Apr 2026',
  topic:"Credit decisions and fraud detection",
  caption:"In 24 hours, our team SkyRam built a loan review prototype. AI agents used open banking data to assess creditworthiness and flag possible fraud.",
  detail:"We designed the prototype around two questions a lender needs to answer. Can the applicant repay the loan? Does anything in the application warrant a closer look? We presented the two checks together at the AIESEC Carthage challenge with EasyBank and UIK."
 },
 {
  file:'team',title:'AI HackFlow',rank:'1st place',date:'Oct 2024',
  topic:"Sharing solar power across a neighborhood",
  caption:"We designed DAIVE for DeepFlow’s Future of Energy challenge. It matches homes with spare solar power to neighbors who need it.",
  detail:"The brief asked us to imagine the energy grid in 2050. In our design, DAIVE considers the weather, solar output, battery levels and appliance use before deciding whether a home should store electricity or share it with a neighbor.",
  source:['Project on Devpost','https://devpost.com/software/energy-solution']
 },
 {
  file:'club',title:'IEEE Pegasus Rise',rank:'2nd place',date:'Jul 2025',
  topic:"Learning support in the classroom",
  caption:"In a 24-hour ideathon, Nour Chokri and I pitched an AI learning assistant for autistic students and students with dyslexia.",
  detail:"The IEEE ESPRIT Student Branch challenged us to develop a startup idea and defend it before a jury. We explored several directions, challenged each other’s assumptions and settled on a proposal to support students with different learning needs."
 },
 {
  file:'bal',title:'Bal des Projets',rank:"1st in second-year projects",date:'Jun 2024',
  topic:"Running a fabrication lab",
  caption:"FabriK lets makers book a fabrication lab and preview 3D designs while staff track supplies. Our team of six won ESPRIT’s Best Project award for second-year students.",
  detail:"We built FabriK in C++ and Qt to bring bookings, design previews and stock management into one application. Across four years at ESPRIT, five of my team projects were selected for Bal des Projets. FabriK was the one that took first place.",
  source:['Team post on LinkedIn','https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7224843030468431873/']
 }
]
// Asset, certificate title, issuer reference, index label and issue date (where available).
const credentials=[
 ['rag','Building RAG Agents with LLMs','1WkC_lo0Rv2IbDTLrT2FAQ','RAG agents with LLMs','2025-11-29'],
 ['agents','Building AI Agents with Multimodal Models','MVrG2tBlSlCAivNCdZmUhQ','Multimodal AI agents','2025-06-20'],
 ['rapid','Rapid Application Development with Large Language Models (LLMs)','S-yB4psmQ8GO_mksNy_IAg','Rapid LLM application development','2025-06-20'],
 ['eval','Evaluation and Light Customization of Large Language Models','iixqPhGTSsq_bY_nLRfubQ','LLM evaluation & customization','2025-06-11'],
 ['prompt','Building LLM Applications With Prompt Engineering','t9qv7tRsQFC49Zpqk15FVg','Prompt engineering for LLMs','2025-06-17'],
 ['nlp','Building Transformer-Based Natural Language Processing Applications','RVIDUBlvRTumtbX6D4NjZg','Transformer-based NLP','2025-06-19'],
 ['diffusion','Generative AI with Diffusion Models','HMQJLklGSAi7__8jMpbUuA','Generative AI with diffusion models','2025-02-27'],
 ['dl','Fundamentals of Deep Learning','w9_fC1Q9S-GQ5hmG0mFQIA','Deep learning fundamentals','2024-12-04'],
 ['aws','AWS Academy Cloud Foundations','https://www.credly.com/badges/9f37800c-62e0-42d5-b7f5-328ad3ea6c4f/linked_in_profile','Cloud Foundations']
]

