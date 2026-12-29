import type { Metadata } from "next"

import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Exploring } from "@/components/exploring"
import { Hero } from "@/components/hero"
import { Stack } from "@/components/stack"
import { Work } from "@/components/work"
import { Writing } from "@/components/writing"

// Set per page: in the layout, every other page would claim to be the home page.
export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Home() {
  return (
    <>
      <Hero />
      <div className="space-y-20 md:space-y-28 lg:col-start-2 lg:!mt-0 lg:max-w-content lg:mr-12 lg:pb-24 lg:pt-16">
        <Work />
        <Exploring />
        <Writing />
        <About />
        <Stack />
        <Contact />
      </div>
    </>
  )
}
