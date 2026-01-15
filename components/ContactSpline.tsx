"use client";

import { Suspense } from "react";
// import Spline from "@splinetool/react-spline";

export default function ContactSpline() {
    return (
        <div className="w-full h-full min-h-[400px] relative hidden lg:block">
            <Suspense
                fallback={
                    <div className="flex items-center justify-center w-full h-full bg-black/20 backdrop-blur-sm rounded-xl border border-white/10">
                        <div className="w-8 h-8 border-4 border-secondary rounded-full animate-spin border-t-transparent"></div>
                    </div>
                }
            >
                <div className="w-full h-full min-h-[400px] flex items-center justify-center bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                    <div className="text-center p-6 bg-black/40 rounded-xl">
                        <p className="text-secondary font-bold text-lg mb-2">3D Contact Element</p>
                        <p className="text-muted-foreground text-xs">
                            (Placeholder: Update with valid Spline Viewer URL)
                        </p>
                    </div>
                </div>
            </Suspense>
        </div>
    );
}
