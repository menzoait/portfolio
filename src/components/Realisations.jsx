import { useEffect, useState } from 'react'
import { ateliers, competences, formation, maquette } from '../data.js'
import { machinesMaquette, parMois, trouverCompetence } from './outils.js'
import Icone from './Icone.jsx'
import FilAriane from './FilAriane.jsx'
import { realisationsFormation } from './Formation.jsx'

// La machine demandée dans l'adresse (/formation/annee-1?machine=SRV-WEB),
// quand on arrive depuis un clic sur la maquette de l'accueil.
function lireMachine() {
  const nom = new URLSearchParams(window.location.search).get('machine')
  return machinesMaquette(maquette).find((m) => m.nom === nom && m.rp?.length) ?? null
}

function useMachine() {
  const [machine, setMachine] = useState(lireMachine)
  useEffect(() => {
    const relire = () => setMachine(lireMachine())
    window.addEventListener('popstate', relire)
    return () => window.removeEventListener('popstate', relire)
  }, [])
  function effacer() {
    window.history.replaceState({}, '', window.location.pathname)
    setMachine(null)
  }
  return [machine, effacer]
}

// Page « Formation, année N » : les réalisations professionnelles (RP) de l'année,
// rangées par mois. Les filtres en haut gardent une seule compétence ;
// chaque ligne se déplie au clic pour afficher le détail.
export default function Realisations({ annee = 1 }) {
  const infos = formation.annees.find((a) => a.annee === annee)
  const toutes = realisationsFormation(annee)
  const [filtre, setFiltre] = useState(null)
  const [machine, effacerMachine] = useMachine()

  const liste = toutes.filter(
    (r) =>
      (!filtre || r.competences.includes(filtre)) && (!machine || machine.rp.includes(r.code)),
  )
  const groupes = parMois(liste)
  // Une seule RP pour cette machine : on l'ouvre directement
  const ouvrirSeule = Boolean(machine) && liste.length === 1

  // Les compétences présentes cette année, avec leur nombre de réalisations
  const filtres = competences
    .map((c) => ({ ...c, n: toutes.filter((r) => r.competences.includes(c.id)).length }))
    .filter((c) => c.n > 0)

  return (
    <section className="section" id="realisations">
      <div className="conteneur">
        <FilAriane
          etapes={[{ titre: 'Formation', vers: '/formation' }, { titre: infos?.titre ?? `Année ${annee}` }]}
        />
        <div className="section-tete">
          <h2 className="section-titre">
            Formation, {(infos?.titre ?? `année ${annee}`).toLowerCase()}
          </h2>
          <p className="section-intro">
            {infos?.periode}
            {annee === 1 && " : dans l'ordre où je les ai faites, chaque RP enrichit la même maquette, des premiers serveurs à la supervision."}
          </p>
        </div>

        {toutes.length > 0 && (
          <div className="filtres" role="group" aria-label="Filtrer par compétence">
            <button
              type="button"
              className="filtre"
              aria-pressed={filtre === null}
              onClick={() => setFiltre(null)}
            >
              Toutes <span className="filtre-n">{toutes.length}</span>
            </button>
            {filtres.map((c) => (
              <button
                type="button"
                key={c.id}
                className="filtre"
                style={{ '--c': c.couleur }}
                aria-pressed={filtre === c.id}
                onClick={() => setFiltre(filtre === c.id ? null : c.id)}
                title={c.intitule}
              >
                <span className="pastille" aria-hidden="true" />
                {c.court} <span className="filtre-n">{c.n}</span>
              </button>
            ))}
          </div>
        )}

        {machine && (
          <p className="filtre-machine" role="status">
            <span className="maq-led" aria-hidden="true" />
            <span>
              {machine.rp.length === 1 ? 'La RP qui a construit' : 'Les RP qui ont construit'}{' '}
              <strong>{machine.nom}</strong> ({machine.role})
            </span>
            <button type="button" className="filtre-effacer" onClick={effacerMachine}>
              Tout afficher
            </button>
          </p>
        )}

        {toutes.length === 0 ? (
          <p className="vide">{infos?.aVenir || 'Réalisations à venir.'}</p>
        ) : liste.length === 0 ? (
          <p className="vide">Aucune réalisation ne correspond à ce filtre.</p>
        ) : (
          groupes.map((g) => (
            <div className="mois" key={g.mois}>
              <h3 className="mois-titre">
                {g.mois.charAt(0).toUpperCase() + g.mois.slice(1)}
                <span>
                  {g.liste.length} réalisation{g.liste.length > 1 ? 's' : ''}
                </span>
              </h3>
              <ul className="realisations flux">
                {g.liste.map((r) => (
                  <Realisation r={r} key={r.code + r.titre} ouverte={ouvrirSeule} />
                ))}
              </ul>
            </div>
          ))
        )}

        {annee === 1 && ateliers.length > 0 && (
          <div className="ateliers-bloc">
            <h3>Ateliers pratiques</h3>
            <p className="ateliers-intro">
              En plus des RP, des parcours guidés validés étape par étape.
            </p>
            <ul className="ateliers">
              {ateliers.map((a) => (
                <li className="atelier" key={a.titre}>
                  <span className="flux-noeud" aria-hidden="true">
                    <Icone nom={a.icone} taille={20} />
                  </span>
                  <span className="atelier-texte">
                    <small>{a.type}</small>
                    <strong>{a.titre}</strong>
                  </span>
                  <span className="atelier-etat">
                    <span className="maq-led" aria-hidden="true" />
                    {a.niveaux}/{a.niveaux}
                    <span className="sr-only"> étapes validées</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export function Realisation({ r, ouverte = false }) {
  return (
    <li className="realisation">
      <details open={ouverte || undefined}>
        <summary>
          <span className="realisation-tuile" aria-hidden="true">
            <Icone nom={r.icone} taille={22} />
            <span className="faisceau">
              {r.competences.map((id) => (
                <span key={id} style={{ '--c': trouverCompetence(id)?.couleur }} />
              ))}
            </span>
          </span>
          <span className="realisation-entete">
            <h4 className="realisation-titre">
              {r.code && <span className="realisation-code">{r.code}</span>}
              {r.titre}
            </h4>
            <span className="realisation-meta">
              <span className="realisation-pastilles" aria-hidden="true">
                {r.competences.map((id) => {
                  const c = trouverCompetence(id)
                  return c ? <span key={id} style={{ '--c': c.couleur }} title={c.court} /> : null
                })}
              </span>
              {r.lien && (
                <span className="realisation-pdf">
                  PDF<span className="sr-only"> : compte rendu disponible</span>
                </span>
              )}
              <span className="realisation-date">{r.date}</span>
            </span>
          </span>
          <span className="chevron" aria-hidden="true" />
        </summary>

        <div className="realisation-detail">
          <p className="realisation-desc">{r.description}</p>

          {r.objectif && (
            <p className="realisation-objectif">
              <strong>Objectif : </strong>
              {r.objectif}
            </p>
          )}

          {r.etapes?.length > 0 && (
            <div className="realisation-etapes">
              <h5>Ce que j'ai fait</h5>
              <ol>
                {r.etapes.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ol>
            </div>
          )}

          <dl className="infos">
            <div>
              <dt>Contexte</dt>
              <dd>{r.contexte}</dd>
            </div>

            {r.machines?.length > 0 && (
              <div>
                <dt>Machines</dt>
                <dd>
                  <ul className="machines">
                    {r.machines.map((m) => (
                      <li key={m.nom}>
                        <span className="machine-nom">{m.nom}</span>
                        <span className="machine-os">{m.systeme}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}

            {r.outils?.length > 0 && (
              <div>
                <dt>Outils</dt>
                <dd>{r.outils.join(', ')}</dd>
              </div>
            )}

            <div>
              <dt>Compétences</dt>
              <dd>
                <ul className="liste-competences">
                  {r.competences.map((id) => {
                    const c = trouverCompetence(id)
                    if (!c) return null
                    return (
                      <li key={id} style={{ '--c': c.couleur }}>
                        <span className="pastille" aria-hidden="true" />
                        {c.intitule}
                      </li>
                    )
                  })}
                </ul>
              </dd>
            </div>
          </dl>

          {r.lien && (
            <a className="realisation-lien" href={r.lien} target="_blank" rel="noreferrer">
              <Icone nom="document" taille={18} />
              Lire le compte rendu
              <span className="realisation-lien-format">PDF</span>
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          )}
        </div>
      </details>
    </li>
  )
}
