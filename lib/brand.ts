import { getBrand } from "./content";

const brand = getBrand();

export const SITE_NAME = brand.siteName;
export const ASSESSMENT_NAME = brand.assessmentName;
export const ASSESSMENT_TAGLINE = brand.assessmentTagline;
export const PAGE_TITLE = `${ASSESSMENT_NAME} | ${SITE_NAME}`;
