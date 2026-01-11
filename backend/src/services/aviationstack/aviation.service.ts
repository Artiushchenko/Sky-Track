import axios from 'axios'
import dotenv from 'dotenv'

import { SimpleCache } from '../../utils/cache.util'

import type {
	IFetchAirlinesResponse,
	IFetchCountriesResponse,
	IFetchFlightsResponse
} from './aviation.types'

dotenv.config()

class AviationService {
	private apiUrl: string
	private token: string
	private flightsCache = new SimpleCache<IFetchFlightsResponse>(60_000)
	private countriesCache = new SimpleCache<IFetchCountriesResponse>(600_000)
	private airlinesCache = new SimpleCache<IFetchAirlinesResponse>(600_000)

	constructor() {
		this.apiUrl = 'https://api.aviationstack.com/v1'
		this.token = process.env.AVIATIONSTACK_API_TOKEN!
	}

	private getUrl(path: string) {
		const url = new URL(`${this.apiUrl}/${path}`)

		url.searchParams.append('access_key', this.token)

		return url
	}

	async fetchLiveFlights(limit = 10, offset = 0, airlineName?: string) {
		const cacheKey = `flights_${limit}_${offset}_${airlineName || 'all'}`
		const cached = this.flightsCache.get(cacheKey)

		if (cached) {
			return cached
		}

		const url = this.getUrl('flights')

		url.searchParams.set('limit', limit.toString())
		url.searchParams.set('offset', offset.toString())
		url.searchParams.set('flight_status', 'active')

		if (airlineName) {
			url.searchParams.set('airline_name', airlineName)
		}

		try {
			const response = await axios.get<IFetchFlightsResponse>(url.toString())

			if (response.status !== 200) {
				throw new Error(`Error fetching flights: ${response.statusText}`)
			}

			this.flightsCache.set(cacheKey, response.data)

			return response.data
		} catch (err) {
			if (axios.isAxiosError(err)) {
				const status = err.response?.status
				const message = err.response?.data?.error?.info || err.message

				throw new Error(`AviationStack API error [${status}]: ${message}`)
			}

			throw new Error(`Unexpected AviationService error: ${String(err)}`)
		}
	}

	async fetchCountries() {
		const cacheKey = 'countries'
		const cached = this.countriesCache.get(cacheKey)

		if (cached) {
			return cached
		}

		try {
			const url = this.getUrl('countries')
			const response = await axios.get<IFetchCountriesResponse>(url.toString())

			if (response.status !== 200) {
				throw new Error(`Error fetching countries: ${response.statusText}`)
			}

			this.countriesCache.set(cacheKey, response.data)

			return response.data
		} catch (err) {
			if (axios.isAxiosError(err)) {
				const status = err.response?.status
				const message = err.response?.data?.error?.info || err.message

				throw new Error(`AviationStack API error [${status}]: ${message}`)
			}

			throw new Error(`Unexpected AviationService error: ${String(err)}`)
		}
	}

	async fetchAirlines() {
		const cacheKey = 'airlines'
		const cached = this.airlinesCache.get(cacheKey)

		if (cached) {
			return cached
		}

		try {
			const url = this.getUrl('airlines')
			const response = await axios.get<IFetchAirlinesResponse>(url.toString())

			if (response.status !== 200) {
				throw new Error(`Error fetching airlines: ${response.statusText}`)
			}

			this.airlinesCache.set(cacheKey, response.data)

			return response.data
		} catch (err) {
			if (axios.isAxiosError(err)) {
				const status = err.response?.status
				const message = err.response?.data?.error?.info || err.message

				throw new Error(`AviationStack API error [${status}]: ${message}`)
			}

			throw new Error(`Unexpected AviationService error: ${String(err)}`)
		}
	}
}

export default new AviationService()
