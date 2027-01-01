import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../components/Layout';
import { useLanguage } from '../contexts/LanguageContext';

export default function Custom404() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <Layout>
      <Head>
        <title>{t('site-title')}</title>
      </Head>
      <div className="wrap errorPage">
        <h1>{t('article-error-title')}</h1>
        <p>{t('article-error-message')}</p>
        <button type="button" onClick={() => router.push('/')} className="btn">{t('article-error-button')}</button>
      </div>
    </Layout>
  );
}
