import { alternance, formation, realisations } from '../data.js'
import Icone from './Icone.jsx'
import { Lien } from '../routeur.jsx'
import FilAriane from './FilAriane.jsx'
import { Realisation } from './Realisations.jsx'

// Les missions d'une année : les réalisations dont le "cadre" vaut "pro1" ou "pro2".
export function missionsAnnee(annee) {
  const infos = alternance.annees[annee - 1]
  return infos ? realisations.filter((r) => r.cadre === infos.cadre) : []
}

// Page « Alternance » : l'entreprise et le poste, puis un accès à chaque année.
export default function Alternance() {
  if (!alternance.entreprise) return null
  const { semaine } = alternance

  return (
    <section className="section" id="alternance">
      <div className="conteneur">
        <FilAriane etapes={[{ titre: 'Alternance' }, { titre: "L'entreprise" }]} />
        <div className="section-tete">
          <h2 className="section-titre">Alternance</h2>
          <p className="section-intro">
            Entre l'école et le terrain, deux ans pour apprendre le métier
            {alternance.periode && <> ({alternance.periode})</>}.
          </p>
        </div>

        {/* La semaine type : un bloc par jour. On ne dit pas quels jours, seulement combien. */}
        <ul
          className="semaine"
          aria-label="Ma semaine"
          style={{ '--ecole': `${semaine.formation}fr`, '--entreprise': `${semaine.entreprise}fr` }}
        >
          <Jours n={semaine.formation} lieu={formation.ecole.split(',')[0]} detail="BTS SIO option SISR" />
          <Jours n={semaine.entreprise} lieu={alternance.entreprise} detail={alternance.poste} terrain />
        </ul>

        {/* La mission qui résume le mieux le terrain : le seul bloc encadré de la page */}
        {alternance.aLaUne && (
          <Lien vers={alternance.aLaUne.vers} className="a-la-une">
            <span className="a-la-une-chiffre">
              <strong>{alternance.aLaUne.chiffre}</strong>
              {alternance.aLaUne.unite}
            </span>
            <span className="a-la-une-texte">
              <strong>{alternance.aLaUne.titre}</strong>
              <span>{realisations.find((r) => r.titre === alternance.aLaUne.titre)?.description}</span>
              <span className="a-la-une-suite">
                Voir mes missions <span aria-hidden="true">→</span>
              </span>
            </span>
          </Lien>
        )}

        <div className="alternance-colonnes">
          <div>
            <h3 className="sous-titre">Mon quotidien</h3>
            <ul className="quotidien">
              {alternance.quotidien.map((q) => (
                <li key={q.titre}>
                  <span className="flux-noeud" aria-hidden="true">
                    <Icone nom={q.icone} taille={22} />
                  </span>
                  <div>
                    <h4>{q.titre}</h4>
                    <p>{q.texte}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="sous-titre">Mon service</h3>
            {alternance.presentation && <p className="service-texte">{alternance.presentation}</p>}
            <dl className="service">
              {[
                ['Direction', alternance.direction],
                ['Service', alternance.service],
                ['Lieu', alternance.lieu],
              ]
                .filter(([, valeur]) => valeur)
                .map(([titre, valeur]) => (
                  <div key={titre}>
                    <dt>{titre}</dt>
                    <dd>{valeur}</dd>
                  </div>
                ))}
            </dl>
          </div>
        </div>

        <ul className="annees">
          {alternance.annees.map((a, i) => {
            const n = missionsAnnee(i + 1).length
            return (
              <li key={a.cadre}>
                <Lien vers={`/alternance/annee-${i + 1}`} className="annee">
                  <strong>{a.titre}</strong>
                  <span>{a.periode}</span>
                  <span className={n ? 'annee-missions' : 'annee-missions est-vide'}>
                    {n ? `${n} mission${n > 1 ? 's' : ''}` : 'À venir'} <span aria-hidden="true">→</span>
                  </span>
                </Lien>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// Une partie de la semaine : ses jours, puis le lieu en dessous
function Jours({ n, lieu, detail, terrain }) {
  return (
    <li className={terrain ? 'est-terrain' : undefined} style={{ '--jours': n }}>
      <div className="semaine-jours" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <span className="semaine-duree">{n} jours par semaine</span>
      <strong>{lieu}</strong>
      <span className="semaine-detail">{detail}</span>
    </li>
  )
}

// Page « Alternance, année N » : la liste des missions, chacune dépliable.
export function AlternanceAnnee({ annee = 1 }) {
  const infos = alternance.annees[annee - 1]
  const missions = missionsAnnee(annee)

  return (
    <section className="section" id={`alternance-annee-${annee}`}>
      <div className="conteneur">
        <FilAriane
          etapes={[
            { titre: 'Alternance', vers: '/alternance' },
            { titre: infos?.titre ?? `Année ${annee}` },
          ]}
        />
        <div className="section-tete">
          <h2 className="section-titre">
            Alternance, {(infos?.titre ?? `année ${annee}`).toLowerCase()}
          </h2>
          <p className="section-intro">
            {infos?.periode && <>Ce que je fais sur le terrain, en {infos.periode}.</>}
          </p>
        </div>

        {missions.length > 0 ? (
          <ul className="realisations flux">
            {missions.map((r) => (
              <Realisation r={r} key={r.titre} />
            ))}
          </ul>
        ) : (
          <p className="vide">{infos?.aVenir || 'Missions à venir.'}</p>
        )}
      </div>
    </section>
  )
}
