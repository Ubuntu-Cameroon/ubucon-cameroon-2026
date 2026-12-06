// Sessions of PyCon Cameroon 2026 and UbuCon Cameroon 2026 (Day 2).
// Source: https://cm.pycon.org/2026/en/agenda (copied on 2026-12-06).

export type SessionType = "keynote" | "talk" | "workshop" | "panel" | "lightning" | "social";
export type SessionLang = "en" | "fr" | "enfr" | "fren";

export interface ProgramSession {
    time: string;
    title: string;
    type: SessionType;
    speaker?: string;
    room?: string;
    lang?: SessionLang;
    category?: string;
    /** Session id on cm.pycon.org, used to link to the session page. */
    pyconId?: string;
    /** true for UbuCon Cameroon and Ubuntu / Linux sessions. */
    ubuntu?: boolean;
    /** Link to the recording, once published (none were published as of 2026-12-06). */
    video?: string;
    /** Link to the slides, once published (none were published as of 2026-12-06). */
    slides?: string;
}

export interface ProgramDay {
    key: string;
    date: string; // ISO date
    ubucon: boolean;
    sessions: ProgramSession[];
}

export const pyconSessionBaseUrl = "https://cm.pycon.org/2026/en/sessions/";
export const pyconAgendaUrl = "https://cm.pycon.org/2026/en/agenda";

