import { BrowserRouter, Route, Routes } from 'react-router'

import { Layout } from '@/components/Layout.tsx'

import { ROUTES } from '@/screens/routes.ts'

export default function RoutesProvider() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					{ROUTES.map(({ path, component: Component }) => (
						<Route key={path} path={path} element={<Component />} />
					))}
				</Route>
			</Routes>
		</BrowserRouter>
	)
}
