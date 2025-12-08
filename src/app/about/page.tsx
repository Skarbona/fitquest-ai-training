import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About FitQuest</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Our Mission</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">
            FitQuest2025 is a comprehensive fitness tracking platform designed to help you
            achieve your health and wellness goals. We believe that fitness should be fun,
            engaging, and accessible to everyone.
          </p>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Features</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-2xl">📝</span>
              <div>
                <h4 className="font-semibold">Activity Tracking</h4>
                <p className="text-sm text-gray-600">
                  Log workouts, steps, wellness activities, and more
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h4 className="font-semibold">Challenges</h4>
                <p className="text-sm text-gray-600">
                  Join fitness challenges and compete with others
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <h4 className="font-semibold">Leaderboards</h4>
                <p className="text-sm text-gray-600">
                  See how you rank against your friends and globally
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">📈</span>
              <div>
                <h4 className="font-semibold">Progress Tracking</h4>
                <p className="text-sm text-gray-600">
                  Visualize your fitness journey with detailed analytics
                </p>
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            Have questions or feedback? We'd love to hear from you!
          </p>
          <p className="text-gray-600">
            Email:{' '}
            <a
              href="mailto:support@fitquest2025.com"
              className="text-primary-600 hover:underline"
            >
              support@fitquest2025.com
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

