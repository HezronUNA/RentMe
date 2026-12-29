import { Helmet } from 'react-helmet-async'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Home, MapPin, BookOpen } from 'lucide-react'

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué diferencia hay entre un hotel y un hospedaje?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La principal diferencia radica en los servicios y la estructura. Un hotel suele ofrecer servicios completos como recepción 24 horas, restaurante, room service, limpieza diaria y áreas comunes como piscina o gimnasio. Un hospedaje (como los que ofrece DMR Rentals) es generalmente una casa o apartamento completo que alquilas para ti solo, lo que te da mayor privacidad, espacio y flexibilidad, aunque con menos servicios adicionales. Los hospedajes suelen ser más económicos y permiten una experiencia más local y auténtica."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuál es la forma de alojamiento más económica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La forma de alojamiento más económica suele ser el hospedaje o alquiler vacacional, especialmente si viajas en grupo o familia. Alquilar una casa o apartamento completo te permite dividir el costo entre varias personas y ahorrar en comidas al contar con cocina. Los hostales también son económicos para viajeros solitarios. El precio depende de la zona, la temporada y las características del alojamiento."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué es más barato, un hotel o un hostal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Los hostales con habitaciones compartidas suelen costar menos por persona que un hotel. A cambio, ofrecen menos privacidad y menos servicios. El precio cambia según la zona, la temporada, el tipo de habitación y la anticipación con la que reserves, así que conviene comparar opciones para tus fechas. Si viajas en grupo, compara también el costo total de una casa o apartamento completo dividido entre todas las personas."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué es más caro, un hotel o un hostal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Por lo general, un hotel cuesta más que un hostal, porque suele incluir más servicios, como recepción, limpieza diaria o áreas comunes. No siempre es así: un hostal con habitación privada en temporada alta puede costar tanto o más que un hotel sencillo. Compara precios para las mismas fechas y zona. Para estancias prolongadas o viajes en grupo, un hospedaje vacacional puede ser una alternativa. En DMR Rentals puedes revisar los alojamientos disponibles y sus precios."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué incluye un hospedaje?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Un hospedaje típicamente incluye el espacio completo (casa o apartamento), cocina equipada, baño privado, habitaciones, sala de estar, y servicios como WiFi, estacionamiento y áreas verdes. Algunos hospedajes incluyen servicios adicionales como piscina, jardín, terraza y equipo de cocina completo. A diferencia de los hoteles, no suelen incluir limpieza diaria ni restaurante."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuáles son los mejores lugares para alojarse en Costa Rica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Los mejores lugares para alojarse en Costa Rica incluyen: San José (centro cultural y de negocios), Guanacaste (playas espectaculares como Tamarindo y Papagayo), Puntarenas (Manuel Antonio, Jacó y Monteverde), Limón (Puerto Viejo y Cahuita para ambiente caribeño), Alajuela (La Fortuna y volcán Arenal), y la provincia de San José con zonas como Escazú y Santa Ana para mayor comodidad."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué hoteles y hospedajes me recomiendas en Costa Rica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Para elegir hotel u hospedaje, conviene empezar por la zona. Recomendamos hospedajes vacacionales o casas de alquiler en zonas como Escazú, Santa Ana, La Fortuna, Manuel Antonio, Tamarindo y Puerto Viejo. La mejor elección depende de lo que quieras hacer durante tu viaje. Puedes revisar nuestros alojamientos disponibles por zona y número de huéspedes."
      }
    },
    {
      "@type": "Question",
      "name": "¿Dónde ir a Costa Rica por primera vez?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Para quienes visitan Costa Rica por primera vez, se recomienda comenzar por el Valle Central (San José, Escazú, Santa Ana) para aclimatarse, luego visitar La Fortuna y el Volcán Arenal, seguido de Monteverde y finalmente las playas de Guanacaste o Manuel Antonio. Esta ruta ofrece una muestra completa de naturaleza, aventura y playa."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuál es la zona más segura de Costa Rica para alojarse?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No podemos señalar una zona como la más segura para alojarse sin datos que lo respalden. La situación puede cambiar de un barrio a otro y con el tiempo. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Complementa esa información con reseñas recientes del alojamiento y preguntando al anfitrión por el entorno."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuáles son las zonas más seguras de Costa Rica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Antes de dar por segura una zona, conviene revisar datos actualizados. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Al comparar alojamientos, fíjate también en la ubicación exacta, la iluminación de la calle, el tipo de acceso a la propiedad y si el estacionamiento es privado."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué parte de Costa Rica es la más segura?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No afirmamos que una región del país sea la más segura. Cada provincia tiene zonas con realidades distintas. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Antes de reservar, revisa la zona y los detalles de cada alojamiento."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuál es el cantón más seguro de Costa Rica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La respuesta depende del periodo y del tipo de delito que se analice, por lo que no señalamos un cantón como el más seguro. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Al comparar cantones, ten en cuenta la cantidad de habitantes y revisa el año de los datos."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuál es la ciudad más segura de Costa Rica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No conocemos una designación oficial de la ciudad más segura de Costa Rica. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Para los viajeros, la ubicación concreta del alojamiento importa tanto como la ciudad. Puedes revisar nuestros alojamientos disponibles por zona y número de huéspedes."
      }
    }
  ]
}

