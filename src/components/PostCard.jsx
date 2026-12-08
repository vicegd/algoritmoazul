import React from 'react';
import Link from '@docusaurus/Link';
import {TemaChips} from './TemaChip';
import {formatDate} from './siteData';
import styles from './PostCard.module.css';

/** Summary of an article, for lists. */
export default function PostCard({post}) {
  return (
    <article className={styles.card}>
      <p className={styles.meta}>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <h3 className={styles.title}>
        <Link to={post.url}>{post.title}</Link>
      </h3>
      <p className={styles.excerpt}>{post.excerpt}</p>
      <TemaChips slugs={post.temas} />
    </article>
  );
}
