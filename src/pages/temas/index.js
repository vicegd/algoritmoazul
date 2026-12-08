import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {temas, articulosDe} from '@site/src/components/siteData';
import styles from '@site/src/components/Pages.module.css';

export default function Temas() {
  return (
    <Layout title="Temas" description="Los cinco temas de algoritmoazul.com: observar el océano, pesca sostenible, contaminación, clima y vida marina.">
      <main className={styles.narrow}>
        <h1 className={styles.title}>Temas</h1>
        <p className={styles.lead}>
          Cada artículo de algoritmoazul.com se clasifica en uno o varios de estos temas. Son las grandes preguntas en
          las que la informática ya está ayudando a cuidar el mar.
        </p>
        <ul className={styles.propList}>
          {temas.map((t) => {
            const n = articulosDe(t.slug).length;
            return (
              <li key={t.slug} className={styles.propItem} style={{borderLeft: `4px solid var(--tema-${t.slug})`, paddingLeft: '0.8rem'}}>
                <Link className={styles.propName} to={`/temas/${t.slug}`}>
                  {t.name}
                </Link>
                <span className={styles.propCount}>{n === 1 ? '1 artículo' : `${n} artículos`}</span>
                <span className={styles.propQuestion}>{t.text}</span>
              </li>
            );
          })}
        </ul>
      </main>
    </Layout>
  );
}
