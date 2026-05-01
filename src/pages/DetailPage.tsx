import { Component, onMount } from 'solid-js';
import type { Certificate } from '../data/certificates';
import { createNativeCommand } from '../primitives/createNativeCommand';
import VerifiedBadge from '../components/VerifiedBadge';

interface VerifyResponse {
  fingerprint: string;
  valid: boolean;
}

/** Browser-only mock: compute a simple deterministic hash string. */
async function mockVerify(args: {
  title: string;
  description: string;
  recipient: string;
  issuer: string;
  issued_at: string;
}): Promise<VerifyResponse> {
  // Simulate async Rust call
  await new Promise((r) => setTimeout(r, 600));

  // Simple deterministic "fingerprint" for browser demo mode
  const raw = `${args.title}|${args.recipient}|${args.issuer}|${args.issued_at}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = (h * 0x01000193) >>> 0;
  }
  // Pad to look like a SHA-256 hex string (32 bytes / 64 hex chars)
  const fingerprint = Array.from({ length: 8 }, (_, i) =>
    ((h ^ (i * 0xdeadbeef)) >>> 0).toString(16).padStart(8, '0'),
  ).join('');

  return { fingerprint: fingerprint.slice(0, 64), valid: true };
}

interface Props {
  cert: Certificate;
  onBack: () => void;
}

const DetailPage: Component<Props> = (props) => {
  const [verifyState, verify] = createNativeCommand<
    { title: string; description: string; recipient: string; issuer: string; issued_at: string },
    VerifyResponse
  >('verify_certificate', mockVerify);

  // Auto-trigger verification when the page mounts
  onMount(() => {
    verify({
      title: props.cert.title,
      description: props.cert.description,
      recipient: props.cert.recipient,
      issuer: props.cert.issuer,
      issued_at: props.cert.issuedAt,
    });
  });

  return (
    <div class="flex flex-col min-h-full slide-up">
      {/* Top bar */}
      <header class="safe-area-top sticky top-0 z-10 bg-vault-bg/90 backdrop-blur-md border-b border-vault-border px-5 py-4 flex items-center gap-3">
        <button
          class="w-8 h-8 rounded-lg flex items-center justify-center bg-vault-surface border border-vault-border text-vault-muted hover:text-vault-text hover:border-vault-accentLight transition-colors"
          onClick={props.onBack}
          aria-label="Back to gallery"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h2 class="text-base font-semibold text-vault-text truncate flex-1">
          Certificate Detail
        </h2>

        <VerifiedBadge
          status={verifyState().status}
          fingerprint={verifyState().data?.fingerprint ?? null}
        />
      </header>

      <main class="flex-1 p-5 space-y-5 safe-area-bottom">
        {/* Visual certificate card */}
        <div
          class="glass-card overflow-hidden"
          style={{ 'border-color': props.cert.accentColor + '66' }}
        >
          {/* Gradient header */}
          <div
            class="px-6 pt-8 pb-6 relative"
            style={{
              background: `linear-gradient(135deg, ${props.cert.accentColor}33 0%, transparent 70%)`,
            }}
          >
            <div
              class="absolute top-0 left-0 w-full h-1"
              style={{ background: props.cert.accentColor }}
            />

            <span class="text-5xl mb-4 block select-none" aria-hidden="true">
              {props.cert.icon}
            </span>

            <h1 class="text-2xl font-bold text-vault-text leading-tight mb-1">
              {props.cert.title}
            </h1>

            <p class="text-vault-muted text-sm">
              Issued by{' '}
              <span class="text-vault-accentLight font-medium">{props.cert.issuer}</span>
            </p>
          </div>

          {/* Meta info */}
          <div class="px-6 py-4 border-t border-vault-border grid grid-cols-2 gap-4">
            <div>
              <p class="text-vault-muted text-xs uppercase tracking-widest mb-0.5">Recipient</p>
              <p class="text-vault-text font-semibold text-sm">{props.cert.recipient}</p>
            </div>
            <div>
              <p class="text-vault-muted text-xs uppercase tracking-widest mb-0.5">Issued</p>
              <p class="text-vault-text font-semibold text-sm">
                {new Date(props.cert.issuedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div>
              <p class="text-vault-muted text-xs uppercase tracking-widest mb-0.5">Category</p>
              <p
                class="font-semibold text-sm"
                style={{ color: props.cert.accentColor }}
              >
                {props.cert.category}
              </p>
            </div>
            <div>
              <p class="text-vault-muted text-xs uppercase tracking-widest mb-0.5">ID</p>
              <p class="text-vault-muted font-mono text-xs truncate">{props.cert.id}</p>
            </div>
          </div>
        </div>

        {/* Description section */}
        <section class="glass-card p-5">
          <h3 class="text-vault-muted text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Certificate Details
          </h3>
          <p class="text-vault-text text-sm leading-relaxed">{props.cert.description}</p>
        </section>

        {/* Verification section */}
        <section class="glass-card p-5">
          <h3 class="text-vault-muted text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Cryptographic Verification
          </h3>

          <div class="mb-3">
            <VerifiedBadge
              status={verifyState().status}
              fingerprint={verifyState().data?.fingerprint ?? null}
            />
          </div>

          <p class="text-vault-muted text-xs leading-relaxed">
            This certificate's metadata is processed by a Rust backend using{' '}
            <span class="text-vault-accentLight font-medium">SHA-256</span> to generate a
            unique cryptographic fingerprint. Any tampering with the title, description, or
            issuer data will produce a completely different fingerprint, making forgery
            immediately detectable.
          </p>

          {verifyState().error && (
            <p class="text-vault-danger text-xs mt-2 bg-red-900/20 rounded-lg px-3 py-2">
              ⚠️ {verifyState().error}
            </p>
          )}
        </section>
      </main>
    </div>
  );
};

export default DetailPage;
