import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {elements, families, rows} from './data';
import styles from './miniMap.module.css';

export function useCurrentFamily() {
  const {pathname} = useLocation();
  const segment = pathname.replace(/\/$/, '').split('/').pop();
  return families.find((family) => family.id === segment) ?? null;
}

function elementId(path) {
  return path.slice(path.indexOf('#') + 1);
}

function flatten() {
  return rows.flatMap((row) =>
    elements[row.id].map((element) => ({...element, rowName: row.name})),
  );
}

function useActiveElementId(pageElements) {
  const {pathname, hash} = useLocation();
  const ids = pageElements.map((element) => elementId(element.path));
  const hashId = hash.replace('#', '');
  const [activeId, setActiveId] = useState(ids.includes(hashId) ? hashId : null);

  useEffect(() => {
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (headings.length === 0) {
      return undefined;
    }

    const sync = () => {
      const navbar = document.querySelector('.navbar');
      const viewportTop = navbar?.getBoundingClientRect().bottom ?? 0;
      const viewportBottom = window.innerHeight;
      const articleBottom =
        headings[0].closest('article')?.getBoundingClientRect().bottom ??
        viewportBottom;
      let current = null;
      for (let i = 0; i < headings.length; i++) {
        const top = headings[i].getBoundingClientRect().top;
        const bottom =
          i + 1 < headings.length
            ? headings[i + 1].getBoundingClientRect().top
            : articleBottom;
        if (bottom > viewportTop && top < viewportBottom) {
          current = headings[i].id;
        }
      }
      setActiveId(current);
    };

    sync();
    const frame = requestAnimationFrame(sync);
    window.addEventListener('scroll', sync, {passive: true});
    window.addEventListener('resize', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, [pathname, ids.join('|')]);

  return activeId;
}

export default function MiniPeriodicTable({variant = 'sidebar'}) {
  const family = useCurrentFamily();
  const pageElements = family
    ? flatten().filter((element) => element.family === family.id)
    : [];
  const activeId = useActiveElementId(pageElements);
  const active = flatten().find((element) => elementId(element.path) === activeId);

  if (!family) {
    return null;
  }

  return (
    <nav
      className={variant === 'mobile' ? styles.mobile : styles.sidebar}
      aria-label="Position in the periodic table"
    >
      <span className={styles.familyName}>{family.name}</span>
      <span className={styles.currentName}>{active ? active.name : '\u00a0'}</span>
      <div className={styles.grid}>
        {rows.map((row) =>
          elements[row.id].map((element) => {
            const id = elementId(element.path);
            const isActive = id === activeId;
            return (
              <Link
                key={element.symbol}
                to={element.path}
                title={`${element.name} (${row.name})`}
                aria-current={isActive ? 'location' : undefined}
                className={clsx(
                  styles.cell,
                  `pt-${element.family}`,
                  element.family === family.id && styles.cellInFamily,
                  isActive && styles.cellActive,
                )}
              >
                {element.symbol}
              </Link>
            );
          }),
        )}
      </div>
    </nav>
  );
}
