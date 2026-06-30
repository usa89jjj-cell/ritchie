import { Icon } from '../../../components/Icon';

export function ToolProgress({ progress }: { progress: number }) {
  return <div className="tool-processing"><span><Icon name="sparkles" size={24} /></span><strong>画像を処理しています</strong><div className="progress"><i style={{ width: `${progress}%` }} /></div><small>{progress}%</small></div>;
}
