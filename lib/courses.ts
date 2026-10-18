// One list of courses. The /courses page and the homepage section both read it.
// To add a course: add one object here. Nothing else needs to change.

export interface Course {
  id: string
  title: string
  subtitle: string
  description?: string
  tags?: string
  image?: string // optional card picture in /public. Without it the card shows a gradient and icon.
  free: boolean
  href: string
  external: boolean
  cta: string
}

// The Decoding Your 20s course lives on its own address.
const DECODING_URL = process.env.NEXT_PUBLIC_COURSES_URL || 'https://courses.kerryleehartley.com'

export const COURSES: Course[] = [
  {
    id: 'buy-a-business',
    title: 'Buy a Business Starter Kit',
    subtitle: 'The plain English system to find, check, and track your first business purchase.',
    description: '15 short audio lessons with a written transcript under every one, plus a free deal tracker kit.',
    image: '/bbsk-images/bbsk-01-cover-sunset-v2.png',
    free: true,
    href: '/buy-a-business',
    external: false,
    cta: 'Start the free course',
  },
  {
    id: 'decoding-your-20s',
    title: 'Decoding Your 20s',
    subtitle: 'Khan Academy for Life Skills',
    tags: 'Career • Money • Purpose • Faith',
    free: true,
    href: DECODING_URL,
    external: true,
    cta: 'Start Learning Free',
  },
]
