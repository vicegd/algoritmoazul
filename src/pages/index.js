import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import PostCard from '@site/src/components/PostCard';
import {articulos, temas, articulosDe} from '@site/src/components/siteData';
import styles from './index.module.css';

/** Compact band: the topics of the site, with their number of articles. */
function TemasBand() {
  return (
    <section className={styles.band} aria-labelledby="temas-band">
      <h2 id="temas-band" className={styles.bandTitle}>
        Cinco temas, un mismo mar
      </h2>
      <p className={styles.bandText}>Cada artículo se clasifica en los temas que trata.</p>
      <div className={styles.dims}>
        {temas.map((t) => {
          const n = articulosDe(t.slug).length;
          return (
            <Link key={t.slug} className={styles.dim} style={{'--card-accent': `var(--tema-${t.slug})`}} to={`/temas/${t.slug}`}>
              <span className={styles.dimName}>{t.name}</span>
              <span className={styles.dimCount}>{n === 1 ? '1 artículo' : `${n} artículos`}</span>
              <span className={styles.dimText}>{t.text}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/** Three waves under the hero, in the colours of the site. */
function Waves() {
  return (
    <svg className={styles.waves} viewBox="0 0 600 40" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 20 Q 50 5 100 20 T 200 20 T 300 20 T 400 20 T 500 20 T 600 20" />
      <path d="M0 30 Q 50 15 100 30 T 200 30 T 300 30 T 400 30 T 500 30 T 600 30" />
    </svg>
  );
}

export default function Home() {
  const recientes = articulos.slice(0, 3);
  return (
    <Layout
      title="Algoritmos al servicio del mar"
      description="Divulgación en español sobre cómo la informática ayuda a conocer, vigilar y proteger el mar.">
      <main className={styles.main}>
        <header className={styles.intro}>
          <p className={styles.heroEyebrow}>algoritmoazul.com</p>
          <h1 className={styles.introTitle}>Algoritmos al servicio del mar</h1>
          <p className={styles.introText}>
            El océano cubre más de dos tercios del planeta y todavía sabemos poco de lo que ocurre en él. Satélites,
            sensores, robots y algoritmos están cambiando eso. Aquí te contamos, sin tecnicismos, cómo la informática
            ayuda a conocer, vigilar y proteger el mar.
          </p>
          <div className={styles.heroButtons}>
            <Link className={clsx('button button--lg', styles.btnPrimary)} to="/articulos">
              Leer los artículos →
            </Link>
            <Link className={clsx('button button--lg', styles.btnSecondary)} to="/temas">
              Los temas
            </Link>
          </div>
          <Waves />
        </header>

        <section className={clsx(styles.part, styles.partFirst)}>
          <div className={styles.partHead}>
            <h2 className={styles.partTitle}>Últimos artículos</h2>
            <Link to="/articulos">Todos los artículos →</Link>
          </div>
          <div className={styles.posts}>
            {recientes.map((p) => (
              <PostCard key={p.url} post={p} />
            ))}
          </div>
        </section>

        <TemasBand />
      </main>
    </Layout>
  );
}
