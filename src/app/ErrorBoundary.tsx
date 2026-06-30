import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean; resetKey: number };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, resetKey: 0 };

  static getDerivedStateFromError(): State {
    return { hasError: true, resetKey: 0 };
  }

  componentDidMount() {
    window.addEventListener('error', this.handleWindowError);
    window.addEventListener('unhandledrejection', this.handleUnhandledRejection);
  }

  componentWillUnmount() {
    window.removeEventListener('error', this.handleWindowError);
    window.removeEventListener('unhandledrejection', this.handleUnhandledRejection);
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error', error, info.componentStack);
  }

  private handleWindowError = (event: ErrorEvent) => {
    console.error('Unhandled window error', event.error ?? event.message);
    this.setState({ hasError: true });
  };

  private handleUnhandledRejection = (event: PromiseRejectionEvent) => {
    console.error('Unhandled promise rejection', event.reason);
    this.setState({ hasError: true });
  };

  private retry = () => {
    this.setState((state) => ({ hasError: false, resetKey: state.resetKey + 1 }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="fatal-error notranslate" translate="no" role="alert">
          <div className="fatal-error__mark">!</div>
          <h1>うまく表示できませんでした</h1>
          <p>ブラウザ拡張機能などの影響で画面が変更された可能性があります。</p>
          <div className="fatal-error__actions">
            <button type="button" className="button button--primary" onClick={this.retry}>もう一度試す</button>
            <button type="button" className="button button--secondary" onClick={() => window.location.reload()}>再読み込み</button>
          </div>
        </main>
      );
    }

    return <div key={this.state.resetKey} className="react-app-root notranslate" translate="no">{this.props.children}</div>;
  }
}
