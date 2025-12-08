import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';

export default function HelpPage() {
  const faqs = [
    {
      question: 'How do I log an activity?',
      answer: 'Navigate to the Activities page and click "Log Activity". Fill in the details and save.',
    },
    {
      question: 'How do challenges work?',
      answer: 'Browse available challenges, join ones that interest you, and track your progress towards completion.',
    },
    {
      question: 'How are points calculated?',
      answer: 'Points are awarded based on activity duration, distance, and type. Longer and more intense activities earn more points.',
    },
    {
      question: 'What is a streak?',
      answer: 'A streak is the number of consecutive days you\'ve completed at least one activity.',
    },
    {
      question: 'Can I connect with friends?',
      answer: 'Yes! Visit the Friends page to search for and connect with other users.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Help & Support</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Still Need Help?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            If you couldn't find the answer you were looking for, please contact our support team.
          </p>
          <a
            href="mailto:support@fitquest2025.com"
            className="inline-block px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Contact Support
          </a>
        </CardContent>
      </Card>
    </div>
  );
}