const sections = [
  { id: 'diferencia-hotel-hospedaje', label: '¿Qué diferencia hay entre un hotel y un hospedaje?' },
  { id: 'alojamiento-mas-economico', label: '¿Cuál es la forma de alojamiento más económica?' },
  { id: 'mas-barato-hotel-hostal', label: '¿Qué es más barato, un hotel o un hostal?' },
  { id: 'mas-caro-hotel-hostal', label: '¿Qué es más caro, un hotel o un hostal?' },
  { id: 'que-incluye-hospedaje', label: '¿Qué incluye un hospedaje?' },
  { id: 'mejores-lugares-alojarse', label: '¿Cuáles son los mejores lugares para alojarse en Costa Rica?' },
  { id: 'donde-recomienda-hospedarse', label: '¿Qué hoteles y hospedajes me recomiendas en Costa Rica?' },
  { id: 'donde-ir-primera-vez', label: '¿Dónde ir a Costa Rica por primera vez?' },
  { id: 'zona-mas-segura-alojarse', label: '¿Cuál es la zona más segura de Costa Rica para alojarse?' },
  { id: 'zonas-mas-seguras', label: '¿Cuáles son las zonas más seguras de Costa Rica?' },
  { id: 'parte-mas-segura', label: '¿Qué parte de Costa Rica es la más segura?' },
  { id: 'canton-mas-seguro', label: '¿Cuál es el cantón más seguro de Costa Rica?' },
  { id: 'ciudad-mas-segura', label: '¿Cuál es la ciudad más segura de Costa Rica?' },
]