export const programDays: ProgramDay[] = [
    {
        key: "day1",
        date: "2026-09-17",
        ubucon: false,
        sessions: [
            { time: "09:00", title: "Opening ceremony", type: "keynote", room: "Ndolè", lang: "enfr" },
            { time: "09:15", title: "La Tech, je t'aime, moi non plus", type: "keynote", speaker: "Sarah Abderemane", room: "Ndolè", lang: "fr", category: "Community", pyconId: "keynote-la-tech-je-t-aime-moi-non-plus" },
            { time: "11:10", title: "Python, Dart and Flutter: Native Performance with FFI", type: "talk", speaker: "Yunwen Eric", room: "Koki", lang: "en", category: "Open Source", pyconId: "python-dart-and-flutter-native-performance-with-ffi" },
            { time: "11:10", title: "Open Source Impact: How Python Communities Solve Real Problems", type: "talk", speaker: "Johnpaul Hampo", room: "Eru", lang: "en", category: "Open Source", pyconId: "open-source-impact-how-python-communities-solve-real-problems" },
            { time: "11:10", title: "Architecture microservices avec Django, FastAPI, RabbitMQ", type: "talk", speaker: "Adrien Sani", room: "Ndolè", lang: "fr", category: "Web Development", pyconId: "architecture-microservices-avec-django-fastapi-rabbitmq" },
            { time: "11:50", title: "From Belief to Impact: Why Skills Alone Are Not Enough", type: "talk", speaker: "Linuce Demanou", room: "Koki", lang: "en", category: "Community", pyconId: "from-belief-to-impact-why-skills-alone-are-not-enough" },
            { time: "11:50", title: "Beyond Keywords: Vector Search Engine From Scratch", type: "talk", speaker: "Lobga Julius", room: "Eru", lang: "en", category: "Machine Learning & AI", pyconId: "beyond-keywords-vector-search-engine-from-scratch" },
            { time: "11:50", title: "Stop Clicking in AWS: Django + Terraform", type: "talk", speaker: "Ndongmo Christian", room: "Ndolè", lang: "fren", category: "DevOps & Infrastructure", pyconId: "stop-clicking-in-aws-django-terraform" },
            { time: "13:35", title: "From WSGI to ASGI: Modernizing Django", type: "talk", speaker: "Parkson Tano Daniel", room: "Koki", lang: "en", category: "Web Development", pyconId: "from-wsgi-to-asgi-modernizing-django" },
            { time: "13:35", title: "Du Notebook à la production : FastAPI + Docker", type: "talk", speaker: "Tayo Tate Desmond", room: "Eru", lang: "fren", category: "Machine Learning & AI", pyconId: "du-notebook-a-la-production-fastapi-docker" },
            { time: "14:15", title: "Construire son propre serveur MCP avec Python", type: "talk", speaker: "Claude Ndanda", room: "Eru", lang: "fr", category: "Machine Learning & AI", pyconId: "construire-son-propre-serveur-mcp-avec-python" },
            { time: "14:15", title: "AutoXAI : Diagnostic automobile intelligent avec Python", type: "talk", speaker: "Marcela Djoukouo Talotsing", room: "Ndolè", lang: "fr", category: "IoT & Hardware", pyconId: "autoxai-diagnostic-automobile-intelligent-avec-python" },
            { time: "14:15", title: "Patrick's Tips to Get a Job/Internship as a Developer", type: "talk", speaker: "Patrick Nounga", room: "Ndolè", lang: "fren", category: "Community", pyconId: "patrick-s-tips-to-get-a-job-internship-as-a-developer" },
            { time: "15:50", title: "The Silent Bugs in Tech: Debugging Burnout & Cognitive Overload", type: "workshop", speaker: "Sema Kumbela Fombutu", room: "Ndolè", lang: "en", category: "Social Impact", pyconId: "the-silent-bugs-in-tech-debugging-burnout-cognitive-overload" },
            { time: "16:55", title: "Community games & social hour — quizzes, networking, ice-breakers", type: "social" },
        ]
    },
    {
        key: "day2",
        date: "2026-09-18",
        ubucon: true,
        sessions: [
            { time: "09:00", title: "UbuCon Cameroon Opening", type: "keynote", lang: "enfr", ubuntu: true },
            { time: "09:20", title: "Building a SaaS in Africa to the World", type: "keynote", speaker: "Adonis Simo", room: "Ndolè", lang: "fr", category: "Web Development", pyconId: "keynote-building-a-saas-in-africa-to-the-world", ubuntu: true },
            { time: "10:10", title: "Built by Us: A Cameroonian's Roadmap to Open Source", type: "workshop", speaker: "Muluh Azinwi Success Ndahi'li", room: "Ndolè", lang: "en", category: "Open Source", pyconId: "built-by-us-a-cameroonian-s-roadmap-to-open-source", ubuntu: true },
            { time: "11:20", title: "Django + Valkey: Caching, Sessions & Real-Time the Open-Source Way", type: "workshop", speaker: "Edmond Makolle & Steve Yonkeu", room: "Ndolè", lang: "enfr", category: "DevOps & Infrastructure", pyconId: "valkey-in-django", ubuntu: true },
            { time: "13:40", title: "Career Success & The Next 10 Years", type: "talk", speaker: "Daniele Procida", room: "Ndolè", lang: "en", category: "Community", pyconId: "career-success-the-next-10-years", ubuntu: true },
            { time: "14:20", title: "Jobs and Early-Career Success", type: "workshop", speaker: "Daniele Procida", room: "Ndolè", lang: "en", category: "Community", pyconId: "jobs-and-early-career-success", ubuntu: true },
            { time: "15:00", title: "Beyond the Spreadsheet: Stand Out by Mastering Google Workspace AI", type: "workshop", speaker: "Pedro Leão da Cruz", room: "Ndolè", lang: "en", category: "Machine Learning & AI", pyconId: "beyond-the-spreadsheet-google-workspace-ai", ubuntu: true },
            { time: "16:00", title: "UbuCon social & community games, networking", type: "social", ubuntu: true },
            { time: "16:20", title: "Authentification 2FA : TOTP avec Django", type: "workshop", speaker: "Jean Marc Wogue", room: "Ndolè", lang: "fr", category: "Web Development", pyconId: "authentification-2fa-totp-avec-django", ubuntu: true },
            { time: "17:20", title: "Open Documentation Academy", type: "workshop", speaker: "Ariane Djeupang J.", room: "Ndolè", lang: "fren", category: "Ubuntu & Linux", pyconId: "open-documentation-academy", ubuntu: true },
        ]
    },
    {
        key: "day3",
        date: "2026-09-19",
        ubucon: false,
        sessions: [
            { time: "09:00", title: "AI Can Code, But It Can't Think Like You (Yet): The Human in the Loop", type: "keynote", speaker: "Veliswa Boya", room: "Ndolè", lang: "en", category: "Machine Learning & AI", pyconId: "keynote-ai-can-code-but-it-cannot-think-like-you-yet" },
            { time: "10:05", title: "Python in the Browser: No Install, No Barrier", type: "talk", speaker: "Hypolit Zeuchieu", room: "Koki", lang: "fren", category: "Python Core", pyconId: "python-in-the-browser-no-install-no-barrier" },
            { time: "10:05", title: "Thinking Like a Data Scientist: IBM Methodology", type: "talk", speaker: "Tayo Tate Desmond", room: "Eru", lang: "en", category: "Python Core", pyconId: "thinking-like-a-data-scientist-ibm-methodology" },
            { time: "10:05", title: "L’illusion du développeur augmenté : quand l’IA facilite le code mais exige plus d’expertise", type: "talk", speaker: "Brandon Kamga", room: "Ndolè", lang: "fr", category: "Education", pyconId: "illusion-du-developpeur-augmente" },
            { time: "10:35", title: "Speed Up Your Python Program With Concurrency", type: "talk", speaker: "Yannik Kadjie", room: "Koki", lang: "fr", category: "Python Core", pyconId: "speed-up-your-python-program-with-concurrency" },
            { time: "10:35", title: "Zero-Touch Dashboards: Django + Metabase per-user governance", type: "talk", speaker: "Ariane Djeupang J.", room: "Eru", lang: "enfr", category: "Machine Learning & AI", pyconId: "zero-touch-dashboards-django-metabase-per-user-governance" },
            { time: "10:35", title: "Architecture à budget zéro : cloud design decisions", type: "talk", speaker: "Jerry Davis Ndjana Mengue", room: "Ndolè", lang: "fren", category: "DevOps & Infrastructure", pyconId: "architecture-a-budget-zero-cloud-design-decisions" },
            { time: "11:05", title: "Creative Coding with Matplotlib: Turning Data into Art", type: "talk", speaker: "Marielle Daha", room: "Koki", lang: "en", category: "Python Core", pyconId: "creative-coding-with-matplotlib-turning-data-into-art" },
            { time: "11:05", title: "AI Is Not a Tool: It's a Workflow (Claude, Codex, Figma)", type: "talk", speaker: "Emambou Ulrich", room: "Eru", lang: "en", category: "Machine Learning & AI", pyconId: "ai-is-not-a-tool-it-s-a-workflow-claude-codex-figma" },
            { time: "11:05", title: "Stay in Django, Go Reactive (Django Unicorn)", type: "talk", speaker: "Adonis Simo", room: "Ndolè", lang: "fren", category: "Web Development", pyconId: "stay-in-django-go-reactive-django-unicorn" },
            { time: "12:40", title: "Emploi Tech & IA : Survivre à l'automatisation, exceller dans la création de valeur", type: "panel", speaker: "Daniele Procida & Veliswa Boya & Leslye Nkwa & Marc Daha", room: "Ndolè", lang: "enfr", category: "Community", pyconId: "panel-emploi-tech-et-ia" },
            { time: "13:30", title: "Hacking with Python: Cameroon's Digital Security", type: "talk", speaker: "Mvenyi Donald", room: "Koki", lang: "en", category: "Cybersecurity", pyconId: "hacking-with-python-cameroon-s-digital-security" },
            { time: "13:30", title: "L'importance de la cohérence des données : 03 bonnes pratiques", type: "talk", speaker: "Leslye Nkwa", room: "Eru", lang: "fr", category: "Machine Learning & AI", pyconId: "l-importance-de-la-coherence-des-donnees-03-bonnes-pratiques" },
            { time: "13:30", title: "AI-Powered Smart Agriculture: Greenhouse & Poultry Systems", type: "talk", speaker: "Ayuk Princelen Tanyi", room: "Ndolè", lang: "en", category: "IoT & Hardware", pyconId: "ai-powered-smart-agriculture-greenhouse-poultry-systems" },
            { time: "14:00", title: "You Don't Need an App: Solving Real Problems With a Dumb WhatsApp Bot", type: "talk", speaker: "Chifen Sama", room: "Ndolè", lang: "en", category: "Social Impact", pyconId: "you-don-t-need-an-app-solving-real-problems-with-a-dumb-whatsapp-bot" },
            { time: "14:00", title: "Maximizing the Use of Open Source", type: "talk", speaker: "Samuel Tiokeng", room: "Ndolè", lang: "en", category: "Open Source", pyconId: "maximizing-the-use-of-opensource" },
            { time: "14:45", title: "Lightning talks — open floor (5-min slots, all attendees welcome)", type: "lightning", room: "Ndolè", lang: "enfr" },
            { time: "15:15", title: "Closing ceremony + community games — awards, photos, networking", type: "social" },
        ]
    },
];
