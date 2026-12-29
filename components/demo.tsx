"use client"

import { Play, Square } from "lucide-react"
import { useState } from "react"

import type { Demo as DemoContent } from "@/lib/content"

/** Shows the still frame, and loads the recording only when someone plays it. */
export function Demo({ demo }: { demo: DemoContent }) {
  const [playing, setPlaying] = useState(false)
  const Icon = playing ? Square : Play

  return (
    <div className="mt-8">
      <img
        src={playing ? demo.src : demo.still}
        alt={demo.alt}
        width={demo.width}
        height={demo.height}
        loading="lazy"
        className="h-auto w-full rounded-lg border border-line"
      />
      <button
        type="button"
        onClick={() => setPlaying(!playing)}
        className="mt-3 inline-flex min-h-[2.75rem] items-center gap-2 rounded border border-line px-4 text-meta font-medium transition-colors duration-150 hover:border-accent hover:text-accent"
      >
        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
        {playing ? "Stop the recording" : "Play the recording"}
      </button>
    </div>
  )
}
