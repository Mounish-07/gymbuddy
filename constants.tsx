
import { Profile } from './types';

export const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    name: 'Alex Rivers',
    age: 26,
    gender: 'Male',
    workoutList: ['Powerlifting', 'Deadlifts', 'HIIT'],
    bio: 'Looking for a heavy lifting partner. 500lb club or aspiring to be. No ego, just gains.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600&h=800',
    distance: '2 miles away',
    intensity: 'High',
    gymName: 'Iron Paradise HQ',
    experienceLevel: 'Advanced',
    availability: ['Evenings', 'Weekends']
  },
  {
    id: '2',
    name: 'Sarah Chen',
    age: 24,
    gender: 'Female',
    workoutList: ['Yoga', 'Pilates', 'Core Strength'],
    bio: 'Morning sessions are my jam. I focus on mobility and functional strength. Let\'s flow!',
    imageUrl: 'https://images.unsplash.com/photo-1518310321932-350799a51904?auto=format&fit=crop&q=80&w=600&h=800',
    distance: '0.5 miles away',
    intensity: 'Moderate',
    gymName: 'Zen Garden Fitness',
    experienceLevel: 'Intermediate',
    availability: ['Mornings']
  },
  {
    id: '3',
    name: 'Jordan Smith',
    age: 29,
    gender: 'Non-binary',
    workoutList: ['CrossFit', 'Running', 'Swimming'],
    bio: 'Training for a triathlon. Need someone to keep me accountable for the 5 AM runs.',
    imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=600&h=800',
    distance: '5 miles away',
    intensity: 'Elite',
    gymName: 'Velocity Sports Club',
    experienceLevel: 'Pro',
    availability: ['Mornings', 'Weekends']
  },
  {
    id: '4',
    name: 'Marcus Vane',
    age: 32,
    gender: 'Male',
    workoutList: ['Bodybuilding', 'Leg Day Specialist', 'PPL'],
    bio: 'Bodybuilding enthusiast. Focus on hypertrophy. Leg day is mandatory, not optional.',
    imageUrl: 'https://images.unsplash.com/photo-149175235542e-00bd77c61d2f?auto=format&fit=crop&q=80&w=600&h=800',
    distance: '3 miles away',
    intensity: 'High',
    gymName: 'Gold Standard Gym',
    experienceLevel: 'Advanced',
    availability: ['Afternoons', 'Evenings']
  },
  {
    id: '5',
    name: 'Elena Rodriguez',
    age: 27,
    gender: 'Female',
    workoutList: ['Zumba', 'Cardio Kickboxing', 'Dance'],
    bio: 'Fitness should be fun! Looking for someone to join group classes and stay active.',
    imageUrl: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80&w=600&h=800',
    distance: '1.2 miles away',
    intensity: 'Moderate',
    gymName: 'City Rhythm Studio',
    experienceLevel: 'Intermediate',
    availability: ['Evenings']
  }
];
