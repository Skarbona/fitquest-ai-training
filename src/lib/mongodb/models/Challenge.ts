// Challenge model using Mongoose
import { Schema, model, models } from 'mongoose';

const ChallengeGoalSchema = new Schema({
  metric: {
    type: String,
    enum: ['steps', 'minutes', 'reps', 'distance', 'calories'],
    required: true,
  },
  target: {
    type: Number,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
});

const ChallengeSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'special'],
      required: true,
    },
    category: {
      type: String,
      enum: ['cardio', 'strength', 'flexibility', 'wellness'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    goal: {
      type: ChallengeGoalSchema,
      required: true,
    },
    points: {
      type: Number,
      required: true,
      min: 10,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    imageUrl: {
      type: String,
      default: '/images/challenges/default.jpg',
    },
    participantsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ChallengeSchema.index({ type: 1, category: 1 });
ChallengeSchema.index({ startDate: 1, endDate: 1 });

// Virtual for status
ChallengeSchema.virtual('status').get(function () {
  const now = new Date();
  if (now < this.startDate) return 'upcoming';
  if (now > this.endDate) return 'expired';
  return 'active';
});

const Challenge = models.Challenge || model('Challenge', ChallengeSchema);

export default Challenge;

