export const dynamic = 'force-dynamic'
import MapView from './MapView'

export const metadata = {
  title: 'Live Map Tracking | Tessera Maritime',
  description: 'Real-time vessel and cargo monitoring on the map.',
}

export default async function MapPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))


  return <MapView />
}
