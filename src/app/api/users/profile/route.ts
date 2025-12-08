import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/connection';
import User from '@/lib/mongodb/models/User';
import { authMiddleware } from '@/lib/auth/middleware';

export async function GET(request: NextRequest) {
  try {
    const authResult = authMiddleware(request);
    if (authResult instanceof NextResponse) {
      return authResult;
    }

    await connectDB();

    const user = await User.findById(authResult.userId).select('-password');

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      bio: user.bio,
      location: user.location,
      level: user.level,
      points: user.points,
      stats: user.stats,
      achievements: user.achievements,
      preferences: user.preferences,
    });
  } catch (error) {
    console.error('Fetch profile error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authResult = authMiddleware(request);
    if (authResult instanceof NextResponse) {
      return authResult;
    }

    const body = await request.json();
    
    await connectDB();

    const user = await User.findByIdAndUpdate(
      authResult.userId,
      { $set: body },
      { new: true }
    ).select('-password');

    return NextResponse.json(user);
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}

