export const dynamic = 'force-dynamic'
import AnalyticsView from './AnalyticsView'

export const metadata = {
  title: 'Analytics & Report | Tessera Maritime',
  description: 'Laporan dan Metrik Kinerja Armada.',
}

export default async function AnalyticsPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))


  return <AnalyticsView />
}
