import { useEffect, useRef, useState, type DragEvent } from 'react';
import JSZip from 'jszip';
import { Icon } from '../../components/Icon';
import { BackgroundSwitch } from './components/BackgroundSwitch';
import { BatchStatus } from './components/BatchStatus';
import { CompareView } from './components/CompareView';
import { DropZone } from './components/DropZone';
import { ImageEditor } from './components/ImageEditor';
import { downloadBlob, outputName, removeImageBackground, validateImage } from './services/imageService';
import type { BackgroundMode, ImageItem } from './types';

export function BackgroundRemovalPage() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [background, setBackground] = useState<BackgroundMode>('transparent');
  const [view, setView] = useState<'compare' | 'edit'>('compare');
  const [notice, setNotice] = useState<string>();
  const [workspaceDragging, setWorkspaceDragging] = useState(false);
  const processingRef = useRef(false);
  const dragDepthRef = useRef(0);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const selected = items.find((item) => item.id === selectedId) ?? items[0];

  const patchItem = (id: string, patch: Partial<ImageItem>) => setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));

  const processQueue = async () => {
    if (processingRef.current) return;
    const next = itemsRef.current.find((item) => item.status === 'queued');
    if (!next) return;
    processingRef.current = true;
    patchItem(next.id, { status: 'processing', progress: 2 });
    try {
      const blob = await removeImageBackground(next.file, (progress) => patchItem(next.id, { progress }));
      const resultUrl = URL.createObjectURL(blob);
      patchItem(next.id, { status: 'done', progress: 100, resultBlob: blob, resultUrl });
      setSelectedId((value) => value ?? next.id);
    } catch (error) {
      console.error(error);
      patchItem(next.id, { status: 'error', error: '処理に失敗しました。通信状態や端末の空きメモリを確認してください。' });
    }
    processingRef.current = false;
  };

  useEffect(() => { void processQueue(); });
  useEffect(() => () => { itemsRef.current.forEach((item) => { URL.revokeObjectURL(item.originalUrl); if (item.resultUrl) URL.revokeObjectURL(item.resultUrl); }); }, []);

  const addFiles = (files: File[]) => {
    const valid: ImageItem[] = []; const errors: string[] = [];
    files.forEach((file) => {
      const error = validateImage(file);
      if (error) errors.push(`${file.name}: ${error}`);
      else valid.push({ id: crypto.randomUUID(), file, originalUrl: URL.createObjectURL(file), status: 'queued', progress: 0 });
    });
    if (errors.length) setNotice(errors.join(' '));
    if (valid.length) { setItems((current) => [...current, ...valid]); setSelectedId((value) => value ?? valid[0]?.id); }
  };

  const removeItem = (id: string) => setItems((current) => {
    const target = current.find((item) => item.id === id); if (target) { URL.revokeObjectURL(target.originalUrl); if (target.resultUrl) URL.revokeObjectURL(target.resultUrl); }
    const next = current.filter((item) => item.id !== id); setSelectedId((value) => value === id ? next[0]?.id : value); return next;
  });

  const updateResult = (id: string, blob: Blob) => setItems((current) => current.map((item) => {
    if (item.id !== id) return item; if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
    return { ...item, resultBlob: blob, resultUrl: URL.createObjectURL(blob) };
  }));

  const downloadAll = async () => {
    const done = items.filter((item) => item.resultBlob);
    if (!done.length) return;
    const zip = new JSZip(); done.forEach((item) => { if (item.resultBlob) zip.file(outputName(item.file.name), item.resultBlob); });
    downloadBlob(await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }), 'kirei-cut-images.zip');
  };

  const onWorkspaceDragEnter = (event: DragEvent<HTMLDivElement>) => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    dragDepthRef.current += 1;
    setWorkspaceDragging(true);
  };

  const onWorkspaceDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) setWorkspaceDragging(false);
  };

  const onWorkspaceDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepthRef.current = 0;
    setWorkspaceDragging(false);
    if (event.dataTransfer.files.length) addFiles(Array.from(event.dataTransfer.files));
  };

  if (!items.length) {
    return <div className="removal-page"><div className="page-heading"><span className="eyebrow"><Icon name="sparkles" size={16} /> AI背景透過</span><h1>背景を、きれいに切り抜く</h1><p>画像を選ぶだけ。AIが被写体を見つけ、背景だけを削除します。</p></div>{notice && <div className="notice" role="alert">{notice}</div>}<DropZone onFiles={addFiles} /><div className="feature-row"><span><b>01</b><strong>画像を選ぶ</strong><small>複数枚でもOK</small></span><i>→</i><span><b>02</b><strong>AIが自動処理</strong><small>端末内で安全</small></span><i>→</i><span><b>03</b><strong>微調整して保存</strong><small>原寸PNG</small></span></div></div>;
  }

  return (
    <div className="workspace-page" onDragEnter={onWorkspaceDragEnter} onDragOver={(event) => event.preventDefault()} onDragLeave={onWorkspaceDragLeave} onDrop={onWorkspaceDrop}>
      {workspaceDragging && <div className="workspace-drop-overlay"><Icon name="upload" size={34} /><strong>ここに画像をドロップ</strong><small>複数画像をまとめて追加できます</small></div>}
      {notice && <div className="notice notice--floating" role="alert">{notice}<button type="button" onClick={() => setNotice(undefined)}>×</button></div>}
      <aside className="file-panel">
        <div className="file-panel__heading"><div><strong>画像</strong><span>{items.length}枚</span></div><label className="icon-button" title="画像を追加"><Icon name="plus" /><input type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={(event) => { if (event.target.files) addFiles(Array.from(event.target.files)); event.target.value = ''; }} /></label></div>
        <div className="file-list">{items.map((item) => <button type="button" key={item.id} className={`file-item ${selected?.id === item.id ? 'is-active' : ''}`} onClick={() => { setSelectedId(item.id); setView('compare'); }}><img src={item.originalUrl} alt="" /><span><strong>{item.file.name}</strong><small>{item.status === 'processing' ? `AI処理中 ${item.progress}%` : item.status === 'done' ? '完了' : item.status === 'error' ? 'エラー' : '待機中'}</small>{item.status === 'processing' && <i style={{ width: `${item.progress}%` }} />}</span><span className="file-item__remove" role="button" tabIndex={0} aria-label="削除" onClick={(event) => { event.stopPropagation(); removeItem(item.id); }}><Icon name="close" size={16} /></span></button>)}</div>
        <BatchStatus items={items} onDownload={() => void downloadAll()} />
      </aside>
      <section className="work-area">
        {selected?.status === 'processing' || selected?.status === 'queued' ? <div className="processing-card"><div className="ai-spinner"><Icon name="sparkles" size={28} /></div><h2>AIが背景を見つけています</h2><p>{selected.status === 'queued' ? '順番を待っています…' : '細かな輪郭まで丁寧に処理中です'}</p><div className="progress"><i style={{ width: `${selected.progress}%` }} /></div><strong>{selected.progress}%</strong><small>初回はAIモデルの準備に少し時間がかかります</small></div> : selected?.status === 'error' ? <div className="processing-card"><h2>処理できませんでした</h2><p>{selected.error}</p><button className="button button--secondary" type="button" onClick={() => patchItem(selected.id, { status: 'queued', error: undefined, progress: 0 })}>もう一度試す</button></div> : selected?.resultUrl ? <>
          <div className="work-area__top"><div className="view-tabs"><button type="button" className={view === 'compare' ? 'is-active' : ''} onClick={() => setView('compare')}>比較</button><button type="button" className={view === 'edit' ? 'is-active' : ''} onClick={() => setView('edit')}>微調整</button></div><BackgroundSwitch value={background} onChange={setBackground} /><button type="button" className="button button--primary" onClick={() => selected.resultBlob && downloadBlob(selected.resultBlob, outputName(selected.file.name))}><Icon name="download" /> PNG保存</button></div>
          <div className="canvas-card">{view === 'compare' ? <CompareView originalUrl={selected.originalUrl} resultUrl={selected.resultUrl} background={background} /> : <ImageEditor key={selected.id} originalUrl={selected.originalUrl} resultUrl={selected.resultUrl} background={background} onChange={(blob) => updateResult(selected.id, blob)} />}</div>
          <div className="result-note"><span>✓</span><div><strong>背景を透過しました</strong><small>{view === 'compare' ? '中央のバーを動かして仕上がりを比較できます' : '「戻す」「消す」ブラシで輪郭を微調整できます'}</small></div></div>
        </> : null}
      </section>
    </div>
  );
}
