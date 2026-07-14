import type { User } from '@/types/user'

export const users: User[] = [
  { id: 1, name: 'سارة المنصوري', email: 'sara@news.com',     role: 'editor', avatar: '/images/person_1.jpg', joinedAt: '2025-01-01', articlesCount: 3, active: true  },
  { id: 2, name: 'خالد العمري',   email: 'khaled@news.com',   role: 'author', avatar: '/images/person_1.jpg', joinedAt: '2025-03-15', articlesCount: 2, active: true  },
  { id: 3, name: 'ليلى حسن',      email: 'layla@news.com',    role: 'author', avatar: '/images/person_1.jpg', joinedAt: '2025-04-20', articlesCount: 2, active: true  },
  { id: 4, name: 'محمد الزهراني', email: 'mohammed@news.com', role: 'author', avatar: '/images/person_1.jpg', joinedAt: '2025-05-05', articlesCount: 2, active: true  },
  { id: 5, name: 'أحمد الإدارة',  email: 'admin@news.com',    role: 'admin',  avatar: '/images/person_1.jpg', joinedAt: '2024-01-01', articlesCount: 0, active: true  },
  { id: 6, name: 'نورة السالم',   email: 'noura@news.com',    role: 'author', avatar: '/images/person_1.jpg', joinedAt: '2025-06-10', articlesCount: 0, active: false },
]
