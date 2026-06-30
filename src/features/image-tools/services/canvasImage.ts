import type { OutputFormat } from '../types';

export const supportedImageTypes = new Set<OutputFormat>(['image/png', 'image/jpeg', 'image/webp']);

export function validateToolImage(file: File): string | null {
  if (!supportedImageTypes.has(file.type as OutputFormat)) return 'PNG・JPEG・WEBPのみ対応しています。';
  if (file.size > 40 * 1024 * 1024) return '画像は40MB以下にしてください。';
  return null;
}

export async function loadImageBitmap(file: File) {
  return createImageBitmap(file, { imageOrientation: 'from-image' });
}

function canvasToBlob(canvas: HTMLCanvasElement, format: OutputFormat, quality = 0.92) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('画像を書き出せませんでした。')), format, quality);
  });
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('画像編集機能を初期化できませんでした。');
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  return { canvas, context };
}

export async function resizeImage(file: File, width: number, height: number, fit: 'cover' | 'contain', onProgress: (progress: number) => void) {
  onProgress(15);
  const bitmap = await loadImageBitmap(file);
  onProgress(45);
  const { canvas, context } = createCanvas(width, height);
  const scale = fit === 'cover' ? Math.max(width / bitmap.width, height / bitmap.height) : Math.min(width / bitmap.width, height / bitmap.height);
  const drawWidth = bitmap.width * scale;
  const drawHeight = bitmap.height * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;
  if (file.type === 'image/jpeg') {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
  }
  context.drawImage(bitmap, x, y, drawWidth, drawHeight);
  bitmap.close();
  onProgress(80);
  return canvasToBlob(canvas, (supportedImageTypes.has(file.type as OutputFormat) ? file.type : 'image/png') as OutputFormat, 0.94);
}

export async function convertImage(file: File, format: OutputFormat, onProgress: (progress: number) => void) {
  onProgress(20);
  const bitmap = await loadImageBitmap(file);
  onProgress(50);
  const { canvas, context } = createCanvas(bitmap.width, bitmap.height);
  if (format === 'image/jpeg') {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, bitmap.width, bitmap.height);
  }
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  onProgress(82);
  return canvasToBlob(canvas, format, 0.94);
}

export async function compressImage(file: File, quality: number, onProgress: (progress: number) => void) {
  onProgress(20);
  const bitmap = await loadImageBitmap(file);
  onProgress(52);
  const { canvas, context } = createCanvas(bitmap.width, bitmap.height);
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  onProgress(82);
  const format = supportedImageTypes.has(file.type as OutputFormat) ? file.type as OutputFormat : 'image/jpeg';
  return canvasToBlob(canvas, format, quality);
}

export function toolOutputName(name: string, suffix: string, format: OutputFormat) {
  const extension = format === 'image/jpeg' ? 'jpg' : format.split('/')[1];
  return `${name.replace(/\.[^.]+$/, '') || 'image'}-${suffix}.${extension}`;
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
