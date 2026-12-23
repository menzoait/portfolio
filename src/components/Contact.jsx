import { useState } from 'react'
import { credly, profil } from '../data.js'
import Icone from './Icone.jsx'

// Page Contact : l'e-mail mis en avant (écrire ou copier l'adresse),
// puis une ligne par profil en ligne.
export default function Contact() {
  const [copie, setCopie] = useState(false)

  const profils = [
    profil.linkedin && { href: profil.linkedin, nom: 'LinkedIn', icone: 'profil' },
    profil.github && { href: profil.github, nom: 'GitHub', icone: 'code' },
    credly && { href: credly, nom: 'Credly', icone: 'badge' },
    profil.cv && { href: profil.cv, nom: 'CV', icone: 'diplome' },
  ].filter(Boolean)

  async function copierAdresse() {
    try {
      await navigator.clipboard.writeText(profil.email)
      setCopie(true)
      setTimeout(() => setCopie(false), 2500)
    } catch {
      window.location.href = `mailto:${profil.email}`
    }
  }

  return (
    <section className="section" id="contact">
      <div className="conteneur">
        <div className="section-tete">
          <h2 className="section-titre">Contact</h2>
        </div>

        <div className="contact-grille">
          <div className="contact-principal">
            <p className="contact-accroche">On en parle ?</p>

            <div className="contact-mail">
              <span className="flux-noeud" aria-hidden="true">
                <Icone nom="mail" taille={24} />
              </span>
              <a className="contact-adresse" href={`mailto:${profil.email}`}>
                {/* Si l'adresse doit passer à la ligne, elle se coupe après le @ */}
                {profil.email.split('@')[0]}@<wbr />
                {profil.email.split('@')[1]}
              </a>
            </div>

            <div className="contact-actions">
              <a className="bouton bouton-principal bouton-icone" href={`mailto:${profil.email}`}>
                <Icone nom="mail" taille={18} />
                Écrire un e-mail
              </a>
              <button
                type="button"
                className={copie ? 'bouton bouton-icone est-copie' : 'bouton bouton-icone'}
                onClick={copierAdresse}
              >
                <Icone nom={copie ? 'valide' : 'copier'} taille={18} />
                {copie ? 'Adresse copiée' : "Copier l'adresse"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copie ? 'Adresse e-mail copiée' : ''}
              </span>
            </div>
          </div>

          {profils.length > 0 && (
            <div className="contact-panneau">
              <ul>
                {profils.map((p) => (
                  <li key={p.nom}>
                    <a className="contact-port" href={p.href} target="_blank" rel="noreferrer">
                      <Icone nom={p.icone} taille={24} />
                      <strong>{p.nom}</strong>
                      <span className="contact-port-fleche" aria-hidden="true">
                        ↗
                      </span>
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
