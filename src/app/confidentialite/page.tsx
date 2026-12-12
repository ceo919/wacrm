import type { Metadata } from 'next'

// Public page (not listed in middleware protectedPaths) — required by Meta
// as the app's privacy-policy and data-deletion URL.
export const metadata: Metadata = {
  title: 'Politique de confidentialité — UPGRADE Agency',
  description:
    'Politique de confidentialité du CRM WhatsApp d’UPGRADE Agency et instructions de suppression des données.',
}

const UPDATED = '12 décembre 2026'

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-16 space-y-8 leading-relaxed">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold">Politique de confidentialité</h1>
          <p className="text-muted-foreground">
            CRM WhatsApp d’UPGRADE Agency — dernière mise à jour : {UPDATED}
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Qui sommes-nous</h2>
          <p>
            Ce service est exploité par <strong>UPGRADE Agency</strong>, agence de marketing digital
            immatriculée au Sénégal (RC SN.DKR.2021.A.15192, NINEA 008557144), dont le siège est situé
            Liberté 04, Villa N° 5216, deux voies allée SR Ababacar Sy, Dakar, Sénégal.
          </p>
          <p>
            Contact : <a className="underline" href="mailto:contac@up-grade.agency">contac@up-grade.agency</a> —
            Tél. +221 33 801 85 85 — <a className="underline" href="https://www.up-grade.agency">www.up-grade.agency</a>
          </p>
          <p>
            UPGRADE Agency utilise ce CRM pour échanger avec ses clients et prospects via l’API WhatsApp
            Business de Meta. UPGRADE Agency est responsable du traitement des données décrites ci-dessous.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Données collectées</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Données de contact</strong> : numéro de téléphone WhatsApp, nom de profil WhatsApp et,
              si vous nous les communiquez, nom, e-mail et entreprise.
            </li>
            <li>
              <strong>Contenu des échanges</strong> : messages, médias (photos, vidéos, notes vocales,
              documents) et réponses aux boutons que vous nous envoyez, ainsi que nos réponses.
            </li>
            <li>
              <strong>Données techniques</strong> : statuts de distribution et de lecture des messages, dates
              et heures des échanges, et la publicité ou publication d’origine si vous nous contactez depuis
              une publicité « clic vers WhatsApp ».
            </li>
          </ul>
          <p>Nous ne collectons pas de données bancaires ni de mots de passe via WhatsApp.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Utilisation des données</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>répondre à vos demandes et assurer le suivi commercial et le service client ;</li>
            <li>vous envoyer des informations ou offres, uniquement si vous avez accepté de les recevoir ;</li>
            <li>organiser le travail de notre équipe (attribution des conversations, notes internes) ;</li>
            <li>
              le cas échéant, proposer des réponses automatiques ou des brouillons de réponse à l’aide d’un
              assistant d’intelligence artificielle, toujours sous le contrôle de notre équipe.
            </li>
          </ul>
          <p>Nous ne vendons ni ne louons vos données personnelles.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Prestataires et hébergement</h2>
          <p>Vos données sont traitées par les prestataires techniques suivants, pour notre compte :</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Meta Platforms</strong> (WhatsApp Business Platform) pour l’acheminement des messages ;</li>
            <li><strong>Supabase</strong> pour la base de données et le stockage des fichiers (serveurs en Europe) ;</li>
            <li><strong>Vercel</strong> pour l’hébergement de l’application ;</li>
            <li>
              le cas échéant, un fournisseur de modèles d’intelligence artificielle, pour les fonctions
              d’assistance à la rédaction.
            </li>
          </ul>
          <p>
            Ces prestataires peuvent être situés hors du Sénégal. Nous ne leur transmettons que les données
            nécessaires au service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Durée de conservation</h2>
          <p>
            Les conversations et données de contact sont conservées pendant la durée de la relation
            commerciale, puis au maximum 3 ans après le dernier échange, sauf obligation légale contraire.
            Les fichiers reçus peuvent être supprimés plus tôt.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Sécurité</h2>
          <p>
            L’accès au CRM est réservé aux membres autorisés de notre équipe, avec authentification et
            gestion des rôles. Les échanges sont chiffrés en transit et les clés d’accès sont chiffrées au repos.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Vos droits</h2>
          <p>
            Conformément à la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données
            à caractère personnel, vous disposez d’un droit d’accès, de rectification, d’opposition et de
            suppression de vos données. Vous pouvez également saisir la Commission de Protection des Données
            Personnelles (CDP) du Sénégal.
          </p>
          <p>
            Pour ne plus recevoir de messages, répondez simplement « STOP » sur WhatsApp ou bloquez notre numéro.
          </p>
        </section>

        <section id="suppression" className="space-y-3">
          <h2 className="text-xl font-semibold">8. Supprimer vos données</h2>
          <p>Pour demander la suppression de vos données :</p>
          <ol className="list-decimal pl-6 space-y-1">
            <li>
              écrivez à <a className="underline" href="mailto:contac@up-grade.agency">contac@up-grade.agency</a>{' '}
              ou envoyez « SUPPRIMER MES DONNÉES » sur notre WhatsApp ;
            </li>
            <li>indiquez le numéro de téléphone concerné ;</li>
            <li>
              nous supprimons votre fiche contact, vos conversations et vos fichiers dans un délai de
              30 jours, et vous le confirmons.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">9. Modifications</h2>
          <p>
            Nous pouvons mettre à jour cette politique. La date de dernière mise à jour figure en haut de
            cette page.
          </p>
        </section>
      </article>
    </main>
  )
}
