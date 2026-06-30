import { Link } from 'react-router-dom';
import { company, navLinks } from '../data/content';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo variant="footer" className="footer-logo" />
          <p>{company.fullName}</p>
          <p className="footer-founded">{company.founded} yılından bu yana güvenle inşa ediyoruz.</p>
        </div>

        <div>
          <h4>Hızlı Bağlantılar</h4>
          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>İletişim</h4>
          <ul className="footer-contact">
            <li>
              <span>Adres</span>
              {company.address}
            </li>
            <li>
              <span>Telefon</span>
              <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
            </li>
            <li>
              <span>E-posta</span>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            © {year} {company.fullName}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
