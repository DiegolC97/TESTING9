import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Welcome to <span className={styles.highlight}>TESTTEST</span>
        </h1>
        <p className={styles.description}>
          A modern, production-ready web application built with Next.js,
          TypeScript, and Node.js
        </p>
        <div className={styles.grid}>
          <a
            href="https://nextjs.org/docs"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Documentation →</h2>
            <p>Find in-depth information about Next.js features and API.</p>
          </a>
          <a
            href="https://nextjs.org/learn"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Learn →</h2>
            <p>Learn about Next.js in an interactive course with quizzes!</p>
          </a>
          <a
            href="https://vercel.com/templates"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Templates →</h2>
            <p>Explore starter templates for Next.js.</p>
          </a>
          <a
            href="https://vercel.com/new"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Deploy →</h2>
            <p>Deploy your Next.js app instantly with Vercel.</p>
          </a>
        </div>
      </div>
    </main>
  );
}
