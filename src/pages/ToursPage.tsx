import { Helmet } from 'react-helmet-async'
import Categories from "@/components/Tours/Categories";
import CTAFinal from "@/components/Tours/CTAFinal";
import FeaturedTours from "@/components/Tours/FeaturedTours";
import Hero from "@/components/Tours/Hero";
import Intro from "@/components/Tours/Intro";
import Transfers from "@/components/Tours/Transfers";


export default function ToursPage() {
  return (
    <div className="w-full">
      <Helmet>
        <title>Tours y Traslados en Costa Rica | DMR Rentals</title>
        <meta name="description" content="Tours de volcanes, café, naturaleza y cultura, y traslados desde el aeropuerto SJO. Complementa tu alojamiento en Costa Rica con DMR Rentals." />
        <link rel="canonical" href="https://www.dmrrentalscr.com/tours" />
        <meta property="og:title" content="Tours y Traslados en Costa Rica | DMR Rentals" />
        <meta property="og:description" content="Tours de volcanes, café, naturaleza y cultura, y traslados desde el aeropuerto SJO. Complementa tu alojamiento en Costa Rica con DMR Rentals." />
        <meta property="og:url" content="https://www.dmrrentalscr.com/tours" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tours y Traslados en Costa Rica | DMR Rentals" />
        <meta name="twitter:description" content="Tours de volcanes, café, naturaleza y cultura, y traslados desde el aeropuerto SJO. Complementa tu alojamiento en Costa Rica con DMR Rentals." />
      </Helmet>
      {/* Tours Components */}
      <Hero />
      <Intro />
      <Categories />
      <FeaturedTours />
      <Transfers />
      <CTAFinal />
    </div>
  )
}
