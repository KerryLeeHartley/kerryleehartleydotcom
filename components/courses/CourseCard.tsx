'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, GraduationCap } from 'lucide-react'
import type { Course } from '@/lib/courses'

// Track course card clicks (same pattern as the nav and footer)
const trackCourseClick = (courseId: string, where: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('event', 'nav_click', {
      event_category: 'Courses',
      event_label: `${where}: ${courseId}`,
    })
  }
}

// theme "light" is for the cream /courses page, "dark" is for the black homepage.
export default function CourseCard({ course, theme, where }: { course: Course; theme: 'light' | 'dark'; where: string }) {
  const dark = theme === 'dark'
  const shell = dark
    ? 'bg-zinc-900 border border-white/10 hover:border-white/30'
    : 'bg-white border border-luxury-border shadow-lg shadow-black/5 hover:shadow-xl'
  const title = dark ? 'text-white' : 'text-luxury-black'
  const body = dark ? 'text-gray-400' : 'text-luxury-gray'

  const inner = (
    <>
      <div className="relative aspect-video w-full overflow-hidden">
        {course.image ? (
          <Image
            src={course.image}
            alt={`${course.title} cover`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#8FA989] to-[#D4AF37]">
            <GraduationCap className="h-16 w-16 text-white" aria-hidden />
          </div>
        )}
        {course.free && (
          <span className="absolute left-4 top-4 rounded-full bg-luxury-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
            Free
          </span>
        )}
      </div>
      <div className="p-6 md:p-8">
        <h3 className={`text-2xl font-bold leading-snug ${title}`}>{course.title}</h3>
        <p className={`mt-2 text-base leading-relaxed ${body}`}>{course.subtitle}</p>
        {course.description && <p className={`mt-3 text-base leading-relaxed ${body}`}>{course.description}</p>}
        {course.tags && <p className="mt-3 text-sm font-medium text-[#8FA989]">{course.tags}</p>}
        <span
          className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
            dark ? 'bg-white text-black group-hover:bg-gray-200' : 'bg-black text-white group-hover:bg-gray-800'
          }`}
        >
          {course.cta}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </>
  )

  const className = `group flex h-full flex-col overflow-hidden rounded-3xl transition-all ${shell}`

  return course.external ? (
    <a
      href={course.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCourseClick(course.id, where)}
      className={className}
    >
      {inner}
    </a>
  ) : (
    <Link href={course.href} onClick={() => trackCourseClick(course.id, where)} className={className}>
      {inner}
    </Link>
  )
}
