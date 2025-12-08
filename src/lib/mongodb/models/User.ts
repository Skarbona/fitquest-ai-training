// User model using Mongoose
import mongoose, { Schema, model, models } from 'mongoose';

const UserStatsSchema = new Schema({
  totalWorkouts: { type: Number, default: 0 },
  totalDistance: { type: Number, default: 0 },
  totalDuration: { type: Number, default: 0 },
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  challengesCompleted: { type: Number, default: 0 },
});

const UserPreferencesSchema = new Schema({
  theme: { type: String, enum: ['light', 'dark'], default: 'light' },
  notifications: { type: Boolean, default: true },
  language: { type: String, enum: ['en', 'pl'], default: 'en' },
  privacyLevel: { type: String, enum: ['public', 'friends', 'private'], default: 'public' },
});

const AchievementSchema = new Schema({
  achievementId: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  icon: String,
  unlockedAt: { type: Date, default: Date.now },
  points: Number,
});

const UserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    avatar: {
      type: String,
      default: '/images/avatars/default-1.svg',
    },
    bio: String,
    location: String,
    level: {
      type: Number,
      default: 1,
    },
    points: {
      type: Number,
      default: 0,
    },
    stats: {
      type: UserStatsSchema,
      default: () => ({}),
    },
    achievements: {
      type: [AchievementSchema],
      default: [],
    },
    preferences: {
      type: UserPreferencesSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
UserSchema.index({ email: 1 });
UserSchema.index({ points: -1 }); // For leaderboard queries

// Virtual for user profile
UserSchema.virtual('profile').get(function () {
  return {
    id: this._id,
    email: this.email,
    name: this.name,
    avatar: this.avatar,
    bio: this.bio,
    location: this.location,
    level: this.level,
    points: this.points,
    stats: this.stats,
    achievements: this.achievements,
    preferences: this.preferences,
  };
});

const User = models.User || model('User', UserSchema);

export default User;

