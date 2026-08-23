import { DocumentReference, Timestamp } from 'firebase/firestore';

export interface Machines {
  id: string;
  title: string;
  category?: string;
  qrcode: string;
  imagePath?: string;
  image?: {
    downloadURL: string;
    // maybe: ref, type, name, etc.
  }[];
  exercises: Exercise[]; // Array of exercises
}

export interface Exercise {
  id?: string;
  name: string;
  muscles: string[]; // Array of muscles targeted
  tracking_mode?: 'weight' | 'bodyweight' | 'assistance';
  video?: {
    provider?: 'youtube';
    videoId?: string;
    sourceUrl?: string;
    channelName?: string;
    status?: 'active' | 'missing' | 'broken' | 'replacement_needed';
  };
}

export interface SetDetail {
  set_number: number;
  reps: number;
  weight: number;
}

export interface MachineSession {
  id: string; // ID of the machine session document
  training_session_id: string; // ID of the parent training session
  machine_ref: DocumentReference; // Reference to the machine
  exercise_name?: string; // Name of the selected exercise
  date_used: Timestamp; // Timestamp of when the machine was used
  sets: SetDetail[]; // Array of sets for this machine session
  user_id: string; // ID of the user who owns this session
}

export interface TrainingSessions {
  id: string;
  start_date: Timestamp;
  end_date: Timestamp;
  machine_sessions: string[]; // Array of references to machines
  user_id: string; // ID of the user who owns this session
}

export interface Routine {
  id?: string;
  user_id: string;
  name: string;
  created_at?: Timestamp;
  machineSessions: {
    machine_ref: string;
    exercise_name?: string;
    sets: SetDetail[];
  }[];
}

export interface CalendarLog {
  id?: string;
  user_id: string;
  date: string; // "YYYY-MM-DD"
  mood?: 'good' | 'neutral' | 'bad';
  note?: string;
  on_period?: boolean;
  planned_workout?: boolean;
  workout_title?: string;
  workout_time?: string;
}
