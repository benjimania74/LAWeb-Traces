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
                {
                groupes.map(grp => {
                    return (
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
                    );
                })
                }
            </div>
        </div>
    );
}

export default Editeur;