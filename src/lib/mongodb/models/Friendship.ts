// Friendship model for social features
import { Schema, model, models } from 'mongoose';

const FriendshipSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    friendId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'blocked'],
      default: 'pending',
    },
    requestedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for query optimization
FriendshipSchema.index({ userId: 1, friendId: 1 }, { unique: true });

// Index for finding user's friends
FriendshipSchema.index({ userId: 1, status: 1 });

const Friendship = models.Friendship || model('Friendship', FriendshipSchema);

export default Friendship;

