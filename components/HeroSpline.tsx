"use client";

import { Suspense } from "react";
// import Spline from "@splinetool/react-spline";

export default function HeroSpline() {
    return (
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto bg-black/20">
            <Suspense
                fallback={
                    <div className="flex items-center justify-center w-full h-full bg-black">
                        <div className="w-8 h-8 border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
                    </div>
                }
            >
                {/* Placeholder for 3D Element to prevent 403 Crashes. 
            The provided Spline URLs were not valid public viewer URLs.
        */}
                <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-8 border border-primary/20 bg-black/40 backdrop-blur rounded-2xl animate-pulse">
                        <p className="text-primary font-bold text-xl mb-2">3D Interactive Background</p>
                        <p className="text-muted-foreground text-sm max-w-md">
                            (Spline Component Disabled: Invalid Public URL)
                        </p>
                    </div>
                </div>
            </Suspense>
        </div>
    );
}
