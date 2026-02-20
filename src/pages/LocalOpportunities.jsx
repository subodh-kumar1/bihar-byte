import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { GraduationCap, Lightbulb } from 'lucide-react';
import MainLayout from '@/components/layouts/MainLayout.jsx';
import JobListingsSection from '@/components/organisms/JobListingsSection.jsx';
import SectionTitle from '@/components/atoms/SectionTitle.jsx';
import AdBanner from '@/components/atoms/AdBanner.jsx';
import NewsCard from '@/components/molecules/NewsCard.jsx';
import Card from '@/components/atoms/Card.jsx';

const LocalOpportunities = () => {
  const businessNews = [
    {
      title: 'Bihar Startup Policy 2024',
      date: 'February 10, 2026',
      summary: 'New incentives announced for tech startups in Bihar with funding up to ₹50 lakhs',
    },
    {
      title: 'Patna Industrial Park Expansion',
      date: 'February 8, 2026',
      summary: 'Government approves expansion of industrial park, creating 5000+ jobs',
    },
    {
      title: 'E-commerce Growth in Bihar',
      date: 'February 5, 2026',
      summary: 'Local businesses see 40% increase in online sales through e-NAM platform',
    },
  ];

  const governmentAnnouncements = [
    {
      title: 'Skill Development Program',
      description: 'Free training in IT, agriculture, and manufacturing for youth',
      deadline: 'March 15, 2026',
    },
    {
      title: 'MSME Loan Scheme',
      description: 'Low-interest loans for small and medium enterprises',
      deadline: 'Ongoing',
    },
    {
      title: 'Women Entrepreneurship Grant',
      description: 'Financial support for women-led businesses up to ₹10 lakhs',
      deadline: 'April 30, 2026',
    },
  ];

  const educationalOpportunities = [
    {
      title: 'IIT Patna Scholarship Program',
      type: 'Higher Education',
      description: 'Merit-based scholarships for engineering students',
    },
    {
      title: 'Nalanda University Admissions',
      type: 'University',
      description: 'International university offering courses in history, ecology, and Buddhist studies',
    },
    {
      title: 'Vocational Training Centers',
      type: 'Skill Development',
      description: 'Government-run centers offering courses in various trades',
    },
  ];

  const startupStories = [
    {
      name: 'AgriTech Bihar',
      founder: 'Priya Sharma',
      description: 'Mobile app connecting farmers directly with buyers, eliminating middlemen',
      impact: 'Helped 5000+ farmers increase income by 30%',
    },
    {
      name: 'Bihar Handicrafts Online',
      founder: 'Rajesh Kumar',
      description: 'E-commerce platform for Madhubani art and local crafts',
      impact: 'Exported Bihar handicrafts to 15+ countries',
    },
    {
      name: 'EduBihar',
      founder: 'Anjali Singh',
      description: 'Online education platform for rural students',
      impact: 'Reached 10,000+ students in remote areas',
    },
  ];

  return (
    <MainLayout>
      <Helmet>
        <title>Local Opportunities - Jobs, Business & Education in Bihar</title>
        <meta name="description" content="Explore job listings, business news, government schemes, educational opportunities, and startup success stories in Bihar." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-bihar-blue to-bihar-green text-white py-24 mt-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Local Opportunities</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Discover jobs, businesses, education, and entrepreneurship opportunities in Bihar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ad Banner */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Job Listings */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Job Opportunities" 
          subtitle="Latest job openings across various sectors in Bihar"
        />
        <JobListingsSection />
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="inline" />
      </section>

      {/* Business News */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-3xl shadow-xl my-8">
        <SectionTitle 
          title="Local Business News" 
          subtitle="Stay updated with the latest business developments in Bihar"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {businessNews.map((news, index) => (
            <motion.div
              key={news.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="h-full"
            >
              <NewsCard news={news} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Government Announcements */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Government Announcements" 
          subtitle="Important schemes and programs for Bihar's development"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {governmentAnnouncements.map((announcement, index) => (
            <motion.div
              key={announcement.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="p-6 h-full hover:shadow-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{announcement.title}</h3>
                <p className="text-gray-600 mb-4">{announcement.description}</p>
                <div className="bg-bihar-saffron/10 rounded-lg p-3">
                  <p className="text-xs font-semibold text-bihar-saffron">
                    Deadline: {announcement.deadline}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ad Placement */}
      <section className="container mx-auto px-4 py-8">
        <AdBanner size="banner" />
      </section>

      {/* Educational Opportunities */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-br from-bihar-green/10 to-bihar-blue/10 rounded-3xl my-8">
        <SectionTitle 
          title="Educational Opportunities" 
          subtitle="Advance your education with scholarships and programs in Bihar"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationalOpportunities.map((edu, index) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="p-6 h-full hover:shadow-lg">
                <div className="flex items-start gap-3 mb-3">
                  <GraduationCap size={32} className="text-bihar-green flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{edu.title}</h3>
                    <span className="inline-block bg-bihar-blue/10 text-bihar-blue px-3 py-1 rounded-full text-xs font-semibold mb-3">
                      {edu.type}
                    </span>
                    <p className="text-gray-600 text-sm">{edu.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Startup Success Stories */}
      <section className="container mx-auto px-4 py-16">
        <SectionTitle 
          title="Startup & Entrepreneurship" 
          subtitle="Inspiring success stories of Bihar entrepreneurs"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {startupStories.map((startup, index) => (
            <motion.div
              key={startup.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="p-6 h-full hover:shadow-2xl">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-bihar-saffron rounded-full flex items-center justify-center flex-shrink-0">
                    <Lightbulb size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{startup.name}</h3>
                    <p className="text-purple-600 font-semibold text-sm">Founded by {startup.founder}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{startup.description}</p>
                <div className="bg-bihar-green/10 rounded-lg p-3">
                  <p className="text-sm font-semibold text-bihar-green">{startup.impact}</p>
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

export default LocalOpportunities;