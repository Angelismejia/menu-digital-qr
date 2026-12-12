import { Component, type ErrorInfo, type ReactNode } from 'react';

/**
 * Última red de seguridad del menú.
 *
 * Sin esto, cualquier excepción durante el render desmonta la
 * aplicación entera y el comensal se queda mirando una pantalla en
 * blanco, sin manera de salir de ahí: recargar no ayuda si la causa
 * es un dato guardado en el navegador. Aquí se muestra una salida
 * clara y un botón que borra los datos locales del pedido y vuelve a
 * cargar el menú.
 */
interface Props {
  children: ReactNode;
  /** Claves de localStorage que se borran al reiniciar. */
  storageKeys?: string[];
}

interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Queda en la consola para poder diagnosticarlo con el dueño.
    console.error('[menú] fallo de render:', error, info.componentStack);
  }

  private restart = (): void => {
    for (const key of this.props.storageKeys ?? []) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        /* almacenamiento bloqueado: se recarga de todos modos */
      }
    }
    window.location.reload();
  };

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="grid min-h-dvh place-items-center bg-cream px-6 text-center">
        <div className="max-w-sm">
          <h1 className="font-display text-[2rem] leading-[0.95] text-charcoal">
            Se nos cayó la bandeja
          </h1>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal/70">
            Hubo un problema al mostrar el menú. Reinicia para empezar de nuevo; si estabas armando
            un pedido, tendrás que agregarlo otra vez.
          </p>
          <button
            type="button"
            onClick={this.restart}
            className="press mt-7 inline-flex h-13 items-center justify-center rounded-2xl bg-charcoal px-7 font-heading text-[0.9rem] font-semibold uppercase tracking-[0.08em] text-cream transition-colors hover:bg-orange"
          >
            Reiniciar el menú
          </button>
        </div>
      </main>
    );
  }
}
