import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import portfolioData from '../data/portfolio.json';

const Skills = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const
      }
    }
  };

  const SkillBar = ({ name, level, color }: { name: string; level: number; color: string }) => {
    const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.5
    });

    return (
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-700 dark:text-gray-300 font-medium">{name}</span>
          <span className="text-gray-600 dark:text-gray-400 text-sm">{level}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <motion.div
            ref={ref}
            initial={{ width: 0 }}
            animate={inView ? { width: `${level}%` } : { width: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full rounded-full relative"
            style={{ backgroundColor: color }}
          >
            <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
          </motion.div>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My technical skills and proficiency levels in various technologies
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {portfolioData.skills.categories.map((category) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 sm:p-6 md:p-8 hover-lift"
            >
              <motion.div
                className="flex items-center mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold mr-3 sm:mr-4">
                  {category.name.charAt(0)}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {category.name}
                </h3>
              </motion.div>

              <div className="space-y-1">
                {category.items.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={skill.color}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="inline-flex items-center justify-center">
            <div className="flex -space-x-3 sm:-space-x-4">
              {['React', 'TypeScript', 'Node.js', 'Python', 'AWS'].map((tech, index) => (
                <motion.div
                  key={tech}
                  className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  animate={{
                    y: [0, -10, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: index * 0.1,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  {tech.substring(0, 2).toUpperCase()}
                </motion.div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            And many more technologies in my toolkit
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;