import React from 'react';
import { Search, X } from 'lucide-react';
import { useEvents } from '../../context/EventsContext';

const SearchBar = () => {
    const { searchQuery, setSearchQuery, filterCategory, setFilterCategory } = useEvents();
    const categories = ['all', 'Pemerintahan', 'Festival', 'Budaya', 'Olahraga', 'Teknologi', 'Pendidikan', 'Kesehatan', 'Sosial'];

    return (
        <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    type="text"
                    placeholder="Cari kegiatan, lokasi, atau kategori..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                {searchQuery && (
                    <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-full text-slate-400"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${filterCategory === cat
                                ? 'bg-primary text-white border-primary'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-primary hover:text-primary'
                            }`}
                    >
                        {cat === 'all' ? 'Semua' : cat}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SearchBar;
