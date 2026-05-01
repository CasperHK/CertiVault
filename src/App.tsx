import { createSignal, Show, type Component } from 'solid-js';
import { SAMPLE_CERTIFICATES, type Certificate } from './data/certificates';
import GalleryPage from './pages/GalleryPage';
import DetailPage from './pages/DetailPage';

type Route = { view: 'gallery' } | { view: 'detail'; cert: Certificate };

const App: Component = () => {
  const [route, setRoute] = createSignal<Route>({ view: 'gallery' });

  const openDetail = (cert: Certificate) => setRoute({ view: 'detail', cert });
  const goBack = () => setRoute({ view: 'gallery' });

  return (
    <div class="min-h-screen bg-vault-bg text-vault-text">
      <Show
        when={route().view === 'gallery'}
        fallback={
          <Show when={route().view === 'detail'}>
            <DetailPage
              cert={(route() as { view: 'detail'; cert: Certificate }).cert}
              onBack={goBack}
            />
          </Show>
        }
      >
        <GalleryPage certificates={SAMPLE_CERTIFICATES} onSelect={openDetail} />
      </Show>
    </div>
  );
};

export default App;
