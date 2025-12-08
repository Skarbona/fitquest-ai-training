import type { Activity, Challenge, UserChallenge } from '@/types';

class AnalyticsService {
  private isEnabled: boolean = typeof window !== 'undefined';

  trackEvent(eventName: string, properties?: Record<string, any>) {
    if (!this.isEnabled) return;

    console.log('Analytics Event:', eventName, properties);
  }

  trackPageView(pageName: string) {
    this.trackEvent('page_view', { page: pageName });
  }

  trackLogin(userId: string) {
    this.trackEvent('user_login', { userId });
  }

  trackRegister(userId: string) {
    this.trackEvent('user_register', { userId });
  }

  trackActivityLogged(activity: Activity) {
    this.trackEvent('activity_logged', {
      type: activity.type,
      duration: activity.metrics.duration,
      distance: activity.metrics.distance,
    });
  }

  trackChallengeJoined(challenge: Challenge) {
    this.trackEvent('challenge_joined', {
      challengeId: challenge.id,
      type: challenge.type,
      difficulty: challenge.difficulty,
    });
  }

  trackChallengeCompleted(userChallenge: UserChallenge) {
    this.trackEvent('challenge_completed', {
      challengeId: userChallenge.challengeId,
      progress: userChallenge.progress,
    });
  }

  trackError(error: Error, context?: Record<string, any>) {
    this.trackEvent('error', {
      message: error.message,
      stack: error.stack,
      ...context,
    });
  }
}

export const analyticsService = new AnalyticsService();

