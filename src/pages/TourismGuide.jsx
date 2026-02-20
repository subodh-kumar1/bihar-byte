import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, Camera, Sun, MapPin, Info } from 'lucide-react';
import MainLayout from '@/components/layouts/MainLayout.jsx';
import AttractionsGrid from '@/components/organisms/AttractionsGrid.jsx';
import CuisineGallery from '@/components/organisms/CuisineGallery.jsx';
import SectionTitle from '@/components/atoms/SectionTitle.jsx';
import AdBanner from '@/components/atoms/AdBanner.jsx';
import { ATTRACTIONS } from '@/utils/constants';

const TourismGuide = () => {
  const festivals = [
    {
      name: 'Chhath Puja',
      month: 'October/November',
      description: 'Ancient Vedic festival dedicated to the Sun God, celebrated with devotion on the banks of rivers and water bodies.',
      image: 'https://images.unsplash.com/photo-1682946618010-5cb29c342906',
      significance: 'Most important festival of Bihar, showcasing deep spiritual connection with nature',
    },
  ];

  const travelTips = [
    {
      icon: Sun,
      title: 'Best Time to Visit',
      tip: 'October to March offers pleasant weather. Avoid summer months (April-June) due to extreme heat.',
    },
    {
      icon: MapPin,
      title: 'Getting Around',
      tip: 'Patna is well-connected by air, rail, and road. Local transport includes auto-rickshaws, taxis, and buses.',
    },
    {
      icon: Info,
      title: 'Language',
      tip: 'Hindi is widely spoken. English is understood in tourist areas. Learning basic Hindi phrases helps.',
    },
    {
      icon: Camera,
      title: 'Photography',
      tip: 'Always ask permission before photographing people or religious sites. Respect local customs.',
    },
  ];

  return (
    <MainLayout>
      <Helmet>
        <title>Tourism Guide - Explore Bihar's Sacred Sites & Heritage</title>
        <meta name="description" content="Discover Bihar's major attractions including Bodh Gaya Temple, Nalanda University ruins, festivals like Chhath Puja, and authentic Bihari cuisine." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-bihar-blue via-bihar-green to-bihar-saffron text-white py-24 mt-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Tourism Guide</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Explore Bihar's sacred sites, ancient heritage, and vibrant culture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ad Banner */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Major Attractions */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Major Attractions" 
          subtitle="Discover the sacred sites and historical landmarks that make Bihar a unique destination"
        />
        <AttractionsGrid />
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="inline" />
      </section>

      {/* Festival Calendar - Chhath Puja */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Festival Calendar" 
          subtitle="Experience Bihar's most celebrated festivals and cultural events"
        />

        {festivals.map((festival, index) => (
          <motion.div
            key={festival.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-80 lg:h-auto">
                <img src={festival.image} alt={`${festival.name} celebration in Bihar`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-bihar-saffron/30 to-bihar-blue/30"></div>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar size={32} className="text-bihar-saffron" />
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">{festival.name}</h3>
                    <p className="text-bihar-blue font-semibold">{festival.month}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-6 text-lg">{festival.description}</p>
                <div className="bg-gradient-to-br from-bihar-saffron/10 to-bihar-green/10 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">Cultural Significance</h4>
                  <p className="text-gray-700">{festival.significance}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Travel Tips */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-3xl shadow-xl my-8">
        <SectionTitle 
          title="Travel Tips" 
          subtitle="Essential information to make your Bihar journey smooth and memorable"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {travelTips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-bihar-saffron rounded-full flex items-center justify-center flex-shrink-0">
                  <tip.icon size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600">{tip.tip}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Local Cuisine */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Local Cuisine Guide" 
          subtitle="Savor the authentic flavors of Bihar's traditional dishes"
        />
        <CuisineGallery />
      </section>

      {/* Photo Gallery Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-bihar-blue/10 to-bihar-saffron/10 rounded-3xl my-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Camera size={48} className="mx-auto mb-4 text-bihar-blue" />
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Photo Galleries</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Explore stunning visual journeys through Bihar's landscapes, festivals, and cultural heritage
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {ATTRACTIONS.map((attraction, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative h-40 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <img src={attraction.image} alt={attraction.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-all duration-300"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Bottom Ad */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>
    </MainLayout>
  );
};

export default TourismGuide;