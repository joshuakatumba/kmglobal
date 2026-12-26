import { MotionConfig } from 'motion/react';
import { Router, useRoute } from './lib/router';
import { Header, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Work } from './pages/Work';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

const VIEWS = { '/': Home, '/services': Services, '/work': Work, '/about': About, '/contact': Contact };

function Page() {
  const { path } = useRoute();
  const View = VIEWS[path] ?? NotFound;
  return <main key={path}><View /></main>;
}

export function App({ initial }) {
  return (
    <MotionConfig reducedMotion="user">
      <Router initial={initial}>
        <Header />
        <Page />
        <Footer />
      </Router>
    </MotionConfig>
  );
}
