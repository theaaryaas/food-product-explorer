const BASE_URL = 'https://world.openfoodfacts.org';

/**
 * Fetch products by category
 */
export const getProductsByCategory = async (category, page = 1, pageSize = 24) => {
  try {
    const response = await fetch(`${BASE_URL}/cgi/search.pl?action=process&tagtype_0=categories&tag_contains_0=contains&tag_0=${encodeURIComponent(category)}&page_size=${pageSize}&page=${page}&json=true`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};

/**
 * Search products by name
 */
export const searchProductsByName = async (searchTerm, page = 1, pageSize = 24) => {
  try {
    const response = await fetch(`${BASE_URL}/cgi/search.pl?search_terms=${encodeURIComponent(searchTerm)}&page_size=${pageSize}&page=${page}&json=true`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

/**
 * Get product by barcode
 */
export const getProductByBarcode = async (barcode) => {
  try {
    const response = await fetch(`${BASE_URL}/api/v0/product/${barcode}.json`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching product by barcode:', error);
    throw error;
  }
};

/**
 * Get all categories
 */
export const getCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/categories.json`);
    const data = await response.json();
    return data;
  } catch ( error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

/**
 * Get products with filters
 */
export const getProducts = async (page = 1, pageSize = 24) => {
  try {
    const response = await fetch(`${BASE_URL}/cgi/search.pl?action=process&page_size=${pageSize}&page=${page}&json=true`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};
