import type { Groupe } from "@type/carte";

import "@styles/groupe.component.css";

function GroupeComponent(props: {
    groupe: Groupe
}) {
    const groupe = props.groupe;

    return (
        <div className="composantGroupe" id={`groupe${groupe.nom}`}>
            {
                groupe.cartes.length != 1 
                    ? <p 
                        onClick={() => {
                            document.getElementById(`groupe${groupe.nom}`)?.classList.toggle("pliee");
                        }}
                    ><b>({groupe.cartes.length}) </b>{groupe.nom}</p>
                    : ""
            }
            {
                groupe.cartes.map(carte => {
                    return (
                        <p 
                            key={`${groupe.nom}${carte.idCarte}`} 
                            className="cachable"
                        >
                            {`${carte.nom} (id: ${carte.idCarte} ; carte: ${carte.fichier ?? "AUCUNE"})`}
                        </p>
                    )
                })
            }
        </div>
    )
}

export default GroupeComponent;