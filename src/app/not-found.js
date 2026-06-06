import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl rounded-3xl border border-white/10 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
        <div className="space-y-8 text-center">
          <div className="text-primary inline-flex rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300 shadow-sm shadow-emerald-500/20">
            Page not found
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">404 error</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Oops! We can’t find that page.
            </h1>
            <p className="mt-6 text-base leading-8 text-slate-300 sm:text-lg">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Go back home
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-white/10"
            >
              Browse the homepage
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
