'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TelegramButton() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <motion.div
        animate={{
          boxShadow: [
            '0 0 20px rgba(0, 217, 255, 0.4)',
            '0 0 40px rgba(0, 217, 255, 0.6)',
            '0 0 20px rgba(0, 217, 255, 0.4)',
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="glow-pulse"
      >
        <Link href="https://t.me/JobForgeBot" target="_blank" rel="noopener noreferrer">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-accent flex items-center justify-center cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Telegram Icon SVG */}
            <svg
              className="w-8 h-8 text-background"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.957-.14.583.247l-8.24 7.424h-.006l.006.016l-.723 5.734c-.1.747.156 1.076.735 1.076.278 0 .556-.088.884-.27l4.398-3.198c.414-.318 1.002-.32 1.422 0l6.224 4.618c.728.544 1.363.34 1.514-.73l2.752-13.821c.25-1.284-.432-1.993-1.379-1.581z" />
            </svg>
          </motion.div>
        </Link>
      </motion.div>

      {/* Floating label on hover */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        whileHover={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute right-20 bottom-2 bg-secondary/90 backdrop-blur-xl border border-primary/30 rounded-lg px-4 py-2 pointer-events-none"
      >
        <p className="text-sm font-semibold text-primary whitespace-nowrap">
          Chat with us
        </p>
      </motion.div>
    </motion.div>
  );
}
