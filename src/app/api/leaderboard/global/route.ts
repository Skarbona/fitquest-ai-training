import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/connection';
import User from '@/lib/mongodb/models/User';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const timeFrame = searchParams.get('timeFrame') || 'weekly';

    await connectDB();

    const users = await User.find()
      .select('name avatar level points stats')
      .sort({ points: -1 })
      .limit(100);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      userId: user._id.toString(),
      userName: user.name,
      userAvatar: user.avatar,
      points: user.points,
      level: user.level,
      stats: {
        workouts: user.stats?.totalWorkouts || 0,
        distance: user.stats?.totalDistance || 0,
        duration: user.stats?.totalDuration || 0,
      },
    }));

    return NextResponse.json({
      type: 'global',
      timeFrame,
      entries: leaderboard,
      lastUpdated: new Date(),
    });
  } catch (error) {
    console.error('Fetch leaderboard error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}

