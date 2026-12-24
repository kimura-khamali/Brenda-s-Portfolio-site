/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { PALETTES, type PaletteId } from './data/portfolio';
import { StyleSwitcher } from './components/StyleSwitcher';
import { MinimalDesign } from './components/designs/MinimalDesign';

export default function App() {
  const [paletteId, setPaletteId] = useState<PaletteId>('lavender');

  const palette = useMemo(
    () => PALETTES.find((p) => p.id === paletteId) ?? PALETTES[0],
    [paletteId]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg', palette.bg);
    root.style.setProperty('--surface', palette.surface);
    root.style.setProperty('--tint', palette.tint);
    root.style.setProperty('--soft-highlight', palette.softHighlight);
    root.style.setProperty('--ink', palette.ink);
    root.style.setProperty('--muted', palette.muted);
    root.style.setProperty('--accent', palette.accent);
    root.style.setProperty('--accent-hover', palette.accentHover);
    root.style.setProperty('--accent-ink', palette.accentInk);
    root.style.setProperty('--accent-text', palette.accentText);
    root.style.setProperty('--border', palette.border);
    root.style.setProperty(
      '--placeholder-bg',
      palette.isDark ? '#2B323C' : '#E5E7EB'
    );
    root.style.setProperty(
      '--placeholder-ink',
      palette.isDark ? '#E5E7EB' : '#374151'
    );
    root.style.colorScheme = palette.isDark ? 'dark' : 'light';
  }, [palette]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <MinimalDesign />
      <StyleSwitcher
        paletteId={paletteId}
        onSelectPalette={setPaletteId}
      />
    </div>
  );
}
