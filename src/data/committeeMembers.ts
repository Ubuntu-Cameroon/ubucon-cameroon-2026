import ubuconLogo from "@assets/logo.svg";
import type { TranslationKey } from "../i18n/utils.ts";

type CommitteeMember = {
    name: string;
    team: string;
    role: TranslationKey[];
    profileImageUrl: string;
};

// TODO: add the UbuCon × PyCon Cameroon 2026 organizing committee.
// Example:
// {
//     name: "Full Name",
//     team: "Ubuntu Cameroon Community",
//     role: ["role_general"],
//     profileImageUrl: ubuconLogo.src
// },
export const committeeMembers: CommitteeMember[] = [
];
