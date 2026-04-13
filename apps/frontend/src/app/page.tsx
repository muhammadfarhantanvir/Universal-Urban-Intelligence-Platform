import { UrbanMap } from '@/components/map/urban-map'
import { SidePanel } from '@/components/side-panel/side-panel'
import { AlertPanel } from '@/components/alerts/alert-panel'
import { ErrorBoundary } from '@/components/error-boundary'

export default function HomePage() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-gray-950 pt-14">
      <ErrorBoundary>
        <UrbanMap />
        <SidePanel />
        <AlertPanel />
      </ErrorBoundary>
    </main>
  )
}
