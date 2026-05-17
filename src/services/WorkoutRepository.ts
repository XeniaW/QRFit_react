import { Machines, MachineSession } from '../datamodels';
import {
  startSession,
  endSession,
  addMachineSession,
  deleteMachineSession,
  cancelSession,
} from './TrainingSessionService';
import { addSet, removeSet } from '../utils/TrainingSessionUtils';

type MachineSessionSetter = React.Dispatch<React.SetStateAction<MachineSession[]>>;

export async function startWorkout(userId: string): Promise<{ sessionId: string; startedAt: number } | null> {
  const startedAt = Date.now();
  const sessionId = await startSession(userId, () => {}, () => {}, () => {});
  return sessionId ? { sessionId, startedAt } : null;
}

export async function finishWorkout(
  sessionId: string,
  machineSessions: MachineSession[],
  setMachineSessions: MachineSessionSetter
): Promise<boolean> {
  await endSession(sessionId, () => {}, machineSessions, setMachineSessions);
  return true;
}

export async function cancelWorkout(
  sessionId: string,
  onSuccess: () => void,
  onError?: (err: any) => void
): Promise<void> {
  await cancelSession(sessionId, onSuccess, onError);
}

export async function addMachineToWorkout(
  userId: string,
  sessionId: string,
  machine: Machines,
  exerciseName: string,
  reps: number,
  weight: number,
  machineSessions: MachineSession[],
  setMachineSessions: MachineSessionSetter
): Promise<void> {
  await addMachineSession(
    userId,
    sessionId,
    machine,
    exerciseName,
    reps,
    weight,
    machineSessions,
    setMachineSessions
  );
}

export async function appendSetToWorkout(
  machineSessions: MachineSession[],
  sessionIndex: number,
  reps: number,
  weight: number
): Promise<MachineSession[]> {
  const machineSessionId = machineSessions[sessionIndex].id;
  return addSet(machineSessions, sessionIndex, machineSessionId, reps, weight);
}

export async function removeSetFromWorkout(
  machineSessions: MachineSession[],
  sessionIndex: number,
  setIndex: number
): Promise<MachineSession[]> {
  const machineSessionId = machineSessions[sessionIndex].id;
  return removeSet(machineSessions, sessionIndex, setIndex, machineSessionId);
}

export async function removeMachineFromWorkout(
  machineSessionId: string,
  sessionId: string,
  machineSessions: MachineSession[],
  setMachineSessions: MachineSessionSetter
): Promise<void> {
  await deleteMachineSession(
    machineSessionId,
    sessionId,
    machineSessions,
    setMachineSessions
  );
}
