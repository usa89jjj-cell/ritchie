import { Icon } from '../components/Icon';

const futureTools = ['画像リサイズ', '画像圧縮', 'PNG ⇄ JPEG', 'GIF作成', 'WEBP変換', '画像トリミング', '画像結合'];

export function HomePage({ onStart }: { onStart: () => void }) {
  return (
    <div className="home-page">
      <section className="hero">
        <span className="eyebrow"><Icon name="sparkles" size={16} /> AI画像ツール</span>
        <h1>背景を消す。<br /><span>きれいに、すぐに。</span></h1>
        <p>人物も、商品も、動物も。AIが被写体を見つけて、背景だけを自然に透過します。</p>
        <button type="button" className="button button--primary button--large" onClick={onStart}>背景を透過する <span>→</span></button>
        <div className="hero__trust"><span>✓ 登録不要</span><span>✓ 原寸のまま</span><span>✓ 端末内で安全</span></div>
      </section>
      <section className="tools-section" aria-labelledby="tools-title">
        <div className="section-heading"><div><span>TOOLS</span><h2 id="tools-title">画像編集を、もっと手軽に</h2></div></div>
        <div className="tool-grid">
          <button type="button" className="tool-card tool-card--active" onClick={onStart}>
            <span className="tool-card__icon"><Icon name="sparkles" size={26} /></span>
            <strong>背景透過</strong><small>AIで背景だけを自動削除</small><span className="tool-card__arrow">→</span>
          </button>
          {futureTools.map((tool) => <div className="tool-card is-disabled" key={tool}><span className="tool-card__icon"><Icon name="image" size={24} /></span><strong>{tool}</strong><small>近日公開</small></div>)}
        </div>
      </section>
    </div>
  );
}
