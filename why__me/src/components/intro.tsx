
import { motion } from "motion/react";

interface IntroProps {
  onStart: () => void;
}

function Intro({ onStart }: IntroProps) {
  return (
    <div className="relative min-h-screen flex items-center px-10 md:px-24">

      <div className="relative z-10 max-w-xl">

        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-purple-400 tracking-[0.4em] mb-6"
        >
          A NEW JOURNEY
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold text-white"
        >
          Every story has a beginning.
        </motion.h1>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="mt-10 px-8 py-4 bg-purple-600 rounded-full text-white"
        >
          Begin your journey →
        </motion.button>

      </div>
    </div>
  );
}

export default Intro;
