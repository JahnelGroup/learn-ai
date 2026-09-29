import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import {elements, families, rows} from './data';

function Element({ symbol, name, family, path, rowName, isHighlighted }) {
  const className = `${styles.element} pt-${family} ${!isHighlighted ? styles.elementDimmed : ''}`;
  
  return (
    <Link
      to={path}
      className={className}
      title={`${name} (${rowName})`}
    >
      <span className={styles.symbol}>{symbol}</span>
      <span className={styles.name}>{name}</span>
    </Link>
  );
}

function FamilyHeader({ family }) {
  return (
    <div className={`${styles.familyHeader} pt-${family.id}`}>
      <span className={styles.familyName}>{family.name}</span>
    </div>
  );
}

function RowLabel({ row }) {
  return (
    <div className={styles.rowLabel}>
      <span className={styles.rowName}>{row.name}</span>
    </div>
  );
}

export default function TierPeriodicTable({ highlightedElements = [] }) {
  const highlightedSet = new Set(highlightedElements);

  return (
    <div className={styles.tableContainer}>
      {/* Family Headers */}
      <div className={styles.headerRow}>
        <div className={styles.cornerCell}></div>
        {families.map((family) => (
          <FamilyHeader key={family.id} family={family} />
        ))}
      </div>

      {/* Element Rows */}
      {rows.map((row) => (
        <div key={row.id} className={styles.elementRow}>
          <RowLabel row={row} />
          {elements[row.id].map((element) => (
            <Element
              key={element.symbol}
              {...element}
              rowName={row.name}
              isHighlighted={highlightedSet.has(element.symbol)}
            />
          ))}
        </div>
      ))}

    </div>
  );
}
