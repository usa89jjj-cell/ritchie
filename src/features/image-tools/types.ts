export type ToolStatus = 'idle' | 'ready' | 'processing' | 'done' | 'error';

export type ToolImageState = {
  file?: File;
  originalUrl?: string;
  resultBlob?: Blob;
  resultUrl?: string;
  status: ToolStatus;
  progress: number;
  error?: string;
};

export type OutputFormat = 'image/png' | 'image/jpeg' | 'image/webp';
