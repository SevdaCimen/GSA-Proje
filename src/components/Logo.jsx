import { company } from '../data/content';

const LOGO_SRC = `${import.meta.env.BASE_URL}images/logo.png`;

export default function Logo({ variant = 'default', className = '' }) {
  return (
    <div className={`logo logo-${variant} ${className}`.trim()}>
      <img
        src={LOGO_SRC}
        alt={company.name}
        className="logo-img"
        decoding="async"
      />
    </div>
  );
}
