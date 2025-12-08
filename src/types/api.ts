// API endpoint types

export interface ApiEndpoints {
  auth: {
    login: string;
    register: string;
    logout: string;
    refresh: string;
  };
  users: {
    profile: string;
    update: string;
    stats: string;
  };
  challenges: {
    list: string;
    detail: (id: string) => string;
    join: (id: string) => string;
    myChallages: string;
  };
  activities: {
    create: string;
    list: string;
    detail: (id: string) => string;
    update: (id: string) => string;
    delete: (id: string) => string;
  };
  leaderboard: {
    global: string;
    friends: string;
    challenge: (id: string) => string;
  };
}

