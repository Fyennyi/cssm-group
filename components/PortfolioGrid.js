import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import articles from '../data/articles';
import { useLanguage } from '../contexts/LanguageContext';

const covers = {
  'newland-games': 'newland_games_oformlennia_sotsialnykh_merezh.webp',
  'morf-editorial': 'morf_editorial.webp',
};

export default function PortfolioGrid() {
  const { t } = useLanguage();
  const { basePath } = useRouter();
  const [expanded, setExpanded] = useState(false);
  const published = articles.filter(item => !item.isDraft);

  return (
    <section id="portfolio" className="band soft">
      <div className="wrap">
        <h2>{t('section5-title')}</h2>
        <div className="work">
          {published.filter(item => !item.hidden || expanded).map(item => (
            <Link key={item.id} className="project" href={`/article/${item.id}`}>
              <img src={`${basePath}/img/${covers[item.id]}`} alt="" />
              <div>
                <h3>{item.shortTitle}</h3>
                <p>{t(item.description.key)}</p>
              </div>
            </Link>
          ))}
        </div>
        {published.some(item => item.hidden) && (
          <button type="button" onClick={() => setExpanded(!expanded)} className="btn">
            {expanded ? t('toggle-portfolio-collapse') : t('toggle-portfolio-view')}
          </button>
        )}
      </div>
    </section>
  );
}
