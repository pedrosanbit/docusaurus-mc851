/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import {ThemeClassNames, useThemeConfig} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import IconArrow from '@theme/Icon/Arrow';
import type {Props} from '@theme/DocItem/TOC/Desktop';
import TOC from '@theme/TOC';

import styles from './styles.module.css';

export default function DocItemTOCDesktop({
  tocCollapsed,
  onToggleTOC,
}: Props): ReactNode {
  const {toc, frontMatter} = useDoc();
  const {tableOfContents} = useThemeConfig();

  if (tocCollapsed) {
    return (
      <div className={styles.tocCollapsedRail}>
        <button
          type="button"
          title={translate({
            id: 'theme.TOCCollapsible.expandButtonTitle',
            message: 'Expand table of contents',
            description: 'The title attribute for the expand TOC button',
          })}
          aria-label={translate({
            id: 'theme.TOCCollapsible.expandButtonAriaLabel',
            message: 'Expand table of contents',
            description: 'The ARIA label for the expand TOC button',
          })}
          className={clsx('clean-btn', styles.expandTOCButton)}
          onClick={onToggleTOC}>
          <IconArrow className={styles.expandTOCButtonIcon} />
        </button>
      </div>
    );
  }

  return (
    <div className={styles.tocContainer}>
      <div className={styles.tocHeader}>
        {translate({
          id: 'theme.TOCCollapsible.toggleButtonLabel',
          message: 'On this page',
          description:
            'The label used by the button on the collapsible TOC component',
        })}
      </div>
      <TOC
        toc={toc}
        minHeadingLevel={frontMatter.toc_min_heading_level}
        maxHeadingLevel={frontMatter.toc_max_heading_level}
        className={clsx(
          ThemeClassNames.docs.docTocDesktop,
          styles.tocContentsList,
        )}
      />
      {tableOfContents.hideable && (
        <button
          type="button"
          title={translate({
            id: 'theme.TOCCollapsible.collapseButtonTitle',
            message: 'Collapse table of contents',
            description: 'The title attribute for the collapse TOC button',
          })}
          aria-label={translate({
            id: 'theme.TOCCollapsible.collapseButtonAriaLabel',
            message: 'Collapse table of contents',
            description: 'The ARIA label for the collapse TOC button',
          })}
          className={clsx('clean-btn', styles.collapseTOCButton)}
          onClick={onToggleTOC}>
          <IconArrow className={styles.collapseTOCButtonIcon} />
        </button>
      )}
    </div>
  );
}
