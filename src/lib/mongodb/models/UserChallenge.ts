// UserChallenge model - tracks user participation in challenges
import { Schema, model, models } from 'mongoose';

const UserChallengeSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    challengeId: {
      type: Schema.Types.ObjectId,
      ref: 'Challenge',
      required: true,
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Compound index for query optimization
UserChallengeSchema.index({ userId: 1, challengeId: 1 }, { unique: true });

// Index for user's active challenges
UserChallengeSchema.index({ userId: 1, completed: 1 });

const UserChallenge = models.UserChallenge || model('UserChallenge', UserChallengeSchema);

export default UserChallenge;

