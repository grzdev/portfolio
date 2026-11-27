import { writable } from "svelte/store";

export const CV_URL = "/Dami_Oyeniyi_CV.pdf";
export const CV_FILENAME = "Dami_Oyeniyi_CV.pdf";

export const cvModalOpen = writable(false);

export function openCvModal() {
  cvModalOpen.set(true);
}

export function closeCvModal() {
  cvModalOpen.set(false);
}
