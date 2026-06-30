import type { BackgroundMode } from '../types';

export function BackgroundSwitch({ value, onChange }: { value: BackgroundMode; onChange: (value: BackgroundMode) => void }) {
  return (
    <div className="background-switch" aria-label="プレビュー背景">
      <span>背景</span>
      <button type="button" className={value === 'transparent' ? 'is-active checker' : 'checker'} onClick={() => onChange('transparent')} aria-label="透明背景" title="透明" />
      <button type="button" className={value === 'white' ? 'is-active white' : 'white'} onClick={() => onChange('white')} aria-label="白背景" title="白" />
      <button type="button" className={value === 'black' ? 'is-active black' : 'black'} onClick={() => onChange('black')} aria-label="黒背景" title="黒" />
    </div>
  );
}
