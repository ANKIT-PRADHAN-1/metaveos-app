import { motion } from 'framer-motion';
import IndustryCard from '../components/IndustryCard';
import './Industries.css';
import './Home.css'; /* Reuse page-transition */

const INDUSTRIES_DATA = [
  {
    title: "Restaurants",
    tag: "Smart Ordering",
    imageSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Shopping Malls",
    tag: "Security & Analytics",
    imageSrc: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Corporate Offices",
    tag: "ERP Systems",
    imageSrc: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Beauty Parlour",
    tag: "Booking Systems",
    imageSrc: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Cafes",
    tag: "Digital Menus",
    imageSrc: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "NGOs",
    tag: "Donation Portals",
    imageSrc: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Industries() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 20, stiffness: 100 } }
  };

  return (
    <section className="industries-section page-transition">
      <div className="section-header" style={{ marginBottom: '4rem' }}>
        <h2 className="section-title">Tailored for Every Industry</h2>
        <p className="industries-desc">Custom technology solutions for diverse business sectors.</p>
      </div>
      <motion.div 
        className="industries-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
      >
        {INDUSTRIES_DATA.map((ind, i) => (
          <motion.div key={i} variants={cardVariants}>
            <IndustryCard 
              title={ind.title}
              tag={ind.tag}
              imageSrc={ind.imageSrc}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
