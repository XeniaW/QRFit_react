import React from 'react';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
} from '@ionic/react';
import { useTimer } from '../../contexts/TimerContext';

import { barbellOutline, star } from 'ionicons/icons';

const GlobalTimerHeader: React.FC = () => {
  const { isRunning } = useTimer();
  if (!isRunning) return null;

  return (
    <IonHeader>
      <IonToolbar>
        {isRunning && (
          <IonButtons slot="end">
            <IonButton color="dark" size="small" routerLink="/my/trainingstart">
              <IonIcon slot="start" icon={barbellOutline}></IonIcon>
              Training in progress
            </IonButton>
          </IonButtons>
        )}
      </IonToolbar>
    </IonHeader>
  );
};

export default GlobalTimerHeader;
