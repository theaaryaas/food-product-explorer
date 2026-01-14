import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { getProducts, searchProductsByName, getProductByBarcode, getCategories } from '../services/api';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';

const HomePage = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [barcodeSearch, setBarcodeSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState('name-asc');
  const [searchMode, setSearchMode] = useState('name'); // 'name' or 'barcode'

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        if (data && data.tags) {
          const categoryList = data.tags
            .filter(tag => tag.products > 0)
            .map(tag => tag.name)
            .slice(0, 50); // Limit to top 50 categories
          setCategories(categoryList);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products - accepts parameters to avoid closure issues
  const fetchProducts = useCallback(async (pageNum = 1, reset = false, options = {}) => {
    setLoading(true);
    try {
      const search = options.searchTerm !== undefined ? options.searchTerm : searchTerm;
      const barcode = options.barcodeSearch !== undefined ? options.barcodeSearch : barcodeSearch;
      const category = options.selectedCategory !== undefined ? options.selectedCategory : selectedCategory;
      const mode = options.searchMode !== undefined ? options.searchMode : searchMode;

      let data;
      
      if (barcode && mode === 'barcode') {
        // Handle barcode search
        const barcodeData = await getProductByBarcode(barcode);
        if (barcodeData.status === 1 && barcodeData.product) {
          setProducts([barcodeData.product]);
          setHasMore(false);
        } else {
          setProducts([]);
          setHasMore(false);
        }
        setLoading(false);
        return;
      }

      if (search && typeof search === 'string' && search.trim() && mode === 'name') {
        data = await searchProductsByName(search.trim(), pageNum, 24);
      } else if (category) {
        // For category filtering, we'll use the search API with category tag
        const response = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?action=process&tagtype_0=categories&tag_contains_0=contains&tag_0=${encodeURIComponent(category)}&page_size=24&page=${pageNum}&json=true`);
        data = await response.json();
      } else {
        data = await getProducts(pageNum, 24);
      }

      if (data && data.products) {
        const filteredProducts = data.products.filter(
          product => product.product_name && product.product_name.trim() !== ''
        );

        if (reset) {
          setProducts(filteredProducts);
        } else {
          setProducts(prev => [...prev, ...filteredProducts]);
        }

        setHasMore(data.products.length === 24 && filteredProducts.length > 0);
      } else {
        if (reset) setProducts([]);
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      if (reset) setProducts([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, barcodeSearch, selectedCategory, searchMode]);

  // Reset function to clear all filters and show all products
  const resetFilters = useCallback(() => {
    setSearchTerm('');
    setBarcodeSearch('');
    setSelectedCategory('');
    setSearchMode('name');
    setPage(1);
    setHasMore(true);
    // Fetch all products with cleared filters
    fetchProducts(1, true, { searchTerm: '', barcodeSearch: '', selectedCategory: '', searchMode: 'name' });
  }, [fetchProducts]);

  // Initial load on mount
  useEffect(() => {
    fetchProducts(1, true, { searchTerm: '', barcodeSearch: '', selectedCategory: '', searchMode: 'name' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen for reset signal from navigation (Browse button click)
  useEffect(() => {
    if (location.state?.reset === true) {
      // Clear all filters and reset to initial state
      setSearchTerm('');
      setBarcodeSearch('');
      setSelectedCategory('');
      setSearchMode('name');
      setPage(1);
      setHasMore(true);
      // Fetch all products
      fetchProducts(1, true, { searchTerm: '', barcodeSearch: '', selectedCategory: '', searchMode: 'name' });
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Clear the navigation state after a brief delay to ensure reset happens
      setTimeout(() => {
        window.history.replaceState({}, document.title);
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state?.timestamp, location.state?.reset]);

  // When category filter changes (only if no active search)
  useEffect(() => {
    if (!searchTerm && !barcodeSearch) {
      setPage(1);
      setHasMore(true);
      fetchProducts(1, true, { selectedCategory, searchTerm: '', barcodeSearch: '', searchMode: 'name' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  // Load more products
  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts(nextPage, false);
    }
  };

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'name-asc') {
      return (a.product_name || '').localeCompare(b.product_name || '');
    } else if (sortBy === 'name-desc') {
      return (b.product_name || '').localeCompare(a.product_name || '');
    } else if (sortBy === 'grade-asc') {
      const gradeOrder = { 'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5 };
      const gradeA = gradeOrder[a.nutriscore_grade?.toLowerCase() || a.nutrition_grade_fr?.toLowerCase()] || 99;
      const gradeB = gradeOrder[b.nutriscore_grade?.toLowerCase() || b.nutrition_grade_fr?.toLowerCase()] || 99;
      return gradeA - gradeB;
    } else if (sortBy === 'grade-desc') {
      const gradeOrder = { 'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5 };
      const gradeA = gradeOrder[a.nutriscore_grade?.toLowerCase() || a.nutrition_grade_fr?.toLowerCase()] || 99;
      const gradeB = gradeOrder[b.nutriscore_grade?.toLowerCase() || b.nutrition_grade_fr?.toLowerCase()] || 99;
      return gradeB - gradeA;
    }
    return 0;
  });

  const handleNameSearch = (searchValue = null) => {
    // Use the passed value or current state value
    const currentSearch = (searchValue !== null ? searchValue : searchTerm || '').trim();
    
    // Update state first
    if (searchValue !== null) {
      setSearchTerm(searchValue);
    }
    
    // Clear other search modes
    setBarcodeSearch('');
    setSelectedCategory('');
    setSearchMode('name');
    setPage(1);
    setHasMore(true);
    
    // Perform search with the current search value directly
    if (currentSearch) {
      fetchProducts(1, true, { 
        searchTerm: currentSearch, 
        barcodeSearch: '', 
        selectedCategory: '', 
        searchMode: 'name' 
      });
    } else {
      // If search term is empty, show all products
      fetchProducts(1, true, { 
        searchTerm: '', 
        barcodeSearch: '', 
        selectedCategory: '', 
        searchMode: 'name' 
      });
    }
  };

  const handleBarcodeSearch = (barcodeValue = null) => {
    // Use the passed value or current state value
    const currentBarcode = (barcodeValue !== null ? barcodeValue : barcodeSearch || '').trim();
    
    // Update state first
    if (barcodeValue !== null) {
      setBarcodeSearch(barcodeValue);
    }
    
    // Clear other search modes
    setSearchTerm('');
    setSelectedCategory('');
    setSearchMode('barcode');
    setPage(1);
    setHasMore(true);
    
    // Perform search with the current barcode value directly
    if (currentBarcode) {
      fetchProducts(1, true, { 
        searchTerm: '', 
        barcodeSearch: currentBarcode, 
        selectedCategory: '', 
        searchMode: 'barcode' 
      });
    } else {
      // If barcode is empty, show all products
      setSearchMode('name');
      fetchProducts(1, true, { 
        searchTerm: '', 
        barcodeSearch: '', 
        selectedCategory: '', 
        searchMode: 'name' 
      });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Discover Food Products
              <span className="block text-blue-600 mt-2">From Around The World</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Explore comprehensive nutritional information, ingredients, and product details 
              sourced from global contributors.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Search & Filter Section */}
          <div className="card-base p-6 md:p-8 mb-12">
            {/* Search Mode Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200 -mx-6 md:-mx-8 px-6 md:px-8">
              <button
                onClick={() => {
                  setSearchMode('name');
                  setBarcodeSearch('');
                }}
                className={`px-4 py-2 font-medium text-sm transition-colors duration-200 border-b-2 ${
                  searchMode === 'name'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Search by Name
              </button>
              <button
                onClick={() => {
                  setSearchMode('barcode');
                  setSearchTerm('');
                }}
                className={`px-4 py-2 font-medium text-sm transition-colors duration-200 border-b-2 ${
                  searchMode === 'barcode'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Search by Barcode
              </button>
            </div>

            {/* Search Input */}
            <div className="mb-6">
              {searchMode === 'name' ? (
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Search products by name (e.g., chocolate, milk, bread)"
                  onSearch={handleNameSearch}
                />
              ) : (
                <SearchBar
                  value={barcodeSearch}
                  onChange={setBarcodeSearch}
                  placeholder="Enter product barcode (e.g., 737628064502)"
                  onSearch={handleBarcodeSearch}
                />
              )}
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                  Filter by Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setSearchTerm('');
                    setBarcodeSearch('');
                    setSearchMode('name');
                  }}
                  className="input-field"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-field"
                >
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                  <option value="grade-asc">Nutrition Grade (A to E)</option>
                  <option value="grade-desc">Nutrition Grade (E to A)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <ProductGrid products={sortedProducts} loading={loading && page === 1} />

          {/* Load More Button */}
          {hasMore && !loading && sortedProducts.length > 0 && (
            <div className="text-center mt-12">
              <button
                onClick={loadMore}
                className="btn btn-primary px-8 py-3"
              >
                Load More Products
              </button>
            </div>
          )}

          {loading && page > 1 && (
            <div className="text-center mt-12">
              <div className="inline-flex items-center gap-3 text-gray-600 text-sm">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600"></div>
                <span>Loading more products...</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
