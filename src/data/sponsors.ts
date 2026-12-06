// UbuCon Cameroon 2026 sponsors. Add each confirmed sponsor to its level
// (logo files go in src/assets/sponsors/). Levels with no sponsors are hidden.

export type Sponsor = {
    name: string,
    logoUrl: string,
    logoDarkTheme?: string,
    url: string,
    description: string,
    prevSponsored?: number,
}

type Sponsors = {
    sponsorLevelName: "Platinum" | "Gold" | "Venue" | "Bronze" | "Media" | "Community",
    sizeOnLargeScreen: number,
    sizeOnMediumScreen: number,
    sizeOnSmallScreen: number,
    showPopup: boolean,
    list: Sponsor[]
}[]

export const sponsors = [
    {
        sponsorLevelName: "Gold",
        sizeOnLargeScreen: 5,
        sizeOnMediumScreen: 5,
        sizeOnSmallScreen: 4,
        showPopup: true,
        list: [
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Venue",
        sizeOnLargeScreen: 5,
        sizeOnMediumScreen: 5,
        sizeOnSmallScreen: 4,
        showPopup: true,
        list: [
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Bronze",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Media",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
        ] as Sponsor[]
    },
    {
        sponsorLevelName: "Community",
        sizeOnLargeScreen: 3,
        sizeOnMediumScreen: 3,
        sizeOnSmallScreen: 2,
        showPopup: true,
        list: [
        ] as Sponsor[]
    }
] satisfies Sponsors
