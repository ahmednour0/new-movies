"use client";

import Card from "./Card";
import Lottie from "lottie-react";
import animationData from "@/public/animations/No-Data.json";

export default function MediaDisplay({ items }) {
console.log(items)
console.log(items)

  return (
    <div className="bg-black text-white min-h-screen w-full flex justify-center">
      <section className="py-10 px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-12 max-w-[1400px] w-full">
        
        {items.length > 0 ? (
          // ✅ حالة وجود بيانات
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6 gap-6 md:gap-8">
            {items.slice(0, 18).map((item) => (
              <div key={item.id}>
                <Card media={item} />
              </div>
            ))}
          </div>
        ) : (
          // ✅ حالة عدم وجود بيانات
          <div className="flex flex-col items-center justify-center text-gray-400 py-20">
            <Lottie
              animationData={animationData}
              loop={true}
              style={{ width: 250, height: 250 }}
            />
          </div>
        )}
      </section>
    </div>
  );
}
