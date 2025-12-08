import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb/connection';
import Challenge from '@/lib/mongodb/models/Challenge';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');

    await connectDB();

    const filter: any = {};
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const now = new Date();
    filter.endDate = { $gte: now };

    const challenges = await Challenge.find(filter)
      .sort({ startDate: -1 })
      .limit(50);

    return NextResponse.json(challenges);
  } catch (error) {
    console.error('Fetch challenges error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch challenges' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    await connectDB();

    const challenge = await Challenge.create(body);

    return NextResponse.json(challenge, { status: 201 });
  } catch (error) {
    console.error('Create challenge error:', error);
    return NextResponse.json(
      { error: 'Failed to create challenge' },
      { status: 500 }
    );
  }
}

