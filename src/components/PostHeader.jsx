import React from 'react';
import Link from '@docusaurus/Link';
import {TemaChips} from './TemaChip';
import {articulos, formatDate} from './siteData';
import styles from './PostHeader.module.css';

/** Title, date and topics at the top of every article. */
export default function PostHeader({url}) {
  const post = articulos.find((p) => p.url === url);
  if (!post) return null;
  return (
    <header className={styles.header}>
      <Link className={styles.back} to="/articulos">
        ← Artículos
      </Link>
      <h1 className={styles.title}>{post.title}</h1>
      <p className={styles.meta}>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <div className={styles.props}>
        <span className={styles.propsLabel}>Temas</span>
        <TemaChips slugs={post.temas} />
      </div>
    </header>
  );
}
