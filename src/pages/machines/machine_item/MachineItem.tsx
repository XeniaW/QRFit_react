import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonModal,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  barChartOutline,
  closeOutline,
  openOutline,
  playCircleOutline,
} from 'ionicons/icons';
import './MachineItem.css';
import { firestore, auth } from '../../../firebase';
import { useEffect, useState } from 'react';
import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { useRouteMatch } from 'react-router';
import { Exercise, Machines } from '../../../datamodels';
import MachineExerciseChart from '../../statistics/machine_exercise_chart/MachineExerciseChart';

interface RouteParams {
  id: string;
}
const FALLBACK_IMG = '/assets/pl_icon/icon_f_matt.png';

const MachineItem: React.FC = () => {
  const { id } = useRouteMatch<RouteParams>().params;
  const [machine, setMachine] = useState<Machines | null>(null);
  const [showChart, setShowChart] = useState<Record<number, boolean>>({});
  const [chartData, setChartData] = useState<Record<number, any[]>>({});
  const [brokenImage, setBrokenImage] = useState(false);
  const [videoExercise, setVideoExercise] = useState<Exercise | null>(null);
  const [allowYouTube, setAllowYouTube] = useState(false);

  useEffect(() => {
    getDoc(doc(firestore, 'machines', id)).then(found => {
      if (found.exists())
        setMachine({ id: found.id, ...found.data() } as Machines);
    });
  }, [id]);

  const fetchChartData = async (exerciseName: string, index: number) => {
    const userId = auth.currentUser?.uid;
    if (!userId || !machine) return;
    const snapshot = await getDocs(
      query(
        collection(firestore, 'machine_sessions'),
        where('user_id', '==', userId)
      )
    );
    const setsByDate: any[] = [];
    snapshot.docs.forEach(sessionDoc => {
      const data = sessionDoc.data();
      if (
        data.machine_ref.id === machine.id &&
        data.exercise_name === exerciseName
      ) {
        const date = data.date_used.toDate().toISOString().split('T')[0];
        data.sets.forEach((set: any) =>
          setsByDate.push({ date, weight: set.weight, reps: set.reps })
        );
      }
    });
    setsByDate.sort((a, b) => a.date.localeCompare(b.date));
    setChartData(current => ({ ...current, [index]: setsByDate }));
  };

  const handleToggleChart = async (index: number, exerciseName: string) => {
    if (!showChart[index] && !chartData[index])
      await fetchChartData(exerciseName, index);
    setShowChart(current => ({ ...current, [index]: !current[index] }));
  };

  const imageValue = machine?.image as any;
  const imageUrl = Array.isArray(imageValue)
    ? imageValue[0]?.downloadURL
    : imageValue?.downloadURL;
  const videoId = videoExercise?.video?.videoId;
  const sourceUrl = videoExercise?.video?.sourceUrl;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/my/machines" text="" />
          </IonButtons>
          <IonTitle>{machine?.title || 'Machine'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="machine-detail-content">
        <section className="machine-detail-hero">
          <div className="machine-detail-hero__image">
            {imageUrl && !brokenImage ? (
              <img
                src={imageUrl}
                alt={machine?.title || 'Machine'}
                onError={() => setBrokenImage(true)}
              />
            ) : (
              <img src={FALLBACK_IMG} alt="" className="is-fallback" />
            )}
          </div>
          <div>
            <span>Exercise machine</span>
            <h1>{machine?.title || 'Loading machine…'}</h1>
            <p>{machine?.exercises?.length || 0} exercise options</p>
          </div>
        </section>

        <div className="machine-detail-heading">
          <span>Choose an exercise</span>
          <h2>Technique &amp; progress</h2>
        </div>

        <div className="machine-exercise-list">
          {(machine?.exercises || []).map((exercise, index) => {
            const hasVideo = Boolean(
              exercise.video?.videoId || exercise.video?.sourceUrl
            );
            return (
              <IonCard
                className="machine-exercise-card"
                key={exercise.id || `${exercise.name}-${index}`}
              >
                <IonCardContent>
                  <div className="machine-exercise-card__heading">
                    <div>
                      <div className="machine-exercise-card__muscles">
                        {(exercise.muscles || []).map(muscle => (
                          <span key={muscle}>{muscle}</span>
                        ))}
                      </div>
                      <h3>{exercise.name}</h3>
                    </div>
                  </div>

                  <div className="machine-exercise-card__actions">
                    <IonButton
                      fill={hasVideo ? 'solid' : 'outline'}
                      disabled={!hasVideo}
                      onClick={() => {
                        setVideoExercise(exercise);
                        setAllowYouTube(false);
                      }}
                    >
                      <IonIcon icon={playCircleOutline} slot="start" />
                      {hasVideo ? 'Watch execution' : 'Video coming soon'}
                    </IonButton>
                    <IonButton
                      fill="outline"
                      onClick={() => handleToggleChart(index, exercise.name)}
                    >
                      <IonIcon icon={barChartOutline} slot="start" />
                      {showChart[index] ? 'Hide progress' : 'View progress'}
                    </IonButton>
                  </div>

                  {showChart[index] && (
                    <div className="machine-exercise-card__chart">
                      <div className="machine-exercise-card__chart-heading">
                        <div>
                          <span>Your progress</span>
                          <h4>Best set over time</h4>
                        </div>
                        <div className="machine-exercise-card__legend">
                          <i aria-hidden="true" />
                          Weight
                        </div>
                      </div>
                      <p className="machine-exercise-card__chart-help">
                        One point per workout shows your heaviest set. Tap a
                        point to see its weight and reps.
                      </p>
                      {chartData[index]?.length ? (
                        <MachineExerciseChart data={chartData[index]} />
                      ) : (
                        <IonText color="medium">
                          No workout data for this exercise yet.
                        </IonText>
                      )}
                    </div>
                  )}
                </IonCardContent>
              </IonCard>
            );
          })}
        </div>

        <IonModal
          isOpen={Boolean(videoExercise)}
          onDidDismiss={() => {
            setVideoExercise(null);
            setAllowYouTube(false);
          }}
          className="exercise-video-modal"
        >
          <IonHeader>
            <IonToolbar>
              <IonTitle>{videoExercise?.name}</IonTitle>
              <IonButtons slot="end">
                <IonButton
                  onClick={() => setVideoExercise(null)}
                  aria-label="Close video"
                >
                  <IonIcon icon={closeOutline} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="exercise-video-content">
            {!allowYouTube ? (
              <div className="exercise-video-consent">
                <IonIcon icon={playCircleOutline} />
                <h2>Watch the correct execution</h2>
                <p>
                  This video is provided by YouTube. Loading it may share data
                  with Google.
                </p>
                {videoId && (
                  <IonButton
                    expand="block"
                    onClick={() => setAllowYouTube(true)}
                  >
                    Load YouTube video
                  </IonButton>
                )}
                {sourceUrl && (
                  <IonButton
                    expand="block"
                    fill="outline"
                    href={sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <IonIcon icon={openOutline} slot="start" /> Open in YouTube
                  </IonButton>
                )}
              </div>
            ) : videoId ? (
              <div className="exercise-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?playsinline=1&rel=0`}
                  title={`${videoExercise?.name} execution video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : null}
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default MachineItem;
