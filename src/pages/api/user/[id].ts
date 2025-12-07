import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id;

    const user = {
      id: userId,
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/images/avatars/default-1.svg',
      bio: 'Fitness enthusiast',
      stats: {
        totalWorkouts: 42,
        totalDistance: 125.5,
        totalDuration: 1800,
      },
    };

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const userId = params.id;

    const updatedUser = {
      id: userId,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ user: updatedUser });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

