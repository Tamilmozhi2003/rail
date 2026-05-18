import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { restaurants, categories } from "../data/mockData";
import RestaurantCard from "../components/cards/RestaurantCard";

const Restaurants = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          restaurant.cuisines.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = activeCategory === "all" || restaurant.categories.includes(activeCategory);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-poppins font-bold text-white mb-2">Explore <span className="text-railway-red">Restaurants</span></h1>
            <p className="text-slate-400">Find the best food for your journey.</p>
          </div>
          
          <div className="w-full md:w-96 relative flex items-center">
            <Search className="absolute left-4 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search restaurants or cuisines..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-glass-dark border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-railway-red transition-colors"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-3 no-scrollbar">
          <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-slate-300 mr-2 shrink-0">
            <Filter size={16} /> Filters
          </div>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full whitespace-nowrap transition-all border shrink-0 ${
                activeCategory === cat.id 
                  ? 'bg-gradient-primary border-transparent text-white font-semibold' 
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredRestaurants.map((restaurant, index) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-dark rounded-3xl border border-white/5">
            <p className="text-2xl font-poppins text-white mb-2">No restaurants found 😕</p>
            <p className="text-slate-400">Try adjusting your search or filters.</p>
            <button 
              onClick={() => { setSearchTerm(""); setActiveCategory("all"); }}
              className="mt-6 px-6 py-2 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
