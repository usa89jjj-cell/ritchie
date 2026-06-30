import { removeBackground } from '@imgly/background-removal';

const acceptedTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);
const maxBytes = 40 * 1024 * 1024;

export function validateImage(file: File): string | null {
  if (!acceptedTypes.has(file.type)) return 'PNG・JPEG・WEBPのみ対応しています。';
  if (file.size > maxBytes) return '画像は40MB以下にしてください。';
  return null;
}

export async function normalizeOrientation(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('画像を読み込めませんでした。');
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('画像を変換できませんでした。')), 'image/png');
  });
}

export async function removeImageBackground(file: File, onProgress: (value: number) => void): Promise<Blob> {
  onProgress(4);
  const normalized = await normalizeOrientation(file);
  onProgress(12);
  return removeBackground(normalized, {
    model: 'isnet_fp16',
    output: { format: 'image/png', quality: 1 },
    progress: (_key: string, current: number, total: number) => {
      const ratio = total > 0 ? current / total : 0;
      onProgress(Math.min(82, Math.round(12 + ratio * 70)));
    },
  }).then((blob) => {
    onProgress(100);
    return blob;
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function outputName(name: string) {
  const base = name.replace(/\.[^.]+$/, '') || 'image';
  return `${base}-kirei-cut.png`;
}
