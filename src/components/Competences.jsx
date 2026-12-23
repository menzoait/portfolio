import { outilsMaitrises } from '../data.js'
import { Lien } from '../routeur.jsx'
import Icone from './Icone.jsx'
import PanneauBrassage from './PanneauBrassage.jsx'
import FilAriane from './FilAriane.jsx'

// Page Compétences : le panneau de brassage (bloc 1 du BTS), puis les outils par famille.
export default function Competences() {
  return (
    <section className="section" id="competences">
      <div className="conteneur">
        <FilAriane etapes={[{ titre: 'Compétences' }, { titre: 'Le bilan' }]} />
        <div className="section-tete">
          <h2 className="section-titre">Compétences</h2>
        </div>

        <PanneauBrassage />

        <p className="lien-suite">
          <Lien vers="/tableau-de-synthese">
            Tableau de synthèse <span aria-hidden="true">→</span>
          </Lien>
        </p>

        <h3 className="sous-titre">Ce que j'utilise</h3>
        <ul className="outils-groupes">
          {outilsMaitrises.map((g) => (
            <li className="apparait" key={g.groupe}>
              <Icone nom={g.icone} taille={28} />
              <h4>{g.groupe}</h4>
              <ul>
                {g.outils.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
