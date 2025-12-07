import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    try {
      const users = [
        {
          id: '1',
          name: 'Alice Johnson',
          email: 'alice@example.com',
          avatar: '/images/avatars/default-1.svg',
        },
        {
          id: '2',
          name: 'Bob Smith',
          email: 'bob@example.com',
          avatar: '/images/avatars/default-2.svg',
        },
      ];

      return res.status(200).json({ users });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch users' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

