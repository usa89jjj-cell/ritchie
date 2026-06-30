import { Icon } from '../../../components/Icon';

export function ToolPageHeader({ title, description }: { title: string; description: string }) {
  return <div className="image-tool-heading"><span className="eyebrow"><Icon name="image" size={16} /> 画像加工</span><h1>{title}</h1><p>{description}</p></div>;
}