const contentSections = [
  {
    id: 'diferencia-hotel-hospedaje',
    title: '¿Qué diferencia hay entre un hotel y un hospedaje?',
    paragraphs: [
      'La principal diferencia entre un hotel y un hospedaje radica en los servicios, la estructura y la experiencia que ofrecen al viajero. Un hotel tradicional opera bajo un modelo de servicio completo: recepción 24 horas, restaurante o room service, limpieza diaria de habitaciones, áreas comunes como piscina, gimnasio o lobby, y personal disponible en todo momento.',
      'Un hospedaje vacacional, como los que ofrece DMR Rentals, es generalmente una casa o apartamento completo que alquilas para tu uso exclusivo. Esto te brinda mayor privacidad, espacio y flexibilidad. Tienes acceso a cocina completa, sala de estar, habitaciones privadas y, en muchos casos, áreas al aire libre como jardines o terrazas.',
      'Los hospedajes suelen ser más económicos, especialmente para grupos o familias, y permiten una experiencia más auténtica al vivir como un local. La diferencia clave está en la independencia: en un hospedaje eres dueño de tu espacio, mientras que en un hotel estás sujeto a horarios y normas del establecimiento.',
    ],
  },
  {
    id: 'alojamiento-mas-economico',
    title: '¿Cuál es la forma de alojamiento más económica?',
    paragraphs: [
      'La forma de alojamiento más económica en Costa Rica depende del tipo de viajero que seas. Para familias o grupos, los hospedajes vacacionales pueden ser una opción rentable, ya que permiten dividir el costo entre varias personas y ahorrar significativamente en alimentación al contar con cocina equipada.',
      'Para viajeros solitarios, los hostales con habitaciones compartidas (dormitorios) suelen ser una alternativa económica. A cambio, sacrificas privacidad y comodidad. Lo que más conviene depende de tu presupuesto, del número de personas y de las comodidades que necesites.',
      'En DMR Rentals puedes revisar los alojamientos disponibles por zona y número de huéspedes, y comparar opciones según tu presupuesto.',
    ],
  },
  {
    id: 'mas-barato-hotel-hostal',
    title: '¿Qué es más barato, un hotel o un hostal?',
    paragraphs: [
      'Los hostales con habitaciones compartidas suelen costar menos por persona que un hotel. A cambio, ofrecen menos privacidad y menos servicios.',
      'El precio cambia según la zona, la temporada, el tipo de habitación y la anticipación con la que reserves, así que conviene comparar opciones para tus fechas.',
      'Si viajas en grupo, compara también el costo total de una casa o apartamento completo dividido entre todas las personas.',
    ],
  },
  {
    id: 'mas-caro-hotel-hostal',
    title: '¿Qué es más caro, un hotel o un hostal?',
    paragraphs: [
      'Por lo general, un hotel cuesta más que un hostal, porque suele incluir más servicios, como recepción, limpieza diaria o áreas comunes.',
      'No siempre es así: un hostal con habitación privada en temporada alta puede costar tanto o más que un hotel sencillo. Compara precios para las mismas fechas y zona.',
      'Para estancias prolongadas o viajes en grupo, un hospedaje vacacional puede ser una alternativa. En DMR Rentals puedes revisar los alojamientos disponibles y sus precios.',
    ],
  },
  {
    id: 'que-incluye-hospedaje',
    title: '¿Qué incluye un hospedaje?',
    paragraphs: [
      'Un hospedaje vacacional típicamente incluye el espacio completo: casa o apartamento con cocina equipada (refrigerador, estufa, utensilios), baño privado, habitaciones con camas, sala de estar y comedor. La mayoría ofrece servicios básicos como WiFi de alta velocidad, estacionamiento privado, y áreas verdes o jardín.',
      'Dependiendo del tipo de hospedaje, puede incluir servicios adicionales como piscina, terraza con vista, equipo de cocina completo, lavandería, televisión por cable, aire acondicionado y zonas de barbacoa. Algunos hospedajes premium incluyen jacuzzi, gimnasio privado o acceso directo a la playa.',
      'A diferencia de los hoteles, los hospedajes no suelen incluir limpieza diaria, restaurante o recepción 24 horas. Sin embargo, ofrecen total privacidad y la libertad de manejar tus propios horarios, lo que muchos viajeros valoran más que los servicios adicionales.',
    ],
  },
  {
    id: 'mejores-lugares-alojarse',
    title: '¿Cuáles son los mejores lugares para alojarse en Costa Rica?',
    paragraphs: [
      'Costa Rica ofrece una gran diversidad de destinos, cada uno con su propio encanto. Para los amantes de la playa, Guanacaste (Tamarindo, Papagayo, Sámara) y Puntarenas (Manuel Antonio, Jacó) son destinos a considerar. Para naturaleza y aventura, La Fortuna y Monteverde son imperdibles.',
      'En el Valle Central, San José, Escazú y Santa Ana ofrecen hospedajes con excelente conectividad, cerca de restaurantes, centros comerciales y servicios. Para una experiencia caribeña única, Puerto Viejo y Cahuita en Limón son destinos obligados.',
      'Cada región tiene su personalidad: el Pacífico Norte es más seco y playero, el Pacífico Central combina playa con bosque, el Caribe ofrece ambiente relajado y cultura afrocaribeña, y la zona norte destaca por sus volcanes y aguas termales.',
    ],
  },
  {
    id: 'donde-recomienda-hospedarse',
    title: '¿Qué hoteles y hospedajes me recomiendas en Costa Rica?',
    paragraphs: [
      'Para elegir entre hoteles y hospedajes en Costa Rica, conviene empezar por la zona según lo que quieras hacer. Escazú y Santa Ana permiten estar cerca de San José. La Fortuna y Manuel Antonio son perfectos para los amantes de la naturaleza.',
      'Tamarindo y Jacó son excelentes para quienes buscan playa, surf y vida nocturna. Puerto Viejo ofrece una experiencia caribeña auténtica. Para los que viajan por negocios, las zonas de Sabana y Rohrmoser en San José quedan dentro de la ciudad.',
      'Puedes revisar nuestros alojamientos disponibles por zona y número de huéspedes.',
    ],
  },
  {
    id: 'donde-ir-primera-vez',
    title: '¿Dónde ir a Costa Rica por primera vez?',
    paragraphs: [
      'Para quienes visitan Costa Rica por primera vez, la ruta recomendada combina ciudad, naturaleza y playa. Comienza en el Valle Central, alojándote en Escazú o Santa Ana para aclimatarte y conocer San José. Luego dirígete a La Fortuna para experimentar el volcán Arenal, aguas termales y canopy.',
      'Continúa hacia Monteverde para explorar el bosque nuboso con puentes colgantes y tirolesa. Finalmente, relájate en las playas de Guanacaste (Tamarindo o Papagayo) o Manuel Antonio, donde podrás disfrutar del Pacífico y su increíble biodiversidad.',
      'Esta ruta te dará una muestra completa de lo que Costa Rica ofrece: cultura, aventura, naturaleza y playa. En DMR Rentals puedes consultar qué alojamientos hay disponibles en las zonas de tu ruta.',
    ],
  },
  {
    id: 'zona-mas-segura-alojarse',
    title: '¿Cuál es la zona más segura de Costa Rica para alojarse?',
    paragraphs: [
      'No podemos señalar una zona como la más segura para alojarse sin datos que lo respalden. La situación puede cambiar de un barrio a otro y con el tiempo.',
      'El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Complementa esa información con reseñas recientes del alojamiento y preguntando al anfitrión por el entorno.',
      'Puedes revisar nuestros alojamientos disponibles por zona y número de huéspedes.',
    ],
  },
  {
    id: 'zonas-mas-seguras',
    title: '¿Cuáles son las zonas más seguras de Costa Rica?',
    paragraphs: [
      'Antes de dar por segura una zona, conviene revisar datos actualizados. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón.',
      'Al comparar alojamientos, fíjate también en la ubicación exacta, la iluminación de la calle, el tipo de acceso a la propiedad y si el estacionamiento es privado.',
    ],
  },
  {
    id: 'parte-mas-segura',
    title: '¿Qué parte de Costa Rica es la más segura?',
    paragraphs: [
      'No afirmamos que una región del país sea la más segura. Cada provincia tiene zonas con realidades distintas.',
      'El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón. Antes de reservar, revisa la zona y los detalles de cada alojamiento.',
    ],
  },
  {
    id: 'canton-mas-seguro',
    title: '¿Cuál es el cantón más seguro de Costa Rica?',
    paragraphs: [
      'La respuesta depende del periodo y del tipo de delito que se analice, por lo que no señalamos un cantón como el más seguro. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón.',
      'Al comparar cantones, ten en cuenta la cantidad de habitantes y revisa el año de los datos.',
    ],
  },
  {
    id: 'ciudad-mas-segura',
    title: '¿Cuál es la ciudad más segura de Costa Rica?',
    paragraphs: [
      'No conocemos una designación oficial de la ciudad más segura de Costa Rica. El Organismo de Investigación Judicial (OIJ) publica estadísticas policiales que puedes consultar por cantón.',
      'Para los viajeros, la ubicación concreta del alojamiento importa tanto como la ciudad. Puedes revisar nuestros alojamientos disponibles por zona y número de huéspedes.',
    ],
  },
]

