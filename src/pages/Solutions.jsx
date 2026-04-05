import { motion } from 'framer-motion';
import { FaShieldAlt, FaCode, FaRocket } from 'react-icons/fa';
import ServiceCard from '../components/ServiceCard';
import './Solutions.css';
import './Home.css'; /* Reuse page-transition */

const SERVICES_DATA = [
  {
    title: "Cybersecurity",
    description: "Vulnerability assessments, penetration testing, and 24/7 digital protection against threats.",
    icon: FaShieldAlt,
    colorClass: "blue"
  },
  {
    title: "Full-Stack Dev",
    description: "High-performance web architectures designed for speed, security, and scalability.",
    icon: FaCode,
    colorClass: "purple"
  },
  {
    title: "Growth Marketing",
    description: "Data-driven strategies to explode your brand visibility across all digital channels.",
    icon: FaRocket,
    colorClass: "pink"
  }
];

export default function Solutions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 15, stiffness: 100 } }
  };

  return (
    <section className="solutions-section page-transition">
      <div className="section-header">
        <h2 className="section-title">
          Expertise in <span style={{ color: 'var(--accent-blue)' }}>Every Layer</span>
        </h2>
      </div>
      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
      >
        {SERVICES_DATA.map((service, index) => (
          <motion.div key={index} variants={cardVariants}>
            <ServiceCard 
              title={service.title}
              description={service.description}
              icon={service.icon}
              colorClass={service.colorClass}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
