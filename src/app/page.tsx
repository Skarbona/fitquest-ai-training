import { Metadata } from 'next';
import Link from 'next/link';
import { HomeHeader } from '@/components/layout/HomeHeader';

export const metadata: Metadata = {
  title: 'FitQuest - Your Fitness Journey Starts Here',
  description: 'Track your workouts, complete challenges, and compete with friends',
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HomeHeader />

      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Transform Your Fitness Journey
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of users tracking workouts, completing challenges, and achieving their goals
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/register"
                className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100"
              >
                Get Started Free
              </Link>
              <Link
                href="/challenges"
                className="px-8 py-3 bg-primary-700 text-white rounded-lg font-semibold hover:bg-primary-600"
              >
                View Challenges
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">Join Challenges</h3>
              <p className="text-gray-600">
                Choose from daily, weekly, or monthly fitness challenges
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Log your workouts and watch your stats improve
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold mb-2">Earn Rewards</h3>
              <p className="text-gray-600">
                Collect points, unlock badges, and climb the leaderboard
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

