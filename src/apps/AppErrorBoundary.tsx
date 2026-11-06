import { Component, type ErrorInfo, type ReactNode } from 'react';

interface AppErrorBoundaryProps {
  appLabel: string;
  children: ReactNode;
}

interface AppErrorBoundaryState {
  failed: boolean;
  attempt: number;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { failed: false, attempt: 0 };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // The shell remains available; no personal or runtime data is transmitted.
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="app-error" role="alert">
          <strong>{this.props.appLabel} no ha podido abrirse.</strong>
          <p>El resto de JMDCore OS sigue funcionando.</p>
          <button
            type="button"
            aria-label={`Reintentar ${this.props.appLabel}`}
            onClick={() =>
              this.setState(({ attempt }) => ({ failed: false, attempt: attempt + 1 }))
            }
          >
            Reintentar
          </button>
        </div>
      );
    }

    return <div key={this.state.attempt} className="app-boundary">{this.props.children}</div>;
  }
}
