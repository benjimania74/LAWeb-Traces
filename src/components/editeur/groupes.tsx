import type { Groupe } from "@type/carte";

function GroupeComponent(props: {
    groupe: Groupe
}) {
    const groupe = props.groupe;

    return (
        <div>
            {
                groupe.cartes.length != 1 
                    ? <p>{groupe.nom}</p>
                    : ""
            }
            {
                groupe.cartes.map(carte => {
                    return (
                        <p key={`${groupe.nom}${carte.idCarte}`}>
                            {`${carte.nom} (id: ${carte.idCarte} ; carte: ${carte.fichier ?? "AUCUNE"})`}
                        </p>
                    )
                })
            }
        </div>
    )
}

export default GroupeComponent;