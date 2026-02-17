export interface Gamemode {
  id: number;
  name: string;
  photo: string;
  difficulty: number;
}

export interface User {
  id: number;
  username: string;
  email: string;
  profileA?: string;
}

export interface QuestionOption {
  id: number;
  title: string;
  imageUrl?: string;
  questionId: number;
}

export interface Question {
  id: number;
  gamemodeId: number;
  audioUrl: string;
  correctAnsw: number;
  options: QuestionOption[];
}
