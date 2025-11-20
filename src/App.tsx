import { Gallery } from './components/gallery'
import { Header } from './components/header'
import { TariffForm } from './components/tariff-form'
import { AccommodationsProvider } from './contexts/accommodations-context'

function App() {
  return (
    <div
      className="mx-auto w-full max-w-[1260px] space-y-6 px-6 py-8 sm:space-y-10
        sm:px-10 md:pt-12 md:pb-10 lg:pb-0"
    >
      <Header />

      <main
        className="flex w-full flex-col gap-9 lg:grid lg:grid-cols-[612px_auto]"
      >
        <AccommodationsProvider>
          <Gallery />

          <TariffForm />
        </AccommodationsProvider>
      </main>
    </div>
  )
}

export default App
