import { motion } from 'framer-motion';
import Home from './Home';
import Solutions from './Solutions';
import Industries from './Industries';
import Contact from './Contact';

export default function LandingPage() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="landing-page-container">
      <div id="home">
        <Home />
      </div>

      <motion.div 
        id="solutions"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <Solutions />
      </motion.div>

      <motion.div 
        id="industries"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <Industries />
      </motion.div>

      <motion.div 
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <Contact />
      </motion.div>
    </div>
  );
}
