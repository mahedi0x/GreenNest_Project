import React, { use, useState, useEffect, useMemo } from 'react';
import { useLoaderData } from 'react-router';
import PlantCard from '../../Components/PlantCard/PlantCard';
import Loading from '../../Components/Loading/Loading';
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';

const Plants = () => {
  const data = useLoaderData();
  const { loading } = use(AuthContext);

  const [search, setSearch] = useState("");
  const [filteredPlants, setFilteredPlants] = useState(data);
  const [sortOption, setSortOption] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  
  useEffect(() => {
    setIsSearching(true);

    const timer = setTimeout(() => {
      const term = search.trim().toLowerCase();

      if (term) {
        const results = data.filter(plant =>
          plant.plantName.toLowerCase().includes(term) ||
          plant.description.toLowerCase().includes(term) ||
          String(plant.price).includes(term) ||
          plant.category.toLowerCase().includes(term)
        );

        setFilteredPlants(results);
      } else {
        setFilteredPlants(data);
      }

      setIsSearching(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [search, data]);

  // 🌿 Sorting
  const finalPlants = useMemo(() => {
    let plants = [...filteredPlants];

    if (sortOption === "price-asc") plants.sort((a, b) => a.price - b.price);
    if (sortOption === "price-desc") plants.sort((a, b) => b.price - a.price);
    if (sortOption === "rating-asc") plants.sort((a, b) => a.rating - b.rating);
    if (sortOption === "rating-desc") plants.sort((a, b) => b.rating - a.rating);

    return plants;
  }, [filteredPlants, sortOption]);

  if (loading) return <Loading />;

  return (
    <div>

      {/* Header */}
      <div className="bg-[#e7ece7] py-20 px-4 sm:px-10 lg:px-20 mb-10 container mx-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm text-gray-600 mb-2">
            <span className="font-semibold text-[#2e4a33]">Home</span>
            <span className="mx-2 font-semibold">&gt;&gt;</span>
            <span className="font-semibold text-[#2e4a33]">Plants</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-[#2e4a33] mb-4">
            OUR ALL PLANTS
          </h1>
          <p className="text-lg text-gray-700">
            Transform Your Garden into a Personal Paradise!
          </p>
        </div>
      </div>

      {/* Search + Sort */}
      <div className="container mx-auto px-4 mb-8 flex flex-col md:flex-row gap-4">

        {/* Search Input */}
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search plants... (name, price, description)"
            className="border p-3 pl-10 rounded-lg w-full shadow-sm focus:border-green-600 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span className="absolute left-3 top-3 text-gray-400 text-xl">🔍</span>

          {isSearching && (
            <div className="absolute right-3 top-3 animate-spin text-green-700">
              ⭕
            </div>
          )}
        </div>

        {/* Sort */}
        <select
          className="border p-3 rounded-lg w-full md:max-w-xs shadow-sm focus:border-green-600 outline-none transition-all"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="price-asc">Price (Low → High)</option>
          <option value="price-desc">Price (High → Low)</option>
          <option value="rating-asc">Rating (Low → High)</option>
          <option value="rating-desc">Rating (High → Low)</option>
        </select>
      </div>

      {/* No Results */}
      {finalPlants.length === 0 && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-red-600 mb-2">No Result Found 😢</h2>
          <p className="text-gray-600">Try adjusting your search or sorting.</p>
        </div>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 2xl:grid-cols-4 gap-10 py-10 container mx-auto">
        {finalPlants.map(plant => (
          <PlantCard key={plant.plantId} plantData={plant} />
        ))}
      </div>
    </div>
  );
};

export default Plants;
