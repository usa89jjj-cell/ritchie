import type { ReactNode } from 'react';
import type { Route } from '../../app/App';
import { Icon } from '../Icon';

export function AppShell({ children, route, onNavigate }: { children: ReactNode; route: Route; onNavigate: (route: Route) => void }) {
  return (
    <div className="app-shell notranslate" translate="no">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => onNavigate('home')} aria-label="ホームへ">
          <span className="brand__mark"><Icon name="sparkles" size={18} /></span>
          <span>Kirei Cut</span>
        </button>
        <nav className="topbar__nav" aria-label="メインナビゲーション">
          <button type="button" className={route === 'home' ? 'is-active' : ''} onClick={() => onNavigate('home')}>ホーム</button>
          <button type="button" className={route === 'background-removal' ? 'is-active' : ''} onClick={() => onNavigate('background-removal')}>背景透過</button>
          <button type="button" className={route === 'resize' ? 'is-active' : ''} onClick={() => onNavigate('resize')}>リサイズ</button>
          <button type="button" className={route === 'compress' ? 'is-active' : ''} onClick={() => onNavigate('compress')}>圧縮</button>
          <button type="button" className={route === 'convert' ? 'is-active' : ''} onClick={() => onNavigate('convert')}>形式変換</button>
        </nav>
        <span className="privacy-badge">画像は端末内で処理</span>
      </header>
      <main>{children}</main>
      <footer className="footer">Kirei Cut ・ 画像をアップロードせず、ブラウザの中だけで処理します</footer>
    </div>
  );
}
