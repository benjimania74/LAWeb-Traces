import type { Groupe } from "@type/carte";

function GroupeComponent(props: {
    groupe: Groupe
}) {
    const groupe = props.groupe;
    
    return (
        <div>
            {
                groupe.cartes.length == 1 
                ? (
                    <h4>{`${groupe.cartes[0].nom} (id: ${groupe.cartes[0].idCarte} ; carte: ${groupe.cartes[0].fichier ?? "AUCUNE"})`}</h4>
                )
                : (
                    <div key={groupe.nom}>
                        <h4>{groupe.nom}</h4>
                        <div>
                            {
                                groupe.cartes.map(carte => {
                                    return (
                                        <p key={`${groupe.nom}${carte.idCarte}`}>
                                            {`${carte.nom} (id: ${carte.idCarte} ; carte: ${carte.fichier ?? "AUCUNE"})`}
                                        </p>
                                    );
                                })
                            }
                        </div>
                    </div>
                )           
            }
        </div>
    );
}

export default GroupeComponent;