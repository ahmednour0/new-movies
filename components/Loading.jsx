"use client";

import Lottie from "lottie-react";
import loadingAnimation from "@/public/animations/loader.json";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <Lottie
        animationData={loadingAnimation}
        loop={true}
        style={{ width: 200, height: 200 }}
      />
    </div>
  );
}
