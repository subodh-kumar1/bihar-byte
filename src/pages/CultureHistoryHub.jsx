import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Palette, BookOpen } from 'lucide-react';
import MainLayout from '@/components/layouts/MainLayout.jsx';
import HistorySection from '@/components/organisms/HistorySection.jsx';
import PersonalitiesGrid from '@/components/organisms/PersonalitiesGrid.jsx';
import SectionTitle from '@/components/atoms/SectionTitle.jsx';
import AdBanner from '@/components/atoms/AdBanner.jsx';
import Card from '@/components/atoms/Card.jsx';

const CultureHistoryHub = () => {
  const artsAndCrafts = [
    {
      title: 'Madhubani Painting',
      description: 'Traditional art form featuring intricate geometric patterns and vibrant colors, depicting mythology and nature',
      image: 'https://images.unsplash.com/photo-1621787086207-638ea80a9017',
    },
    {
      title: 'Madhubani Art Heritage',
      description: 'Ancient folk art passed down through generations, now recognized globally as a unique cultural treasure',
      image: 'https://images.unsplash.com/photo-1644150349986-db867e8e13b4',
    },
  ];

  const festivals = [
    { name: 'Chhath Puja', description: 'Ancient Vedic festival dedicated to Sun God' },
    { name: 'Sonepur Mela', description: 'Asia\'s largest cattle fair' },
    { name: 'Rajgir Mahotsav', description: 'Cultural festival celebrating Bihar\'s heritage' },
    { name: 'Pitrapaksha Mela', description: 'Religious gathering at Gaya' },
  ];

  return (
    <MainLayout>
      <Helmet>
        <title>Culture & History Hub - Bihar Culture & Value Platform</title>
        <meta name="description" content="Explore Bihar's legendary history from Maurya Empire to Nalanda University, famous personalities, traditional arts, and cultural heritage." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-bihar-saffron via-bihar-green to-bihar-blue text-white py-24 mt-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Culture & History Hub</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Journey through Bihar's glorious past and vibrant cultural heritage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ad Banner */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Historical Periods */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Bihar's Legendary History" 
          subtitle="From ancient empires to centers of learning, Bihar has shaped world history"
        />
        <HistorySection />
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="inline" />
      </section>

      {/* Famous Personalities */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-3xl shadow-xl my-8">
        <SectionTitle 
          title="Famous Bihari Personalities" 
          subtitle="Bihar has produced leaders, scholars, artists, and athletes who shaped India and the world"
        />
        <PersonalitiesGrid />
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Traditional Arts & Crafts */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Traditional Arts & Crafts" 
          subtitle="Bihar's artistic heritage is renowned worldwide for its unique beauty and cultural significance"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {artsAndCrafts.map((art, index) => (
            <motion.div
              key={art.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="overflow-hidden h-full">
                <div className="relative h-64">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Palette size={24} className="text-bihar-saffron" />
                    <h3 className="text-2xl font-bold text-gray-900">{art.title}</h3>
                  </div>
                  <p className="text-gray-600">{art.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Festivals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bold mb-8 text-center text-gray-900">Traditional Festivals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivals.map((festival, index) => (
              <motion.div
                key={festival.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="bg-gradient-to-br from-bihar-saffron/10 to-bihar-green/10 rounded-xl p-6 text-center"
              >
                <h4 className="text-xl font-bold text-gray-900 mb-2">{festival.name}</h4>
                <p className="text-gray-600 text-sm">{festival.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Language & Literature */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-bihar-blue/10 to-bihar-green/10 rounded-3xl my-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-center text-gray-900">Language & Literature</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <BookOpen size={32} className="text-bihar-saffron flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Rich Literary Heritage</h3>
                  <p className="text-gray-600 mb-4">
                    Bihar has been a cradle of literature in multiple languages including Hindi, Urdu, Maithili, Bhojpuri, and Magahi. 
                    The state has produced numerous renowned poets, writers, and scholars.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-bihar-saffron rounded-full"></span>
                      <span><strong>Maithili:</strong> Classical language with rich literary tradition</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-bihar-green rounded-full"></span>
                      <span><strong>Bhojpuri:</strong> Vibrant folk literature and music</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-bihar-blue rounded-full"></span>
                      <span><strong>Hindi & Urdu:</strong> Modern literary contributions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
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

export default CultureHistoryHub;