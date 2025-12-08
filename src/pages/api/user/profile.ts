import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const profile = {
        id,
        name: 'User Profile',
        bio: 'Fitness lover',
        location: 'San Francisco',
        joinedDate: '2023-01-01',
        stats: {
          followers: 234,
          following: 156,
          totalWorkouts: 87,
        },
      };

      return res.status(200).json({ profile });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch profile' });
    }
  }

  if (req.method === 'PUT') {
    try {
      const body = req.body;
      
      const updatedProfile = {
        id,
        ...body,
        updatedAt: new Date().toISOString(),
      };

      return res.status(200).json({ profile: updatedProfile });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to update profile' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

