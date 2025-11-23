export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>Comment utiliser Claude Code</h1>
        <p>Votre assistant de développement intelligent</p>
      </header>

      <section className="intro">
        <h2>Bienvenue !</h2>
        <p>
          Claude Code est un assistant de développement IA qui peut vous aider dans tous vos projets de programmation.
          Posez simplement vos questions ou demandez de l'aide en français ou en anglais, et je m'occupe du reste !
        </p>
      </section>

      <section className="capabilities">
        <div className="card">
          <span className="card-icon">💻</span>
          <h3>Développement Web</h3>
          <ul>
            <li>Créer des applications React, Next.js, Vue</li>
            <li>Sites web HTML/CSS/JavaScript</li>
            <li>Applications full-stack</li>
            <li>APIs et backends</li>
            <li>Déploiement automatique sur Vercel</li>
          </ul>
        </div>

        <div className="card">
          <span className="card-icon">🔧</span>
          <h3>Gestion de Code</h3>
          <ul>
            <li>Lire et analyser vos fichiers</li>
            <li>Modifier du code existant</li>
            <li>Déboguer et corriger des erreurs</li>
            <li>Refactoriser et optimiser</li>
            <li>Tests et validation</li>
          </ul>
        </div>

        <div className="card">
          <span className="card-icon">🚀</span>
          <h3>Automatisation</h3>
          <ul>
            <li>Commandes bash et scripts</li>
            <li>Configuration Git</li>
            <li>Installation de dépendances</li>
            <li>Build et déploiement</li>
            <li>Intégration continue</li>
          </ul>
        </div>

        <div className="card">
          <span className="card-icon">📚</span>
          <h3>Assistance & Formation</h3>
          <ul>
            <li>Expliquer du code</li>
            <li>Documenter vos projets</li>
            <li>Résoudre des problèmes</li>
            <li>Apprendre de nouvelles technologies</li>
            <li>Meilleures pratiques</li>
          </ul>
        </div>

        <div className="card">
          <span className="card-icon">🔍</span>
          <h3>Recherche & Analyse</h3>
          <ul>
            <li>Chercher dans votre codebase</li>
            <li>Analyser des fichiers</li>
            <li>Documentation en ligne</li>
            <li>Recherche web</li>
            <li>Comparaison de solutions</li>
          </ul>
        </div>

        <div className="card">
          <span className="card-icon">🗄️</span>
          <h3>Bases de Données</h3>
          <ul>
            <li>Intégration Supabase</li>
            <li>Requêtes SQL</li>
            <li>Migrations de schéma</li>
            <li>Gestion de tables</li>
            <li>Fonctions Edge</li>
          </ul>
        </div>
      </section>

      <section className="examples">
        <h2>Exemples de demandes</h2>

        <div className="example">
          <strong>Création d'application :</strong>
          "Crée-moi une application de todo list en React avec TypeScript"
        </div>

        <div className="example">
          <strong>Débogage :</strong>
          "J'ai une erreur dans mon fichier app.js, peux-tu regarder ?"
        </div>

        <div className="example">
          <strong>Refactoring :</strong>
          "Améliore le code de ma fonction getUserData pour qu'il soit plus efficace"
        </div>

        <div className="example">
          <strong>Apprentissage :</strong>
          "Explique-moi comment fonctionnent les hooks React"
        </div>

        <div className="example">
          <strong>Déploiement :</strong>
          "Déploie mon application Next.js sur Vercel"
        </div>

        <div className="example">
          <strong>Configuration :</strong>
          "Configure un projet Node.js avec Express et TypeScript"
        </div>
      </section>

      <section className="tips">
        <h2>Conseils d'utilisation</h2>

        <div className="tip">
          <strong>💡 Soyez précis :</strong> Plus votre demande est claire, meilleure sera la réponse.
          Mentionnez les technologies que vous voulez utiliser.
        </div>

        <div className="tip">
          <strong>💡 Demandez des explications :</strong> N'hésitez pas à demander "pourquoi ?" ou "comment ?"
          pour mieux comprendre les solutions proposées.
        </div>

        <div className="tip">
          <strong>💡 Itérez :</strong> Vous pouvez demander des modifications ou des améliorations
          après avoir vu une première version.
        </div>

        <div className="tip">
          <strong>💡 Contexte :</strong> Je peux lire vos fichiers existants. Dites-moi simplement
          sur quel projet vous travaillez.
        </div>

        <div className="tip">
          <strong>💡 Tests :</strong> Je peux tester le code avant de déployer pour m'assurer
          que tout fonctionne correctement.
        </div>
      </section>

      <footer className="footer">
        <p>Prêt à commencer ? Posez-moi simplement votre question !</p>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
          Claude Code - Assistant IA de développement par Anthropic
        </p>
      </footer>
    </div>
  )
}
