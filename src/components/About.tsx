import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, MapPin } from "lucide-react";
import portfolioData from "../data/portfolio.json";

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const timelineItemVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Get to know me better - my journey, passions, and what drives me
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Who I Am
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {portfolioData.about.description}
              </p>
            </div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              {portfolioData.about.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white text-center"
                >
                  <div className="text-3xl font-bold mb-2">
                    {highlight.title}
                  </div>
                  <div className="text-sm opacity-90">
                    {highlight.description}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Personal Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-24 text-gray-600 dark:text-gray-400 font-medium">
                    Name:
                  </div>
                  <div className="text-gray-900 dark:text-white">
                    {portfolioData.personal.name}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-24 text-gray-600 dark:text-gray-400 font-medium">
                    Title:
                  </div>
                  <div className="text-gray-900 dark:text-white">
                    {portfolioData.personal.title}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-24 text-gray-600 dark:text-gray-400 font-medium">
                    Location:
                  </div>
                  <div className="text-gray-900 dark:text-white">
                    {portfolioData.personal.location}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-24 text-gray-600 dark:text-gray-400 font-medium">
                    Email:
                  </div>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
                <div className="flex items-center">
                  <div className="w-24 text-gray-600 dark:text-gray-400 font-medium">
                    Phone:
                  </div>
                  <a
                    href={`tel:${portfolioData.personal.phone}`}
                    className="text-gray-900 dark:text-white"
                  >
                    {portfolioData.personal.phone}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h3>
        </motion.div>

        <motion.div
          className="relative"
          variants={timelineVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>

          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={timelineItemVariants}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`w-full md:w-5/12 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}
              >
                <motion.div
                  className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover-lift"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center mb-2 gap-2">
                    <Calendar className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">
                    {exp.title}
                  </h4>
                  <div className="flex items-center mb-4 gap-2">
                    <MapPin className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {exp.company}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-purple-600 dark:text-purple-400 mt-1">
                          •
                        </span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-white dark:border-gray-900"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
