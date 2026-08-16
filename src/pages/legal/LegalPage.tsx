import React from 'react';
import { IonBackButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './LegalPage.css';

type LegalPageProps = { kind: 'privacy' | 'imprint' };

const PrivacyContent = () => (
  <>
    <p className="legal-status">Draft — complete and review before publishing</p>
    <h2>Privacy policy</h2>
    <p>Last updated: 16 August 2026</p>
    <h3>1. Controller</h3>
    <p>[Full legal name]<br />[Serviceable postal address]<br />[Email address]</p>
    <h3>2. What stays on your device</h3>
    <p>Your workouts, sets, routines, calendar logs, statistics and fitness profile are stored locally. In the installed native app this uses SQLite; in the web app it uses your browser&apos;s IndexedDB. PawerLifting does not intentionally upload this fitness data to its servers.</p>
    <p>You can export a JSON backup or delete the local records from User Area. Browser data may be removed by browser or device cleanup, so keep a private backup if the web app is important to you.</p>
    <h3>3. Account and machine catalogue</h3>
    <p>[Describe Firebase Authentication data such as email address and user ID, the legal basis, retention period, Firebase/Google as processor, hosting region and possible international transfers.]</p>
    <p>The shared machine catalogue is loaded from Firebase. It is not intended to contain personal workout data.</p>
    <h3>4. YouTube execution videos</h3>
    <p>[Describe the consent-based YouTube embed. The player must not load before the user chooses to watch it. Add provider, data categories, legal basis, transfers and withdrawal method.]</p>
    <h3>5. Hosting and technical logs</h3>
    <p>[Add the hosting provider, log data, purpose, legal basis and retention period.]</p>
    <h3>6. Your rights</h3>
    <p>[Add access, rectification, erasure, restriction, portability, objection, consent withdrawal and the right to complain to the competent supervisory authority.]</p>
    <h3>7. Fitness information</h3>
    <p>PawerLifting is a fitness log, not a medical device. Do not enter medical diagnoses or other information you do not need for training.</p>
  </>
);

const ImprintContent = () => (
  <>
    <p className="legal-status">Draft — replace every placeholder before publishing</p>
    <h2>Imprint / Anbieterkennzeichnung</h2>
    <h3>Provider</h3>
    <p>[Full legal name]<br />[Serviceable postal address in Germany]</p>
    <h3>Contact</h3>
    <p>Email: [contact email]<br />Telephone: [add if required for direct communication]</p>
    <h3>Responsible for content</h3>
    <p>[Only add the legally required responsible person if the app contains journalistic-editorial content.]</p>
    <h3>Consumer dispute resolution</h3>
    <p>[Check whether a consumer dispute-resolution notice applies to your final offering.]</p>
    <h3>Important</h3>
    <p>Do not invent details or publish this placeholder. Whether additional information is required depends on how the app is offered and monetised.</p>
  </>
);

const LegalPage: React.FC<LegalPageProps> = ({ kind }) => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start"><IonBackButton defaultHref="/my/settings" /></IonButtons>
        <IonTitle>{kind === 'privacy' ? 'Privacy' : 'Imprint'}</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent fullscreen className="legal-content">
      <article className="legal-document">{kind === 'privacy' ? <PrivacyContent /> : <ImprintContent />}</article>
    </IonContent>
  </IonPage>
);

export default LegalPage;
