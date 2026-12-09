export interface Mission {
  id: number;
  unit: string;
  shortTitle: string;
  missionName: string;
  xp: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface UserAccount {
  password: string;
  completed: number[];
}