import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Challenge, UserChallenge } from '@/lib/mongodb/models';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { userId, challengeId } = body;

    if (!userId || !challengeId) {
      return NextResponse.json(
        { error: 'User ID and Challenge ID are required' },
        { status: 400 }
      );
    }

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return NextResponse.json(
        { error: 'Challenge not found' },
        { status: 404 }
      );
    }

    const existingUserChallenge = await UserChallenge.findOne({
      user: userId,
      challenge: challengeId,
    });

    if (existingUserChallenge) {
      return NextResponse.json(
        { error: 'Already joined this challenge' },
        { status: 400 }
      );
    }

    const userChallenge = await UserChallenge.create({
      user: userId,
      challenge: challengeId,
      progress: 0,
      status: 'active',
      startedAt: new Date(),
    });

    await Challenge.findByIdAndUpdate(challengeId, {
      $inc: { participantsCount: 1 },
    });

    return NextResponse.json(userChallenge, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to join challenge' },
      { status: 500 }
    );
  }
}

