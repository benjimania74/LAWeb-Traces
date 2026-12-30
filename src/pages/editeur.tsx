import '@styles/editeur.css';

import { groupesCartes, setGroupesCartes } from "@utils/config";
import { useState } from 'react';

function Editeur() {
    const [groupes, setGroupes] = useState(groupesCartes);
    return (
        <div id="editeur">
            <div id="editeur-bandeau">
                <h2>Editeur</h2>
                <button>
                    Importer / Exporter
                </button>
            </div>
            <div>
                <h3>Groupes de cartes:</h3>
                <ul>
                    {
                    groupes.map(grp => {
                        return (
                            <li>
                                {
                                grp.cartes.length == 1 
                                ? (
                                    <h4>{`${grp.cartes[0].nom} (id: ${grp.cartes[0].idCarte} ; carte: ${grp.cartes[0].fichier ?? "AUCUNE"})`}</h4>
                                )
                                : (
                                    <div key={grp.nom}>
                                        <h4>{grp.nom}</h4>
                                        <div>
                                            {
                                                grp.cartes.map(carte => {
                                                    return (
                                                        <p key={`${grp.nom}${carte.idCarte}`}>
                                                            {`${carte.nom} (id: ${carte.idCarte} ; carte: ${carte.fichier ?? "AUCUNE"})`}
                                                        </p>
                                                    );
                                                })
                                            }
                                        </div>
                                    </div>
                                )
                                }
                            </li>
                        );
                    })
                    }
                </ul>
            </div>
        </div>
    );
}

export default Editeur;