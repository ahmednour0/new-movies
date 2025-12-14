import HeroSlider from "./HeroSlider";

async function fetchTrendingMovies() {
  const apiKey = "0e7a62d2b3be92bea7a8725400aed843";

  const res = await fetch(
    `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`,
    { next: { revalidate: 3600 } } // ✅ cache كل ساعة
  );

  if (!res.ok) return [];

  const data = await res.json();
  const movies = data.results ? data.results.slice(0, 3) : [];

  // ✅ نجيب تفاصيل أكتر عن الفيلم
  const detailedMovies = await Promise.all(
    movies.map(async (movie) => {
      const detailRes = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${apiKey}`
      );

      if (detailRes.ok) {
        const detailData = await detailRes.json();
        return {
          ...movie,
          media_type: "movie",
          genres: detailData.genres || [],
          runtime: detailData.runtime || null,
          backdrop_path: detailData.backdrop_path || movie.backdrop_path,
        };
      }

      return {
        ...movie,
        media_type: "movie",
        genres: [],
        runtime: null,
      };
    })
  );

  return detailedMovies;
}

export default async function HeroSection() {
  const movies = await fetchTrendingMovies();

  return (
    <section className="relative w-full h-screen bg-black">
      {/* ✅ Hero Slider */}
      <HeroSlider movies={movies} />

      {/* ✅ Overlay علشان يكون مناسب مع الـ header */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
    </section>
  );
}
