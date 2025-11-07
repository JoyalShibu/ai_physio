import { motion } from 'framer-motion';
import { BiBrain, BiCamera, BiWifi } from 'react-icons/bi';

const AboutSection = () => {
  const features = [
    {
      icon: <BiCamera className="w-8 h-8" />,
      title: 'Computer Vision',
      description: 'Advanced pose estimation and movement tracking'
    },
    {
      icon: <BiBrain className="w-8 h-8" />,
      title: 'Deep Learning',
      description: 'Intelligent analysis and personalized guidance'
    },
    {
      icon: <BiWifi className="w-8 h-8" />,
      title: 'Telehealth',
      description: 'Remote rehabilitation and monitoring'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            About the Project
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            This project leverages computer vision, deep learning, and motion analysis to provide accessible,
            affordable, and continuous physiotherapy care, especially for rural and underserved regions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-blue-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="inline-block p-4 bg-blue-100 rounded-full text-blue-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;