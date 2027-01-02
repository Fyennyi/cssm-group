import { useRouter } from 'next/router';
import { featured, projects } from '../data/projects';
import { useLanguage } from '../contexts/LanguageContext';

export default function Projects() {
  const { lang, t } = useLanguage();
  const { basePath } = useRouter();

  const shot = (file, alt, className, width, height) => (
    <img className={className} src={`${basePath}/img/projects/${file}.webp`} alt={alt} width={width} height={height} loading="lazy" />
  );
  const title = (project) => project.name[lang] ?? project.name;
  const scene = (id, children) => {
    const project = projects.find((item) => item.id === id);
    return (
      <article className={`scene scene-${id}`}>
        {children(project, (
          <>
            <h3>{title(project)}</h3>
            <p>{t(`project-${id}`)}</p>
            <a className="pill" href={project.url}>{t(`project-${id}-cta`)}</a>
          </>
        ))}
      </article>
    );
  };

  return (
    <section id="projects" className="show">
      <header className="wrap showHead">
        <h2>{t('projects-title')}</h2>
        <p>{t('projects-lead')}</p>
      </header>

      <article className="tryp">
        <a href={featured.site} className="trypArt">{shot('trypillia', 'Trypillia', '', 2000, 1000)}</a>
        <div className="trypBody">
          <div className="wrap">
            <h3>{featured.name}</h3>
            <p className="trypPitch">{t('project-trypillia')}</p>
            <div className="actions">
              <a className="pill" href={featured.site}>{t('project-trypillia-cta')}</a>
              <a href={featured.url}>{t('projects-github')}</a>
            </div>
            <img className="trypShot" src={`${basePath}/img/projects/trypillia-windows.png`} alt={`${t('project-vscode')}, tryp.pp.ua`} width="1995" height="1271" loading="lazy" />
            <ul className="trypRepos">
              {featured.repos.map((repo) => (
                <li key={repo.id}>
                  <a href={repo.url}>{repo.name}</a>
                  <span>{t(`project-${repo.id}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {scene('cssm-health', (project, text) => (
        <div className="wrap sceneSplit">
          <div>{text}</div>
          <div className="stack">
            {shot('cssm-health-schedule', 'CSSM Health', 'back', 1400, 788)}
            {shot('cssm-health-landing', 'CSSM Health', 'front', 1400, 788)}
          </div>
        </div>
      ))}

      <div className="libs">
        {['asynccache', 'alerts'].map((id) => {
          const project = projects.find((item) => item.id === id);
          return (
            <a key={id} className={`lib lib-${id}`} href={project.url}>
              <h3>{title(project)}</h3>
              <p>{t(`project-${id}`)}</p>
              <code>composer require {project.package}</code>
            </a>
          );
        })}
      </div>
    </section>
  );
}
