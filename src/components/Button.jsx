import './Button.css';
import { Link } from 'react-router-dom';

export default function Button({ variant = 'primary', children, to, href, onClick, className = '' }) {
  const baseClass = `custom-btn btn-${variant} ${className}`;

  if (to) {
    return <Link to={to} className={baseClass}>{children}</Link>;
  }

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>{children}</a>;
  }

  return (
    <button onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
}
