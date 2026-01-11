import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type Mock, expect, vi } from 'vitest'

import { useTheme } from '@/providers/theme/useTheme'

import { ThemeToggle } from './ThemeToggle'
import { THEME } from '@/constants/theme.constant'

vi.mock('@/providers/theme/useTheme', () => ({
	useTheme: vi.fn()
}))

describe('ThemeToggle', () => {
	it('renders moon icon when theme is dark', () => {
		;(useTheme as Mock).mockReturnValue({
			theme: THEME.DARK,
			toggleTheme: vi.fn()
		})

		render(<ThemeToggle />)

		expect(screen.getByTestId('lucide-moon')).toBeInTheDocument()
		expect(screen.queryByTestId('lucide-sun')).not.toBeInTheDocument()
	})

	it('renders sun icon when theme is light', () => {
		;(useTheme as Mock).mockReturnValue({
			theme: THEME.LIGHT,
			toggleTheme: vi.fn()
		})

		render(<ThemeToggle />)

		expect(screen.getByTestId('lucide-sun')).toBeInTheDocument()
		expect(screen.queryByTestId('lucide-moon')).not.toBeInTheDocument()
	})

	it('calls toggleTheme when button is clicked', async () => {
		const toggleTheme = vi.fn()

		;(useTheme as Mock).mockReturnValue({
			theme: THEME.LIGHT,
			toggleTheme
		})

		render(<ThemeToggle />)

		await userEvent.click(screen.getByRole('button'))

		expect(toggleTheme).toHaveBeenCalledTimes(1)
	})
})
