import * as m from "./paraglide/messages.js";
import { type Locale } from "./i18n/utils.ts";
import UbuConCmLogo from './assets/logo.svg';
import CityImage from './assets/hall.jpg';
import UbuntuCameroonLogo from "./assets/UbuntuCameroon.svg";
import { baseLocale, setLocale } from "./paraglide/runtime.js";
import type { WebSiteConfig } from "./types/config.types.ts";

export const WebsiteConfig = {
    siteTitle: "UbuCon Cameroon 2026",
    siteDescription: "Yaoundé, Cameroon | September 17–19, 2026 | Co-located with PyCon Cameroon",
    siteUrl: "https://2026.ubuntu-cm.org",
    // Slim notice at the top of every page. Set enabled to false for the next edition.
    eventEndedNotice: {
        enabled: true,
        reportUrl: "https://cm.pycon.org/report",
    },
    // Links to other editions of UbuCon Cameroon, shown in the footer when not empty.
    // Example: { year: 2027, url: "https://2027.ubuntu-cm.org" }
    pastEditions: [] as { year: number, url: string }[],
    community: {
        discourseUrl: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424",
        email: "contact@ubuntu-cm.org",
        githubUrl: "https://github.com/Ubuntu-Cameroon",
        logoWorksUrl: "https://github.com/Ubuntu-Cameroon/logo-works",
    },
    // Ubuntu Cameroon social links, shown in the footer, the home page, the community page
    // and the "Stay informed" box. Add an X/Twitter handle (without @) here if one is created.
    socialMedia: {
        linkedin: "https://www.linkedin.com/company/ubuntu-cameroon/",
        whatsapp: "https://chat.whatsapp.com/CUhD5QepU3WCj5RjbxbhiM",
    } as { linkedin: string, whatsapp: string, twitter?: string },
    // No Indico event yet for UbuCon Cameroon. The CFP ran through PyCon Cameroon.
    indicoBase: "https://cm.pycon.org",
    faviconPath: "/favicon.svg",
    navigation: (currentLocale?: Locale) => {
        const locale = currentLocale ?? baseLocale;
        setLocale(locale);

        return [
            {
                label: m["nav_about"](),
                link: `/${locale}/about`,
                childs: []
            },
            {
                label: m["nav_venue_safety"](),
                link: `/${locale}/venue-and-safety`,
                childs: []
            },
            {
                label: m["nav_community"](),
                link: `/${locale}/community`,
                childs: []
            },
            {
                label: m["nav_programs"](),
                link: "#",
                childs: [
                    {
                        label: m["nav_programs_cfp"](),
                        link: "/cfp"
                    },
                    {
                        label: m["nav_programs_cfp_mdc"](),
                        link: "https://cm.pycon.org"
                    },
                    {
                        label: m["nav_programs_schedule"](),
                        link: `/${locale}/programs/schedule`
                    }
                    // Topics page reads from an Indico event. Re-enable once UbuCon Cameroon has one.
                    // {
                    //     label: m["nav_programs_topics"](),
                    //     link: `/${locale}/programs/topics`
                    // }
            //         {
            //             label: m["nav_programs_timetable"](),
            //             link: `/${locale}/programs/timetable`
            //         },
                ]
            },
            {
                label: m["nav_sponsors"](),
                link: "#",
                childs: [
                    {
                        label: m["nav_sponsors_become"](),
                        link: `/${locale}/sponsors/become-a-sponsor/`
                    },
                    {
                        label: m["nav_sponsors_our"](),
                        link: `/${locale}/sponsors/our-sponsors/`
                    }
                ]
            },
            {
                label: m["nav_links"](),
                link: "#",
                childs: [
                    {
                        label: m["nav_links_news"](),
                        link: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424",
                    },
                    {
                        label: "PyCon Cameroon",
                        link: "https://cm.pycon.org",
                    }
                ]
            }
        ];
    },
    subNavigation: [
        {
            label: "PyCon Cameroon",
            link: "https://cm.pycon.org",
            childs: []
        }
    ],
    footer: {
        copyright: "© 2026-Present Ubuntu Cameroon Community. Ubuntu and Canonical are registered trademarks of Canonical Ltd. Unless otherwise noted, content licensed under CC BY 4.0 source code under MIT.",
        contactUs: "mailto:contact@ubuntu-cm.org",
        srcRepoUrl: "https://github.com/Ubuntu-Cameroon/ubucon-cameroon-2026",
        organizers: [
            { name: "Ubuntu Cameroon Community", logoImage: UbuntuCameroonLogo.src, link: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424", desc: undefined }
            // TODO: add PyCon Cameroon here once we have their logo file
        ]
    },
    mainBanner: {
        showFootnote: true,
        buttons: (currentLocale?: Locale) => {
            const locale = currentLocale ?? baseLocale;
            return [
                {
                    label: m["mainBanner_schedule"](),
                    link: `/${locale}/programs/schedule`,
                    class: "p-button--positive",
                    target: "_self"
                },
                {
                    label: m["mainBanner_lastyear"](),
                    link: "https://discourse.ubuntu.com/t/event-report-ubucon-cameroon-x-pycon-cameroon-2026/89699",
                    class: "p-button",
                    target: "_blank"
                },
                // {
                //     label: m["nav_programs_timetable"](),
                //     link: `/${locale}/programs/timetable`,
                //     class: "p-button"
                // }
            ]
        },
        logo: UbuConCmLogo
    },
    // Indico data, only used by the (unlinked) timetable and topics pages.
    // Featured speakers on the home page come from src/data/speakers.ts.
    featuredSpeakers: {
        indicoExportUrl: "", // TODO: set once UbuCon Cameroon has an Indico event
        contributionIds: [] as number[],
    },
    topics: {
        last: {
            // TODO: set once UbuCon Cameroon has an Indico event
            cont: "",
            sessions: "",
        }
    },
    timetable: {
        halls: ["hall1", "hall2", "hall3"], // labels come from messages: Hall 1, 2, 3
        indicoExportUrl: "", // TODO: set once UbuCon Cameroon has an Indico event
        baseUrl: "https://events.canonical.com",
        showDetails: "", // TODO: set once UbuCon Cameroon has an Indico event
        difficulty: {
            beginner: [] as number[],
            intermediate: [] as number[],
            advanced: [] as number[]
        }
    },
    cityBanner: {
        cityImage: CityImage
    },
    blog: {
        rssFeedUrl: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424.rss",
        viewMoreUrl: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424",
        viewMoreUrlAlternative: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424"
    },
} satisfies WebSiteConfig;
