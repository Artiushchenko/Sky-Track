import { Calendar, Route } from 'lucide-react'

import { useFlightActions } from '@/hooks/useFlightActions'

import type { TFlight } from '@/lib/trpc'
import { cn } from '@/lib/utils'

import { MapPin } from '../animate-ui/icons/map-pin'
import { SquareArrowOutUpRight } from '../animate-ui/icons/square-arrow-out-up-right'

interface Props {
	flight: NonNullable<TFlight>
}

export function FlightActions({ flight }: Props) {
	const {
		isShowRoute,
		isFollowingFlight,
		toggleRoute,
		toggleFollow,
		shareRoute,
		addRouteToCalendar
	} = useFlightActions({ flight })

	return (
		<div className='xs:text-sm'>
			<div className='grid grid-cols-4 gap-1'>
				<button
					onClick={toggleRoute}
					className={cn(
						'bg-card px-mini-element py-mini-element xs:rounded-tl-xl xs:rounded-bl-xl hover:bg-card/60 flex flex-col items-center gap-2 rounded-tl-2xl rounded-bl-2xl transition-colors',
						{
							'bg-[#ddd] hover:bg-[#ddd]/70 dark:bg-[#282828] dark:hover:bg-[#282828]/70':
								isShowRoute
						}
					)}
				>
					<Route size={22} className='xs:size-5' />
					<span>Route</span>
				</button>

				<button
					onClick={toggleFollow}
					className={cn(
						'bg-card px-mini-element py-mini-element hover:bg-card/60 flex flex-col items-center gap-2 transition-colors',
						{
							'bg-[#ddd] hover:bg-[#ddd]/70 dark:bg-[#282828] dark:hover:bg-[#282828]/70':
								isFollowingFlight
						}
					)}
				>
					<MapPin animateOnHover animateOnTap size={22} className='xs:size-5' />
					<span>Follow</span>
				</button>

				<button
					onClick={shareRoute}
					className='bg-card px-mini-element py-mini-element hover:bg-card/60 flex flex-col items-center gap-2 transition-colors'
				>
					<SquareArrowOutUpRight
						animateOnHover
						animateOnTap
						size={22}
						className='xs:size-5'
					/>
					<span>Share</span>
				</button>

				<button
					onClick={addRouteToCalendar}
					className='bg-card px-mini-element py-mini-element hover:bg-card/60 flex flex-col items-center gap-2 rounded-tr-2xl rounded-br-2xl transition-colors'
					data-testid='add-to-calendar-button'
				>
					<Calendar size={22} className='xs:size-5' />
					<span>Add</span>
				</button>
			</div>
		</div>
	)
}
