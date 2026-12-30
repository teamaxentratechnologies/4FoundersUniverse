import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: (origin?: { clientX: number; clientY: number }) => void;
}

const STORAGE_KEY = '4fu-theme';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function applyThemeToDocument(mode: ThemeMode) {
  const root = document.documentElement;
  if (mode === 'light') {
    root.classList.remove('dark');
    root.classList.add('light');
  } else {
    root.classList.remove('light');
    root.classList.add('dark');
  }
  root.setAttribute('data-theme', mode);
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => {
    ready?: Promise<void>;
    finished?: Promise<void>;
  };
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors in restricted iframes.
    }
    return 'dark';
  });

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors.
    }
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    applyThemeToDocument(mode);
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(
    (origin?: { clientX: number; clientY: number }) => {
      const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced =
        typeof window !== 'undefined' &&
        Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
      const motionMode =
        typeof document !== 'undefined'
          ? document.documentElement.dataset.motionMode
          : undefined;
      const doc = typeof document !== 'undefined' ? (document as ViewTransitionDoc) : null;

      if (
        !doc?.startViewTransition ||
        prefersReduced ||
        motionMode === 'reduced' ||
        motionMode === 'lite'
      ) {
        applyThemeToDocument(next);
        setThemeState(next);
        return;
      }

      const x = origin?.clientX ?? window.innerWidth * 0.85;
      const y = origin?.clientY ?? 40;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      try {
        const transition = doc.startViewTransition(() => {
          applyThemeToDocument(next);
          setThemeState(next);
        });

        transition.ready
          ?.then(() => {
            try {
              document.documentElement.animate?.(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${maxRadius}px at ${x}px ${y}px)`,
                  ],
                },
                {
                  duration: 460,
                  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  pseudoElement: '::view-transition-new(root)',
                }
              );
            } catch {
              // Non-blocking fallback when pseudo-element animation is unsupported.
            }
          })
          .catch(() => {
            // Non-blocking fallback if transition animation is interrupted.
          });
      } catch {
        applyThemeToDocument(next);
        setThemeState(next);
      }
    },
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
