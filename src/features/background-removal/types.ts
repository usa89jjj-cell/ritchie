export type ItemStatus = 'queued' | 'processing' | 'done' | 'error';

export type ImageItem = {
  id: string;
  file: File;
  originalUrl: string;
  resultBlob?: Blob;
  resultUrl?: string;
  status: ItemStatus;
  progress: number;
  error?: string;
};

export type BackgroundMode = 'transparent' | 'white' | 'black';
export type BrushMode = 'restore' | 'erase' | 'pan';
