import React, { useEffect, useRef, useState } from 'react';
import {
  IonAlert, IonButton, IonCard, IonCardContent, IonContent, IonHeader, IonIcon,
  IonModal, IonPage, IonToggle, IonToolbar,
} from '@ionic/react';
import {
  arrowBackOutline, arrowForwardOutline, barbellOutline, cloudUploadOutline,
  colorPaletteOutline, documentTextOutline, downloadOutline, languageOutline, logOutOutline,
  personOutline, playOutline, refreshOutline, shieldCheckmarkOutline, trashOutline,
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import './Settings.css';
import { auth, firestore } from '../../../firebase';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { deleteUser } from 'firebase/auth';
import { exportLocalData, importLocalData } from '../../../services/LocalDataTransferService';
import { localDatabase } from '../../../storage/LocalDatabase';
import { FitnessProfile, fitnessProfileRepository } from '../../../repositories/LocalRepositories';
import { updatePwa } from '../../../services/PwaUpdateService';
import { useAppearance } from '../../../contexts/AppearanceContext';
import BrandMark from '../../../components/brand/BrandMark';

const LANG_KEY = 'pl_lang';
const emptyProfile: FitnessProfile = {
  displayName: '', height: null, weightHistory: [], updatedAt: 0,
};
const tutorialSlides = [
  { icon: playOutline, title: 'Start your workout', text: 'Choose Workout on the Training screen. If a session is already running, PawerLifting takes you straight back to it.' },
  { icon: barbellOutline, title: 'Add your machines', text: 'Scan a QR code or pick an exercise from the shared catalogue. Your active workout stays local on this device.' },
  { icon: personOutline, title: 'Log without friction', text: 'Enter reps, press Enter, add weight and confirm. Repeat for every set without leaving the exercise.' },
  { icon: shieldCheckmarkOutline, title: 'See progress privately', text: 'Statistics are calculated from your local sessions. Export a private backup before changing devices or clearing browser data.' },
];

const Settings: React.FC = () => {
  const history = useHistory();
  const { mascotEnabled, setMode } = useAppearance();
  const [lang, setLang] = useState<'en' | 'de'>('en');
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showExportAlert, setShowExportAlert] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [tutorialIndex, setTutorialIndex] = useState(0);
  const [profile, setProfile] = useState<FitnessProfile>(emptyProfile);
  const [weightDraft, setWeightDraft] = useState('');
  const [weightDate, setWeightDate] = useState(new Date().toISOString().slice(0, 10));
  const [editingWeightId, setEditingWeightId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState('');
  const [appVersion, setAppVersion] = useState('Loading…');
  const importInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'de') setLang(saved);
    fetch('/build-info.json', { cache: 'no-store' })
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(info => setAppVersion(info.label || info.version || 'Unknown'))
      .catch(() => setAppVersion('Local development'));
    const uid = auth.currentUser?.uid;
    if (uid) fitnessProfileRepository.get(uid).then(value => {
      if (!value) return;
      const legacyWeight = (value as any).bodyWeight;
      const weightHistory = Array.isArray(value.weightHistory) ? value.weightHistory :
        (typeof legacyWeight === 'number' ? [{ id: `legacy-${value.updatedAt}`, date: new Date(value.updatedAt || Date.now()).toISOString().slice(0, 10), weight: legacyWeight }] : []);
      setProfile({ displayName: value.displayName || '', height: value.height ?? null, weightHistory, updatedAt: value.updatedAt || 0 });
    });
  }, []);

  const updateApp = async () => {
    setIsUpdating(true); setUpdateMessage('Checking for a new version…');
    try {
      const result = await updatePwa();
      if (result === 'up-to-date') setUpdateMessage('You already have the latest version.');
      if (result === 'unsupported') setUpdateMessage('Updates are available in the installed production app.');
    } catch { setUpdateMessage('Could not install the update. Please try again.'); }
    finally { setIsUpdating(false); }
  };

  const saveProfile = async () => {
    const uid = auth.currentUser?.uid; if (!uid) return;
    const next = { ...profile, updatedAt: Date.now() };
    await fitnessProfileRepository.save(uid, next); setProfile(next); setShowProfile(false);
  };

  const addWeight = () => {
    const weight = Number(weightDraft.replace(',', '.'));
    if (!Number.isFinite(weight) || weight < 20 || weight > 400 || !weightDate) return;
    setProfile(current => {
      const entry = { id: editingWeightId || `${weightDate}-${Date.now()}`, date: weightDate, weight };
      const remaining = editingWeightId ? current.weightHistory.filter(item => item.id !== editingWeightId) : current.weightHistory;
      return { ...current, weightHistory: [...remaining, entry].sort((a, b) => a.date.localeCompare(b.date)) };
    });
    setWeightDraft(''); setEditingWeightId(null); setWeightDate(new Date().toISOString().slice(0, 10));
  };

  const editWeight = (entry: FitnessProfile['weightHistory'][number]) => {
    setEditingWeightId(entry.id); setWeightDate(entry.date); setWeightDraft(String(entry.weight));
  };

  const deleteWeight = (id: string) => {
    setProfile(current => ({ ...current, weightHistory: current.weightHistory.filter(item => item.id !== id) }));
    if (editingWeightId === id) { setEditingWeightId(null); setWeightDraft(''); }
  };

  const handleExport = async () => {
    const uid = auth.currentUser?.uid; if (!uid) return;
    setIsExporting(true);
    try {
      const blob = new Blob([await exportLocalData(uid)], { type: 'application/json' });
      const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
      anchor.href = url; anchor.download = `pawerlifting-backup-${new Date().toISOString().slice(0, 10)}.json`; anchor.click(); URL.revokeObjectURL(url);
    } catch { alert('Could not export your local data. Please try again.'); }
    finally { setIsExporting(false); setShowExportAlert(false); }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uid = auth.currentUser?.uid; const file = event.target.files?.[0]; if (!uid || !file) return;
    try { alert(`Imported ${await importLocalData(uid, await file.text())} local records.`); }
    catch (error: any) { alert(error?.message || 'Could not import this backup.'); }
    finally { event.target.value = ''; }
  };

  const deleteAccountAndData = async () => {
    const user = auth.currentUser; if (!user) return; setIsDeleting(true);
    try {
      const uid = user.uid; const userRef = doc(firestore, 'users', uid);
      for (const sub of ['sessions', 'routines', 'cycle']) {
        try { for (const item of (await getDocs(collection(firestore, 'users', uid, sub))).docs) await deleteDoc(item.ref); } catch { /* best effort */ }
      }
      try { await deleteDoc(userRef); } catch { /* best effort */ }
      await localDatabase.clearUser(uid); await deleteUser(user); window.location.href = '/';
    } catch (error: any) {
      alert(error?.code === 'auth/requires-recent-login' ? 'Please log in again, then delete your account.' : 'Could not delete account. Please try again.');
    } finally { setIsDeleting(false); setShowDeleteAlert(false); }
  };

  const setNumber = (field: 'height', value: string) =>
    setProfile(current => ({ ...current, [field]: value === '' ? null : Number(value) }));

  const latestWeight = profile.weightHistory.length ? profile.weightHistory[profile.weightHistory.length - 1].weight : null;
  const bmi = profile.height && latestWeight ? latestWeight / Math.pow(profile.height / 100, 2) : null;
  const bmiLabel = bmi == null ? '' : bmi < 18.5 ? 'Below reference' : bmi < 25 ? 'Reference range' : bmi < 30 ? 'Above reference' : 'High relative weight';
  const bmiPosition = bmi == null ? 0 : Math.max(0, Math.min(100, ((bmi - 15) / 25) * 100));

  return <IonPage>
    <IonHeader><IonToolbar><div className="settings-header"><BrandMark /><div><strong>User Area</strong><span>Your app, your pace, your data</span></div></div></IonToolbar></IonHeader>
    <IonContent fullscreen className="settings-content">
      <main className="settings-shell">
        <section className="settings-hero">
          <div><p className="settings-eyebrow">GET STARTED</p><h1>{mascotEnabled ? 'Need a paw?' : 'Your app, your way'}</h1><p>{mascotEnabled ? 'Ploppy shows you the essentials, one small step at a time.' : 'Review the essentials or adjust how PawerLifting looks and feels.'}</p><IonButton shape="round" onClick={() => { setTutorialIndex(0); setShowTutorial(true); }}><IonIcon icon={playOutline} slot="start" />Start tutorial</IonButton></div>
          {mascotEnabled && <img src="/assets/ploppy/ploppy-advisor-idea.png" alt="Ploppy has an idea" />}
        </section>

        <h2 className="settings-section-title">Personal</h2>
        <button className="settings-action-card profile-card" onClick={() => setShowProfile(true)}>
          <span className="settings-action-icon"><IonIcon icon={personOutline} /></span><span><strong>Your fitness profile</strong><small>{profile.displayName ? `${profile.displayName} · stored only on this device` : 'Optional details for a more personal experience'}</small></span><IonIcon icon={arrowForwardOutline} />
        </button>
        <div className="local-note"><IonIcon icon={shieldCheckmarkOutline} /><span><strong>Local by design.</strong> Fitness profile, workouts and statistics are not uploaded to PawerLifting servers.</span></div>

        <h2 className="settings-section-title">Privacy & legal</h2>
        <div className="settings-link-grid">
          <button className="settings-action-card" onClick={() => history.push('/privacy')}><span className="settings-action-icon"><IonIcon icon={shieldCheckmarkOutline} /></span><span><strong>Privacy policy</strong><small>What is stored, where and why</small></span><IonIcon icon={arrowForwardOutline} /></button>
          <button className="settings-action-card" onClick={() => history.push('/imprint')}><span className="settings-action-icon"><IonIcon icon={documentTextOutline} /></span><span><strong>Imprint</strong><small>Provider and contact information</small></span><IonIcon icon={arrowForwardOutline} /></button>
        </div>

        <h2 className="settings-section-title">App & data</h2>
        <IonCard className="settings-panel"><IonCardContent>
          <div className="settings-panel-row"><div><strong>App update</strong><small>Version {appVersion}{updateMessage && ` · ${updateMessage}`}</small></div><IonButton shape="round" fill="outline" onClick={updateApp} disabled={isUpdating}><IonIcon icon={refreshOutline} slot="start" />{isUpdating ? 'Checking…' : 'Update'}</IonButton></div>
          <div className="settings-divider" />
          <div className="settings-panel-row"><div><strong>Language</strong><small>English / Deutsch</small></div><div className="language-toggle"><IonIcon icon={languageOutline} /><b>{lang === 'de' ? 'DE' : 'EN'}</b><IonToggle checked={lang === 'de'} onIonChange={event => { const next = event.detail.checked ? 'de' : 'en'; setLang(next); localStorage.setItem(LANG_KEY, next); }} /></div></div>
          <div className="settings-divider" />
          <div className="settings-panel-row"><div><strong>Mascot mode</strong><small>{mascotEnabled ? 'Show Ploppy throughout the app' : 'Use the neutral interface'}</small></div><div className="language-toggle"><IonIcon icon={colorPaletteOutline} /><IonToggle checked={mascotEnabled} onIonChange={event => setMode(event.detail.checked ? 'mascot' : 'neutral')} /></div></div>
          <div className="settings-divider" />
          <div><strong>Local backup</strong><small className="block-note">Includes workouts, routines, statistics and your fitness profile.</small><div className="settings-button-row"><IonButton shape="round" onClick={() => setShowExportAlert(true)} disabled={isExporting}><IonIcon icon={downloadOutline} slot="start" />Export</IonButton><IonButton shape="round" fill="outline" onClick={() => importInput.current?.click()}><IonIcon icon={cloudUploadOutline} slot="start" />Import</IonButton></div></div>
          <input ref={importInput} type="file" accept="application/json,.json" hidden onChange={handleImport} />
        </IonCardContent></IonCard>

        <div className="account-actions"><IonButton shape="round" fill="outline" color="medium" onClick={() => auth.signOut().then(() => { window.location.href = '/'; })}><IonIcon icon={logOutOutline} slot="start" />Log out</IonButton><IonButton shape="round" fill="clear" color="danger" onClick={() => setShowDeleteAlert(true)}><IonIcon icon={trashOutline} slot="start" />Delete account & data</IonButton></div>
      </main>

      <IonModal isOpen={showTutorial} onDidDismiss={() => setShowTutorial(false)} className="settings-modal">
        <div className="tutorial-modal">
          <div className="modal-top"><span>{tutorialIndex + 1} of {tutorialSlides.length}</span><IonButton fill="clear" onClick={() => setShowTutorial(false)}>Close</IonButton></div>
          <div className="tutorial-art">{mascotEnabled && <div className="tutorial-orbit"><img src="/assets/ploppy/ploppy-training.png" alt="Ploppy" /></div>}<IonIcon icon={tutorialSlides[tutorialIndex].icon} /></div>
          <div className="tutorial-copy"><p>PAWERLIFTING BASICS</p><h2>{tutorialSlides[tutorialIndex].title}</h2><span>{tutorialSlides[tutorialIndex].text}</span></div>
          <div className="tutorial-dots">{tutorialSlides.map((_, index) => <button key={index} className={index === tutorialIndex ? 'active' : ''} onClick={() => setTutorialIndex(index)} aria-label={`Tutorial step ${index + 1}`} />)}</div>
          <div className="tutorial-buttons"><IonButton shape="round" fill="outline" disabled={!tutorialIndex} onClick={() => setTutorialIndex(value => value - 1)}><IonIcon icon={arrowBackOutline} /></IonButton><IonButton shape="round" onClick={() => tutorialIndex === tutorialSlides.length - 1 ? setShowTutorial(false) : setTutorialIndex(value => value + 1)}>{tutorialIndex === tutorialSlides.length - 1 ? 'Got it' : 'Next'}<IonIcon icon={arrowForwardOutline} slot="end" /></IonButton></div>
        </div>
      </IonModal>

      <IonModal isOpen={showProfile} onDidDismiss={() => setShowProfile(false)} className="settings-modal">
        <div className="profile-modal"><div className="modal-top"><div><p>LOCAL PROFILE</p><h2>Your fitness basics</h2></div><IonButton fill="clear" onClick={() => setShowProfile(false)}>Close</IonButton></div>
          <div className="profile-privacy"><IonIcon icon={shieldCheckmarkOutline} /><span>Saved only on this device. Every field is optional.</span></div>
          <label>What should we call you?<input value={profile.displayName} maxLength={30} placeholder="Nickname" onChange={e => setProfile({ ...profile, displayName: e.target.value })} /></label>
          <label>Height in centimetres · optional<input type="number" inputMode="decimal" min="100" max="250" value={profile.height ?? ''} placeholder="e.g. 168 cm" onChange={e => setNumber('height', e.target.value)} /></label>
          <section className="weight-tracker">
            <div className="weight-heading"><div><strong>Weight progress</strong><small>{profile.weightHistory.length ? `${profile.weightHistory[profile.weightHistory.length - 1].weight} kg latest` : 'No measurements yet'}</small></div></div>
            {profile.weightHistory.length > 0 && <div className="weight-chart"><ResponsiveContainer width="100%" height={180}><LineChart data={profile.weightHistory}><CartesianGrid stroke="#ebe6ef" vertical={false} /><XAxis dataKey="date" tickFormatter={value => new Date(`${value}T00:00:00`).toLocaleDateString(undefined, { day: '2-digit', month: 'short' })} tick={{ fontSize: 10, fill: '#756b7c' }} /><YAxis domain={['dataMin - 2', 'dataMax + 2']} width={35} tick={{ fontSize: 10, fill: '#756b7c' }} unit=" kg" /><Tooltip formatter={(value: number) => [`${value} kg`, 'Weight']} labelFormatter={value => new Date(`${value}T00:00:00`).toLocaleDateString()} /><Line type="monotone" dataKey="weight" stroke="#80649d" strokeWidth={3} dot={{ r: 4, fill: '#80649d', strokeWidth: 0 }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer></div>}
            <div className="weight-entry"><label>Date<input type="date" value={weightDate} max={new Date().toISOString().slice(0, 10)} onChange={e => setWeightDate(e.target.value)} /></label><label>Weight (kg)<input type="text" inputMode="decimal" value={weightDraft} placeholder="e.g. 68.5" onChange={e => setWeightDraft(e.target.value)} /></label><IonButton shape="round" fill="outline" onClick={addWeight} disabled={!weightDraft}>{editingWeightId ? 'Update measurement' : 'Add measurement'}</IonButton></div>
            {profile.weightHistory.length > 0 && <div className="weight-history"><span>Measurements</span>{[...profile.weightHistory].reverse().slice(0, 6).map(entry => <div className="weight-history-row" key={entry.id}><button onClick={() => editWeight(entry)}><strong>{entry.weight} kg</strong><small>{new Date(`${entry.date}T00:00:00`).toLocaleDateString()}</small></button><IonButton fill="clear" color="danger" aria-label={`Delete ${entry.weight} kg measurement`} onClick={() => deleteWeight(entry.id)}><IonIcon icon={trashOutline} slot="icon-only" /></IonButton></div>)}</div>}
          </section>
          {bmi != null && <section className="bmi-card"><div className="bmi-heading"><div><span>Estimated adult BMI</span><strong>{bmi.toFixed(1)}</strong></div><small>{bmiLabel}</small></div><div className="bmi-scale"><div className="bmi-marker" style={{ left: `${bmiPosition}%` }} /><span className="bmi-under" /><span className="bmi-reference" /><span className="bmi-over" /><span className="bmi-high" /></div><div className="bmi-ranges"><div><i className="bmi-under" /><span><strong>Below reference</strong><small>under 18.5</small></span></div><div><i className="bmi-reference" /><span><strong>Reference range</strong><small>18.5–24.9</small></span></div><div><i className="bmi-over" /><span><strong>Above reference</strong><small>25–29.9</small></span></div><div><i className="bmi-high" /><span><strong>High relative weight</strong><small>30 or higher</small></span></div></div><p>BMI compares weight with height. It does not distinguish body fat, muscle, bone structure or fat distribution, and it does not account for every individual health factor. Treat it as a rough reference, not a diagnosis.</p></section>}
          <p className="profile-hint">Avoid entering diagnoses, injuries or other medical details. PawerLifting is not a medical app.</p>
          <IonButton expand="block" shape="round" onClick={saveProfile}>Save profile</IonButton>
        </div>
      </IonModal>

      <IonAlert isOpen={showExportAlert} onDidDismiss={() => setShowExportAlert(false)} header="Export local data?" message="This JSON backup contains your local fitness data. Store it somewhere private." buttons={[{ text: 'Cancel', role: 'cancel' }, { text: 'Export backup', handler: () => { void handleExport(); return false; } }]} />
      <IonAlert isOpen={showDeleteAlert} onDidDismiss={() => setShowDeleteAlert(false)} header="Delete account?" message="This permanently deletes your account and local data." buttons={[{ text: 'Cancel', role: 'cancel' }, { text: isDeleting ? 'Deleting…' : 'Delete', role: 'destructive', handler: deleteAccountAndData }]} />
    </IonContent>
  </IonPage>;
};

export default Settings;
