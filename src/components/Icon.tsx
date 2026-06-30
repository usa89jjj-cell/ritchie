type IconName = 'sparkles' | 'upload' | 'download' | 'undo' | 'redo' | 'brush' | 'eraser' | 'hand' | 'plus' | 'minus' | 'close' | 'image';

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    sparkles: <><path d="m12 3-1.1 3.4a2 2 0 0 1-1.3 1.3L6.2 8.8l3.4 1.1a2 2 0 0 1 1.3 1.3L12 14.6l1.1-3.4a2 2 0 0 1 1.3-1.3l3.4-1.1-3.4-1.1a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="m5 14-.6 1.7a1 1 0 0 1-.7.7L2 17l1.7.6a1 1 0 0 1 .7.7L5 20l.6-1.7a1 1 0 0 1 .7-.7L8 17l-1.7-.6a1 1 0 0 1-.7-.7L5 14Z"/></>,
    upload: <><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/></>,
    download: <><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></>,
    undo: <><path d="m9 7-4 4 4 4"/><path d="M5 11h8a5 5 0 0 1 5 5"/></>,
    redo: <><path d="m15 7 4 4-4 4"/><path d="M19 11h-8a5 5 0 0 0-5 5"/></>,
    brush: <><path d="m14 5 5 5"/><path d="M16 3 8 11c-1 1-1 2-1 3l4 4c1 0 2 0 3-1l8-8-6-6Z"/><path d="M7 14c-3 0-5 2-5 5 2 1 5 1 7-1"/></>,
    eraser: <><path d="m7 18-4-4 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-6 6H7Z"/><path d="m9 8 7 7"/><path d="M13 18h8"/></>,
    hand: <><path d="M7 11V7a2 2 0 0 1 4 0v4"/><path d="M11 10V5a2 2 0 0 1 4 0v6"/><path d="M15 10V7a2 2 0 0 1 4 0v7c0 5-3 7-7 7-3 0-5-2-7-5l-2-3a2 2 0 0 1 3-2l1 1"/></>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 20"/></>,
  };

  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
