import React from 'react'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="flex w-full max-w-2xl flex-col items-center justify-center gap-10 rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-8 border-slate-800 border-t-emerald-400 animate-spin"></div>
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Loading</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Preparing your experience...
          </h1>
          <p className="mx-auto max-w-xl text-base leading-8 text-slate-400">
            Please wait while we load the latest page content. This should only take a moment.
          </p>
        </div>
      </div>
    </div>
  )
}
