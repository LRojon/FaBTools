import React, { Suspense } from 'react';
import { Trophy, Heart, Users } from 'lucide-react';
import './App.css';
import AppDrawer from './components/AppDrawer';
import AppWrapper from './components/AppWrapper';
import LoadingApp from './components/LoadingApp';

// Import lazy des sous-apps depuis src/apps/
const FaBEloApp = React.lazy(() => import('./apps/FaBElo/FaBElo'));
const FaBLifeApp = React.lazy(() => import('./apps/FaBLife/FaBLife'));
const FaBSwissApp = React.lazy(() => import('./apps/FaBSwiss/FaBSwiss'));

// Configuration des apps avec isolation des DB
const APPS_CONFIG = [
  {
    id: 'fabelo',
    name: 'FaB ELO',
    icon: Trophy,
    color: '#B91C1C',
    component: FaBEloApp,
    storagePrefix: 'fab-elo',
    dbName: 'FaBElo-DB'
  },
  {
    id: 'fablife',
    name: 'FaB Life',
    icon: Heart,
    color: '#EC4899',
    component: FaBLifeApp,
    storagePrefix: 'fab-life',
    dbName: 'FaBLife-DB'
  },
  {
    id: 'fabswiss',
    name: 'FaB Swiss',
    icon: Users,
    color: '#1E40AF',
    component: FaBSwissApp,
    storagePrefix: 'fab-swiss',
    dbName: 'FaBSwiss-DB'
  }
];

export default function App() {
  const [currentApp, setCurrentApp] = React.useState(null);

  const handleSelectApp = (appId) => {
    const app = APPS_CONFIG.find(a => a.id === appId);
    setCurrentApp(app);
  };

  const handleBackHome = () => {
    setCurrentApp(null);
  };

  if (currentApp) {
    const App = currentApp.component;
    return (
      <AppWrapper app={currentApp} onBack={handleBackHome}>
        <Suspense fallback={<LoadingApp appName={currentApp.name} />}>
          <div className={`app-container app-${currentApp.id}`}>
            <App />
          </div>
        </Suspense>
      </AppWrapper>
    );
  }

  return (
    <AppDrawer
      apps={APPS_CONFIG}
      onSelectApp={handleSelectApp}
    />
  );
}
