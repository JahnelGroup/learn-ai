import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import TOC from '@theme/TOC';
import MiniPeriodicTable, {
  useCurrentFamily,
} from '@site/src/components/PeriodicTable/MiniMap';
import styles from './styles.module.css';

export default function DocItemTOCDesktop() {
  const {toc, frontMatter} = useDoc();
  const family = useCurrentFamily();
  const contents = (
    <TOC
      toc={toc}
      minHeadingLevel={frontMatter.toc_min_heading_level}
      maxHeadingLevel={frontMatter.toc_max_heading_level}
      className={ThemeClassNames.docs.docTocDesktop}
    />
  );

  if (!family) {
    return contents;
  }

  return (
    <div className={styles.stack}>
      <MiniPeriodicTable />
      {contents}
    </div>
  );
}
