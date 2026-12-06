// Speakers of the UbuCon Cameroon day of UbuCon × PyCon Cameroon 2026 (Day 2, September 18).
// Source: https://cm.pycon.org/2026/en/agenda and https://cm.pycon.org/2026/en/speakers (copied on 2026-12-06).
// Photos are from cm.pycon.org, resized to 400 px.

import photoAdonisSimo from "@assets/speakers/adonis-simo.jpg";
import photoMuluhAzinwiSuccessNdahiLi from "@assets/speakers/muluh-azinwi-success-ndahi-li.jpg";
import photoEdmondMakolle from "@assets/speakers/edmond-makolle.jpg";
import photoSteveYonkeu from "@assets/speakers/steve-yonkeu.jpg";
import photoDanieleProcida from "@assets/speakers/daniele-procida.jpg";
import photoPedroLeaoDaCruz from "@assets/speakers/pedro-leao-da-cruz.jpg";
import photoJeanMarcWogue from "@assets/speakers/jean-marc-wogue.jpg";
import photoArianeDjeupangJ from "@assets/speakers/ariane-djeupang-j.jpg";

export interface FeaturedSpeaker {
    name: string;
    /** Speaker page on cm.pycon.org */
    pyconId: string;
    photo?: ImageMetadata;
    talks: { title: string; pyconId: string }[];
}

export const pyconSpeakerBaseUrl = "https://cm.pycon.org/2026/en/speakers/";

export const ubuconSpeakers: FeaturedSpeaker[] = [
    { name: "Adonis Simo", pyconId: "adonis-simo", photo: photoAdonisSimo, talks: [{ title: "Building a SaaS in Africa to the World", pyconId: "keynote-building-a-saas-in-africa-to-the-world" }] },
    { name: "Muluh Azinwi Success Ndahi'li", pyconId: "muluh-azinwi-success-ndahi-li", photo: photoMuluhAzinwiSuccessNdahiLi, talks: [{ title: "Built by Us: A Cameroonian's Roadmap to Open Source", pyconId: "built-by-us-a-cameroonian-s-roadmap-to-open-source" }] },
    { name: "Edmond Makolle", pyconId: "edmond-makolle", photo: photoEdmondMakolle, talks: [{ title: "Django + Valkey: Caching, Sessions & Real-Time the Open-Source Way", pyconId: "valkey-in-django" }] },
    { name: "Steve Yonkeu", pyconId: "steve-yonkeu", photo: photoSteveYonkeu, talks: [{ title: "Django + Valkey: Caching, Sessions & Real-Time the Open-Source Way", pyconId: "valkey-in-django" }] },
    { name: "Daniele Procida", pyconId: "daniele-procida", photo: photoDanieleProcida, talks: [{ title: "Career Success & The Next 10 Years", pyconId: "career-success-the-next-10-years" }, { title: "Jobs and Early-Career Success", pyconId: "jobs-and-early-career-success" }] },
    { name: "Pedro Leão da Cruz", pyconId: "pedro-leao-da-cruz", photo: photoPedroLeaoDaCruz, talks: [{ title: "Beyond the Spreadsheet: Stand Out by Mastering Google Workspace AI", pyconId: "beyond-the-spreadsheet-google-workspace-ai" }] },
    { name: "Jean Marc Wogue", pyconId: "jean-marc-wogue", photo: photoJeanMarcWogue, talks: [{ title: "Authentification 2FA : TOTP avec Django", pyconId: "authentification-2fa-totp-avec-django" }] },
    { name: "Ariane Djeupang J", pyconId: "ariane-djeupang-j", photo: photoArianeDjeupangJ, talks: [{ title: "Open Documentation Academy", pyconId: "open-documentation-academy" }] },
];
