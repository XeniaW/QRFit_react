import {
  IonRow,
  IonCol,
  IonContent,
  IonButton,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonIcon,
  IonAlert,
} from '@ionic/react';
import React, { useState } from 'react';
import {
  add,
  calendarOutline,
  clipboardOutline,
  heartOutline,
  personCircleOutline,
} from 'ionicons/icons';
import { useAuth } from '../../../auth';
import { useHistory } from 'react-router-dom';

import './Training.css';

const Training: React.FC = () => {
  const { email } = useAuth();
  const history = useHistory();

  const [showStartPrompt, setShowStartPrompt] = useState(false);

  const name =
    (email && email.includes('@') ? email.split('@')[0] : '') || 'Guest';

  const handleNewWorkoutClick = () => {
    setShowStartPrompt(true);
  };

  const handleConfirmStart = () => {
    setShowStartPrompt(false);
    history.push('/my/trainingstart?autostart=1');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              padding: '0 12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img
                src="/assets/pl_icon/icon_nf_matt.png"
                alt="Pawer Lifting"
                style={{ height: 50, width: 'auto', display: 'block' }}
              />
              <IonTitle size="small" style={{ padding: 0 }}>
                Training
              </IonTitle>
            </div>

            <IonButton
              shape="round"
              fill="clear"
              aria-label="Account"
              routerLink="/my/settings"
            >
              <IonIcon icon={personCircleOutline} slot="icon-only" />
            </IonButton>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="training-content">
        <IonRow className="ion-padding training-hero-row">
          <IonCol size="12">
            <IonCard className="welcome-card ploppy-hero">
              <IonCardContent className="ploppy-hero__content">
                <div className="ploppy-hero__mascot" aria-hidden="true">
                  <img
                    src="/assets/ploppy/ploppy.png"
                    alt=""
                    className="ploppy-hero__image"
                  />
                </div>

                <div className="ploppy-hero__message">
                  <div className="ploppy-hero__eyebrow">Hi, {name}!</div>
                  <h1>Ready to move?</h1>
                  <p>Ploppy is here to cheer you through today&apos;s workout.</p>
                </div>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        <IonRow className="ion-padding" style={{ paddingTop: 0 }}>
          <IonCol size="6">
            <IonCard
              className="quick-card"
              button
              onClick={handleNewWorkoutClick}
            >
              <IonCardContent className="quick-card__content">
                <div className="quick-card__text">
                  <div className="quick-card__title">New workout</div>
                </div>

                <IonButton
                  shape="round"
                  fill="solid"
                  color="primary"
                  className="quick-card__roundbtn"
                  aria-label="New workout"
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleNewWorkoutClick();
                  }}
                >
                  <IonIcon icon={add} slot="icon-only" />
                </IonButton>
              </IonCardContent>
            </IonCard>
          </IonCol>

          <IonCol size="6">
            <IonCard className="quick-card" button routerLink="/my/routines">
              <IonCardContent className="quick-card__content">
                <div className="quick-card__text">
                  <div className="quick-card__title">Routines</div>
                </div>

                <IonButton
                  shape="round"
                  fill="solid"
                  color="primary"
                  className="quick-card__roundbtn"
                  aria-label="Routines"
                >
                  <IonIcon icon={clipboardOutline} slot="icon-only" />
                </IonButton>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        <IonRow className="ion-padding training-feed-row" style={{ paddingTop: 0 }}>
          <IonCol size="12">
            <section className="training-feed" aria-labelledby="training-feed-title">
              <div className="training-feed__heading">
                <div>
                  <span>Community</span>
                  <h2 id="training-feed-title">News &amp; inspiration</h2>
                </div>
                <span className="training-feed__static-label">Preview</span>
              </div>

              <div className="training-feed__cards">
                <IonCard className="training-news-card">
                  <div className="training-news-card__visual training-news-card__visual--lilac">
                    <IonIcon icon={heartOutline} />
                  </div>
                  <IonCardContent>
                    <div className="training-news-card__meta">@pawerlifting · Community</div>
                    <h3>Strong workouts, softer impact.</h3>
                    <p>We are preparing ways to support local animal shelters together.</p>
                  </IonCardContent>
                </IonCard>

                <IonCard className="training-news-card">
                  <div className="training-news-card__visual training-news-card__visual--warm">
                    <IonIcon icon={calendarOutline} />
                  </div>
                  <IonCardContent>
                    <div className="training-news-card__meta">@pawerlifting · Training tip</div>
                    <h3>Consistency beats intensity.</h3>
                    <p>A short workout still counts. Add the next one to your calendar.</p>
                  </IonCardContent>
                </IonCard>
              </div>
            </section>
          </IonCol>
        </IonRow>

        {/* Start prompt */}
        <IonAlert
          isOpen={showStartPrompt}
          onDidDismiss={() => setShowStartPrompt(false)}
          header="Are you ready to pump?"
          buttons={[
            { text: 'No', role: 'cancel' },
            { text: 'Yes', handler: handleConfirmStart },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Training;
