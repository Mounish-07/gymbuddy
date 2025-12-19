
export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';
export type Availability = 'Mornings' | 'Afternoons' | 'Evenings' | 'Weekends';

export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Other';
  workoutList: string[];
  bio: string;
  imageUrl: string;
  distance: string;
  intensity: 'Low' | 'Moderate' | 'High' | 'Elite';
  gymName: string;
  experienceLevel: ExperienceLevel;
  availability: Availability[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  partner: Profile;
  messages: Message[];
}

export interface WorkoutRequest {
  id: string;
  sender: Profile;
  status: 'pending' | 'accepted' | 'rejected';
  timestamp: Date;
}

export enum AppTab {
  DISCOVERY = 'discovery',
  REQUESTS = 'requests',
  CHAT = 'chat',
  PROFILE = 'profile'
}

export interface AIAnalysis {
  score: number;
  explanation: string;
  icebreaker: string;
  suggestedPlan: string;
}
