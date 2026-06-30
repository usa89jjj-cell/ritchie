import { Icon } from '../../../components/Icon';
import type { ImageItem } from '../types';

type Props = {
  items: ImageItem[];
  onDownload: () => void;
};

export function BatchStatus({ items, onDownload }: Props) {
  const doneCount = items.filter((item) => item.status === 'done').length;
  const errorCount = items.filter((item) => item.status === 'error').length;
  const settledCount = doneCount + errorCount;
  const isProcessing = settledCount < items.length;
  const progress = Math.round(
    items.reduce((total, item) => {
      if (item.status === 'done' || item.status === 'error') return total + 100;
      return total + item.progress;
    }, 0) / items.length,
  );

  return (
    <div className="batch-status" aria-live="polite">
      <div className="batch-status__summary">
        <span>
          <strong>{isProcessing ? '一括処理中' : '一括処理完了'}</strong>
          <small>{doneCount} / {items.length}枚完了{errorCount > 0 ? `・${errorCount}枚エラー` : ''}</small>
        </span>
        <b>{progress}%</b>
      </div>
      <div className="batch-status__progress" role="progressbar" aria-label="一括処理の進捗" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <i style={{ width: `${progress}%` }} />
      </div>
      {items.length > 1 && (
        <button type="button" className="button button--secondary" disabled={isProcessing || doneCount === 0} onClick={onDownload}>
          <Icon name="download" /> ZIP一括保存
        </button>
      )}
    </div>
  );
}
