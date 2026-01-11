import { toast } from 'sonner'

import { QUERY_PARAM_FLIGHT } from '@/components/flight-list/flights.constant'

import { useAppDispatch } from '@/hooks/useAppDispatch'
import { useAppSelector } from '@/hooks/useAppSelector'

import { formatICSDate } from '@/utils/format-ics-date.util'

import type { TFlight } from '@/lib/trpc'

import {
	toggleFlightRoute,
	toggleFollowFlight
} from '@/store/flight-actions/flight-action.slice'

interface Params {
	flight: NonNullable<TFlight>
}

export function useFlightActions({ flight }: Params) {
	const dispatch = useAppDispatch()

	const isShowRoute = useAppSelector(state => state.flightActions.isShowRoute)

	const isFollowingFlight = useAppSelector(
		state => state.flightActions.isFollowingFlight
	)

	const toggleRoute = () => {
		dispatch(toggleFlightRoute())
	}

	const toggleFollow = () => {
		dispatch(toggleFollowFlight())
	}

	const shareRoute = async () => {
		try {
			const url = `${window.location.origin}${window.location.pathname}?${QUERY_PARAM_FLIGHT}=${flight.id}`

			await navigator.clipboard.writeText(url)

			toast.success('Flight link copied to clipboard', {
				description: 'Share it with your friends ✈️.',
				id: 'copy-flight-link-success'
			})
		} catch {
			toast.error('Failed to copy flight link', {
				description: 'Please try again.',
				id: 'copy-flight-link-error'
			})
		}
	}

	const addRouteToCalendar = () => {
		const schedule = flight.schedule

		if (!schedule) {
			toast.error('Flight time is not available')
			return
		}

		const start = new Date(schedule.departure.scheduled.iso)
		const end = new Date(schedule.arrival.scheduled.iso)

		const dtStart = formatICSDate(start)
		const dtEnd = formatICSDate(end)

		const icsContent = `
			BEGIN:VCALENDAR
			VERSION:2.0
			CALSCALE:GREGORIAN
			BEGIN:VEVENT
			SUMMARY:Flight ${flight.from.code} ⮕ ${flight.to.code} (${flight.id})
			DTSTART:${dtStart}
			DTEND:${dtEnd}
			DESCRIPTION:Airline: ${flight.airline.name}, Flight ID: ${flight.id}
			LOCATION:${flight.from.city} - ${flight.to.city}
			END:VEVENT
			END:VCALENDAR
		`.trim()

		const blob = new Blob([icsContent], {
			type: 'text/calendar;charset=utf-8'
		})

		const url = URL.createObjectURL(blob)

		const link = document.createElement('a')
		link.href = url
		link.download = `Flight-${flight.id}.ics`
		link.click()

		URL.revokeObjectURL(url)

		toast.success('File added to downloads', {
			description: 'Open it with your calendar app 📅.',
			id: 'add-flight-to-calendar-success'
		})
	}

	return {
		isShowRoute,
		isFollowingFlight,
		toggleRoute,
		toggleFollow,
		shareRoute,
		addRouteToCalendar
	}
}
