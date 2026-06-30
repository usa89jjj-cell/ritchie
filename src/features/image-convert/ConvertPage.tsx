import { useState } from 'react';
import { ToolDropZone } from '../image-tools/components/ToolDropZone';
import { ToolPageHeader } from '../image-tools/components/ToolPageHeader';
import { ToolProgress } from '../image-tools/components/ToolProgress';
import { ToolResult } from '../image-tools/components/ToolResult';
import { useImageProcessor } from '../image-tools/hooks/useImageProcessor';
import { convertImage, toolOutputName } from '../image-tools/services/canvasImage';
import type { OutputFormat } from '../image-tools/types';

const formats: Array<{ value: OutputFormat; label: string; description: string }> = [
  { value: 'image/png', label: 'PNG', description: '透明背景・高画質' },
  { value: 'image/jpeg', label: 'JPEG', description: '写真・小さな容量' },
  { value: 'image/webp', label: 'WEBP', description: 'Web向け・高効率' },
];

export function ConvertPage() {
  const { state, selectFile, run } = useImageProcessor();
  const [format, setFormat] = useState<OutputFormat>('image/webp');
  const label = formats.find((item) => item.value === format)?.label ?? 'WEBP';
  return <div className="image-tool-page"><ToolPageHeader title="画像形式変換" description="PNG・JPEG・WEBPを、画質を保ちながら相互変換します。" />
    {!state.file ? <ToolDropZone onFile={selectFile} /> : <div className="image-tool-layout"><aside className="tool-settings"><ToolDropZone onFile={selectFile} compact /><h2>変換後の形式</h2><div className="format-list">{formats.map((item) => <button type="button" className={format === item.value ? 'is-active' : ''} key={item.value} onClick={() => setFormat(item.value)}><strong>{item.label}</strong><small>{item.description}</small><i /></button>)}</div>{format === 'image/jpeg' && <p className="settings-note">透明部分は白背景になります。</p>}<button type="button" className="button button--primary tool-action" disabled={state.status === 'processing'} onClick={() => void run((file, progress) => convertImage(file, format, progress))}>{label}に変換</button></aside>
      <div className="tool-output-area">{state.status === 'processing' && <ToolProgress progress={state.progress} />}{state.status === 'error' && <div className="tool-error" role="alert">{state.error}</div>}{state.status === 'ready' && state.originalUrl && <div className="tool-ready-preview"><img src={state.originalUrl} alt="選択した画像" /><p>変換後の形式を選んでください。</p></div>}{state.status === 'done' && state.originalUrl && state.resultUrl && state.resultBlob && <ToolResult originalUrl={state.originalUrl} resultUrl={state.resultUrl} resultBlob={state.resultBlob} originalSize={state.file?.size} filename={toolOutputName(state.file?.name ?? 'image', 'converted', format)} detail={`${label}形式へ変換しました`} />}</div></div>}
  </div>;
}
