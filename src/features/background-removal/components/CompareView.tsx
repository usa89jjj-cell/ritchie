import { useState } from 'react';
import type { BackgroundMode } from '../types';

export function CompareView({ originalUrl, resultUrl, background }: { originalUrl: string; resultUrl: string; background: BackgroundMode }) {
  const [position, setPosition] = useState(50);
  return (
    <div className={`compare compare--${background}`}>
      <img src={resultUrl} alt="背景透過後" draggable={false} />
      <div className="compare__before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><img src={originalUrl} alt="元画像" draggable={false} /></div>
      <input aria-label="比較位置" type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} />
      <div className="compare__line" style={{ left: `${position}%` }}><span>↔</span></div>
      <span className="compare__label compare__label--before">元画像</span><span className="compare__label compare__label--after">透過後</span>
    </div>
  );
}
