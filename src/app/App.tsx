import { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { BackgroundRemovalPage } from '../features/background-removal/BackgroundRemovalPage';
import { HomePage } from '../pages/HomePage';

export type Route = 'home' | 'background-removal';

export function App() {
  const [route, setRoute] = useState<Route>('home');

  return (
    <AppShell route={route} onNavigate={setRoute}>
      {route === 'home' ? (
        <HomePage onStart={() => setRoute('background-removal')} />
      ) : (
        <BackgroundRemovalPage />
      )}
    </AppShell>
  );
}
