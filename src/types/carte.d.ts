export type CarteGroupe = {
    idCarte: number,
    nom: string,
    fichier: string?
}

export type Groupe = {
    nom: string,
    cartes: Array<CarteGroupe>
}