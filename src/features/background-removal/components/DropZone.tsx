import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Icon } from '../../../components/Icon';

export function DropZone({ onFiles }: { onFiles: (files: File[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const receive = (files: FileList | null) => {
    if (files?.length) onFiles(Array.from(files));
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    receive(event.dataTransfer.files);
  };

  return (
    <div className={`drop-zone ${dragging ? 'is-dragging' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}>
      <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={(event: ChangeEvent<HTMLInputElement>) => { receive(event.target.files); event.target.value = ''; }} />
      <span className="drop-zone__icon"><Icon name="upload" size={30} /></span>
      <h2>画像をドロップ</h2>
      <p>または</p>
      <button type="button" className="button button--primary" onClick={() => inputRef.current?.click()}>画像を選択</button>
      <small>PNG・JPEG・WEBP / 1枚40MBまで / 複数選択可</small>
    </div>
  );
}
