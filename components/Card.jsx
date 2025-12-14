"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import TrailerModal from "./TrailerModal";
import { usePathname } from "next/navigation";

// helper fetch function
const fetcher = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch trailer");
    return res.json();
  });

export default function Card({ media }) {
  console.log(media)
  const pathname = usePathname(); // /tv-series
const lastPart = pathname.split("/").filter(Boolean).pop();


const {
  id,
  poster_path: posterPath,
  title,
  name,
  vote_average: voteAverage,
} = media || {};

const mediaType =
  lastPart
    ? lastPart === "tv-series"
      ? "tv"
      : "movie"
    : !media?.media_type
    ? media?.title
      ? "movie"
      : media?.name
      ? "tv"
      : "movie"
    : media.media_type === "movie"
    ? "movie"
    : "tv";

  const displayTitle = title || name || "Untitled";
  const shortTitle = displayTitle.split(" ").slice(0, 2).join(" "); // 👈 كلمتين بس

  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: trailerData } = useSWR(
    id
      ? `https://api.themoviedb.org/3/${mediaType}/${id}/videos?api_key=0e7a62d2b3be92bea7a8725400aed843&language=en-US`
      : null,
    fetcher
  );

  const trailer = trailerData?.results?.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  const trailerUrl = trailer
    ? `https://www.youtube.com/embed/${trailer.key}?autoplay=1`
    : null;

  const openModal = () => {
    if (trailerUrl) setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="flex-none w-44 sm:w-52 min-w-[180px] max-w-[240px] 
      bg-[#1a1a1d]/60 backdrop-blur-md rounded-2xl overflow-hidden snap-start 
      border border-gray-800 hover:scale-105 transition-transform duration-300">
      
      <div className="relative group cursor-pointer">
        {/* Vote badge */}
        <span className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-lg shadow-md z-10">
          ⭐ {voteAverage?.toFixed(1) || "N/A"}
        </span>

        <Link href={`/details?id=${id}&media_type=${mediaType}`}>
          <Image
            src={
              posterPath
                ? `https://image.tmdb.org/t/p/w500${posterPath}`
                : "/default_poster.jpg"
            }
            alt={displayTitle}
            width={500}
            height={750}
            className="rounded-t-2xl object-cover aspect-[2/3] group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <Link href={`/details?id=${id}&media_type=${mediaType}`}>
          <h3 className="text-base sm:text-lg font-semibold text-white line-clamp-1 cursor-pointer hover:text-yellow-400 transition-colors">
            {shortTitle}
          </h3>
        </Link>

        <button
          onClick={openModal}
          disabled={!trailerUrl}
          className={`flex items-center justify-center gap-2 w-full py-2 rounded-xl font-bold text-sm sm:text-base
            transition-all duration-300 ${
              trailerUrl
                ? "bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white shadow-md"
                : "bg-gray-700 text-gray-400 opacity-60 cursor-not-allowed"
            }`}
        >
          <Image
            src="/youtube.jpg"
            alt="YouTube"
            width={22}
            height={22}
            className="w-6 h-5"
          />
          Watch Trailer
        </button>
      </div>

      <TrailerModal
        isOpen={isModalOpen}
        onClose={closeModal}
        trailerUrl={trailerUrl}
        title={displayTitle}
      />
    </div>
  );
}