export default function GuiaAlojamientosCostaRicaPage() {
  return (
    <>
      <Helmet>
        <title>Alojamiento en Costa Rica: Guía 2026 | DMR Rentals</title>
        <meta name="description" content="Guía 2026 de alojamiento y hospedaje en Costa Rica: hoteles, hospedajes, zonas seguras y precios para tus vacaciones. Reserva con DMR Rentals." />
        <meta name="keywords" content="alojamiento en Costa Rica, hospedaje en Costa Rica, alojamientos en Costa Rica, dónde hospedarse en Costa Rica, mejores lugares para alojarse en Costa Rica, zonas seguras Costa Rica, hospedajes Costa Rica, alquiler vacacional Costa Rica" />
        <link rel="canonical" href="https://www.dmrrentalscr.com/blog/guia-alojamientos-costa-rica" />
        <meta property="og:title" content="Alojamiento en Costa Rica: Guía 2026 | DMR Rentals" />
        <meta property="og:description" content="Guía 2026 de alojamiento y hospedaje en Costa Rica: hoteles, hospedajes, zonas seguras y precios para tus vacaciones. Reserva con DMR Rentals." />
        <meta property="og:url" content="https://www.dmrrentalscr.com/blog/guia-alojamientos-costa-rica" />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Alojamiento en Costa Rica: Guía 2026 | DMR Rentals" />
        <meta name="twitter:description" content="Guía 2026 de alojamiento y hospedaje en Costa Rica: hoteles, hospedajes, zonas seguras y precios para tus vacaciones. Reserva con DMR Rentals." />
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <article className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#2b4639] via-[#315748] to-[#1b3328]">
          <div className="absolute inset-0 pointer-events-none">
            <div aria-hidden className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-10" style={{ background: '#8a7d52', filter: 'blur(80px)' }} />
            <div aria-hidden className="absolute bottom-[-10%] right-[-5%] w-[350px] h-[350px] rounded-full opacity-10" style={{ background: '#52655B', filter: 'blur(80px)' }} />
          </div>
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
                <li>
                  <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
                    <Home className="size-3.5" aria-hidden />
                    <span>Inicio</span>
                  </Link>
                </li>
                <li aria-hidden className="text-white/40">/</li>
                <li className="text-white/50">Blog</li>
                <li aria-hidden className="text-white/40">/</li>
                <li className="text-white font-medium" aria-current="page">¿Dónde hospedarse en Costa Rica?</li>
              </ol>
            </nav>

            <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
              <BookOpen className="size-4" aria-hidden />
              <time dateTime="2026-05-24">24 de mayo de 2026</time>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl">
              Alojamiento en Costa Rica{' '}
              <span className="block text-[#c4b998] mt-2 text-2xl sm:text-3xl md:text-4xl font-light">
                Guía 2026 para elegir dónde hospedarte
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed">
              Descubre los mejores lugares para hospedarse en Costa Rica, diferencias entre hoteles y hospedajes,
              zonas seguras, precios y recomendaciones para tus vacaciones perfectas.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/alojamientos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2f3a35] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Ver alojamientos disponibles
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-10">
            {/* Table of Contents - Sidebar */}
            <aside className="mb-10 lg:mb-0">
              <div className="lg:sticky lg:top-24">
                <div className="rounded-xl border border-[#e2e8e0] bg-[#f8faf8] p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="size-4 text-[#52655B]" aria-hidden />
                    <h2 className="text-sm font-semibold text-[#2f3a35] uppercase tracking-wider">
                      Contenido
                    </h2>
                  </div>
                  <nav aria-label="Tabla de contenidos">
                    <ul className="space-y-0.5">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="block py-1.5 px-2 text-xs text-zinc-600 hover:text-[#52655B] hover:bg-[#e7eee9]/40 rounded-md transition-colors leading-relaxed"
                          >
                            {section.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="min-w-0">
              {/* Introduction */}
              <section className="mb-12">
                <p className="text-lg leading-relaxed text-zinc-700">
                  Planificar un viaje a Costa Rica es emocionante, pero elegir el alojamiento adecuado puede ser
                  abrumador. Con tantas opciones disponibles, desde hoteles de lujo hasta acogedores hospedajes
                  vacacionales, es normal tener preguntas. En esta guía completa, respondemos las dudas más
                  frecuentes sobre alojamientos en Costa Rica para ayudarte a tomar la mejor decisión.
                </p>
              </section>

              {/* Content Sections */}
              <div className="space-y-12">
                {contentSections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#2f3a35] mb-4 pb-3 border-b border-[#e2e8e0]">
                      {section.title}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((text, i) => (
                        <p key={i} className="text-base leading-relaxed text-zinc-700">
                          {text}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* CTA Section */}
              <section className="mt-16 rounded-2xl bg-gradient-to-br from-[#2b4639] via-[#315748] to-[#1b3328] p-8 sm:p-12 text-center">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  Encuentra tu alojamiento ideal en Costa Rica
                </h2>
                <p className="text-white/80 max-w-lg mx-auto mb-8 text-base leading-relaxed">
                  Explora nuestra selección de hospedajes en Costa Rica.
                  Casas y apartamentos completos con todo lo necesario para unas vacaciones perfectas.
                </p>
                <Link
                  to="/alojamientos"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#2f3a35] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Ver alojamientos disponibles
                  <ArrowRight className="size-5" />
                </Link>
              </section>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
