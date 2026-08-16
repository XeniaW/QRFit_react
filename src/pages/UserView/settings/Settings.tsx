import React, { useEffect, useRef, useState } from 'react';
import {
  IonRow,
  IonCol,
  IonContent,
  IonButton,
  IonHeader,
  IonPage,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonText,
  IonIcon,
  IonAlert,
  IonToggle,
} from '@ionic/react';

import './Settings.css';

import { auth, firestore } from '../../../firebase';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { deleteUser } from 'firebase/auth';

import {
  logOutOutline,
  refreshOutline,
  trashOutline,
  logoInstagram,
  paperPlaneOutline,
  languageOutline,
  downloadOutline,
  cloudUploadOutline,
} from 'ionicons/icons';
import { exportLocalData, importLocalData } from '../../../services/LocalDataTransferService';
import { localDatabase } from '../../../storage/LocalDatabase';
import { updatePwa } from '../../../services/PwaUpdateService';

const LANG_KEY = 'pl_lang';

const Settings: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'de'>('en');
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showExportAlert, setShowExportAlert] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState('');
  const [appVersion, setAppVersion] = useState('Loading…');
  const importInput = useRef<HTMLInputElement>(null);

  // TODO: replace with your real links
  const TELEGRAM_URL = 'https://t.me/your_channel_or_bot';
  const INSTAGRAM_URL = 'https://instagram.com/your_handle';

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'de') setLang(saved);

    fetch('/build-info.json', { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error('Build info is unavailable');
        return response.json();
      })
      .then(info => setAppVersion(info.label || info.version || 'Unknown'))
      .catch(() => setAppVersion('Local development'));
  }, []);

  const updateApp = async () => {
    setIsUpdating(true);
    setUpdateMessage('Checking for a new version…');

    try {
      const result = await updatePwa();
      if (result === 'up-to-date') {
        setUpdateMessage('You already have the latest version.');
      } else if (result === 'unsupported') {
        setUpdateMessage('Updates are available in the installed production app.');
      }
    } catch (error) {
      console.error('Could not update the PWA:', error);
      setUpdateMessage('Could not install the update. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = async () => {
    await auth.signOut();
    window.location.href = '/';
  };

  const openLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleLanguageToggle = (checked: boolean) => {
    // checked = true -> DE, false -> EN
    const next = checked ? 'de' : 'en';
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);

    // If you later wire i18n, trigger it here.
  };

  const handleExport = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    setIsExporting(true);
    try {
      const blob = new Blob([await exportLocalData(uid)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `pawerlifting-backup-${new Date().toISOString().slice(0, 10)}.json`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Could not export your local data. Please try again.');
    } finally {
      setIsExporting(false);
      setShowExportAlert(false);
    }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uid = auth.currentUser?.uid;
    const file = event.target.files?.[0];
    if (!uid || !file) return;
    try {
      const count = await importLocalData(uid, await file.text());
      alert(`Imported ${count} local records.`);
    } catch (error: any) {
      alert(error?.message || 'Could not import this backup.');
    } finally {
      event.target.value = '';
    }
  };

  const deleteAccountAndData = async () => {
    const user = auth.currentUser;
    if (!user) return;

    setIsDeleting(true);

    try {
      const uid = user.uid;

      // Best-effort Firestore cleanup (adjust to your actual structure)
      const userRef = doc(firestore, 'users', uid);

      const subcollections = ['sessions', 'routines', 'cycle']; // change if needed
      for (const sub of subcollections) {
        try {
          const subRef = collection(firestore, 'users', uid, sub);
          const snap = await getDocs(subRef);
          for (const d of snap.docs) {
            await deleteDoc(d.ref);
          }
        } catch {
          // ignore if missing or blocked
        }
      }

      try {
        await deleteDoc(userRef);
      } catch {
        // ignore if missing
      }

      await localDatabase.clearUser(uid);

      await deleteUser(user);

      window.location.href = '/';
    } catch (e: any) {
      console.error(e);
      alert(
        e?.code === 'auth/requires-recent-login'
          ? 'For security, please log in again and then delete your account.'
          : 'Could not delete account. Please try again.'
      );
    } finally {
      setIsDeleting(false);
      setShowDeleteAlert(false);
    }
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
              <strong>User Settings</strong>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="settings-content">
        {/* PWA Update */}
        <IonRow className="ion-padding" style={{ paddingTop: 16 }}>
          <IonCol size="12">
            <IonCard className="advisor-card">
              <IonCardContent className="advisor-card__content">
                <div className="advisor-card__text">
                  <div className="advisor-card__title">It&apos;s a PWA!</div>
                  <div className="advisor-card__desc">
                    Get the latest version of the app anytime.
                  </div>
                  <div className="settings-muted">
                    App version: {appVersion}
                  </div>
                  {updateMessage && (
                    <div className="settings-update-message" role="status">
                      {updateMessage}
                    </div>
                  )}
                </div>

                <IonButton
                  shape="round"
                  fill="solid"
                  color="light"
                  onClick={updateApp}
                  disabled={isUpdating}
                  aria-label="Update app"
                >
                  <IonIcon icon={refreshOutline} slot="start" />
                  {isUpdating ? 'Checking…' : 'Update'}
                </IonButton>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        {/* Language (quick-card style, toggle inside quick-card__content / card-content-md) */}
        <IonRow className="ion-padding" style={{ paddingTop: 0 }}>
          <IonCol size="12">
            <IonCard className="quick-card language-card" button={false}>
              <IonCardContent className="quick-card__content">
                <div className="quick-card__text">
                  <div className="quick-card__title">Language</div>
                  <div className="quick-card__desc">
                    Switch between English and Deutsch.
                  </div>
                </div>

                <div className="language-toggle">
                  <IonIcon icon={languageOutline} />
                  <IonText className="language-label">
                    {lang === 'de' ? 'DE' : 'EN'}
                  </IonText>

                  <IonToggle
                    checked={lang === 'de'}
                    onIonChange={e => handleLanguageToggle(!!e.detail.checked)}
                    aria-label="Language toggle EN/DE"
                  />
                </div>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        {/* Support */}
        <IonRow className="ion-padding" style={{ paddingTop: 0 }}>
          <IonCol size="12">
            <IonCard className="advisor-card backup-card">
              <IonCardContent className="advisor-card__content backup-card__content">
                <div className="advisor-card__text">
                  <div className="advisor-card__title">Local data backup</div>
                  <div className="advisor-card__desc">Export or restore workouts, routines, calendar logs and statistics as JSON.</div>
                </div>
                <IonRow className="support-buttons">
                  <IonCol size="6">
                    <IonButton
                      expand="block"
                      color="secondary"
                      className="support-btn"
                      disabled={isExporting}
                      onClick={() => setShowExportAlert(true)}
                    >
                      <IonIcon icon={downloadOutline} slot="start" />
                      {isExporting ? 'Exporting…' : 'Export'}
                    </IonButton>
                  </IonCol>

                  <IonCol size="6">
                    <IonButton
                      expand="block"
                      color="secondary"
                      className="support-btn"
                      onClick={() => importInput.current?.click()}
                    >
                      <IonIcon icon={cloudUploadOutline} slot="start" />
                      Import
                    </IonButton>
                  </IonCol>
                </IonRow>
                <input ref={importInput} type="file" accept="application/json,.json" hidden onChange={handleImport} />
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        {/* Support */}
        <IonRow className="ion-padding" style={{ paddingTop: 0 }}>
          <IonCol size="12">
            <IonCard className="advisor-card">
              <IonCardContent className="advisor-card__content support-card__content">
                <div className="advisor-card__text">
                  <div className="advisor-card__title">Support</div>
                  <div className="advisor-card__desc">
                    You can report a bug, suggest a machine, and keep updated on
                    latest news.
                  </div>
                </div>

                <IonRow className="support-buttons">
                  <IonCol size="6">
                    <IonButton
                      expand="block"
                      color="secondary"
                      className="support-btn"
                      onClick={() => openLink(TELEGRAM_URL)}
                      aria-label="Telegram"
                    >
                      <IonIcon icon={paperPlaneOutline} slot="start" />
                      Telegram
                    </IonButton>
                  </IonCol>

                  <IonCol size="6">
                    <IonButton
                      expand="block"
                      color="secondary"
                      className="support-btn"
                      onClick={() => openLink(INSTAGRAM_URL)}
                      aria-label="Instagram"
                    >
                      <IonIcon icon={logoInstagram} slot="start" />
                      Instagram
                    </IonButton>
                  </IonCol>
                </IonRow>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        {/* Danger zone */}
        <IonRow className="ion-padding" style={{ paddingTop: 0 }}>
          <IonCol size="12">
            <IonCard className="advisor-card dangerzone-card">
              <IonCardContent className="advisor-card__content">
                <div className="advisor-card__text">
                  <div className="advisor-card__title">Danger zone</div>
                  <div className="advisor-card__desc">
                    These actions are permanent.
                  </div>
                </div>

                <div className="dangerzone-actions">
                  <IonButton
                    color="danger"
                    fill="solid"
                    onClick={() => setShowDeleteAlert(true)}
                    disabled={isDeleting}
                    aria-label="Delete account and data"
                  >
                    <IonIcon icon={trashOutline} slot="start" />
                    {isDeleting ? 'Deleting…' : 'Delete'}
                  </IonButton>

                  <IonButton
                    color="medium"
                    fill="solid"
                    onClick={handleLogout}
                    aria-label="Logout"
                  >
                    <IonIcon icon={logOutOutline} slot="start" />
                    Logout
                  </IonButton>
                </div>
              </IonCardContent>
            </IonCard>
          </IonCol>
        </IonRow>

        <IonAlert
          isOpen={showExportAlert}
          onDidDismiss={() => setShowExportAlert(false)}
          header="Export local data?"
          message="This creates a JSON backup containing your workouts, sets, routines, calendar logs and statistics. Keep the file somewhere private."
          buttons={[
            { text: 'Cancel', role: 'cancel' },
            {
              text: 'Export backup',
              handler: () => {
                void handleExport();
                return false;
              },
            },
          ]}
        />

        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header="Delete account?"
          message="This will permanently delete your account and your data. This can’t be undone."
          buttons={[
            { text: 'Cancel', role: 'cancel' },
            {
              text: 'Delete',
              role: 'destructive',
              handler: deleteAccountAndData,
            },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Settings;
