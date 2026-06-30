import PageHero from '../components/PageHero';
import { activityAreas } from '../data/content';

export default function Activities() {
  return (
    <>
      <PageHero
        title="Faaliyet Alanlarımız"
        subtitle="Taahhüt, projelendirme ve müşavirlik hizmetlerimizle yanınızdayız."
        breadcrumb="Ana Sayfa / Faaliyet Alanlarımız"
      />

      <section className="section">
        <div className="container">
          {activityAreas.map((area) => (
            <div key={area.id} className="activity-block">
              <div className="activity-header">
                <span className="service-icon large">{area.icon}</span>
                <h2>{area.title}</h2>
              </div>
              <div className="activity-categories">
                {area.categories.map((category) => (
                  <div key={category.title} className="category-card">
                    <h3>{category.title}</h3>
                    <ul>
                      {category.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
