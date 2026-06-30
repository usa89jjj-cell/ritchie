import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type WheelEvent } from 'react';
import { Icon } from '../../../components/Icon';
import type { BackgroundMode, BrushMode } from '../types';

type Props = { originalUrl: string; resultUrl: string; background: BackgroundMode; onChange: (blob: Blob) => void };

const toBlob = (canvas: HTMLCanvasElement) => new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('編集内容を保存できません。')), 'image/png'));

export function ImageEditor({ originalUrl, resultUrl, background, onChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalRef = useRef<HTMLImageElement | null>(null);
  const drawingRef = useRef(false);
  const movedRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });
  const historyRef = useRef<Blob[]>([]);
  const initialResultUrlRef = useRef(resultUrl);
  const historyIndexRef = useRef(-1);
  const [mode, setMode] = useState<BrushMode>('restore');
  const [brushSize, setBrushSize] = useState(40);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [historyState, setHistoryState] = useState({ canUndo: false, canRedo: false });

  const updateHistoryState = () => setHistoryState({ canUndo: historyIndexRef.current > 0, canRedo: historyIndexRef.current < historyRef.current.length - 1 });

  const loadBlob = useCallback(async (blob: Blob) => {
    const bitmap = await createImageBitmap(blob);
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    if (!canvas.width) { canvas.width = bitmap.width; canvas.height = bitmap.height; }
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetch(initialResultUrlRef.current).then((response) => response.blob()), new Promise<HTMLImageElement>((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error('元画像を読み込めません。')); image.src = originalUrl; })]).then(async ([blob, original]) => {
      if (cancelled) return;
      originalRef.current = original;
      const canvas = canvasRef.current;
      if (canvas) { canvas.width = original.naturalWidth; canvas.height = original.naturalHeight; }
      await loadBlob(blob);
      historyRef.current = [blob]; historyIndexRef.current = 0; updateHistoryState();
    }).catch(console.error);
    return () => { cancelled = true; };
  }, [loadBlob, originalUrl]);

  const canvasPoint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height };
  };

  const paintLine = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current; const original = originalRef.current; const context = canvas?.getContext('2d');
    if (!canvas || !context || !original) return;
    context.save(); context.lineCap = 'round'; context.lineJoin = 'round'; context.lineWidth = brushSize / zoom;
    context.beginPath(); context.moveTo(from.x, from.y); context.lineTo(to.x, to.y);
    if (mode === 'erase') { context.globalCompositeOperation = 'destination-out'; context.strokeStyle = '#000'; }
    else { context.globalCompositeOperation = 'source-over'; context.strokeStyle = context.createPattern(original, 'no-repeat') ?? '#000'; }
    context.stroke();
    context.restore();
  };

  const finishStroke = async () => {
    if (!drawingRef.current) return; drawingRef.current = false;
    if (mode === 'pan' || !canvasRef.current) return;
    const blob = await toBlob(canvasRef.current);
    historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
    historyRef.current.push(blob); if (historyRef.current.length > 16) historyRef.current.shift();
    historyIndexRef.current = historyRef.current.length - 1; updateHistoryState(); onChange(blob);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId); drawingRef.current = true; movedRef.current = false;
    lastRef.current = mode === 'pan' ? { x: event.clientX, y: event.clientY } : canvasPoint(event);
    if (mode !== 'pan') paintLine(lastRef.current, { x: lastRef.current.x + 0.01, y: lastRef.current.y + 0.01 });
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return; movedRef.current = true;
    if (mode === 'pan') { const next = { x: event.clientX, y: event.clientY }; setPan((value) => ({ x: value.x + next.x - lastRef.current.x, y: value.y + next.y - lastRef.current.y })); lastRef.current = next; return; }
    const next = canvasPoint(event); paintLine(lastRef.current, next); lastRef.current = next;
  };

  const moveHistory = async (direction: -1 | 1) => {
    const next = historyIndexRef.current + direction; const blob = historyRef.current[next]; if (!blob) return;
    historyIndexRef.current = next; await loadBlob(blob); updateHistoryState(); onChange(blob);
  };

  const changeZoom = (next: number) => setZoom(Math.min(4, Math.max(0.5, next)));
  const onWheel = (event: WheelEvent<HTMLDivElement>) => { event.preventDefault(); changeZoom(zoom * (event.deltaY > 0 ? 0.9 : 1.1)); };

  return (
    <div className="editor">
      <div className="editor__toolbar">
        <div className="tool-group"><button type="button" className={mode === 'restore' ? 'is-active' : ''} onClick={() => setMode('restore')}><Icon name="brush" />戻す</button><button type="button" className={mode === 'erase' ? 'is-active' : ''} onClick={() => setMode('erase')}><Icon name="eraser" />消す</button><button type="button" className={mode === 'pan' ? 'is-active' : ''} onClick={() => setMode('pan')}><Icon name="hand" />移動</button></div>
        <label className="brush-control">ブラシ <input type="range" min="8" max="240" value={brushSize} onChange={(event) => setBrushSize(Number(event.target.value))} /><output>{brushSize}px</output></label>
        <div className="tool-group"><button type="button" disabled={!historyState.canUndo} onClick={() => void moveHistory(-1)} aria-label="元に戻す"><Icon name="undo" /></button><button type="button" disabled={!historyState.canRedo} onClick={() => void moveHistory(1)} aria-label="やり直す"><Icon name="redo" /></button></div>
      </div>
      <div className={`editor__viewport compare--${background}`} onWheel={onWheel}>
        <canvas ref={canvasRef} style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => void finishStroke()} onPointerCancel={() => void finishStroke()} />
      </div>
      <div className="zoom-control"><button type="button" onClick={() => changeZoom(zoom - 0.25)}><Icon name="minus" /></button><span>{Math.round(zoom * 100)}%</span><button type="button" onClick={() => changeZoom(zoom + 0.25)}><Icon name="plus" /></button><button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>リセット</button></div>
    </div>
  );
}
