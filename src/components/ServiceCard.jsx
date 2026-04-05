import './ServiceCard.css';

export default function ServiceCard({ title, description, icon: Icon, colorClass }) {
  const iconColors = {
    blue: 'var(--accent-blue)',
    purple: 'var(--accent-purple)',
    pink: 'var(--accent-pink)'
  };
  
  const iconColor = iconColors[colorClass] || 'var(--text-primary)';

  return (
    <div className="service-card glass group">
      <div 
        className="icon-wrapper" 
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', color: iconColor }}
      >
        <Icon size={24} />
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{description}</p>
    </div>
  );
}
