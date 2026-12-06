import * as m from "./paraglide/messages.js";
import { type Locale } from "./i18n/utils.ts";
import UbuConCmLogo from './assets/logo.svg';
import CityImage from './assets/hall.jpg';
import UbuntuCameroonLogo from "./assets/UbuntuCameroon.svg";
import { baseLocale, setLocale } from "./paraglide/runtime.js";
import type { Speakers, WebSiteConfig } from "./types/config.types.ts";

export const WebsiteConfig = {
    siteTitle: "UbuCon Cameroon 2026",
    siteDescription: "Yaoundé, Cameroon | September 17–19, 2026 | Co-located with PyCon Cameroon",
    socialMedia: {
        // TODO: confirm the Ubuntu Cameroon X/Twitter handle
        "twitter": ""
    },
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
            //         {
            //             label: m["nav_programs_speakers"](),
            //             link: "https://events.canonical.com/event/126/contributions/speakers"
            //         },
            //         {
            //             label: m["nav_programs_social"](),
            //             link: "https://github.com/ubuntu-kr/ksp-toolkits/blob/master/ksp/ksp-20250809/readme.md"
            //         },
            //         {
            //             label: m["nav_programs_lunch"](),
            //             link: `/${locale}/programs/lunch`
            //         }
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
                    },
                    {
                        label: m["nav_sponsors_patrons"](),
                        link: `/${locale}/sponsors/patrons/`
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
        },
        {
            label: "🎟️",
            link: "/tickets",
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
                    label: m["nav_buy_ticket"](),
                    link: "/tickets",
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
    featuredSpeakers: {
        indicoExportUrl: "https://events.canonical.com/export/event/126.json?detail=contributions&occ=yes&pretty=yes",
        contributionIds: [] as number[],
        speakerIds: [] as Speakers,
    //     contributionIds: [27, 5, 16, 9, 2, 8],
    //     speakerIds: [
    //         { db_id: 981, user: 3035 }, { db_id: 979, user: 1123 }, { db_id: 978, user: 939 },
    //         { db_id: 986, user: 4167 }, { db_id: 952, user: 4181 }, { db_id: 532, user: 4182 },
    //         { db_id: 975, user: 4176 }, { db_id: 999, user: 836 },
    //     ],
        fullSchedulesUrl: "https://events.canonical.com/event/126/contributions/"
    },
    topics: {
        last: {
            cont: "https://events.canonical.com/export/event/126.json?detail=contributions&occ=yes&pretty=yes",
            sessions: "https://events.canonical.com/event/126/contributions/",
        }
    },
    timetable: {
        halls: ["jeju", "donghae", "dokdo"], // labels come from messages: Hall 1, 2, 3
        indicoExportUrl: "https://events.canonical.com/export/timetable/126.json",
        baseUrl: "https://events.canonical.com",
        showDetails: "https://events.canonical.com/event/126/timetable/?layout=room",
        difficulty: {
            beginner: [4, 5, 6, 8, 10, 11, 13, 18, 19, 25, 30],
            intermediate: [9, 3, 12, 2, 1],
            advanced: [20, 16]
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
