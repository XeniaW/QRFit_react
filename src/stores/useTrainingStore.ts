import create from 'zustand';
import { doc } from 'firebase/firestore';
import { MachineSession } from '../datamodels';
import { firestore } from '../firebase';

type MachineSessionUpdater =
  | MachineSession[]
  | ((prev: MachineSession[]) => MachineSession[]);

export interface TrainingState {
  sessionId: string | null;
  startedAt: number | null;
  machineSessions: MachineSession[];
  hasHydrated: boolean;

  hydrateFromStorage: () => void;
  startLocalSession: (id: string, startedAt: number) => void;
  finishLocalSession: () => void;
  clearLocalSession: () => void;
  setMachineSessions: (updater: MachineSessionUpdater) => void;
}

const serializeMachineSessions = (sessions: MachineSession[]) =>
  sessions.map(session => ({
    ...session,
    machine_ref: { id: session.machine_ref.id },
  }));

const deserializeMachineSessions = (raw: string | null): MachineSession[] => {
  if (!raw) return [];

  try {
    const parsed: any[] = JSON.parse(raw);
    return parsed.map(session => ({
      ...session,
      machine_ref: doc(firestore, 'machines', session.machine_ref.id),
    }));
  } catch (error) {
    console.error('Failed to parse stored machineSessions:', error);
    return [];
  }
};

const readStartedAt = (): number | null => {
  const raw = localStorage.getItem('activeWorkout');
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    return typeof parsed.start === 'number' ? parsed.start : null;
  } catch {
    return null;
  }
};

export const useTrainingStore = create<TrainingState>((set, get) => ({
  sessionId: null,
  startedAt: null,
  machineSessions: [],
  hasHydrated: false,

  hydrateFromStorage: () => {
    if (get().hasHydrated) return;

    const sessionId = localStorage.getItem('sessionId');
    const startedAt = readStartedAt();
    const machineSessions = deserializeMachineSessions(
      localStorage.getItem('machineSessions')
    );

    set({ sessionId, startedAt, machineSessions, hasHydrated: true });
  },

  startLocalSession: (id, startedAt) => {
    localStorage.setItem('sessionId', id);
    localStorage.setItem('activeWorkout', JSON.stringify({ start: startedAt }));
    set({ sessionId: id, startedAt, machineSessions: [], hasHydrated: true });
  },

  finishLocalSession: () => {
    localStorage.removeItem('sessionId');
    localStorage.removeItem('activeWorkout');
    localStorage.removeItem('machineSessions');
    set({ sessionId: null, startedAt: null, machineSessions: [] });
  },

  clearLocalSession: () => {
    localStorage.removeItem('sessionId');
    localStorage.removeItem('activeWorkout');
    localStorage.removeItem('machineSessions');
    set({ sessionId: null, startedAt: null, machineSessions: [] });
  },

  setMachineSessions: updater => {
    set(state => {
      const machineSessions =
        typeof updater === 'function' ? updater(state.machineSessions) : updater;

      if (state.hasHydrated) {
        localStorage.setItem(
          'machineSessions',
          JSON.stringify(serializeMachineSessions(machineSessions))
        );
      }

      return { machineSessions };
    });
  },
}));
