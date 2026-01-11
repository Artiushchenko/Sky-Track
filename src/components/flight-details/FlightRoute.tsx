import { Plane } from 'lucide-react'

import type { TFlight } from '@/lib/trpc'

import { getUTCOffsetFromTimezone } from './getAirportUTC'

export function FlightRoute({ flight }: { flight: TFlight }) {
	return (
		<div className='relative mb-1 grid grid-cols-2 gap-1'>
			<div className='bg-card p-element xs:p-4 rounded-tl-xl text-center'>
				<h3 className='xs:text-3xl mb-1.5 text-4xl font-semibold'>
					{flight.from.code}
				</h3>
				<p className='xs:text-base text-foreground/80 mb-1 text-lg font-medium'>
					{flight.from.city}
				</p>
				<p className='text-foreground/60 text-sm font-medium'>
					{getUTCOffsetFromTimezone(flight.from.timezone)}
				</p>
			</div>

			<div className='xs:size-10 bg-popover absolute top-1/2 left-1/2 mb-2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full'>
				<Plane className='xs:size-5 text-amber-400' size={22} />
			</div>

			<div className='bg-card p-element rounded-tr-xl text-center'>
				<h3 className='mb-1.5 text-4xl font-semibold'>{flight.to.code}</h3>
				<p className='text-foreground/80 mb-1 text-lg font-medium'>
					{flight.to.city}
				</p>
				<p className='xs:text-xs text-foreground/60 text-sm font-medium'>
					{getUTCOffsetFromTimezone(flight.to.timezone)}
				</p>
			</div>
		</div>
	)
}
