import { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { BackgroundRemovalPage } from '../features/background-removal/BackgroundRemovalPage';
import { CompressPage } from '../features/image-compress/CompressPage';
import { ConvertPage } from '../features/image-convert/ConvertPage';
import { ResizePage } from '../features/image-resize/ResizePage';
import { HomePage } from '../pages/HomePage';

export type Route = 'home' | 'background-removal' | 'resize' | 'compress' | 'convert';

export function App() {
  const [route, setRoute] = useState<Route>('home');

  return (
    <AppShell route={route} onNavigate={setRoute}>
      {route === 'home' && <HomePage onNavigate={setRoute} />}
      {route === 'background-removal' && <BackgroundRemovalPage />}
      {route === 'resize' && <ResizePage />}
      {route === 'compress' && <CompressPage />}
      {route === 'convert' && <ConvertPage />}
    </AppShell>
  );
}
