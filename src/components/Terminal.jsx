import { useEffect, useRef, useState } from 'react'
import { alternance, certifications, competences, maquette, profil, realisations } from '../data.js'
import { pages } from '../pages.js'
import { naviguer } from '../routeur.jsx'
import { machinesMaquette, parDate } from './outils.js'

// =====================================================================
//  EASTER EGG : un terminal caché.
//  On l'ouvre avec la touche ² (ou `), ou en cliquant 5 fois sur le nom
//  en haut de la page. La commande « reboot » affiche un écran de BIOS.
//  Un message attend aussi les curieux dans la console du navigateur (F12).
// =====================================================================

const DEPOT = 'https://github.com/menzoait/portfolio'

let messageAffiche = false
function messageConsole() {
  if (messageAffiche) return
  messageAffiche = true
  console.log(
    `%c ${profil.prenom} ${profil.nom} %c BTS SIO SISR \n\n` +
      'Tu regardes sous le capot ? Bonne idée.\n' +
      'Appuie sur ² (ou clique 5 fois sur mon nom en haut de la page) pour ouvrir le terminal.\n' +
      `Le code source : ${DEPOT}`,
    'background:#eef1f4;color:#121b24;font-weight:800;padding:2px 4px;border-radius:2px',
    'color:#45d483;font-weight:700',
  )
}

// Les dossiers pour « ls » et « cd » : le dernier morceau de l'adresse de chaque page
const dossiers = pages
  .filter((p) => p.chemin !== '/' && p.visite !== false)
  .map((p) => ({ nom: p.chemin.split('/').filter(Boolean).join('/'), chemin: p.chemin, titre: p.titre }))

const rpFormation = parDate(realisations.filter((r) => r.cadre === 'formation' && r.code))
const nombreRP = rpFormation.filter((r) => r.code.startsWith('RP')).length

// Les compétences couvertes par au moins une réalisation (les câbles branchés)
const branchees = competences.filter((c) => realisations.some((r) => r.competences.includes(c.id))).length

const COMMANDES = {
  aide: 'affiche cette liste',
  whoami: 'qui je suis',
  ls: 'liste les pages du portfolio',
  'cd <page>': 'ouvre une page (cd formation/annee-1)',
  rp: 'liste mes réalisations',
  'cat <rp|cv>': 'ouvre un compte rendu ou mon CV (cat rp12)',
  neofetch: 'la fiche technique',
  'ping <machine>': 'teste une machine de la maquette',
  date: "la date d'aujourd'hui",
  clear: "vide l'écran",
  reboot: 'redémarre la baie',
  exit: 'ferme le terminal',
}

function bienvenue() {
  return [
    { t: 'info', v: 'Menzo OS 1.0 (BTS SIO SISR), tty1' },
    { t: 'info', v: 'Tape « aide » pour la liste des commandes.' },
  ]
}

