import { motion } from 'framer-motion';
import { 
  BiBody, 
  BiBookContent, 
  BiVideo,
  BiLineChart,
  BiMicrophone
} from 'react-icons/bi';

const FeaturesSection = () => {
  const features = [
    {
      icon: <BiBody className="w-8 h-8" />,
      title: "Real-time Posture Correction",
      description: "Get instant feedback on your form and posture during exercises"
    },
    {
      icon: <BiBookContent className="w-8 h-8" />,
      title: "Personalized Exercise Guidance",
      description: "Custom rehabilitation programs tailored to your needs"
    },
    {
      icon: <BiVideo className="w-8 h-8" />,
      title: "Tele-rehabilitation Integration",
      description: "Connect with physiotherapists remotely for expert guidance"
    },
    {
      icon: <BiLineChart className="w-8 h-8" />,
      title: "Progress Tracking Dashboard",
      description: "Monitor your rehabilitation journey with detailed analytics"
    },
    {
      icon: <BiMicrophone className="w-8 h-8" />,
      title: "Multi-language Voice Feedback",
      description: "Receive instructions in your preferred language"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered platform offers a comprehensive suite of features designed to make physiotherapy accessible and effective.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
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

export default FeaturesSection;