import { createContext } from 'react'

import type { ThemeType } from '@/constants/theme.constant'

export interface IThemeContext {
	theme: ThemeType
	toggleTheme: () => void
}

export const ThemeContext = createContext<IThemeContext>({} as IThemeContext)