export default function Terminal() {
  const [ouvert, setOuvert] = useState(false)
  const [lignes, setLignes] = useState(bienvenue)
  const [saisie, setSaisie] = useState('')
  const [historique, setHistorique] = useState([])
  const [position, setPosition] = useState(-1)
  const [bios, setBios] = useState(false)
  const fenetre = useRef(null)
  const champ = useRef(null)
  const fin = useRef(null)

  useEffect(messageConsole, [])

  // Ouverture : touche ² ou `, ou l'évènement envoyé par l'en-tête (5 clics sur le nom)
  useEffect(() => {
    function touche(e) {
      if (e.key !== '²' && e.key !== '`') return
      const cible = e.target
      if (cible.closest?.('input, textarea, [contenteditable="true"]') && cible !== champ.current) return
      e.preventDefault()
      setOuvert((o) => !o)
    }
    const ouvrir = () => setOuvert(true)
    window.addEventListener('keydown', touche)
    window.addEventListener('ouvrir-terminal', ouvrir)
    return () => {
      window.removeEventListener('keydown', touche)
      window.removeEventListener('ouvrir-terminal', ouvrir)
    }
  }, [])

  useEffect(() => {
    const d = fenetre.current
    if (!d) return
    if (ouvert && !d.open) {
      d.showModal()
      champ.current?.focus()
    }
    if (!ouvert && d.open) d.close()
  }, [ouvert])

  useEffect(() => {
    fin.current?.scrollIntoView({ block: 'end' })
  }, [lignes])

  function ecrire(...nouvelles) {
    setLignes((l) => [...l, ...nouvelles])
  }

  function executer(texte) {
    const [cmd = '', ...args] = texte.trim().split(/\s+/)
    const arg = args.join(' ')
    const sortie = (v) => ({ t: 'sortie', v })
    const erreur = (v) => ({ t: 'erreur', v })

    switch (cmd.toLowerCase()) {
      case '':
        return []
      case 'aide':
      case 'help':
        return Object.entries(COMMANDES).map(([c, d]) => sortie(`${c.padEnd(16)}${d}`))
      case 'whoami':
        return [
          sortie(`${profil.prenom} ${profil.nom}`),
          sortie(profil.titre),
          sortie(`En alternance : ${alternance.entreprise}`),
        ]
      case 'ls':
        return [sortie(dossiers.map((d) => `${d.nom}/`).join('  '))]
      case 'cd': {
        const cible = arg.replace(/^\/|\/$/g, '').toLowerCase()
        if (!cible || cible === '~' || cible === 'accueil') {
          naviguer('/')
          setOuvert(false)
          return []
        }
        const d = dossiers.find((x) => x.nom === cible) ?? dossiers.find((x) => x.nom.startsWith(cible))
        if (!d) return [erreur(`cd: ${arg}: aucun dossier de ce nom (essaie « ls »)`)]
        naviguer(d.chemin)
        setOuvert(false)
        return []
      }
      case 'rp':
        return rpFormation.map((r) => sortie(`${r.code.padEnd(6)}${r.titre}${r.lien ? '  [pdf]' : ''}`))
      case 'cat': {
        const nom = arg.toLowerCase().replace(/\.pdf$/, '')
        if (!nom) return [erreur('cat: il manque un nom (cat rp12, cat cv)')]
        if (nom === 'cv') {
          if (!profil.cv) return [erreur('cat: cv: pas encore en ligne')]
          window.open(profil.cv, '_blank', 'noopener')
          return [sortie('Ouverture du CV dans un nouvel onglet...')]
        }
        const r = rpFormation.find((x) => x.code.toLowerCase() === nom)
        if (!r) return [erreur(`cat: ${arg}: fichier introuvable (essaie « rp »)`)]
        if (!r.lien) return [erreur(`cat: ${r.code}: pas de compte rendu en ligne`)]
        window.open(r.lien, '_blank', 'noopener')
        return [sortie(`Ouverture du compte rendu ${r.code} dans un nouvel onglet...`)]
      }
      case 'neofetch': {
        const n = machinesMaquette(maquette).length
        return [
          { t: 'logo', v: ['  ▄▄▄▄▄▄▄▄▄  ', '  █ ▪ ▪ ▪ █  ', '  █▄▄▄▄▄▄▄█  ', '  █ ▪ ▪ ▪ █  ', '  █▄▄▄▄▄▄▄█  '] },
          sortie(`${profil.prenom.toLowerCase()}@baie`),
          sortie('-----------'),
          sortie('OS        BTS SIO option SISR'),
          sortie(`Hôte      ${alternance.entreprise}`),
          sortie('Uptime    depuis septembre 2026'),
          sortie(`Paquets   ${nombreRP} RP, ${certifications.length} badges Cisco`),
          sortie(`Maquette  ${n} machines, 2 pfSense en CARP`),
          sortie(`Câbles    ${branchees}/${competences.length} compétences couvertes`),
          sortie('Shell     React 19 + Vite, sur Firebase'),
        ]
      }
      case 'ping': {
        const m = machinesMaquette(maquette).find((x) => x.nom.toLowerCase() === arg.toLowerCase())
        if (!arg) return [erreur('ping: il manque une machine (ping SRV-DC1)')]
        if (!m) return [erreur(`ping: ${arg}: hôte inconnu (machines : ${machinesMaquette(maquette).map((x) => x.nom).join(', ')})`)]
        const temps = [0.4, 0.6, 0.5, 0.7].map((t) => (t + Math.random() * 0.4).toFixed(1))
        return [
          sortie(`PING ${m.nom} : 56 octets de données`),
          ...temps.map((t, i) => sortie(`64 octets de ${m.nom} : icmp_seq=${i + 1} ttl=64 temps=${t} ms`)),
          sortie(`--- ${m.nom} : 4 paquets envoyés, 4 reçus, 0 % de perte ---`),
        ]
      }
      case 'date':
        return [sortie(new Date().toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' }))]
      case 'sudo':
        return [erreur(`${profil.prenom.toLowerCase()} n'est pas dans le fichier sudoers. Cet incident sera signalé.`)]
      case 'rm':
        return [erreur("rm: permission refusée. Le portfolio a un plan de sauvegarde (RP12) de toute façon.")]
      case 'clear':
      case 'effacer':
        setLignes([])
        return null
      case 'exit':
      case 'quitter':
        setOuvert(false)
        return []
      case 'reboot':
        setOuvert(false)
        setBios(true)
        return [sortie('Redémarrage de la baie...')]
      default:
        return [erreur(`${cmd}: commande introuvable. Tape « aide ».`)]
    }
  }

  function valider(e) {
    e.preventDefault()
    const texte = saisie
    const resultat = executer(texte)
    if (resultat !== null) ecrire({ t: 'commande', v: texte }, ...resultat)
    if (texte.trim()) setHistorique((h) => [...h, texte])
    setPosition(-1)
    setSaisie('')
  }

  // Flèches haut et bas : les commandes déjà tapées. Tab : complète le nom de la commande.
  function toucheChamp(e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (!historique.length) return
      e.preventDefault()
      const p =
        e.key === 'ArrowUp'
          ? position === -1
            ? historique.length - 1
            : Math.max(0, position - 1)
          : position === -1
            ? -1
            : position + 1
      if (p === -1 || p >= historique.length) {
        setPosition(-1)
        setSaisie('')
      } else {
        setPosition(p)
        setSaisie(historique[p])
      }
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const noms = Object.keys(COMMANDES).map((c) => c.split(' ')[0])
      const debut = saisie.trim().toLowerCase()
      const trouve = debut && noms.find((n) => n.startsWith(debut))
      if (trouve) setSaisie(`${trouve} `)
    }
  }

  return (
    <>
      <dialog
        ref={fenetre}
        className="terminal"
        aria-label="Terminal"
        onClose={() => setOuvert(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOuvert(false)
          else if (!window.getSelection()?.toString()) champ.current?.focus()
        }}
      >
        <div className="terminal-barre">
          <span className="terminal-points" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{profil.prenom.toLowerCase()}@baie: ~</span>
          <button type="button" className="terminal-fermer" onClick={() => setOuvert(false)}>
            <span aria-hidden="true">×</span>
            <span className="sr-only">Fermer le terminal</span>
          </button>
        </div>
        <div className="terminal-ecran" role="log" aria-live="polite">
          {lignes.map((l, i) =>
            l.t === 'logo' ? (
              <pre key={i} className="terminal-logo" aria-hidden="true">
                {l.v.join('\n')}
              </pre>
            ) : (
              <p key={i} className={`terminal-${l.t}`}>
                {l.t === 'commande' && <Invite />}
                {l.v}
              </p>
            ),
          )}
          <form onSubmit={valider} className="terminal-saisie" ref={fin}>
            <Invite />
            <label className="sr-only" htmlFor="terminal-champ">
              Commande
            </label>
            <input
              id="terminal-champ"
              ref={champ}
              value={saisie}
              onChange={(e) => setSaisie(e.target.value)}
              onKeyDown={toucheChamp}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck="false"
            />
          </form>
        </div>
      </dialog>
      {bios && <Bios fin={() => setBios(false)} />}
    </>
  )
}

function Invite() {
  return (
    <span className="terminal-invite" aria-hidden="true">
      {profil.prenom.toLowerCase()}@baie<span>:~$</span>{' '}
    </span>
  )
}

// L'écran de démarrage, ligne par ligne, puis retour à l'accueil.
// Échap ou un clic passent directement à la fin ; Suppr tente d'entrer dans le SETUP.
function Bios({ fin }) {
  const [n, setN] = useState(0)
  const [setup, setSetup] = useState(false)
  const machines = machinesMaquette(maquette)
  const etapes = [
    `MenzoBIOS v${new Date().getFullYear()}.12  (C) Baie U01, ENSITECH Cergy`,
    '',
    'Processeur : BTS SIO option SISR, 2 ans, alternance',
    'Test de la mémoire : 16384 Mo OK',
    '',
    'Détection des machines de la maquette...',
    ...machines.map((m) => `  ${m.nom.padEnd(16, '.')} ${m.nom.startsWith('pf') ? 'CARP' : 'OK'}`),
    '',
    `Compétences : ${branchees}/${competences.length} câbles branchés`,
    `Réalisations : ${nombreRP} RP chargées`,
    '',
    'Appuyez sur SUPPR pour entrer dans le SETUP, ÉCHAP pour passer',
    '',
    'Démarrage du portfolio...',
  ]

  useEffect(() => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (n >= etapes.length) {
      const t = setTimeout(terminer, 900)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setN(reduit ? etapes.length : n + 1), n === 0 ? 400 : 120 + Math.random() * 160)
    return () => clearTimeout(t)
  })

  useEffect(() => {
    function touche(e) {
      if (e.key === 'Escape') terminer()
      if (e.key === 'Delete') setSetup(true)
    }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  })

  function terminer() {
    fin()
    naviguer('/')
  }

  return (
    <div className="bios" role="status" onClick={terminer}>
      <pre>
        {etapes.slice(0, n).join('\n')}
        {setup && '\n\nAccès au SETUP refusé : mot de passe administrateur requis.'}
        <span className="bios-curseur" aria-hidden="true">_</span>
      </pre>
    </div>
  )
}
