import type { Route } from '../app/App';
import { Icon } from '../components/Icon';

const tools: Array<{ route: Route; title: string; description: string; icon: 'sparkles' | 'image' }> = [
  { route: 'background-removal', title: '背景透過', description: 'AIで背景だけを自動削除', icon: 'sparkles' },
  { route: 'resize', title: '画像リサイズ', description: 'SNSやPOPにぴったりのサイズへ', icon: 'image' },
  { route: 'compress', title: '画像圧縮', description: '見た目を保って容量を小さく', icon: 'image' },
  { route: 'convert', title: '画像形式変換', description: 'PNG・JPEG・WEBPを相互変換', icon: 'image' },
];

export function HomePage({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return (
    <div className="home-page">
      <section className="hero">
        <span className="eyebrow"><Icon name="sparkles" size={16} /> ブラウザ画像加工ツール</span>
        <h1>画像加工を、<br /><span>きれいに、すぐに。</span></h1>
        <p>背景透過、リサイズ、圧縮、形式変換。よく使う画像加工を、登録なしで手軽に。</p>
        <button type="button" className="button button--primary button--large" onClick={() => onNavigate('background-removal')}>背景を透過する <span>→</span></button>
        <div className="hero__trust"><span>✓ 登録不要</span><span>✓ 高速処理</span><span>✓ 画像は端末内で処理</span></div>
      </section>
      <section className="tools-section" aria-labelledby="tools-title">
        <div className="section-heading"><div><span>TOOLS</span><h2 id="tools-title">使いたい加工を選ぶ</h2></div></div>
        <div className="tool-grid">
          {tools.map((tool) => (
            <button type="button" className={`tool-card ${tool.route === 'background-removal' ? 'tool-card--active' : ''}`} key={tool.route} onClick={() => onNavigate(tool.route)}>
              <span className="tool-card__icon"><Icon name={tool.icon} size={tool.route === 'background-removal' ? 26 : 24} /></span>
              <strong>{tool.title}</strong><small>{tool.description}</small><span className="tool-card__arrow">→</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
