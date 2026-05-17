import { firestore } from '../firebase';
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  arrayUnion,
  Timestamp,
  getDocs,
  query,
  where,
  writeBatch,
} from 'firebase/firestore';
import { Machines, MachineSession } from '../datamodels';
import { getAuth } from 'firebase/auth';

export const startSession = async (
  userId: string,
  setSessionId: (id: string) => void,
  setSessionActive: (active: boolean) => void,
  setTimer: (time: number) => void,
  preferredSessionId?: string
) : Promise<string | null> => {
  if (!userId) {
    console.error('User is not authenticated. Cannot start session.');
    return null;
  }

  try {
    const session = {
      start_date: Timestamp.now(),
      end_date: null,
      machine_sessions: [],
      user_id: userId,
    };

    const docRef = preferredSessionId
      ? doc(firestore, 'training_sessions', preferredSessionId)
      : doc(collection(firestore, 'training_sessions'));
    await setDoc(docRef, session);
    setSessionId(docRef.id);
    setSessionActive(true);
    setTimer(0);
    console.log(
      `Training session started for user ${userId} with ID ${docRef.id}`
    );
    return docRef.id;
  } catch (error) {
    console.error('Error starting session:', error);
    return null;
  }
};

export const endSession = async (
  sessionId: string | null,
  setSessionActive: (active: boolean) => void,
  machineSessions: MachineSession[],
  setMachineSessions: React.Dispatch<React.SetStateAction<MachineSession[]>>
) => {
  if (!sessionId) {
    console.error('Session ID is null. Cannot end session.');
    return;
  }

  try {
    const end_date = Timestamp.now();
    const sessionRef = doc(firestore, 'training_sessions', sessionId);

    const batch = writeBatch(firestore);

    // Update each machine session with the final set values
    for (const session of machineSessions) {
      const machineRef = doc(firestore, 'machine_sessions', session.id);
      batch.update(machineRef, {
        sets: session.sets, // contains edited reps and weights
      });
    }

    // Use a merge write instead of update so finishing remains safe even if
    // the optimistic start write has not reached Firestore yet.
    batch.set(sessionRef, { end_date }, { merge: true });
    await batch.commit();

    setSessionActive(false);
    setMachineSessions([]);
    console.log(`Training session with ID ${sessionId} ended and updated.`);
  } catch (error) {
    console.error('Error ending training session:', error);
  }
};

export const addMachineSession = async (
  userId: string,
  sessionId: string,
  machine: Machines,
  exerciseName: string,
  reps: number,
  weight: number,
  machineSessions: MachineSession[],
  setMachineSessions: React.Dispatch<React.SetStateAction<MachineSession[]>>,
  preferredMachineSessionId?: string
) => {
  if (!userId) {
    console.error('User is not authenticated. Cannot add machine session.');
    return;
  }

  if (!sessionId) {
    console.error('Session ID is null. Cannot add machine session.');
    return;
  }

  const existingSessionIndex = machineSessions.findIndex(
    session =>
      session.machine_ref.id === machine.id &&
      session.exercise_name === exerciseName
  );

  const newSet = {
    set_number:
      existingSessionIndex !== -1
        ? machineSessions[existingSessionIndex].sets.length + 1
        : 1,
    reps,
    weight,
  };

  if (existingSessionIndex !== -1) {
    // If machine session already exists, update the sets
    const existingSession = machineSessions[existingSessionIndex];
    const updatedSets = [...existingSession.sets, newSet];

    try {
      const sessionRef = doc(firestore, 'machine_sessions', existingSession.id);
      await updateDoc(sessionRef, { sets: updatedSets });

      console.log(`Updated machine session with ID ${existingSession.id}`);
    } catch (error) {
      console.error('Error updating machine session:', error);
    }
  } else {
    // If machine session does not exist, create a new one
    const machineSession = {
      training_session_id: sessionId,
      machine_ref: doc(firestore, 'machines', machine.id),
      exercise_name: exerciseName,
      date_used: Timestamp.now(),
      sets: [newSet],
      user_id: userId,
    };

    try {
      const machineSessionRef = preferredMachineSessionId
        ? doc(firestore, 'machine_sessions', preferredMachineSessionId)
        : doc(collection(firestore, 'machine_sessions'));
      const sessionRef = doc(firestore, 'training_sessions', sessionId);
      const batch = writeBatch(firestore);
      batch.set(machineSessionRef, machineSession);
      batch.update(sessionRef, {
        machine_sessions: arrayUnion(machineSessionRef.id),
      });
      await batch.commit();

      console.log(`Created machine session with ID ${machineSessionRef.id}`);
    } catch (error) {
      console.error('Error creating machine session:', error);
    }
  }
};

export const deleteMachineSession = async (
  uniqueId: string,
  sessionId: string | null,
  machineSessions: MachineSession[],
  setMachineSessions: React.Dispatch<React.SetStateAction<MachineSession[]>>
) => {
  if (!uniqueId) {
    console.error('Machine session ID is null. Cannot delete machine session.');
    return;
  }

  if (!sessionId) {
    console.error('Session ID is null. Cannot delete machine session.');
    return;
  }

  try {
    // Remove from local state
    setMachineSessions(prevMachines =>
      prevMachines.filter(machine => machine.id !== uniqueId)
    );

    // Update the training session document in Firestore
    const sessionRef = doc(firestore, 'training_sessions', sessionId);
    const updatedMachineSessions = machineSessions
      .filter(machine => machine.id !== uniqueId)
      .map(machine => machine.id);

    await updateDoc(sessionRef, { machine_sessions: updatedMachineSessions });

    // Delete the machine session document from Firestore
    const machineSessionRef = doc(firestore, 'machine_sessions', uniqueId);
    await deleteDoc(machineSessionRef);

    console.log(`Machine session with ID ${uniqueId} deleted successfully.`);
  } catch (error) {
    console.error('Error removing machine session:', error);
  }
};

/**
 * CANCELS (deletes) the training session doc from 'training_sessions'
 * plus any associated machine_sessions where training_session_id == sessionId.
 */
export const cancelSession = async (
  sessionId: string,
  onSuccess: () => void,
  onError?: (err: any) => void
) => {
  try {
    const auth = getAuth();
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('Not authenticated');
    }
    const uid = currentUser.uid;
    // Create a batch for multiple deletions at once
    const batch = writeBatch(firestore);

    // 1. Delete the training session doc from 'training_sessions'
    const sessionRef = doc(firestore, 'training_sessions', sessionId);
    batch.delete(sessionRef);

    // 2. Delete all machine sessions with matching training_session_id
    const machineSessionsRef = collection(firestore, 'machine_sessions');
    const q = query(
      machineSessionsRef,
      where('training_session_id', '==', sessionId),
      where('user_id', '==', uid)
    );
    const querySnapshot = await getDocs(q);

    querySnapshot.forEach(machineDoc => {
      batch.delete(machineDoc.ref);
    });

    // Commit the batch
    await batch.commit();

    onSuccess();
    console.log(
      `Cancelled training session (and any machine sessions) for ID ${sessionId}.`
    );
  } catch (error) {
    if (onError) {
      onError(error);
    } else {
      console.error('Error canceling session:', error);
    }
  }
};
