import Card from "./Card"

// fetch the trending tv series of the week from TMDB
async function fetchTrendingTvSeries() {
    // get the api key
    const apiKey = "0e7a62d2b3be92bea7a8725400aed843"

    // make api request to get the tv series

    const res = await fetch (`https://api.themoviedb.org/3/trending/tv/week?api_key=${apiKey}`)

    // return empty array if the request fails
    if (!res.ok) return []

    // convert the response to JSON and display only 5 tv series
    const data = await res.json()
    const series = data.results ? data.results.slice(0,5) : []
    // return the series list
    return series;
}

export default async function TrendingTvSeries() {
const series = await fetchTrendingTvSeries();

return(
    <section className="py-8 px-4 sm:px-8 md:px-20 bg-black text-white">
<h2 className="relative text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-10 tracking-wide">
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500">
    Trending Tv Series
  </span>

  {/* خط تحت العنوان (Glow Effect) */}
  <span className="absolute left-0 bottom-[-8px] w-24 h-[3px] bg-gradient-to-r from-yellow-400 to-red-500 rounded-full shadow-lg shadow-yellow-400/50"></span>
</h2>


        <div className="flex overflow-x-auto gap-14 pb-4">
            {series.length>0 ? (
                series.map((item) => <Card key={item.id} media={item} type={"tv-series"}/>)
            ) : (
                <p className="text-gray-400">No Trending Tv Series Found</p>
            )}

        </div>

    </section>
)
}
