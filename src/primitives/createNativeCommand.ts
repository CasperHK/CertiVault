/**
 * createNativeCommand – Solid primitive that wraps Tauri's `invoke` API.
 *
 * It returns a tuple of [result signal, trigger function] analogous to
 * Solid's own resource/action helpers, but typed for our Tauri commands.
 *
 * In a non-Tauri (browser-only) environment it falls back to a mock
 * implementation so the UI can still be developed without the Rust backend.
 */
import { createSignal, Accessor } from 'solid-js';

export type CommandStatus = 'idle' | 'loading' | 'success' | 'error';

export interface CommandState<T> {
  status: CommandStatus;
  data: T | null;
  error: string | null;
}

type InvokeFn = (cmd: string, args?: Record<string, unknown>) => Promise<unknown>;

/** Lazily resolve Tauri's invoke function to avoid import errors in browser. */
function getInvoke(): InvokeFn | null {
  try {
    // Tauri v2 exposes this on window via the global preload
    const w = window as unknown as { __TAURI__?: { core?: { invoke?: InvokeFn } } };
    return w.__TAURI__?.core?.invoke ?? null;
  } catch {
    return null;
  }
}

/**
 * @param command   Name of the Tauri command (must match #[tauri::command] fn name)
 * @param mockFn    Optional fallback used when Tauri is not available (dev/browser mode)
 */
export function createNativeCommand<TArgs extends Record<string, unknown>, TResult>(
  command: string,
  mockFn?: (args: TArgs) => Promise<TResult>,
): [Accessor<CommandState<TResult>>, (args: TArgs) => Promise<void>] {
  const [state, setState] = createSignal<CommandState<TResult>>({
    status: 'idle',
    data: null,
    error: null,
  });

  const trigger = async (args: TArgs): Promise<void> => {
    setState({ status: 'loading', data: null, error: null });
    try {
      const invoke = getInvoke();
      let result: TResult;

      if (invoke) {
        result = (await invoke(command, args as Record<string, unknown>)) as TResult;
      } else if (mockFn) {
        result = await mockFn(args);
      } else {
        throw new Error(`Tauri not available and no mock provided for command "${command}"`);
      }

      setState({ status: 'success', data: result, error: null });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setState({ status: 'error', data: null, error: message });
    }
  };

  return [state, trigger];
}
