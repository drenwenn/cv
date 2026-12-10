// Pour le score Ecoindex, la page garde le moins d'éléments HTML possible :
// pas de <section>, <ul> ou <li> ; les listes sont des lignes de texte (classes .lignes et .puces).

function Titre({ children }: { children: React.ReactNode }) {
  return <h2 className="titre mt-12 mb-5 text-2xl font-bold first:mt-0">{children}</h2>;
}

// Un bloc d'expérience, de projet ou de formation, séparé du précédent par un trait fin
// (sauf le premier d'une section).
function Entree({
  titre,
  date,
  sousTitre,
  points,
}: {
  titre: string;
  date: string;
  sousTitre?: string;
  points?: string[];
}) {
  return (
    <>
      <h3 className="mt-6 border-t border-line pt-6 text-xl font-bold text-foreground [h2+&]:mt-0 [h2+&]:border-0 [h2+&]:pt-0">
        {titre}
      </h3>
      <p className="text-sm text-subtle">{sousTitre ? `${sousTitre} · ${date}` : date}</p>
      {points && <p className="puces mt-3">{points.map((p) => `• ${p}`).join("\n")}</p>}
    </>
  );
}

export default function Home() {
  return (
    <>
      <header className="border-b border-line px-6 pt-10 pb-10 sm:px-12 sm:pt-14">
        <p className="text-sm font-bold uppercase tracking-[0.1em] text-subtle">
          En recherche de stage · 14 semaines · du 15 mars au 19 juin 2027
        </p>
        <h1 className="titre mt-3 text-5xl leading-tight font-bold sm:text-6xl">
          Gauthier De Massary
        </h1>
        <p className="mt-4 text-xl font-medium text-subtle sm:text-2xl">
          Étudiant en BUT Informatique · IUT de Lens
        </p>
        <p className="mt-6 max-w-2xl text-lg">
          En troisième année, je recherche un stage en développement informatique, de préférence
          en développement web. Touche-à-tout, j&apos;aime développer de nouveaux outils, du
          logiciel jusqu&apos;aux interfaces web modernes.
        </p>
        <p className="mt-6 font-medium leading-loose text-foreground">
          <a href="tel:+33769543274">07 69 54 32 74</a> ·{" "}
          <a href="mailto:demassary.gauthier@gmail.com">demassary.gauthier@gmail.com</a> ·
          Métropole lilloise · Permis B
        </p>
      </header>

      {/* Deux colonnes sur ordinateur, une seule sur mobile */}
      <main className="grid gap-12 px-6 py-10 sm:px-12 sm:py-12 md:grid-cols-[14rem_1fr]">
        <div>
          <Titre>Compétences</Titre>
          <p className="font-medium leading-loose text-foreground">
            Java · Python · Flask · SQL · MongoDB · HTML &amp; CSS · PHP · JavaScript · Bash
          </p>

          <Titre>Langues</Titre>
          <p className="lignes">
            {"Français – langue maternelle\nAnglais – B2 / C1\nAllemand – B1"}
          </p>

          <Titre>Centres d&apos;intérêt</Titre>
          <p className="lignes">
            {
              "Dessin et art numérique\nEsthétique et design\nNouvelles technologies\nPratique sportive\nPhotographie"
            }
          </p>

          <Titre>Liens</Titre>
          <p className="lignes font-medium">
            <a href="https://gauthierdemassary.me">Portfolio</a>
            {"\n"}
            <a href="https://github.com/Gauthier-DeMassary">GitHub</a>
            {"\n"}
            <a href="https://fr.linkedin.com/in/gauthier-de-massary-626583386">LinkedIn</a>
          </p>
        </div>

        <div>
          <Titre>Expériences</Titre>
          <Entree
            titre="Stage – Développeur web full-stack"
            date="avril – juin 2026"
            sousTitre="IUT de Lens (Université d'Artois), en binôme"
            points={[
              "Conception et développement d'une application web de suivi de l'insertion professionnelle des diplômés.",
              "Création d'un import des données Apogée avec validation des fichiers et optimisation des performances.",
              "Intégration des API INSEE Sirene et France Travail, formulaire sécurisé conforme au RGPD.",
              "Utilisation de Laravel, Angular et PostgreSQL, tests automatisés (Pest, Playwright) et Git en binôme.",
              "Déploiement de l'application sur le serveur de l'IUT (configuration PHP, proxy, envoi des mails).",
              "Collecte des réponses des diplômés par liens sécurisés à durée limitée et code d'accès.",
            ]}
          />

          <Titre>Projets</Titre>
          <Entree
            titre="Glassify"
            date="septembre 2026"
            sousTitre="Projet personnel"
            points={[
              "Conception et développement d'une application mobile multiplateforme de streaming de musique.",
              "Création d'une interface de lecteur de musique basée sur le « Glassmorphism ».",
              "Utilisation de Flutter et Dart, intégration technique des API Spotify et Google.",
            ]}
          />
          <Entree
            titre="Synthétiseur musical"
            date="octobre 2025"
            sousTitre="Projet universitaire de groupe"
            points={[
              "Conception d'un synthétiseur musical en Java, basé sur une architecture robuste utilisant de nombreux patrons de conception.",
              "Implémentation d'une interface en ligne de commande avec Picocli pour permettre l'analyse de fichiers MusicXML et la génération de fichiers audio en .wav.",
              "Utilisation de Gradle pour la gestion du projet et de JUnit pour les tests unitaires.",
              "Développement mené en suivant une méthodologie agile pour une gestion de projet itérative et collaborative.",
            ]}
          />

          <Titre>Formation</Titre>
          <Entree titre="BUT Informatique" date="2024 – 2027" sousTitre="IUT de Lens" />
          <Entree titre="Certification Cambridge First" date="2023" sousTitre="Passé en indépendant" />
          <Entree
            titre="Baccalauréat général"
            date="2023"
            sousTitre="Options Mathématiques et Numérique & Sciences de l'Informatique"
          />
        </div>
      </main>
    </>
  );
}
