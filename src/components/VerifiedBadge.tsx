import { Component, Show, Switch, Match } from 'solid-js';
import type { CommandStatus } from '../primitives/createNativeCommand';

interface Props {
  status: CommandStatus;
  fingerprint: string | null;
}

const VerifiedBadge: Component<Props> = (props) => {
  return (
    <Switch>
      <Match when={props.status === 'idle'}>
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold bg-vault-border text-vault-muted">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Pending
        </span>
      </Match>

      <Match when={props.status === 'loading'}>
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold bg-vault-border text-vault-muted">
          <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Verifying…
        </span>
      </Match>

      <Match when={props.status === 'success' && props.fingerprint}>
        <div class="space-y-2">
          <span class="verified-pulse inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold bg-emerald-900/60 text-vault-green ring-1 ring-vault-green/40">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            ✓ Verified
          </span>

          <Show when={props.fingerprint}>
            <p class="font-mono text-[10px] text-vault-muted break-all leading-relaxed">
              SHA-256: {props.fingerprint}
            </p>
          </Show>
        </div>
      </Match>

      <Match when={props.status === 'error'}>
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold bg-red-900/60 text-vault-danger ring-1 ring-vault-danger/40">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Unverified
        </span>
      </Match>
    </Switch>
  );
};

export default VerifiedBadge;
