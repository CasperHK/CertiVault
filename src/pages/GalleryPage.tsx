import { Component, For } from 'solid-js';
import type { Certificate } from '../data/certificates';
import CertificateCard from '../components/CertificateCard';

interface Props {
  certificates: Certificate[];
  onSelect: (cert: Certificate) => void;
}

const GalleryPage: Component<Props> = (props) => {
  return (
    <div class="flex flex-col min-h-full">
      {/* Top bar */}
      <header class="safe-area-top sticky top-0 z-10 bg-vault-bg/90 backdrop-blur-md border-b border-vault-border px-5 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-vault-accent/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-vault-accentLight" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 class="text-xl font-bold text-vault-text">CertiVault</h1>
          </div>

          <span class="text-xs text-vault-muted font-medium bg-vault-surface px-2.5 py-1 rounded-full border border-vault-border">
            {props.certificates.length} certs
          </span>
        </div>

        <p class="text-vault-muted text-sm mt-1.5">Your digital honour gallery</p>
      </header>

      {/* Gallery grid */}
      <main class="flex-1 p-4 pb-safe">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <For each={props.certificates}>
            {(cert) => (
              <div class="relative">
                <CertificateCard
                  cert={cert}
                  onClick={() => props.onSelect(cert)}
                />
              </div>
            )}
          </For>
        </div>

        {/* Footer hint */}
        <p class="text-center text-vault-muted text-xs mt-8 mb-4">
          Tap a certificate to verify &amp; view details
        </p>
      </main>
    </div>
  );
};

export default GalleryPage;
