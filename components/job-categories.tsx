'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Brain,
  Smartphone,
  Globe,
  Zap,
} from 'lucide-react';

const categories = [
  {
    title: 'Frontend',
    description: 'React, Vue, Angular, and modern web technologies',
    icon: Code2,
    color: 'from-cyan-500 to-blue-500',
    jobs: 1200,
  },
  {
    title: 'Backend',
    description: 'Node.js, Python, Java, and server-side solutions',
    icon: Database,
    color: 'from-purple-500 to-pink-500',
    jobs: 890,
  },
  {
    title: 'AI/ML',
    description: 'Machine Learning, Deep Learning, and AI Systems',
    icon: Brain,
    color: 'from-green-500 to-emerald-500',
    jobs: 650,
  },
  {
    title: 'Mobile',
    description: 'iOS, Android, React Native, and Cross-platform',
    icon: Smartphone,
    color: 'from-orange-500 to-red-500',
    jobs: 750,
  },
  {
    title: 'DevOps',
    description: 'Cloud, Docker, Kubernetes, and Infrastructure',
    icon: Zap,
    color: 'from-blue-500 to-cyan-500',
    jobs: 520,
  },
  {
    title: 'Full Stack',
    description: 'Complete solutions with frontend and backend skills',
    icon: Globe,
    color: 'from-pink-500 to-purple-500',
    jobs: 940,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function JobCategories() {
  return (
    <section
      id="categories"
      className="relative py-20 px-4 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, 30, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Explore Job <span className="text-primary">Categories</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Find your perfect role across various tech specializations with
            thousands of opportunities waiting
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative"
              >
                {/* Glassmorphism card */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-primary-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />

                <div className="relative h-full p-8 rounded-2xl bg-secondary/30 border border-primary/20 backdrop-blur-xl hover:border-primary/50 transition-colors duration-300 overflow-hidden">
                  {/* Animated background gradient */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(135deg, rgba(0, 217, 255, 0.2), rgba(168, 85, 247, 0.2))`,
                    }}
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />

                  <div className="relative z-10">
                    {/* Icon with pulsing glow */}
                    <motion.div
                      className={`inline-block p-4 rounded-xl bg-gradient-to-br ${category.color} mb-6 group-hover:glow-pulse`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {category.title}
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      {category.description}
                    </p>

                    <motion.div
                      className="flex items-center justify-between pt-4 border-t border-primary/10"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <span className="text-primary font-semibold text-lg">
                        {category.jobs} jobs
                      </span>
                      <motion.div
                        className="text-primary"
                        whileHover={{ x: 5 }}
                      >
                        →
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
