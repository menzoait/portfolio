import { competences, realisations } from '../data.js'

// Nombre de réalisations qui couvrent une compétence
export function compterRealisations(idCompetence) {
  return realisations.filter((r) => r.competences.includes(idCompetence)).length
}

export function texteNombre(n) {
  if (n === 0) return 'Aucune réalisation'
  if (n === 1) return '1 réalisation'
  return `${n} réalisations`
}

// Valeur de tri d'une date « JJ/MM/AAAA » (ou « 19 et 27/10/2026 » : le premier jour compte)
function valeurDate(texte = '') {
  const m = texte.match(/^(\d{1,2})\D.*?(\d{2})\/(\d{4})$/) ?? texte.match(/^(\d{1,2})\/(\d{2})\/(\d{4})$/)
  return m ? Number(m[3]) * 10000 + Number(m[2]) * 100 + Number(m[1]) : Infinity
}

// Les réalisations dans l'ordre chronologique (à date égale, l'ordre de data.js)
export function parDate(liste) {
  return [...liste].sort((a, b) => valeurDate(a.date) - valeurDate(b.date))
}

export function trouverCompetence(id) {
  return competences.find((c) => c.id === id)
}

const MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
]

// Le mois d'une date, pour ranger les réalisations : « 19 et 27/10/2026 » → « octobre 2026 »,
// « Depuis 09/2026 » → « septembre 2026 », « Novembre 2026 » → « novembre 2026 »
export function moisDe(texte = '') {
  const chiffres = texte.match(/(\d{1,2})\/(\d{4})$/)
  if (chiffres) return `${MOIS[Number(chiffres[1]) - 1]} ${chiffres[2]}`
  const lettres = texte.toLowerCase().match(new RegExp(`(${MOIS.join('|')})\\s+(\\d{4})`))
  return lettres ? `${lettres[1]} ${lettres[2]}` : 'Autres dates'
}

// Range une liste (déjà triée par date) en groupes { mois, liste }, dans l'ordre
export function parMois(liste) {
  const groupes = new Map()
  for (const r of liste) {
    const mois = moisDe(r.date)
    if (!groupes.has(mois)) groupes.set(mois, [])
    groupes.get(mois).push(r)
  }
  return [...groupes].map(([mois, l]) => ({ mois, liste: l }))
}

// Toutes les machines de la maquette (pare-feu compris), pour retrouver leurs RP
export function machinesMaquette(maquette) {
  return [...maquette.pareFeu, ...maquette.zones.flatMap((z) => z.machines)]
}

// Typographie française : un « : » ou un « ? » ne passe jamais seul à la ligne
export function insecable(texte = '') {
  return texte.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
}
