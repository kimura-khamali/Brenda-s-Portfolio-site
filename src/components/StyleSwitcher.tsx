import React, { useEffect, useState } from 'react';
import { Palette as PaletteIcon, X } from 'lucide-react';
import { PALETTES, type PaletteId } from '../data/portfolio';

interface StyleSwitcherProps {
  paletteId: PaletteId;
  onSelectPalette: (id: PaletteId) => void;
}

export function StyleSwitcher({
  paletteId,
  onSelectPalette,
}: StyleSwitcherProps) {
  const [open, setOpen] = useState(false);

  const currentPalette =
    PALETTES.find((p) => p.id === paletteId) ?? PALETTES[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end font-dm">
      {open && (
        <div
          id="colour-switcher-panel"
          role="dialog"
          aria-label="Colour palette switcher"
          className="mb-3 w-[310px] sm:w-[336px] max-w-[calc(100vw-2rem)] max-h-[75vh] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-xl p-4"
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
            <h2 className="text-sm font-bold tracking-tight">Colour Palette</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close colour switcher"
              className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-2 mb-2.5">
              <span className="text-xs font-semibold text-[var(--ink)]">
                Active
              </span>
              <span className="text-xs text-[var(--muted)] truncate">
                {currentPalette.name}
              </span>
            </div>
            <div
              className="grid grid-cols-2 gap-1.5"
              role="group"
              aria-label="Choose colour palette"
            >
              {PALETTES.map((palette) => {
                const active = palette.id === paletteId;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => onSelectPalette(palette.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-md text-left text-xs font-medium transition-colors cursor-pointer border ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--bg)] text-[var(--ink)] font-semibold ring-1 ring-[var(--accent)]'
                        : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--muted)]'
                    }`}
                  >
                    <span
                      className="flex shrink-0 overflow-hidden rounded-sm border border-[var(--border)]"
                      aria-hidden="true"
                    >
                      <span
                        className="w-3 h-4"
                        style={{ backgroundColor: palette.bg }}
                      />
                      <span
                        className="w-3 h-4"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </span>
                    <span className="truncate">{palette.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="colour-switcher-panel"
        aria-label={open ? 'Collapse colour switcher' : 'Open colour switcher'}
        className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[var(--ink)] text-[var(--bg)] border border-[var(--border)] shadow-lg hover:opacity-90 transition-opacity cursor-pointer text-xs sm:text-sm font-semibold whitespace-nowrap"
      >
        <PaletteIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{open ? 'Close' : 'Colour'}</span>
      </button>
    </div>
  );
}
