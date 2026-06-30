import { Icon } from '../../../components/Icon';
import { downloadBlob } from '../../background-removal/services/imageService';
import { formatBytes } from '../services/canvasImage';

type Props = {
  originalUrl: string;
  resultUrl: string;
  resultBlob: Blob;
  filename: string;
  originalSize?: number;
  detail: string;
};

export function ToolResult({ originalUrl, resultUrl, resultBlob, filename, originalSize, detail }: Props) {
  const reduction = originalSize && originalSize > resultBlob.size ? Math.round((1 - resultBlob.size / originalSize) * 100) : 0;
  return (
    <section className="tool-result" aria-live="polite">
      <div className="tool-result__heading"><div><span>✓</span><div><strong>処理が完了しました</strong><small>{detail}</small></div></div><button type="button" className="button button--primary" onClick={() => downloadBlob(resultBlob, filename)}><Icon name="download" /> ダウンロード</button></div>
      <div className="tool-result__compare">
        <figure><span>元画像</span><img src={originalUrl} alt="元画像" /></figure>
        <figure className="checker"><span>加工後</span><img src={resultUrl} alt="加工後の画像" /></figure>
      </div>
      <div className="tool-result__meta"><span>出力容量 <b>{formatBytes(resultBlob.size)}</b></span>{originalSize && <span>元の容量 {formatBytes(originalSize)}</span>}{reduction > 0 && <span className="saving">{reduction}%削減</span>}</div>
    </section>
  );
}
