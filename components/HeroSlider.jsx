"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Link from "next/link";
import useSWR from "swr";
import TrailerModal from "./TrailerModal";

const fetcher = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch trailer");
    return res.json();
  });

export default function HeroSlider({ movies }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: trailerData } = useSWR(
    selectedMedia
      ? `https://api.themoviedb.org/3/${selectedMedia.media_type}/${selectedMedia.id}/videos?api_key=0e7a62d2b3be92bea7a8725400aed843&language=en-US`
      : null,
    fetcher
  );

  if (!mounted) return null;

  const getMediaTitle = (media) =>
    media.media_type === "movie"
      ? media.title || "Untitled"
      : media.name || "Untitled";

  const getGenres = (media) =>
    media.genres && media.genres.length > 0
      ? media.genres.map((g) => g.name).join(", ")
      : "No Genre";

  const formatDuration = (media) => {
    if (media.media_type === "movie" && media.runtime) {
      const h = Math.floor(media.runtime / 60);
      const m = media.runtime % 60;
      return `${h}h ${m}m`;
    }
    return "";
  };

  const handleButtonClick = (index) => {
    if (swiperInstance) {
      swiperInstance.slideToLoop(index);
      setCurrentSlide(index);
    }
  };

  const trailer = trailerData?.results?.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  const trailerUrl = trailer
    ? `https://www.youtube.com/embed/${trailer.key}?autoplay=1`
    : null;

  const openModal = (media) => {
    setSelectedMedia(media);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMedia(null);
  };

  return (
    <section className="relative h-screen w-full">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop={movies.length > 1}
        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
        onSwiper={(swiper) => setSwiperInstance(swiper)}
        className="w-full h-full"
      >
        {movies.map((media) => (
          <SwiperSlide key={media.id}>
            <div className="relative w-full h-[400px] sm:h-[500px] md:h-[90vh]">
              {/* الخلفية */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://image.tmdb.org/t/p/w1280${
                    media.backdrop_path || "/placeholder.jpg"
                  })`,
                }}
              ></div>

              {/* تدرج علشان النصوص تبان */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

              {/* النصوص + الأزرار */}
              <div className="absolute inset-0 flex items-center md:items-end p-6 md:p-16">
                <div className="max-w-lg md:max-w-2xl text-white space-y-4">
                  <Link
                    href={`/details?id=${media.id}&media_type=${media.media_type}`}
                  >
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg hover:text-yellow-400 transition">
                      {getMediaTitle(media)}
                    </h1>
                  </Link>

                  <p className="text-base md:text-lg text-yellow-300 font-medium">
                    {getGenres(media)}
                  </p>

                  <p className="hidden md:block text-sm md:text-lg leading-6 line-clamp-4 opacity-90">
                    {media.overview || "No Description Available"}
                  </p>

                  <p className="text-sm md:text-lg mt-3">
                    ⭐ {media.vote_average?.toFixed(1) || "N/A"}{" "}
                    {media.runtime && (
                      <>
                        <span className="mx-2">•</span> ⏱️ {formatDuration(media)}
                      </>
                    )}
                  </p>

                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={() => openModal(media)}
                      disabled={!media.id}
                      className={`px-6 py-3 rounded-lg font-semibold text-sm md:text-base transition 
                      ${
                        !media.id
                          ? "bg-gray-700 opacity-50 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-700 text-white shadow-lg"
                      }`}
                    >
                      ▶ Watch Trailer
                    </button>

                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* نقاط التحكم على اليمين */}
      {movies.length > 1 && (
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10">
          {movies.map((_, index) => (
            <button
              key={index}
              className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 transition 
                ${
                  currentSlide === index
                    ? "bg-yellow-400 border-yellow-400"
                    : "border-white"
                }`}
              onClick={() => handleButtonClick(index)}
            ></button>
          ))}
        </div>
      )}

      {/* مودال التريلر */}
      <TrailerModal
        isOpen={isModalOpen}
        onClose={closeModal}
        trailerUrl={trailerUrl}
        title={selectedMedia ? getMediaTitle(selectedMedia) : "Trailer"}
      />
    </section>
  );
}
