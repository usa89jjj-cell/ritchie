import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error', error, info.componentStack);
  }

  private retry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="fatal-error" role="alert">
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

    return this.props.children;
  }
}
