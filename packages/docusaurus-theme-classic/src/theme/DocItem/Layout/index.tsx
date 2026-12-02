/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {useState} from 'react';
import type {ReactNode} from 'react';
import clsx from 'clsx';
import {useWindowSize} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import ContentVisibility from '@theme/ContentVisibility';
import type {Props} from '@theme/DocItem/Layout';

import styles from './styles.module.css';

/**
 * Decide if the toc should be rendered, on mobile or desktop viewports
 */
function useDocTOC(
  desktopTOCCollapsed: boolean,
  onDesktopTOCToggle: () => void,
) {
  const {frontMatter, toc} = useDoc();
  const windowSize = useWindowSize();

  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;

  const mobile = canRender ? <DocItemTOCMobile /> : undefined;

  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop
        tocCollapsed={desktopTOCCollapsed}
        onToggleTOC={onDesktopTOCToggle}
      />
    ) : undefined;

  return {
    mobile,
    desktop,
  };
}

export default function DocItemLayout({children}: Props): ReactNode {
  const [desktopTOCCollapsed, setDesktopTOCCollapsed] = useState(false);
  const docTOC = useDocTOC(desktopTOCCollapsed, () =>
    setDesktopTOCCollapsed((collapsed) => !collapsed),
  );
  const {metadata} = useDoc();
  const hasDesktopTOC = docTOC.desktop !== undefined;
  const docItemColClassName = clsx(
    hasDesktopTOC && !desktopTOCCollapsed && styles.docItemCol,
    hasDesktopTOC && desktopTOCCollapsed && styles.docItemColExpanded,
  );

  return (
    <div className="row">
      <div className={clsx('col', docItemColClassName)}>
        <ContentVisibility metadata={metadata} />
        <DocVersionBanner />
        <div className={styles.docItemContainer}>
          <article>
            <DocBreadcrumbs />
            <DocVersionBadge />
            {docTOC.mobile}
            <DocItemContent>{children}</DocItemContent>
            <DocItemFooter />
          </article>
          <DocItemPaginator />
        </div>
      </div>
      {docTOC.desktop && (
        <div
          className={clsx(
            'col',
            desktopTOCCollapsed ? styles.docTOCColumnCollapsed : 'col--3',
          )}>
          {docTOC.desktop}
        </div>
      )}
    </div>
  );
}
