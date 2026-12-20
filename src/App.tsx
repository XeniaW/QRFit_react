import { IonApp, setupIonicReact } from '@ionic/react';
import { Route, Switch } from 'react-router-dom';
import { AuthContext } from './auth';
import { IonReactRouter } from '@ionic/react-router';

import Home from './pages/home/Home';
import AppTabs from './AppTabs';
import GlobalTimerHeader from './components/timer/GlobalTimerHeader'; // Import global timer header

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/pl_variables.css';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import { TimerProvider } from './contexts/TimerContext'; // Import Timer Provider
import PrivateRoute from './PrivateRoute'; // Import PrivateRoute
import GuestRoute from './GuestRoute';
import WorkoutSyncMonitor from './services/WorkoutSyncMonitor';
import LegalPage from './pages/legal/LegalPage';
import ConsentBanner from './components/consent/ConsentBanner';
import PWRecovery from './pages/pw-recovery/PWRecovery';
import './App.css';

setupIonicReact();

const App: React.FC = () => {
  const [authState, setAuthState] = useState<{
    loading: boolean;
    loggedIn: boolean;
    userId: string | null;
    email: string | null;
  }>({
    loading: true,
    loggedIn: false,
    userId: null,
    email: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      if (currentUser) {
        setAuthState({
          loading: false,
          loggedIn: true,
          userId: currentUser.uid,
          email: currentUser.email || null,
        });
      } else {
        setAuthState({
          loading: false,
          loggedIn: false,
          userId: null,
          email: null,
        });
      }
    });

    return () => unsubscribe(); // Cleanup subscription on unmount
  }, []);

  if (authState.loading) {
    return <IonApp><div className="app-bootstrap" role="status" aria-live="polite"><div className="app-bootstrap__content"><span className="app-bootstrap__spinner" aria-hidden="true" /><span>Loading PawerLifting…</span></div></div></IonApp>;
  }

  return (
    <IonApp>
      <TimerProvider>
        <AuthContext.Provider
          value={{
            loggedIn: authState.loggedIn,
            userId: authState.userId,
            email: authState.email,
          }}
        >
          <IonReactRouter>
            {' '}
            {/* Move PageTitleProvider inside IonReactRouter */}
            <WorkoutSyncMonitor />
            <GlobalTimerHeader /> {/* Now correctly updates the title */}
            <Switch>
              <Route exact path="/">
                <GuestRoute>
                  <Home />
                </GuestRoute>
              </Route>

              <Route exact path="/privacy"><LegalPage kind="privacy" /></Route>
              <Route exact path="/imprint"><LegalPage kind="imprint" /></Route>
              <Route exact path="/pw-recovery">
                <GuestRoute><PWRecovery /></GuestRoute>
              </Route>

              <Route path="/my">
                <PrivateRoute>
                  <AppTabs />
                </PrivateRoute>
              </Route>
            </Switch>
            <ConsentBanner />
          </IonReactRouter>
        </AuthContext.Provider>
      </TimerProvider>
    </IonApp>
  );
};

export default App;
