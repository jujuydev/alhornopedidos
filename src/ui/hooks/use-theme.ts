import { useCallback, useState } from 'react'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

/**
 * Devuelve el tema actual (resuelto por el script anti-flash de `index.html`)
 * y un `toggleTheme` que lo cambia y lo persiste para la próxima visita.
 */
function getCurrentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getCurrentTheme)

  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // localStorage puede no estar disponible (modo privado); el tema igual se aplica.
    }
    setTheme(next)
  }, [])

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark')
  }, [applyTheme, theme])

  return { theme, toggleTheme }
}
