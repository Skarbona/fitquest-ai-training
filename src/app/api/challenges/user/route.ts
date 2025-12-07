import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { UserChallenge } from '@/lib/mongodb/models';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const userChallenges = await UserChallenge.find({ user: userId })
      .populate('challenge')
      .sort({ startedAt: -1 });

    return NextResponse.json(userChallenges);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch user challenges' },
      { status: 500 }
    );
  }
}

