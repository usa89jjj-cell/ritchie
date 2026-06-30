import { useState } from 'react';
import { ToolDropZone } from '../image-tools/components/ToolDropZone';
import { ToolPageHeader } from '../image-tools/components/ToolPageHeader';
import { ToolProgress } from '../image-tools/components/ToolProgress';
import { ToolResult } from '../image-tools/components/ToolResult';
import { useImageProcessor } from '../image-tools/hooks/useImageProcessor';
import { resizeImage, toolOutputName } from '../image-tools/services/canvasImage';
import type { OutputFormat } from '../image-tools/types';

const presets = [
  { label: 'POP', width: 640, height: 960 },
  { label: 'Instagram', width: 1080, height: 1080 },
  { label: 'X・Facebook', width: 1200, height: 628 },
  { label: 'Full HD', width: 1920, height: 1080 },
];

export function ResizePage() {
  const { state, selectFile, run } = useImageProcessor();
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [fit, setFit] = useState<'cover' | 'contain'>('cover');
  const validSize = width >= 1 && height >= 1 && width <= 10000 && height <= 10000;
  const outputFormat = (state.file?.type || 'image/png') as OutputFormat;

  return (
    <div className="image-tool-page">
      <ToolPageHeader title="画像リサイズ" description="SNSやPOPに合うサイズへ、画像をきれいに調整します。" />
      {!state.file ? <ToolDropZone onFile={selectFile} /> : <div className="image-tool-layout">
        <aside className="tool-settings">
          <ToolDropZone onFile={selectFile} compact />
          <h2>サイズを選択</h2>
          <div className="preset-grid">{presets.map((preset) => <button type="button" className={width === preset.width && height === preset.height ? 'is-active' : ''} key={preset.label} onClick={() => { setWidth(preset.width); setHeight(preset.height); }}><strong>{preset.label}</strong><small>{preset.width} × {preset.height}</small></button>)}</div>
          <h2>任意サイズ</h2>
          <div className="size-inputs"><label>幅<input type="number" min="1" max="10000" value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label><span>×</span><label>高さ<input type="number" min="1" max="10000" value={height} onChange={(event) => setHeight(Number(event.target.value))} /></label></div>
          <div className="segmented"><button type="button" className={fit === 'cover' ? 'is-active' : ''} onClick={() => setFit('cover')}>画面いっぱい</button><button type="button" className={fit === 'contain' ? 'is-active' : ''} onClick={() => setFit('contain')}>全体を収める</button></div>
          {!validSize && <p className="field-error">1〜10,000pxで入力してください。</p>}
          <button type="button" className="button button--primary tool-action" disabled={!validSize || state.status === 'processing'} onClick={() => void run((file, progress) => resizeImage(file, width, height, fit, progress))}>このサイズに変更</button>
        </aside>
        <div className="tool-output-area">
          {state.status === 'processing' && <ToolProgress progress={state.progress} />}
          {state.status === 'error' && <div className="tool-error" role="alert">{state.error}</div>}
          {state.status === 'ready' && state.originalUrl && <div className="tool-ready-preview"><img src={state.originalUrl} alt="選択した画像" /><p>左の設定を確認して処理を開始してください。</p></div>}
          {state.status === 'done' && state.originalUrl && state.resultUrl && state.resultBlob && <ToolResult originalUrl={state.originalUrl} resultUrl={state.resultUrl} resultBlob={state.resultBlob} originalSize={state.file?.size} filename={toolOutputName(state.file?.name ?? 'image', `${width}x${height}`, outputFormat)} detail={`${width} × ${height}px・${fit === 'cover' ? '中央を基準に切り抜き' : '画像全体を保持'}`} />}
        </div>
      </div>}
    </div>
  );
}
