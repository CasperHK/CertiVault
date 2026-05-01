import { Component, Show } from 'solid-js';
import type { Certificate } from '../data/certificates';

interface Props {
  cert: Certificate;
  onClick: () => void;
}

const CertificateCard: Component<Props> = (props) => {
  return (
    <button
      class="glass-card w-full text-left cursor-pointer overflow-hidden transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-vault-accent"
      onClick={props.onClick}
      aria-label={`Open certificate: ${props.cert.title}`}
    >
      {/* Coloured top stripe */}
      <div
        class="h-1.5 w-full"
        style={{ background: props.cert.accentColor }}
      />

      <div class="p-5">
        {/* Header row */}
        <div class="flex items-start justify-between gap-3 mb-3">
          <span
            class="text-3xl leading-none select-none"
            aria-hidden="true"
          >
            {props.cert.icon}
          </span>

          {/* Category pill */}
          <span
            class="text-xs font-semibold px-2 py-0.5 rounded-full border"
            style={{
              color: props.cert.accentColor,
              'border-color': props.cert.accentColor,
              background: `${props.cert.accentColor}22`,
            }}
          >
            {props.cert.category}
          </span>
        </div>

        {/* Title */}
        <h3 class="text-vault-text font-bold text-base leading-snug mb-1 line-clamp-2">
          {props.cert.title}
        </h3>

        {/* Issuer */}
        <p class="text-vault-muted text-xs mb-3 truncate">
          {props.cert.issuer}
        </p>

        {/* Footer */}
        <div class="flex items-center justify-between">
          <span class="text-vault-muted text-xs">
            {new Date(props.cert.issuedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>

          <Show when={props.cert.fingerprint}>
            <span class="flex items-center gap-1 text-vault-green text-xs font-medium">
              <span class="w-1.5 h-1.5 rounded-full bg-vault-green inline-block" />
              Signed
            </span>
          </Show>
        </div>
      </div>

      {/* Subtle cert-shine overlay */}
      <div class="cert-shine absolute inset-0 pointer-events-none" />
    </button>
  );
};

export default CertificateCard;
