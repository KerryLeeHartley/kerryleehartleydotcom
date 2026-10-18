'use client'

import Link from 'next/link'
import CourseCard from '@/components/courses/CourseCard'
import { COURSES } from '@/lib/courses'

// Homepage section: one card per course, link to the full Courses page.
export default function CoursesSection() {
  return (
    <section className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-6xl">Courses</h2>
          <p className="text-lg text-gray-400">Free courses from my own work. Pick one and start.</p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} theme="dark" where="Homepage" />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
          >
            See all courses
          </Link>
        </div>
      </div>
    </section>
  )
}
