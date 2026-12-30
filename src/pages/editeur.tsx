import GroupeComponent from '@components/editeur/groupes';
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
                                <li key={grp.nom}>
                                    <GroupeComponent groupe={grp}/>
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