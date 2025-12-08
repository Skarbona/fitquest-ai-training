import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/mongodb/models';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'weekly';
    const scope = searchParams.get('scope') || 'global';

    const users = await User.find()
      .select('name email avatar points stats')
      .sort({ points: -1 })
      .limit(100);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      user: {
        name: user.name,
        avatar: user.avatar,
      },
      points: user.points || 0,
      stats: {
        totalWorkouts: user.stats?.totalWorkouts || 0,
        currentStreak: user.stats?.currentStreak || 0,
      },
    }));

    return NextResponse.json(leaderboard);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}

