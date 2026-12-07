import { maquette } from '../data.js'
import { Lien } from '../routeur.jsx'

// Schéma de la maquette : WAN, pare-feu en CARP, puis les zones LAN et SERVEURS.
// Chaque machine est un lien vers les RP qui l'ont construite (champ "rp" dans data.js).
export default function Maquette() {
  const [pf1, pf2] = maquette.pareFeu

  return (
    <figure className="maquette">
      <figcaption className="maquette-titre">
        Ma maquette d'infrastructure
        <span>Cliquez sur une machine pour voir les RP qui l'ont construite.</span>
      </figcaption>

      <div className="maq-wan">
        <strong>WAN</strong> {maquette.wan}
      </div>
      <span className="maq-vertical" aria-hidden="true" />

      <div className="maq-pare-feu">
        <Noeud machine={pf1} sombre />
        <span className="maq-trait" aria-hidden="true" />
        <span className="maq-carp">CARP</span>
        <span className="maq-trait" aria-hidden="true" />
        <Noeud machine={pf2} sombre />
      </div>
      <span className="maq-vertical" aria-hidden="true" />
      <span className="maq-fourche" aria-hidden="true" />

      <div className="maq-zones">
        {maquette.zones.map((zone) => (
          <div className="maq-zone" key={zone.nom}>
            <p className="maq-zone-nom">
              <strong>{zone.nom}</strong> <span>{zone.reseau}</span>
            </p>
            <ul>
              {zone.machines.map((m) => (
                <li key={m.nom}>
                  <Noeud machine={m} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="maquette-note">{maquette.note}</p>
    </figure>
  )
}

function Noeud({ machine, sombre }) {
  const classe = sombre ? 'maq-noeud maq-noeud-sombre' : 'maq-noeud'
  const contenu = (
    <>
      <span className="maq-led" aria-hidden="true" />
      <span className="maq-noeud-texte">
        <strong>{machine.nom}</strong>
        <small>{machine.role}</small>
      </span>
    </>
  )

  if (!machine.rp?.length) return <span className={classe}>{contenu}</span>

  const n = machine.rp.length
  return (
    <Lien
      vers={`/formation/annee-1?machine=${encodeURIComponent(machine.nom)}`}
      className={`${classe} est-lien`}
      title={`${machine.rp.join(', ')}`}
    >
      {contenu}
      <span className="maq-rp" aria-hidden="true">
        {n} RP
      </span>
      <span className="sr-only">
        {' '}
        : voir {n === 1 ? 'la RP' : `les ${n} RP`} de cette machine
      </span>
    </Lien>
  )
}
