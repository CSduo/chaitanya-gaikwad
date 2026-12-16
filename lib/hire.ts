/**
 * Dedicated production service pages.
 *
 * Search-intent map (keep each page on its own job so they do not compete):
 *  - /services/visualisation-image-production: "3D visualisation / rendering services".
 *  - HIRE_PATH: hiring intent, "hire a (freelance) 3D visualiser", "outsource rendering".
 *  - /services/visualisation/* specialisms: their own service (interiors, furniture).
 *
 * Paths live here so header, footer, sitemap, content dates and tests share one value.
 */
export const HIRE_PATH = "/hire-a-3d-visualiser";
/** Hire intent for CAD drafting ("freelance CAD drafter"). */
export const CAD_HIRE_PATH = "/hire-a-cad-drafter";
