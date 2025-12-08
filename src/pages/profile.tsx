import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';

export default function ProfilePage({ user }: any) {
  return (
    <>
      <Head>
        <title>Profile - FitQuest</title>
      </Head>

      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Profile</h1>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={user?.avatar || '/images/avatars/default-1.svg'}
              alt="Profile"
              className="w-20 h-20 rounded-full"
            />
            <div>
              <h2 className="text-xl font-semibold">{user?.name || 'Guest'}</h2>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Level</label>
              <p className="text-2xl font-bold text-primary-600">{user?.level || 1}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Points</label>
              <p className="text-2xl font-bold text-primary-600">{user?.points || 0}</p>
            </div>
          </div>

          <div className="mt-6">
            <Link href="/dashboard" className="text-primary-600 hover:text-primary-700">
              ← Back to Dashboard
            </Link>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-4">
          Manage your profile settings
        </p>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  return {
    props: {
      user: null,
    },
  };
};

