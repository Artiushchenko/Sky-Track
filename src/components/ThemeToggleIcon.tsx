import { MoonIcon } from './animate-ui/icons/moon'
import { SunIcon } from './animate-ui/icons/sun'
import { THEME } from '@/constants/theme.constant'

interface Props {
	theme: 'light' | 'dark'
	isMobile?: boolean
}

export function ThemeToggleIcon({ theme, isMobile }: Props) {
	return theme === THEME.DARK ? (
		<MoonIcon
			animateOnHover
			animateOnTap
			size={isMobile ? 24 : 23}
			data-testid='lucide-moon'
			strokeWidth={isMobile ? 1.5 : undefined}
		/>
	) : (
		<SunIcon
			animateOnHover
			animateOnTap
			size={isMobile ? 24 : 23}
			data-testid='lucide-sun'
			strokeWidth={isMobile ? 1.5 : undefined}
		/>
	)
}
