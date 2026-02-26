import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award, Users, Globe, Leaf } from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import Footer from '../components/Footer';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower farmers and promote rural entrepreneurship by connecting them with global markets through innovative technology solutions.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'A world where every farmer has direct access to global buyers, ensuring fair prices and sustainable agricultural practices.'
    },
    {
      icon: Award,
      title: 'Our Commitment',
      description: 'Dedicated to building transparent, secure, and efficient marketplace solutions that benefit all stakeholders in the agricultural value chain.'
    }
  ];

  const stats = [
    { icon: Users, label: 'Active Users', value: 'Growing Daily' },
    { icon: Globe, label: 'Countries', value: 'Expanding Globally' },
    { icon: Leaf, label: 'Products', value: 'Diverse Catalog' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">AgriValue</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforming agriculture through technology, connecting farmers with global opportunities, 
              and building a sustainable future for rural communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-gray-700 leading-relaxed mb-6">
              AgriValue was born from a simple yet powerful vision: to bridge the gap between farmers and 
              global buyers, creating opportunities for rural entrepreneurship while ensuring fair trade practices.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              We recognized that farmers often struggle to reach international markets, losing significant value 
              to intermediaries and facing challenges in showcasing their quality products. At the same time, 
              buyers seek direct connections with authentic agricultural producers.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our platform leverages cutting-edge technology to create a transparent, efficient marketplace 
              where trust is built through verified profiles, secure transactions, and direct communication. 
              We're not just a marketplace; we're a community dedicated to sustainable agricultural growth.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, AgriValue continues to grow, driven by our commitment to empowering farmers, 
              facilitating fair trade, and promoting sustainable agricultural practices worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-gradient-to-br from-green-50 to-white rounded-2xl border border-green-200"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built by Experts
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our team combines expertise in agriculture, technology, and business to create 
              the most effective marketplace platform.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-lg p-12 text-center"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              We're a diverse team of agricultural experts, software engineers, business strategists, 
              and sustainability advocates working together to revolutionize the agricultural marketplace. 
              Our combined experience spans decades in both traditional farming practices and modern 
              technology solutions.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
