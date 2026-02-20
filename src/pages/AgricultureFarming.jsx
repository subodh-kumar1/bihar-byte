import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Cloud, TrendingUp, Award } from 'lucide-react';
import MainLayout from '@/components/layouts/MainLayout.jsx';
import FarmingTipsSection from '@/components/organisms/FarmingTipsSection.jsx';
import SectionTitle from '@/components/atoms/SectionTitle.jsx';
import AdBanner from '@/components/atoms/AdBanner.jsx';
import Card from '@/components/atoms/Card.jsx';

const AgricultureFarming = () => {
  const cropInfo = [
    {
      name: 'Rice',
      description: 'Primary crop of Bihar, grown extensively in monsoon season',
      bestPractices: ['Use certified seeds', 'Maintain proper water levels', 'Apply balanced fertilizers', 'Control weeds early'],
    },
    {
      name: 'Wheat',
      description: 'Major rabi crop, essential for food security',
      bestPractices: ['Timely sowing in November', 'Proper seed treatment', 'Adequate irrigation', 'Pest monitoring'],
    },
    {
      name: 'Maize',
      description: 'Versatile crop for food and fodder',
      bestPractices: ['Good drainage required', 'Hybrid varieties recommended', 'Weed management crucial', 'Balanced nutrition'],
    },
    {
      name: 'Vegetables',
      description: 'High-value crops for income generation',
      bestPractices: ['Drip irrigation beneficial', 'Integrated pest management', 'Quality seeds essential', 'Market linkage important'],
    },
  ];

  const governmentSchemes = [
    {
      name: 'PM-KISAN',
      description: 'Direct income support of ₹6000 per year to farmer families',
      benefit: '₹2000 per installment, 3 times a year',
    },
    {
      name: 'Soil Health Card Scheme',
      description: 'Free soil testing and nutrient recommendations',
      benefit: 'Optimized fertilizer use and better yields',
    },
    {
      name: 'Pradhan Mantri Fasal Bima Yojana',
      description: 'Crop insurance against natural calamities',
      benefit: 'Financial protection for farmers',
    },
    {
      name: 'Kisan Credit Card',
      description: 'Easy credit access for agricultural needs',
      benefit: 'Low-interest loans up to ₹3 lakh',
    },
    {
      name: 'National Agriculture Market (e-NAM)',
      description: 'Online trading platform for agricultural commodities',
      benefit: 'Better price discovery and market access',
    },
  ];

  const successStories = [
    {
      name: 'Ramesh Kumar',
      location: 'Patna District',
      achievement: 'Increased rice yield by 40% using modern techniques',
      story: 'Adopted System of Rice Intensification (SRI) method and organic farming practices',
      image: 'https://images.unsplash.com/photo-1501141432722-ada8c24ba145',
    },
    {
      name: 'Sunita Devi',
      location: 'Muzaffarpur District',
      achievement: 'Successful vegetable farming entrepreneur',
      story: 'Started with small kitchen garden, now supplies to local markets earning ₹50,000/month',
      image: 'https://images.unsplash.com/photo-1690103640818-fe06b6dc1b5e',
    },
  ];

  return (
    <MainLayout>
      <Helmet>
        <title>Agriculture & Farming - Bihar Culture & Value Platform</title>
        <meta name="description" content="Seasonal farming tips, crop information, government schemes, and success stories for Bihar farmers. Modern agricultural practices and resources." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-bihar-green via-bihar-blue to-bihar-saffron text-white py-24 mt-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Agriculture & Farming</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Empowering Bihar's farmers with knowledge, resources, and modern techniques
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ad Banner */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Seasonal Farming Tips */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Seasonal Farming Guide" 
          subtitle="Optimize your farming practices according to Bihar's agricultural seasons"
        />
        <FarmingTipsSection />
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="inline" />
      </section>

      {/* Crop Information */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-3xl shadow-xl my-8">
        <SectionTitle 
          title="Crop Information & Best Practices" 
          subtitle="Essential guidelines for major crops grown in Bihar"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cropInfo.map((crop, index) => (
            <motion.div
              key={crop.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{crop.name}</h3>
              <p className="text-gray-600 mb-4">{crop.description}</p>
              <div>
                <p className="font-semibold text-gray-700 mb-2">Best Practices:</p>
                <ul className="space-y-2">
                  {crop.bestPractices.map((practice, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-bihar-green rounded-full mt-1.5 flex-shrink-0"></span>
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Weather Updates Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-bihar-blue/10 to-bihar-green/10 rounded-2xl p-8 md:p-12"
        >
          <div className="flex items-start gap-4 mb-6">
            <Cloud size={48} className="text-bihar-blue flex-shrink-0" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Weather Updates</h2>
              <p className="text-gray-600 mb-6">
                Stay informed about weather conditions to plan your farming activities effectively. 
                Regular weather monitoring helps in making timely decisions about irrigation, pest control, and harvesting.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">7-Day Forecast</p>
                  <p className="text-xs text-gray-600">Plan your week ahead</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Rainfall Alerts</p>
                  <p className="text-xs text-gray-600">Get timely notifications</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Temperature Trends</p>
                  <p className="text-xs text-gray-600">Monitor seasonal changes</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Government Schemes */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Government Schemes & Subsidies" 
          subtitle="Take advantage of government support programs designed for farmers"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {governmentSchemes.map((scheme, index) => (
            <motion.div
              key={scheme.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <Card className="p-6 h-full hover:shadow-2xl">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 bg-bihar-saffron rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{scheme.name}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-3">{scheme.description}</p>
                <div className="bg-bihar-green/10 rounded-lg p-3">
                  <p className="text-xs font-semibold text-bihar-green">{scheme.benefit}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Farmer Success Stories" 
          subtitle="Inspiring stories of Bihar farmers who transformed their lives through modern farming"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {successStories.map((story, index) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="overflow-hidden h-full">
                <div className="relative h-64">
                  <img src={story.image} alt={`${story.name} - successful farmer from ${story.location}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <Award size={32} className="text-bihar-saffron flex-shrink-0" />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{story.name}</h3>
                      <p className="text-bihar-blue font-semibold text-sm">{story.location}</p>
                    </div>
                  </div>
                  <div className="bg-bihar-green/10 rounded-lg p-4 mb-4">
                    <p className="font-bold text-bihar-green mb-2">Achievement</p>
                    <p className="text-gray-700 text-sm">{story.achievement}</p>
                  </div>
                  <p className="text-gray-600">{story.story}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Ad */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>
    </MainLayout>
  );
};

export default AgricultureFarming;