import { Link } from 'react-router-dom';
import { company, homeContent, stats, activityAreas } from '../data/content';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="hero-badge">2015&apos;ten Beri Güvenilir İnşaat</p>
          <h1>
            Kaliteli, Sağlam ve
            <span> Güvenli Yapılar</span>
          </h1>
          <p className="hero-subtitle">
            {company.fullName} — projelendirme, mühendislik ve inşaat alanında
            butik hizmet anlayışıyla profesyonel çözümler sunuyoruz.
          </p>
          <div className="hero-actions">
            <Link to="/faaliyet-alanlari" className="btn btn-primary">
              Hizmetlerimiz
            </Link>
            <Link to="/iletisim" className="btn btn-outline">
              Bize Ulaşın
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-text">
            <span className="section-label">Hakkımızda</span>
            <h2>Güvenin Temelinde İnşa Ediyoruz</h2>
            <p>{homeContent.intro}</p>
            <p>{homeContent.description}</p>
            <p className="muted">{homeContent.sectorNote}</p>
          </div>
          <div className="about-cards">
            <div className="info-card mission">
              <div className="info-card-icon">🎯</div>
              <h3>Misyonumuz</h3>
              <p>{homeContent.mission}</p>
            </div>
            <div className="info-card vision">
              <div className="info-card-icon">🔭</div>
              <h3>Vizyonumuz</h3>
              <p>{homeContent.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Faaliyet Alanlarımız</span>
            <h2>Uçtan Uca İnşaat Çözümleri</h2>
            <p>Taahhüt hizmetlerinden projelendirmeye kadar geniş hizmet yelpazemiz.</p>
          </div>
          <div className="services-preview">
            {activityAreas.map((area) => (
              <div key={area.id} className="service-preview-card">
                <span className="service-icon">{area.icon}</span>
                <h3>{area.title}</h3>
                <p>
                  {area.categories.length} kategori,{' '}
                  {area.categories.reduce((acc, c) => acc + c.items.length, 0)} hizmet
                </p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/faaliyet-alanlari" className="btn btn-primary">
              Tüm Hizmetleri Görüntüle
            </Link>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-box">
          <div>
            <h2>Projeniz İçin Doğru Adres</h2>
            <p>
              İnşaat, tadilat veya projelendirme ihtiyaçlarınız için uzman ekibimizle
              iletişime geçin.
            </p>
          </div>
          <Link to="/iletisim" className="btn btn-light">
            Teklif Alın
          </Link>
        </div>
      </section>
    </>
  );
}
