// Sessions of the UbuCon Cameroon day of UbuCon × PyCon Cameroon 2026: Day 2, September 18.
// The full PyCon Cameroon programme is at pyconAgendaUrl.
// Source: https://cm.pycon.org/2026/en/agenda (copied on 2026-12-06).

export type SessionType = "keynote" | "talk" | "workshop" | "panel" | "lightning" | "social" | "break";
export type SessionLang = "en" | "fr" | "enfr" | "fren";

export interface ProgramSession {
    time: string;
    title: string;
    /** French title, for rows written by us (breaks). Session titles stay as submitted. */
    titleFr?: string;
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
    /** Day number within PyCon Cameroon 2026. */
    dayNumber: number;
    date: string; // ISO date
    ubucon: boolean;
    sessions: ProgramSession[];
}

export const pyconSessionBaseUrl = "https://cm.pycon.org/2026/en/sessions/";
export const pyconAgendaUrl = "https://cm.pycon.org/2026/en/agenda";
/** Date the data below was last checked against the PyCon Cameroon agenda. */
export const programUpdated = "2026-12-06";
/** Transition between two consecutive sessions, as on the PyCon Cameroon agenda. */
export const transitionMinutes = 5;

export const programDays: ProgramDay[] = [
    {
        key: "day2",
        dayNumber: 2,
        date: "2026-09-18",
        ubucon: true,
        sessions: [
            { time: "08:30", title: "Registration & Welcome Coffee", titleFr: "Accueil et café de bienvenue", type: "break" },
            { time: "09:00", title: "UbuCon Cameroon Opening", type: "keynote", lang: "enfr", ubuntu: true },
            { time: "09:20", title: "Building a SaaS in Africa to the World", type: "keynote", speaker: "Adonis Simo", room: "Ndolè", lang: "fr", category: "Web Development", pyconId: "keynote-building-a-saas-in-africa-to-the-world", ubuntu: true },
            { time: "10:10", title: "Built by Us: A Cameroonian's Roadmap to Open Source", type: "workshop", speaker: "Muluh Azinwi Success Ndahi'li", room: "Ndolè", lang: "en", category: "Open Source", pyconId: "built-by-us-a-cameroonian-s-roadmap-to-open-source", ubuntu: true },
            { time: "11:20", title: "Django + Valkey: Caching, Sessions & Real-Time the Open-Source Way", type: "workshop", speaker: "Edmond Makolle & Steve Yonkeu", room: "Ndolè", lang: "enfr", category: "DevOps & Infrastructure", pyconId: "valkey-in-django", ubuntu: true },
            { time: "12:30", title: "Lunch break", titleFr: "Pause déjeuner", type: "break" },
            { time: "13:40", title: "Career Success & The Next 10 Years", type: "talk", speaker: "Daniele Procida", room: "Ndolè", lang: "en", category: "Community", pyconId: "career-success-the-next-10-years", ubuntu: true },
            { time: "14:20", title: "Jobs and Early-Career Success", type: "workshop", speaker: "Daniele Procida", room: "Ndolè", lang: "en", category: "Community", pyconId: "jobs-and-early-career-success", ubuntu: true },
            { time: "15:00", title: "Beyond the Spreadsheet: Stand Out by Mastering Google Workspace AI", type: "workshop", speaker: "Pedro Leão da Cruz", room: "Ndolè", lang: "en", category: "Machine Learning & AI", pyconId: "beyond-the-spreadsheet-google-workspace-ai", ubuntu: true },
            { time: "16:00", title: "UbuCon social & community games, networking", titleFr: "Moment convivial UbuCon : jeux communautaires et réseautage", type: "social", ubuntu: true },
            { time: "16:20", title: "Authentification 2FA : TOTP avec Django", type: "workshop", speaker: "Jean Marc Wogue", room: "Ndolè", lang: "fr", category: "Web Development", pyconId: "authentification-2fa-totp-avec-django", ubuntu: true },
            { time: "17:20", title: "Open Documentation Academy", type: "workshop", speaker: "Ariane Djeupang J.", room: "Ndolè", lang: "fren", category: "Ubuntu & Linux", pyconId: "open-documentation-academy", ubuntu: true },
            { time: "18:30", title: "End of Day 2", titleFr: "Fin de la deuxième journée", type: "break" },
        ]
    },
];
