import { useRouter } from 'next/router';
import Head from 'next/head';
import ImageImport from 'next/image';
const NextImage = ImageImport.default || ImageImport;
import fs from 'node:fs';
import path from 'node:path';
import { MDXRemote } from 'next-mdx-remote';
import { MDXProvider } from '@mdx-js/react';
import { serialize } from 'next-mdx-remote/serialize';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useLanguage } from '../../contexts/LanguageContext';
import articles from '../../data/articles';

export async function getStaticPaths() {
  const paths = articles.map(article => ({
    params: { id: article.id }
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const { id } = params;
  const article = articles.find(a => a.id === id) || null;

  const filePath = path.join(process.cwd(), 'content', 'articles', `${id}.mdx`);
  const source = fs.readFileSync(filePath, 'utf8');
  const mdxSource = await serialize(source);

  return {
    props: {
      article,
      mdxSource,
    }
  };
}

const mdxComponents = {};

export default function Article({ article, mdxSource }) {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <Layout>
      <Head>
        <title>{article.title}</title>
      </Head>
      <Header />
      <main>
        <div className="pageTitle">
          <div className="wrap">
            <h1>{article.title}</h1>
            <div>{t('article-published', { date: article.date })}. {t('article-author', { author: article.author })}</div>
          </div>
        </div>

        <article className="band">
          <div className="wrap article">
            <MDXProvider components={mdxComponents}>
              <MDXRemote {...mdxSource} />
            </MDXProvider>
            <ul className="tags">
              {article.categories.map((category) => <li key={category}>{category}</li>)}
            </ul>
          </div>
        </article>

        <aside className="band soft">
          <div className="wrap">
            <h2>{t('article-related-projects')}</h2>
            <div className="grid related">
              {article.relatedProjects.map((project) => (
                <div key={project.title} className="card">
                  <NextImage src={`${router.basePath}/img/${project.image}`} alt={project.title} width={400} height={300} />
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <Footer />
    </Layout>
  );
}
