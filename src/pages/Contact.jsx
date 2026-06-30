import { useState } from 'react';
import PageHero from '../components/PageHero';
import { company } from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`GSA İnşaat - ${form.name} İletişim Formu`);
    const body = encodeURIComponent(
      `Ad Soyad: ${form.name}\nE-posta: ${form.email}\nTelefon: ${form.phone}\n\nMesaj:\n${form.message}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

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
                  <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-icon">✉️</span>
                <div>
                  <h4>E-posta</h4>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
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

          <div className="contact-form-wrapper">
            <h2>Mesaj Gönderin</h2>
            {submitted ? (
              <div className="form-success">
                <p>E-posta uygulamanız açıldı. Mesajınızı göndererek bize ulaşabilirsiniz.</p>
                <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                  Yeni Mesaj
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Ad Soyad</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">E-posta</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="ornek@email.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Telefon</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="05XX XXX XX XX"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Mesajınız</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Projeniz hakkında bilgi verin..."
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
