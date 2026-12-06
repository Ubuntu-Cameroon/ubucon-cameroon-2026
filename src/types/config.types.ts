import { type Locale } from "../i18n/utils.ts";

export interface SubMenuItem {
    link: string;
    label: string;
}

export type WebSiteConfig = {
    siteTitle: string;
    siteDescription: string;
    siteUrl: string;
    eventEndedNotice: {
        enabled: boolean;
        reportUrl: string;
    };
    pastEditions: Array<{
        year: number;
        url: string;
    }>;
    community: {
        discourseUrl: string;
        email: string;
        githubUrl: string;
        logoWorksUrl: string;
    };
    socialMedia: {
        linkedin: string;
        whatsapp: string;
        /** X/Twitter handle without @ */
        twitter?: string;
    };
    indicoBase: string,
    faviconPath: string;
    navigation: (locale: Locale) => Array<{
        label: string;
        link: string;
        childs?: SubMenuItem[];
    }>;
    subNavigation: Array<{
        label: string;
        link: string;
        childs?: SubMenuItem[];
    }>;
    footer: {
        copyright: string;
        contactUs: string;
        srcRepoUrl: string;
        organizers: Array<{
            name: string;
            logoImage: string;
            link: string;
            desc?: string;
        }>;
    };
    mainBanner: {
        showFootnote: boolean;
        buttons: (locale: Locale) => Array<{
            label: string;
            link: string;
            class?: string;
            target?: string;
        }>;
        logo: ImageMetadata | string;
    };
    featuredSpeakers: {
        indicoExportUrl: string;
        contributionIds: number[];
    };
    topics: {
        last: {
            cont: string,
            sessions: string
        }
    }
    timetable: {
        halls: string[];
        indicoExportUrl: string;
        baseUrl: string;
        showDetails: string;
        difficulty: {
            beginner: number[];
            intermediate: number[];
            advanced: number[];
        };
    };
    cityBanner: {
        cityImage: ImageMetadata | string;
    };
    blog: {
        rssFeedUrl: string;
        viewMoreUrl: string;
        viewMoreUrlAlternative: string;
    };
}