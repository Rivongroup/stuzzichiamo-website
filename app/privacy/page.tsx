import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Informativa sul trattamento dei dati personali di Stuzzichiamo.",
}

const sections = [
  {
    title: "1. Titolare del trattamento",
    content:
      "Il titolare del trattamento dei dati personali è Stuzzichiamo, con sede in Viale Monastir 36, 09122 Cagliari (CA), contattabile all'indirizzo email info@stuzzichiamo.it o al numero +39 327 212 4658.",
  },
  {
    title: "2. Dati raccolti",
    content:
      "Raccogliamo esclusivamente i dati che l'utente fornisce volontariamente tramite il modulo di contatto presente sul sito: nome, numero di telefono, indirizzo email e il contenuto del messaggio. Non raccogliamo dati sensibili né effettuiamo profilazioni automatizzate.",
  },
  {
    title: "3. Finalità del trattamento",
    content:
      "I dati forniti vengono utilizzati esclusivamente per rispondere alle richieste di informazioni, preventivi o prenotazioni inviate dall'utente. Non utilizziamo i dati per finalità di marketing senza esplicito consenso.",
  },
  {
    title: "4. Base giuridica",
    content:
      "Il trattamento dei dati avviene sulla base del consenso esplicito dell'utente, espresso al momento dell'invio del modulo di contatto, ai sensi dell'art. 6, par. 1, lett. a) del Regolamento UE 2016/679 (GDPR).",
  },
  {
    title: "5. Conservazione dei dati",
    content:
      "I dati personali vengono conservati per il tempo strettamente necessario a gestire la richiesta dell'utente e, successivamente, per un periodo non superiore a 12 mesi, salvo obblighi di legge.",
  },
  {
    title: "6. Condivisione con terze parti",
    content:
      "I dati non vengono ceduti, venduti né condivisi con terze parti, ad eccezione dei servizi tecnici necessari al funzionamento del sito (es. servizio di inoltro email). Tali fornitori agiscono in qualità di responsabili del trattamento e sono vincolati a trattare i dati nel rispetto del GDPR.",
  },
  {
    title: "7. Diritti dell'interessato",
    content:
      "L'utente ha il diritto di accedere ai propri dati, richiederne la rettifica o la cancellazione, opporsi al trattamento e richiedere la portabilità dei dati. Per esercitare questi diritti è possibile scrivere a info@stuzzichiamo.it. L'utente ha inoltre il diritto di proporre reclamo all'Autorità Garante per la protezione dei dati personali (www.garanteprivacy.it).",
  },
  {
    title: "8. Cookie",
    content:
      "Questo sito utilizza esclusivamente cookie tecnici necessari al corretto funzionamento delle pagine. Non vengono utilizzati cookie di profilazione o di tracciamento di terze parti.",
  },
  {
    title: "9. Modifiche alla presente informativa",
    content:
      "Ci riserviamo il diritto di aggiornare questa informativa in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina con indicazione della data di aggiornamento. Si consiglia di consultare periodicamente questa pagina.",
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pt-28 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">

        {/* Header */}
        <div className="mb-12">
          <p className="text-sm text-primary font-medium uppercase tracking-widest mb-3">
            Informativa legale
          </p>
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-sm">
            Ultimo aggiornamento: aprile 2025
          </p>
          <div className="mt-6 h-px bg-border" />
        </div>

        {/* Intro */}
        <p className="text-muted-foreground leading-relaxed mb-10">
          La presente informativa descrive come Stuzzichiamo raccoglie, utilizza e protegge i dati personali degli utenti che visitano il sito web o che inviano richieste tramite i moduli di contatto, in conformità al Regolamento Generale sulla Protezione dei Dati (GDPR — Regolamento UE 2016/679) e alla normativa italiana vigente.
        </p>

        {/* Sections */}
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold text-foreground mb-3">
                {section.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom divider + back link */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Stuzzichiamo. Tutti i diritti riservati.
          </p>
          <Link
            href="/"
            className="text-sm text-primary hover:underline font-medium"
          >
            Torna alla home
          </Link>
        </div>
      </div>
    </div>
  )
}
