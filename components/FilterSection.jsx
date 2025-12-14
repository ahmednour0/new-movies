"use client"

import React, { useState, useEffect } from "react";

export default function FilterSection({ genres = [], languages = [], placeholder }) {
  const [filters, setFilters] = useState({
    genre: "all",
    year: "all",
    rating: "all",
    language: "all",
    sortBy: "all",
    query: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFilters((prev) => ({
      ...prev,
      genre: params.get("genre") || "all",
      year: params.get("year") || "all",
      rating: params.get("rating") || "all",
      language: params.get("language") || "all",
      sortBy: params.get("sortBy") || "popularity.desc",
      query: params.get("query") || "",
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "all") params.set(key, value);
    });
    params.set("page", "1");
    window.history.pushState({}, "", `?${params}`);
  };

  // ✅ وظيفة Reset
  const handleReset = () => {
    setFilters({
      genre: "all",
      year: "all",
      rating: "all",
      language: "all",
      sortBy: "all",
      query: "",
    });
    window.history.pushState({}, "", window.location.pathname); // يمسح كل query params
  };

  const filterOptions = {
    years: ["2025", "2024", "2020-now", "2010-2019", "2000-2009", "1990-1999"],
    ratings: ["9", "8", "7", "6", "5", "4", "3", "2", "1"],
    sortBy: [
      { label: "Most Popular", value: "popularity.desc" },
      { label: "Newest", value: "release_date.desc" },
      { label: "Oldest", value: "release_date.asc" },
      { label: "Top Rated", value: "vote_average.desc" },
    ],
  };

  function Dropdown({ label, name, value, onChange, options }) {
    return (
      <div className="flex flex-col">
        <label className="block mb-2 ml-1 text-sm font-medium text-gray-300">
          {label}
        </label>
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="bg-[#252525] rounded-lg px-3 py-2 text-sm text-white w-full focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
        >
          <option value="all">All</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <section className="bg-black text-white py-8 mt-20 rounded-xl shadow-lg">
      <div className="px-4 md:px-10 xl:px-36">
        {/* Search Box */}
        <div className="mb-8">
          <label className="block mb-2 ml-1 text-sm font-semibold text-gray-200">
            Search
          </label>
          <input
            type="text"
            name="query"
            placeholder={placeholder}
            autoComplete="off"
            value={filters.query}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#252525] text-sm text-white 
              placeholder-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 ">
          <Dropdown
            label="Genre"
            name="genre"
            value={filters.genre}
            onChange={handleChange}
            options={genres.map((g) => ({ label: g.name, value: g.id }))}
          />

          <Dropdown
            label="Year"
            name="year"
            value={filters.year}
            onChange={handleChange}
            options={filterOptions.years.map((y) => ({ label: y, value: y }))}
          />

          <Dropdown
            label="Rating"
            name="rating"
            value={filters.rating}
            onChange={handleChange}
            options={filterOptions.ratings.map((r) => ({ label: `${r}+`, value: r }))}
          />

          <Dropdown
            label="Language"
            name="language"
            value={filters.language}
            onChange={handleChange}
            options={languages.map((l) => ({
              label: l.english_name,
              value: l.iso_639_1,
            }))}
          />

          <Dropdown
            label="Sort By"
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
            options={filterOptions.sortBy}
          />

          {/* Buttons */}
          <div className="flex items-end gap-2">
            <button
              onClick={handleSearch}
              className="bg-yellow-400 cursor-pointer text-black font-semibold w-full px-5 py-3 rounded-lg hover:bg-yellow-500 focus:ring-2 focus:ring-yellow-400 transition"
            >
              Search
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-700 cursor-pointer text-white font-semibold w-full px-5 py-3 rounded-lg hover:bg-gray-600 focus:ring-2 focus:ring-gray-500 transition"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
