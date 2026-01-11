import '@testing-library/jest-dom'
import '@testing-library/react'
import { cleanup } from '@testing-library/react'
import '@testing-library/user-event'
import { afterEach } from 'vitest'

afterEach(() => {
	cleanup()
})
