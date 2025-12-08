const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define MONGODB_URI in .env.local');
  process.exit(1);
}

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  avatar: String,
  level: { type: Number, default: 1 },
  points: { type: Number, default: 0 },
  stats: {
    totalWorkouts: { type: Number, default: 0 },
    totalDistance: { type: Number, default: 0 },
    totalDuration: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    challengesCompleted: { type: Number, default: 0 },
  },
  preferences: {
    theme: { type: String, default: 'light' },
    notifications: { type: Boolean, default: true },
    language: { type: String, default: 'en' },
    privacyLevel: { type: String, default: 'public' },
  },
  achievements: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const challengeSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String,
  category: String,
  difficulty: String,
  goal: {
    metric: String,
    target: Number,
    unit: String,
  },
  points: Number,
  startDate: Date,
  endDate: Date,
  imageUrl: String,
  participantsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const User = mongoose.model('User', userSchema);
    const Challenge = mongoose.model('Challenge', challengeSchema);

    await User.deleteMany({});
    await Challenge.deleteMany({});
    console.log('🗑️  Cleared existing data');

    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = await User.insertMany([
      {
        email: 'demo@fitquest.com',
        password: hashedPassword,
        name: 'Demo User',
        avatar: '/images/avatars/default-1.svg',
        level: 3,
        points: 1250,
        stats: {
          totalWorkouts: 25,
          totalDistance: 45.5,
          totalDuration: 720,
          currentStreak: 5,
          longestStreak: 12,
          challengesCompleted: 8,
        },
      },
      {
        email: 'john@example.com',
        password: hashedPassword,
        name: 'John Doe',
        avatar: '/images/avatars/default-2.svg',
        level: 2,
        points: 650,
        stats: {
          totalWorkouts: 15,
          totalDistance: 28.3,
          totalDuration: 480,
          currentStreak: 3,
          longestStreak: 8,
          challengesCompleted: 5,
        },
      },
    ]);
    console.log(`✅ Created ${users.length} users`);

    const now = new Date();
    const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const monthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const challenges = await Challenge.insertMany([
      {
        title: '10K Steps Daily Challenge',
        description: 'Walk 10,000 steps every day for a week',
        type: 'weekly',
        category: 'cardio',
        difficulty: 'easy',
        goal: { metric: 'steps', target: 70000, unit: 'steps' },
        points: 50,
        startDate: now,
        endDate: weekFromNow,
        imageUrl: '/images/challenges/walking.svg',
        participantsCount: 23,
      },
      {
        title: '30-Day Yoga Journey',
        description: 'Practice yoga for 20 minutes daily',
        type: 'monthly',
        category: 'flexibility',
        difficulty: 'medium',
        goal: { metric: 'minutes', target: 600, unit: 'minutes' },
        points: 200,
        startDate: now,
        endDate: monthFromNow,
        imageUrl: '/images/challenges/yoga.svg',
        participantsCount: 45,
      },
      {
        title: 'Marathon Prep Week',
        description: 'Run 50km total distance this week',
        type: 'weekly',
        category: 'cardio',
        difficulty: 'hard',
        goal: { metric: 'distance', target: 50, unit: 'km' },
        points: 100,
        startDate: now,
        endDate: weekFromNow,
        imageUrl: '/images/challenges/running.svg',
        participantsCount: 12,
      },
      {
        title: 'Strength Builder',
        description: 'Complete 5 strength workouts this week',
        type: 'weekly',
        category: 'strength',
        difficulty: 'medium',
        goal: { metric: 'reps', target: 5, unit: 'workouts' },
        points: 75,
        startDate: now,
        endDate: weekFromNow,
        imageUrl: '/images/challenges/strength.svg',
        participantsCount: 34,
      },
      {
        title: 'Mindfulness Week',
        description: 'Meditate for 10 minutes daily',
        type: 'weekly',
        category: 'wellness',
        difficulty: 'easy',
        goal: { metric: 'minutes', target: 70, unit: 'minutes' },
        points: 40,
        startDate: now,
        endDate: weekFromNow,
        imageUrl: '/images/challenges/meditation.svg',
        participantsCount: 67,
      },
    ]);
    console.log(`✅ Created ${challenges.length} challenges`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nDemo credentials:');
    console.log('Email: demo@fitquest.com');
    console.log('Password: password123\n');
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('👋 Disconnected from MongoDB');
  }
}

seed();

