import PageHero from '../components/PageHero';
import { projectWorks } from '../data/content';

export default function ProjectWorks() {
  return (
    <>
      <PageHero
        title="Proje İşleri"
        subtitle="Projelendirme ve danışmanlık referanslarımız."
        breadcrumb="Ana Sayfa / Proje İşleri"
      />

      <section className="section">
        <div className="container">
          <div className="table-wrapper">
            <table className="projects-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Projenin Adı</th>
                  <th>İdare</th>
                  <th>İşveren</th>
                </tr>
              </thead>
              <tbody>
                {projectWorks.map((project) => (
                  <tr key={project.no}>
                    <td data-label="No">{project.no}</td>
                    <td data-label="Projenin Adı">{project.name}</td>
                    <td data-label="İdare">{project.authority}</td>
                    <td data-label="İşveren">{project.employer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="projects-cards-mobile">
            {projectWorks.map((project) => (
              <div key={project.no} className="project-detail-card">
                <span className="project-no">#{project.no}</span>
                <h3>{project.name}</h3>
                <dl>
                  <div>
                    <dt>İdare</dt>
                    <dd>{project.authority}</dd>
                  </div>
                  <div>
                    <dt>İşveren</dt>
                    <dd>{project.employer}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
