import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import MainLayout from '@/components/layouts/MainLayout.jsx';
import HeroSection from '@/components/organisms/HeroSection.jsx';
import FeaturedCarousel from '@/components/organisms/FeaturedCarousel.jsx';
import SectionTitle from '@/components/atoms/SectionTitle.jsx';
import AdBanner from '@/components/atoms/AdBanner.jsx';
import ContentCard from '@/components/molecules/ContentCard.jsx';
import { FEATURED_CONTENT } from '@/utils/constants';

const HomePage = () => {
  return (
    <MainLayout>
      <Helmet>
        <title>Bihar Culture & Value Platform - Bihar Ki Garima</title>
        <meta name="description" content="Explore Bihar's rich culture, heritage, tourism, agriculture, and local opportunities. Bihar Ki Garima - celebrating Bihar's pride and potential." />
      </Helmet>

      <HeroSection />

      {/* Top Ad Banner */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Featured Content Carousel */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Explore Bihar" 
          subtitle="Discover the diverse facets of Bihar's culture, tourism, agriculture, and opportunities"
        />
        <FeaturedCarousel />
      </section>

      {/* Featured Cards Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_CONTENT.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="h-full"
            >
              <ContentCard {...item} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sidebar Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AdBanner size="inline" />
          </div>
          <div>
            <AdBanner size="sidebar" />
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default HomePage;