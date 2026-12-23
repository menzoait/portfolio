import { useState } from 'react'
import { veille } from '../data.js'
import { insecable } from './outils.js'
import Icone from './Icone.jsx'

// Le nombre d'articles visibles avant de cliquer sur « Voir les autres »
const VISIBLES = 3

// Page Veille : le sujet, la démarche en quatre icônes, puis les articles.
// Le résumé d'un article s'ouvre quand on clique sur son titre.
export default function Veille() {
  const [tout, setTout] = useState(false)
  const articles = tout ? veille.articles : veille.articles.slice(0, VISIBLES)
  const reste = veille.articles.length - VISIBLES

  return (
    <section className="section" id="veille">
      <div className="conteneur">
        <div className="section-tete">
          <h2 className="section-titre">Veille technologique</h2>
          <p className="section-intro">{veille.sujet}</p>
        </div>

        {veille.demarche?.length > 0 && (
          <ol className="demarche" aria-label="Ma démarche">
            {veille.demarche.map((e) => (
              <li key={e.titre}>
                <Icone nom={e.icone} taille={36} />
                {e.titre}
              </li>
            ))}
          </ol>
        )}

        {articles.length > 0 && (
          <>
            <h3 className="sous-titre">Derniers articles</h3>
            <ul className="articles">
              {articles.map((a) => (
                <li className="apparait" key={a.url || a.titre}>
                  <details>
                    <summary>
                      <span className="article-date">{a.date}</span>
                      <strong>{insecable(a.titre)}</strong>
                      <span className="chevron" aria-hidden="true" />
                    </summary>
                    <div className="article-detail">
                      <p>{insecable(a.resume)}</p>
                      {a.url && (
                        <a href={a.url} target="_blank" rel="noreferrer">
                          Lire l'article, {a.source} <span aria-hidden="true">↗</span>
                          <span className="sr-only"> (nouvel onglet)</span>
                        </a>
                      )}
                    </div>
                  </details>
                </li>
              ))}
            </ul>
            {reste > 0 && !tout && (
              <button type="button" className="bouton articles-plus" onClick={() => setTout(true)}>
                {reste === 1 ? "Voir l'autre article" : `Voir les ${reste} autres`}
              </button>
            )}
          </>
        )}

        {veille.sources.length > 0 && (
          <>
            <h3 className="sous-titre">Mes sources</h3>
            <ul className="veille-sources">
              {veille.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.nom}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
