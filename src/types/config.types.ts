import { type Locale } from "../i18n/utils.ts";

export interface SubMenuItem {
    link: string;
    label: string;
}

export type WebSiteConfig = {
    siteTitle: string;
    /** Series name, e.g. "UbuCon Cameroon". */
    seriesName: string;
    /** Header text next to the logo: seriesName + event year. */
    readonly headerBrand: string;
    siteDescription: string;
    siteUrl: string;
    event: {
        year: number;
        /** ISO dates, local to the venue. */
        startDate: string;
        endDate: string;
        /** UTC offset of the venue, e.g. "+01:00". */
        utcOffset: string;
        venue: string;
        city: string;
    };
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
    cityBanner: {
        cityImage: ImageMetadata | string;
    };
    blog: {
        rssFeedUrl: string;
        viewMoreUrl: string;
        viewMoreUrlAlternative: string;
    };
}