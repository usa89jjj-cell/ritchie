import { useEffect, useRef, useState } from 'react';
import { validateToolImage } from '../services/canvasImage';
import type { ToolImageState } from '../types';

const initialState: ToolImageState = { status: 'idle', progress: 0 };

export function useImageProcessor() {
  const [state, setState] = useState<ToolImageState>(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => () => {
    const current = stateRef.current;
    if (current.originalUrl) URL.revokeObjectURL(current.originalUrl);
    if (current.resultUrl) URL.revokeObjectURL(current.resultUrl);
  }, []);

  const selectFile = (file: File) => {
    const error = validateToolImage(file);
    if (error) {
      setState((current) => ({ ...current, status: 'error', error }));
      return;
    }
    setState((current) => {
      if (current.originalUrl) URL.revokeObjectURL(current.originalUrl);
      if (current.resultUrl) URL.revokeObjectURL(current.resultUrl);
      return { file, originalUrl: URL.createObjectURL(file), status: 'ready', progress: 0 };
    });
  };

  const run = async (operation: (file: File, onProgress: (progress: number) => void) => Promise<Blob>) => {
    const file = stateRef.current.file;
    if (!file || stateRef.current.status === 'processing') return;
    setState((current) => ({ ...current, status: 'processing', progress: 5, error: undefined }));
    try {
      const blob = await operation(file, (progress) => setState((current) => ({ ...current, progress })));
      setState((current) => {
        if (current.resultUrl) URL.revokeObjectURL(current.resultUrl);
        return { ...current, resultBlob: blob, resultUrl: URL.createObjectURL(blob), status: 'done', progress: 100 };
      });
    } catch (error) {
      console.error(error);
      setState((current) => ({ ...current, status: 'error', progress: 0, error: '画像を処理できませんでした。別の画像でお試しください。' }));
    }
  };

  return { state, selectFile, run };
}
