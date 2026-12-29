import { Helmet } from 'react-helmet-async'
import BannerAboutUs from "@/components/aboutUs/BannerAboutUs";
import OurObjetiveSection from "@/components/aboutUs/OurObjetive";
import { Promotions } from "@/components/aboutUs/propertyPromotions/promotion";
import WhatWeDo from "@/components/aboutUs/WhatWeDo";

export default function AboutUsPage() {
  return (
    <>
      <Helmet>
        <title>Nosotros: Gestión de Propiedades | DMR Rentals</title>
        <meta name="description" content="Conoce DMR Rentals: administramos, alquilamos y vendemos propiedades en Costa Rica, cuidando cada alojamiento y la experiencia de cada huésped." />
        <link rel="canonical" href="https://www.dmrrentalscr.com/nosotros" />
        <meta property="og:title" content="Nosotros: Gestión de Propiedades | DMR Rentals" />
        <meta property="og:description" content="Conoce DMR Rentals: administramos, alquilamos y vendemos propiedades en Costa Rica, cuidando cada alojamiento y la experiencia de cada huésped." />
        <meta property="og:url" content="https://www.dmrrentalscr.com/nosotros" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nosotros: Gestión de Propiedades | DMR Rentals" />
        <meta name="twitter:description" content="Conoce DMR Rentals: administramos, alquilamos y vendemos propiedades en Costa Rica, cuidando cada alojamiento y la experiencia de cada huésped." />
      </Helmet>
       <BannerAboutUs />
       <WhatWeDo />
       <Promotions />
      <OurObjetiveSection />
    </>
  ) 
}