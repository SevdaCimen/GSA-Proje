import { useState } from 'react';
import PageHero from '../components/PageHero';
import { constructionProjects } from '../data/content';

const filters = [
  { id: 'all', label: 'Tümü' },
  { id: 'devam', label: 'Devam Eden' },
  { id: 'tamamlandi', label: 'Tamamlanan' },
];

export default function ConstructionWorks() {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all'
      ? constructionProjects
      : constructionProjects.filter((p) => p.status === filter);

  return (
    <>
      <PageHero
        title="Yapım İşleri"
        subtitle="Kamu ve özel sektörde gerçekleştirdiğimiz referans projelerimiz."
        breadcrumb="Ana Sayfa / Yapım İşleri"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {filters.map((f) => (
              <button
                key={f.id}
                className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-card-header">
                  <span className={`status-badge ${project.status}`}>
                    {project.status === 'devam' ? 'Devam Ediyor' : 'Tamamlandı'}
                  </span>
                </div>
                <h3>{project.client}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
