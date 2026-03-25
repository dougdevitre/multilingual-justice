/**
 * GlossarySidebar Component
 *
 * A sidebar panel that displays legal terms and their translations
 * in context. When users hover over or click on a legal term in
 * translated text, the sidebar shows the original term, definition,
 * and any jurisdiction-specific notes. Helps users build legal
 * vocabulary in their preferred language.
 */

import React from 'react';

export interface GlossarySidebarProps {
  /** Active glossary terms to display */
  terms: Array<{
    termEn: string;
    termTarget: string;
    definition?: string;
  }>;
  /** Target language for display */
  targetLang: string;
  /** Currently highlighted term */
  activeTerm?: string;
}

export function GlossarySidebar(_props: GlossarySidebarProps): React.ReactElement {
  // TODO: Implement glossary sidebar with term highlighting
  return React.createElement('div', null, 'GlossarySidebar placeholder');
}
