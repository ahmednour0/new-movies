import Card from "./Card"

// fetch the trending movies of the week from TMDB
async function fetchTrendingMovies() {
    // get the api key
    const apiKey = "0e7a62d2b3be92bea7a8725400aed843"

    // make api request to get the trending movies

    const res = await fetch (`https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`)

    // return empty array if the request fails
    if (!res.ok) return []

    // convert the response to JSON and display only 5 movies starting from index 3
    const data = await res.json()
    const movies = data.results ? data.results.slice(3,8) : []
    // return the movies list
    return movies;
}

export default async function TrendingMovies() {
const movies = await fetchTrendingMovies();

return(
    <section className="py-8 px-4 sm:px-8 md:px-20 bg-black text-white">
<h2 className="relative text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-10 tracking-wide">
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500">
   Trending Movies
  </span>

  {/* خط تحت العنوان (Glow Effect) */}
  <span className="absolute left-0 bottom-[-8px] w-24 h-[3px] bg-gradient-to-r from-yellow-400 to-red-500 rounded-full shadow-lg shadow-yellow-400/50"></span>
</h2>


        <div className="flex overflow-x-auto gap-14 pb-4">
            {movies.length>0 ? (
                movies.map((movie) => <Card key={movie.id} media={movie}/>)
            ) : (
                <p className="text-gray-400">No Trending Movies Found</p>
            )}

        </div>

    </section>
)
}
