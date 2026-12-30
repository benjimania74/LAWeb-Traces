import type { Groupe } from "@type/carte";

export let groupesCartes: Array<Groupe> = JSON.parse(window.localStorage.getItem("groupes") ?? "[]");

export function setGroupesCartes(groupesCartes: Array<Groupe>) {
    window.localStorage.setItem("groupes", JSON.stringify(groupesCartes));
};