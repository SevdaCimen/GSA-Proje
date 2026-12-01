
import PageHero from '../components/PageHero';
import { company } from '../data/content';

export default function Contact() {
  return (
    <>
      <PageHero
        title="İletişim"
        subtitle="Projeleriniz için bizimle iletişime geçin."
        breadcrumb="Ana Sayfa / İletişim"
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Merkez Ofis</h2>
            <p className="contact-lead">
              Sorularınız, teklif talepleriniz ve iş birliği önerileriniz için bize
              ulaşabilirsiniz.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Adres</h4>
                  <p>{company.address}</p>
                </div>
              </div>

              <div className="contact-card">
                <span className="contact-icon">📞</span>
                <div>
                  <h4>Telefon</h4>
                  <a href={`tel:${company.phone.replace(/\s/g, '')}`}>
                    {company.phone}
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <span className="contact-icon">✉️</span>
                <div>
                  <h4>E-posta</h4>
                  <a href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline map-link"
            >
              Haritada Görüntüle
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
