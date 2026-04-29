'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Footer() {
  const links = {
    Product: ['Browse Jobs', 'Post a Job', 'Pricing', 'For Companies'],
    Company: ['About Us', 'Blog', 'Careers', 'Contact'],
    Resources: ['Documentation', 'FAQ', 'Terms of Service', 'Privacy Policy'],
  };

  return (
    <footer className="relative border-t border-primary/20 bg-gradient-to-t from-secondary/40 to-transparent pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-primary-accent">
                <Zap className="w-5 h-5 text-background" />
              </div>
              <span className="text-xl font-bold text-foreground">JobForge</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              The ultimate platform for connecting top tech talent with
              innovative companies worldwide.
            </p>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(links).map((column, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx + 1) * 0.1 }}
            >
              <h4 className="font-semibold text-foreground mb-4">
                {column[0]}
              </h4>
              <ul className="space-y-3">
                {column[1].map((link, ldx) => (
                  <li key={ldx}>
                    <Link
                      href="#"
                      className="text-foreground/60 hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-primary/20 mb-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60"
        >
          <p>&copy; 2024 JobForge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="hover:text-primary transition-colors duration-300"
            >
              Twitter
            </Link>
            <Link
              href="#"
              className="hover:text-primary transition-colors duration-300"
            >
              LinkedIn
            </Link>
            <Link
              href="#"
              className="hover:text-primary transition-colors duration-300"
            >
              GitHub
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          className="absolute top-0 right-20 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 217, 255, 0.05) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </footer>
  );
}
