import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect } from 'vitest'

import { ThemeProvider } from '@/providers/theme/ThemeProvider'

import { ThemeToggle } from '../ThemeToggle'

import { THEME } from '@/constants/theme.constant'

describe('Theme integration test (ThemeProvider + ThemeToggle', () => {
	it('should switch theme from dark ⭢ light ⭢ dark correctly', async () => {
		render(
			<ThemeProvider>
				<ThemeToggle />
			</ThemeProvider>
		)

		/* --- STEP 1 --- */
		expect(screen.getByTestId('lucide-moon')).toBeInTheDocument()
		expect(document.documentElement.classList.contains(THEME.DARK)).toBe(true)

		/* --- STEP 2 --- */
		const button = screen.getByRole('button')

		await userEvent.click(button)

		expect(screen.getByTestId('lucide-sun')).toBeInTheDocument()
		expect(document.documentElement.classList.contains(THEME.DARK)).toBe(false)

		/* --- STEP 3 --- */
		await userEvent.click(button)

		expect(screen.getByTestId('lucide-moon')).toBeInTheDocument()
		expect(document.documentElement.classList.contains(THEME.DARK)).toBe(true)
	})
})
