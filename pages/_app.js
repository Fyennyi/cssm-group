import { LanguageProvider } from '../contexts/LanguageContext';
import '../styles/design.css';

function MyApp({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <Component {...pageProps} />
    </LanguageProvider>
  );
}

export default MyApp;
