import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import PostCard from './PostCard';
import {tema, articulosDe} from './siteData';
import styles from './Pages.module.css';

/** Page of one topic: what it covers and the articles about it. */
export default function TemaPage({slug}) {
  const t = tema(slug);
  const entries = articulosDe(slug);
  return (
    <Layout title={`${t.name} · Temas`} description={t.text}>
      <main className={styles.narrow}>
        <Link className={styles.back} to="/temas">
          ← Todos los temas
        </Link>
        <p className={styles.eyebrow}>Tema</p>
        <h1 className={styles.title} style={{borderLeft: `6px solid var(--tema-${slug})`, paddingLeft: '0.8rem'}}>
          {t.name}
        </h1>
        <p className={styles.lead}>{t.text}</p>
        <h2 className={styles.h2}>
          {entries.length === 0 ? 'Aún no hay artículos' : entries.length === 1 ? '1 artículo' : `${entries.length} artículos`}
        </h2>
        {entries.length === 0 ? (
          <p className={styles.empty}>Pronto habrá artículos sobre este tema.</p>
        ) : (
          <div className={styles.list}>
            {entries.map((post) => (
              <PostCard key={post.url} post={post} />
            ))}
          </div>
        )}
      </main>
    </Layout>
  );
}
