import { motion } from 'framer-motion';
import Image from 'next/image';

const TeamSection = () => {
  const teams = [
    {
      title: "AI Research Team",
      members: [
        {
          name: "Dr. Sarah Chen",
          role: "Lead AI Researcher",
          specialty: "Computer Vision & Deep Learning"
        },
        {
          name: "Dr. James Wilson",
          role: "ML Engineer",
          specialty: "Motion Analysis"
        }
      ]
    },
    {
      title: "Healthcare Advisors",
      members: [
        {
          name: "Dr. Michael Brown",
          role: "Chief Medical Officer",
          specialty: "Physical Therapy"
        },
        {
          name: "Dr. Emily Parker",
          role: "Clinical Advisor",
          specialty: "Rehabilitation Medicine"
        }
      ]
    }
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the experts behind AI-Virtual Physiotherapist
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {teams.map((team, teamIndex) => (
            <motion.div
              key={team.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: teamIndex * 0.2 }}
              className="bg-gray-50 rounded-xl p-8"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                {team.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {team.members.map((member, memberIndex) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (teamIndex * 0.2) + (memberIndex * 0.1) }}
                    className="text-center"
                  >
                    <div className="w-32 h-32 mx-auto bg-blue-100 rounded-full mb-4 flex items-center justify-center">
                      <span className="text-blue-600">Photo</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">
                      {member.name}
                    </h4>
                    <p className="text-blue-600 font-medium mb-2">
                      {member.role}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {member.specialty}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;