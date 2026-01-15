"use client"

import dynamic from "next/dynamic"

export const ContactBackgroundWrapper = dynamic(() => import("@/components/3d/contact-background"), { ssr: false })
