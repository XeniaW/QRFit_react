import {
  IonRow,
  IonCol,
  IonContent,
  IonHeader,
  IonPage,
  IonToolbar,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
} from '@ionic/react';

import {
  personCircleOutline,
  cubeOutline,
  barbellOutline,
  calendarOutline,
} from 'ionicons/icons';

import './Advisor.css';

const Advisor: React.FC = () => {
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
              <strong>Muscle Advisor</strong>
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

      <IonContent fullscreen className="advisor-content">
        <section
          className="advisor-intro"
          aria-labelledby="advisor-intro-title"
        >
          <img
            src="/assets/ploppy/ploppy-advisor-reading-noglasses.png"
            alt="Ploppy reading"
          />
          <div>
            <span>Your training helper</span>
            <h1 id="advisor-intro-title">Train with more context</h1>
            <p>
              Explore exercises, understand which muscles they target, and keep
              your cycle and wellbeing notes together.
            </p>
          </div>
        </section>

        <div className="advisor-section-heading">
          <span>Explore</span>
          <h2>Tools for your next workout</h2>
        </div>

        <IonRow className="advisor-tools">
          <IonCol>
            <IonCard
              className="quick-card advisor-tool advisor-tool--lilac"
              routerLink="/my/machines"
              button
            >
              <IonCardContent className="quick-card__content">
                <div>
                  <div className="quick-card__title">Machines</div>
                </div>

                <div className="advisor-tool__icon" aria-hidden="true">
                  <IonIcon icon={barbellOutline} />
                </div>
              </IonCardContent>
            </IonCard>
          </IonCol>

          <IonCol>
            <IonCard
              className="quick-card advisor-tool advisor-tool--warm"
              routerLink="/my/advisor/model"
              button
            >
              <IonCardContent className="quick-card__content">
                <div>
                  <div className="quick-card__title">3D Model</div>
                </div>

                <div className="advisor-tool__icon" aria-hidden="true">
                  <IonIcon icon={cubeOutline} />
                </div>
              </IonCardContent>
            </IonCard>
          </IonCol>

          <IonCol>
            <IonCard
              className="quick-card advisor-tool advisor-tool--rose"
              routerLink="/my/calendar"
              button
            >
              <IonCardContent className="quick-card__content">
                <div className="quick-card__title">Calendar</div>
                <div className="advisor-tool__icon" aria-hidden="true">
                  <IonIcon icon={calendarOutline} />
                </div>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>
      </IonContent>
    </IonPage>
  );
};

export default Advisor;
