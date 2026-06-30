import { useRef, useState, type DragEvent } from 'react';
import { Icon } from '../../../components/Icon';

export function ToolDropZone({ onFile, compact = false }: { onFile: (file: File) => void; compact?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const receive = (files: FileList | null) => { const file = files?.[0]; if (file) onFile(file); };
  const onDrop = (event: DragEvent<HTMLDivElement>) => { event.preventDefault(); setDragging(false); receive(event.dataTransfer.files); };

  return (
    <div className={`tool-drop-zone ${compact ? 'is-compact' : ''} ${dragging ? 'is-dragging' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}>
      <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(event) => { receive(event.target.files); event.target.value = ''; }} />
      <span><Icon name="upload" size={compact ? 20 : 28} /></span>
      <div><strong>{compact ? '別の画像をドロップ' : '画像をドラッグ＆ドロップ'}</strong><small>PNG・JPEG・WEBP / 40MBまで</small></div>
      <button type="button" className="button button--secondary" onClick={() => inputRef.current?.click()}>画像を選択</button>
    </div>
  );
}
