import type { Metadata } from 'next'
import Navigation from '@/components/shared/Navigation'
import MainFooter from '@/components/shared/MainFooter'
import CourseCard from '@/components/courses/CourseCard'
import { COURSES } from '@/lib/courses'

export const metadata: Metadata = {
  title: 'Courses | Kerry Lee Hartley',
  description: 'Free courses from my own work. Pick one and start learning.',
}

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      <Navigation />

      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pb-16 pt-32">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-luxury-gold">Learn</p>
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">Courses</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
            Free courses built from real work. Pick one and start.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} theme="light" where="Courses page" />
          ))}
        </div>
      </div>

      <MainFooter />
    </div>
  )
}
