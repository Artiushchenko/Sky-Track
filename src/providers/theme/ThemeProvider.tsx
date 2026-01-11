import { type ReactNode, useEffect, useState } from 'react'

import { ThemeContext } from './theme.context'
import { THEME, type ThemeType } from '@/constants/theme.constant'

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setTheme] = useState<ThemeType>(() => {
		const savedTheme = localStorage.getItem('theme')
		return (savedTheme as ThemeType) || THEME.DARK
	})

	useEffect(() => {
		document.documentElement.classList.toggle('dark', theme === THEME.DARK)
		localStorage.setItem('theme', theme)
	}, [theme])

	const toggleTheme = () => {
		setTheme(prev => (prev === THEME.DARK ? THEME.LIGHT : THEME.DARK))
	}

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	)
}
