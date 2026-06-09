export const dynamic = 'force-dynamic'
import FleetView from './FleetView'

export const metadata = {
  title: 'Fleet Management | Tessera Maritime',
  description: 'Manajemen Armada Kapal dan Pelacakan Lokasi Real-time.',
}

export default async function FleetPage() {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return <FleetView />
}
