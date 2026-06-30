import { useState } from 'react';
import { ToolDropZone } from '../image-tools/components/ToolDropZone';
import { ToolPageHeader } from '../image-tools/components/ToolPageHeader';
import { ToolProgress } from '../image-tools/components/ToolProgress';
import { ToolResult } from '../image-tools/components/ToolResult';
import { useImageProcessor } from '../image-tools/hooks/useImageProcessor';
import { compressImage, toolOutputName } from '../image-tools/services/canvasImage';
import type { OutputFormat } from '../image-tools/types';

const levels = [
  { label: '高画質', quality: 0.9, description: '見た目を優先' },
  { label: '標準', quality: 0.75, description: '画質と容量のバランス' },
  { label: '軽量', quality: 0.55, description: '容量をしっかり削減' },
];

export function CompressPage() {
  const { state, selectFile, run } = useImageProcessor();
  const [quality, setQuality] = useState(0.75);
  const selectedLevel = levels.find((level) => level.quality === quality) ?? levels[1]!;
  const outputFormat = (state.file?.type || 'image/jpeg') as OutputFormat;
  return <div className="image-tool-page"><ToolPageHeader title="画像圧縮" description="用途に合う画質を選び、画像容量を手軽に削減します。" />
    {!state.file ? <ToolDropZone onFile={selectFile} /> : <div className="image-tool-layout"><aside className="tool-settings"><ToolDropZone onFile={selectFile} compact /><h2>圧縮レベル</h2><div className="quality-list">{levels.map((level) => <button type="button" className={quality === level.quality ? 'is-active' : ''} key={level.label} onClick={() => setQuality(level.quality)}><span><strong>{level.label}</strong><small>{level.description}</small></span><i /></button>)}</div>{state.file?.type === 'image/png' && <p className="settings-note">PNGは可逆形式のため、写真によって削減量が小さい場合があります。</p>}<button type="button" className="button button--primary tool-action" disabled={state.status === 'processing'} onClick={() => void run((file, progress) => compressImage(file, quality, progress))}>{selectedLevel.label}で圧縮</button></aside>
      <div className="tool-output-area">{state.status === 'processing' && <ToolProgress progress={state.progress} />}{state.status === 'error' && <div className="tool-error" role="alert">{state.error}</div>}{state.status === 'ready' && state.originalUrl && <div className="tool-ready-preview"><img src={state.originalUrl} alt="選択した画像" /><p>圧縮レベルを選んで処理を開始してください。</p></div>}{state.status === 'done' && state.originalUrl && state.resultUrl && state.resultBlob && <ToolResult originalUrl={state.originalUrl} resultUrl={state.resultUrl} resultBlob={state.resultBlob} originalSize={state.file?.size} filename={toolOutputName(state.file?.name ?? 'image', 'compressed', outputFormat)} detail={`${selectedLevel.label}設定で圧縮しました`} />}</div></div>}
  </div>;
}
