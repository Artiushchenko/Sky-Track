import { FilterSearchSelect } from './FilterSearchSelect'

interface Props {
	fromCountry: string | undefined
	currentAirline: string | undefined
	countries: string[]
	setFromCountry: (country: string | undefined) => void
	setCurrentAirline: (airline: string | undefined) => void
	isLoading: boolean
	airlines: string[]
}

export function Filters({
	fromCountry,
	currentAirline,
	countries,
	airlines,
	setFromCountry,
	setCurrentAirline,
	isLoading
}: Props) {
	return (
		<div className='xs:gap-2 xs:ml-0 xs:w-11/12 xs:flex xs:justify-center xs:flex-wrap ml-1 grid grid-cols-2 gap-3'>
			<FilterSearchSelect
				data={countries}
				entityName='country'
				value={fromCountry}
				onChange={setFromCountry}
				isLoading={isLoading}
			/>

			<FilterSearchSelect
				data={airlines}
				entityName='airline'
				value={currentAirline}
				onChange={setCurrentAirline}
				isLoading={isLoading}
			/>
		</div>
	)
}
