// Sponsors of UbuCon × PyCon Cameroon 2026, as listed in the joint
// event report: https://cm.pycon.org/report
// Logo files are in src/assets/sponsors/. Levels with no sponsors are hidden.

import canonicalLogo from "@assets/sponsors/ubuntu.png";
import canonicalLogoWhite from "@assets/sponsors/ubuntu_white.png";
import awsLogo from "@assets/sponsors/aws.svg";
import awsLogoWhite from "@assets/sponsors/aws_white.svg";
import apifyLogo from "@assets/sponsors/apify.svg";
import valkeyLogo from "@assets/sponsors/valkey.svg";
import valkeyLogoWhiteBg from "@assets/sponsors/valkey_white_bg.png";
import suprapayLogo from "@assets/sponsors/suprapay.webp";
import trustConsultingLogo from "@assets/sponsors/trust-consulting.jpg";
import blackPythonDevsLogo from "@assets/sponsors/black-python-devs.webp";
import chaossLogo from "@assets/sponsors/chaoss.webp";
import dsfLogo from "@assets/sponsors/django-software-foundation.webp";
import jetbrainsLogo from "@assets/sponsors/jetbrains.webp";
import jetbrainsLogoWhiteBg from "@assets/sponsors/jetbrains_white_bg.webp";
import defnaLogo from "@assets/sponsors/defna.png";
import pythonAnywhereLogo from "@assets/sponsors/pythonanywhere.svg";
// From https://cm.pycon.org/images/branding/python-cameroon-logo.webp
import pythonCameroonLogo from "@assets/sponsors/python-cameroon.webp";

export type Sponsor = {
    name: string,
    logoUrl: string,
    logoDarkTheme?: string,
    url: string,
    description: string,
    /** French description; the English one is used when missing. */
    descriptionFr?: string,
    prevSponsored?: number,
}

export type SponsorLevelName = "Diamond" | "Speaker dinner" | "Bronze" | "Community" | "Hosting" | "Partner";

type Sponsors = {
    sponsorLevelName: SponsorLevelName,
    sizeOnLargeScreen: number,
    sizeOnMediumScreen: number,
    sizeOnSmallScreen: number,
    showPopup: boolean,
    list: Sponsor[]
}[]

export const sponsors = [
    {
        sponsorLevelName: "Diamond",
        sizeOnLargeScreen: 5,
        sizeOnMediumScreen: 5,
        sizeOnSmallScreen: 4,
        showPopup: true,
        list: [
            {
                name: "Canonical",
                logoUrl: canonicalLogo.src,
                logoDarkTheme: canonicalLogoWhite.src,
                url: "https://canonical.com",
                description: "Canonical is the publisher of Ubuntu and provides open source software, security updates and support for enterprises and developers.",
            },
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Speaker dinner",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
            {
                name: "AWS",
                logoUrl: awsLogo.src,
                logoDarkTheme: awsLogoWhite.src,
                url: "https://aws.amazon.com",
                description: "Amazon Web Services is Amazon's cloud platform, and it hosted the speaker dinner of UbuCon × PyCon Cameroon 2026.",
            },
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Bronze",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
            {
                name: "Apify",
                logoUrl: apifyLogo.src,
                url: "https://apify.com",
                description: "Apify is a web scraping and automation platform, with the open source Crawlee framework and a Python SDK.",
            },
            {
                name: "Valkey",
                logoUrl: valkeyLogo.src,
                logoDarkTheme: valkeyLogoWhiteBg.src,
                url: "https://valkey.io",
                description: "Valkey is an open source, high-performance key-value datastore hosted by the Linux Foundation.",
            },
            {
                name: "SupraPay",
                logoUrl: suprapayLogo.src,
                url: "https://www.suprapay.io",
                description: "SupraPay is a fintech that helps African freelancers, creators and small businesses receive international payments.",
            },
            {
                name: "Trust Consulting",
                logoUrl: trustConsultingLogo.src,
                url: "https://www.linkedin.com/company/trust-consulting-sarl",
                description: "Trust Consulting is an IT consulting and digital services firm based in Yaoundé, Cameroon.",
            },
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Community",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
            {
                name: "Black Python Devs",
                logoUrl: blackPythonDevsLogo.src,
                url: "https://blackpythondevs.com",
                description: "Black Python Devs is a global community that supports Black developers and developers of color in the Python ecosystem.",
            },
            {
                name: "CHAOSS",
                logoUrl: chaossLogo.src,
                url: "https://chaoss.community",
                description: "CHAOSS is a Linux Foundation project that creates metrics and software to evaluate the health of open source communities.",
            },
            {
                name: "Django Software Foundation",
                logoUrl: dsfLogo.src,
                url: "https://www.djangoproject.com/foundation/",
                description: "The Django Software Foundation supports the development of the Django web framework and its community.",
            },
            {
                name: "JetBrains",
                logoUrl: jetbrainsLogo.src,
                logoDarkTheme: jetbrainsLogoWhiteBg.src,
                url: "https://www.jetbrains.com",
                description: "JetBrains makes software development tools, including the PyCharm IDE for Python.",
            },
            {
                name: "DEFNA",
                logoUrl: defnaLogo.src,
                url: "https://www.defna.org",
                description: "The Django Events Foundation North America runs DjangoCon US and funds Django events through its grants program.",
            },
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Hosting",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
            {
                name: "PythonAnywhere",
                logoUrl: pythonAnywhereLogo.src,
                url: "https://www.pythonanywhere.com",
                description: "PythonAnywhere is an online environment for developing and hosting Python applications in the browser.",
            },
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Partner",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
            {
                name: "Python Cameroon",
                logoUrl: pythonCameroonLogo.src,
                url: "https://linkedin.com/company/PythonCameroon",
                description: "Python Cameroon is the Python user group in Cameroon and the organizer of PyCon Cameroon. It co-organized UbuCon × PyCon Cameroon 2026 with Ubuntu Cameroon.",
                descriptionFr: "Python Cameroun est le groupe d'utilisateurs Python du Cameroun et l'organisateur de la PyCon Cameroon. Il a co-organisé l'UbuCon × PyCon Cameroon 2026 avec Ubuntu Cameroun.",
            },
        ] as Sponsor[]
    }
] satisfies Sponsors
