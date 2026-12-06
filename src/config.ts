import * as m from "./paraglide/messages.js";
import { type Locale } from "./i18n/utils.ts";
import UbuConCmLogo from './assets/logo.svg';
import CityImage from './assets/hall.jpg';
import UbuntuCameroonLogo from "./assets/UbuntuCameroon.svg";
import { baseLocale, setLocale } from "./paraglide/runtime.js";
import type { WebSiteConfig } from "./types/config.types.ts";

export const WebsiteConfig = {
    siteTitle: "UbuCon × PyCon Cameroon 2026",
    // Short name shown next to the logo in the header: the series name and the year of
    // this edition (set in event.year below), e.g. "UbuCon Cameroon 2026".
    seriesName: "UbuCon Cameroon",
    get headerBrand() {
        return `${this.seriesName} ${this.event.year}`;
    },
    siteDescription: "Yaoundé, Cameroon | September 17–19, 2026 | UbuCon Cameroon and the first PyCon Cameroon, together",
    siteUrl: "https://2026.ubuntu-cm.org",
    // Slim notice at the top of every page. Set enabled to false for the next edition.
    // Dates of this edition, used by the schedule page (saved sessions, reminders).
    // Times on the schedule are local times at this UTC offset (Africa/Douala).
    event: {
        year: 2026,
        startDate: "2026-09-17",
        endDate: "2026-09-19",
        utcOffset: "+01:00",
        venue: "Girafe Hôtel",
        city: "Yaoundé",
    },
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
    // Right-hand menu items. Empty so the language pill and the theme toggle fit;
    // PyCon Cameroon is in the Links menu.
    subNavigation: [] as { label: string, link: string, childs: { label: string, link: string }[] }[],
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
                }
            ]
        },
        logo: UbuConCmLogo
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
