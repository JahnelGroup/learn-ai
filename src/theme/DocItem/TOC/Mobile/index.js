import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import TOCCollapsible from '@theme/TOCCollapsible';
import MiniPeriodicTable, {
  useCurrentFamily,
} from '@site/src/components/PeriodicTable/MiniMap';
import styles from './styles.module.css';

export default function DocItemTOCMobile() {
  const {toc, frontMatter} = useDoc();
  const family = useCurrentFamily();

  return (
    <>
      {family && <MiniPeriodicTable variant="mobile" />}
      <TOCCollapsible
        toc={toc}
        minHeadingLevel={frontMatter.toc_min_heading_level}
        maxHeadingLevel={frontMatter.toc_max_heading_level}
        className={clsx(ThemeClassNames.docs.docTocMobile, styles.tocMobile)}
      />
    </>
  );
}
