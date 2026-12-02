import React from 'react';
import Link from '@docusaurus/Link';
import styles from './homeStyles.module.css';
import {elements, families, rows} from './data';

function Element({ symbol, name, family, path }) {
  return (
    <Link
      to={path}
      className={`${styles.element} pt-${family}`}
      title={name}
    >
      <span className={styles.symbol}>{symbol}</span>
      <span className={styles.name}>{name}</span>
    </Link>
  );
}

function FamilyHeader({ family }) {
  return (
    <div className={`${styles.familyHeader} pt-${family.id}`}>
      <span className={styles.familyName} title={family.name}>{family.name}</span>
    </div>
  );
}

export default function HomePeriodicTable() {
  return (
    <div className={styles.tableContainer}>
      {/* Family Headers */}
      <div className={styles.headerRow}>
        {families.map((family) => (
          <FamilyHeader key={family.id} family={family} />
        ))}
      </div>

      {/* Element Rows */}
      {rows.map((row) => (
        <div key={row.id} className={styles.elementRow}>
          {elements[row.id].map((element) => (
            <Element
              key={element.symbol}
              {...element}
            />
          ))}
        </div>
      ))}

      {/* View Full Table Link */}
      <div className={styles.viewFullLink}>
        <Link to="/docs/building-ai-systems/periodic-table">View Full Periodic Table →</Link>
      </div>
    </div>
  );
}
