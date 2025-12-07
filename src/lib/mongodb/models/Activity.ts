// Activity model using Mongoose
import { Schema, model, models } from 'mongoose';

const ActivityMetricsSchema = new Schema({
  duration: Number, // minutes
  distance: Number, // km
  calories: Number,
  steps: Number,
  intensity: { type: Number, min: 1, max: 10 },
  heartRate: Number,
});

const ExerciseSchema = new Schema({
  name: { type: String, required: true },
  sets: Number,
  reps: Number,
  weight: Number,
});

const ActivitySchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['workout', 'steps', 'wellness', 'custom'],
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    metrics: {
      type: ActivityMetricsSchema,
      required: true,
    },
    challengeId: {
      type: Schema.Types.ObjectId,
      ref: 'Challenge',
    },
    notes: String,
    // Specific fields for workout type
    workoutType: {
      type: String,
      enum: ['running', 'cycling', 'swimming', 'gym', 'yoga', 'other'],
    },
    exercises: [ExerciseSchema],
    // Specific fields for wellness type
    wellnessType: {
      type: String,
      enum: ['meditation', 'sleep', 'water', 'stretching'],
    },
    quality: {
      type: Number,
      min: 1,
      max: 10,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ActivitySchema.index({ userId: 1, date: -1 });
ActivitySchema.index({ challengeId: 1 });
ActivitySchema.index({ type: 1, date: -1 });

const Activity = models.Activity || model('Activity', ActivitySchema);

export default Activity;

