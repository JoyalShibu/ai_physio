import { motion } from 'framer-motion';
import { BiCamera, BiBrain, BiMessageSquareDetail, BiChart } from 'react-icons/bi';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: <BiCamera className="w-8 h-8" />,
      title: 'Pose Estimation',
      description: "Camera captures user's movements with precision"
    },
    {
      icon: <BiBrain className="w-8 h-8" />,
      title: 'AI Analysis',
      description: 'Deep learning model assesses posture and motion'
    },
    {
      icon: <BiMessageSquareDetail className="w-8 h-8" />,
      title: 'Real-Time Feedback',
      description: 'User receives correction and exercise score'
    },
    {
      icon: <BiChart className="w-8 h-8" />,
      title: 'Progress Tracking',
      description: 'Reports and analytics for rehabilitation improvement'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-xl p-6 shadow-lg text-center relative z-10">
                <div className="inline-block p-4 bg-blue-100 rounded-full text-blue-600 mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-blue-200 transform -translate-y-1/2">
                  <div className="absolute right-0 -top-1 w-2 h-2 bg-blue-200 transform rotate-45"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block">
            <div className="w-full h-[300px] bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <span className="text-lg">Infographic animation placeholder</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;