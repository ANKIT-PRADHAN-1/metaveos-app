import './IndustryCard.css';

export default function IndustryCard({ title, tag, imageSrc }) {
  return (
    <div className="industry-card">
      <img src={imageSrc} alt={title} className="industry-image" />
      <div className="industry-overlay"></div>
      <div className="industry-content">
        <h4 className="industry-title">{title}</h4>
        <p className="industry-tag">{tag}</p>
      </div>
    </div>
  );
}
