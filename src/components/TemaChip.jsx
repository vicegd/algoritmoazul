import React from 'react';
import Link from '@docusaurus/Link';
import {tema} from './siteData';

/** A topic as a small pill with its colour, linking to its page. */
export default function TemaChip({slug}) {
  const t = tema(slug);
  return (
    <Link className="tema-chip" style={{'--tema-color': `var(--tema-${slug})`}} to={`/temas/${slug}`} title={t.text || undefined}>
      {t.name}
    </Link>
  );
}

export function TemaChips({slugs}) {
  return (
    <ul className="tema-chips">
      {slugs.map((s) => (
        <li key={s}>
          <TemaChip slug={s} />
        </li>
      ))}
    </ul>
  );
}
