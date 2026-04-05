import { motion } from 'framer-motion';
import '../components/Button';
import Button from '../components/Button';
import './Home.css';

export default function Home() {
  const containerVars = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const wordVars = {
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
    hidden: { opacity: 0, y: 20 },
  };

  return (
    <section className="home-section page-transition">
      <div className="pill-badge">Consultancy Pvt Ltd</div>
      
      <motion.h1 
        className="hero-title"
        variants={containerVars}
        initial="hidden"
        animate="visible"
      >
        {"Securing & Scaling Your".split(" ").map((word, index) => (
          <motion.span variants={wordVars} key={index} style={{ display: 'inline-block', marginRight: '0.25em' }}>
            {word}
          </motion.span>
        ))}
        <br className="break-desktop" />
        <motion.span variants={wordVars} className="gradient-text" style={{ display: 'inline-block' }}>
          Digital Empire.
        </motion.span>
      </motion.h1>
      
      <p className="hero-subtitle">
        Metaveos Consultancy provides elite Cybersecurity, AI-driven Marketing, and Advanced Web Solutions for modern businesses.
      </p>

      <div className="hero-ctas">
        <Button href="https://www.metaveosconsultancy.com/" variant="primary">
          View Our Projects
        </Button>
        <Button href="https://www.metaveosconsultancy.com/" variant="outline">
          Learn Security
        </Button>
      </div>
    </section>
  );
}
