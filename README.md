# Food Product Explorer

A modern web application that allows users to search, filter, and explore food products using the OpenFoodFacts API. Built with React, Vite, and TailwindCSS.

## Features

### ✅ Core Features Implemented

1. **Homepage with Product List**
   - Displays food products fetched from OpenFoodFacts API
   - Shows product name, image, category, ingredients preview, and nutrition grade
   - Pagination with "Load More" functionality

2. **Search Functionality**
   - Search products by name with real-time filtering
   - Search products by barcode (e.g., 737628064502)
   - Toggle between name and barcode search modes

3. **Category Filter**
   - Dropdown filter to filter products by category
   - Fetches categories dynamically from OpenFoodFacts API
   - Supports filtering across 50+ categories

4. **Sort Functionality**
   - Sort by product name (A-Z, Z-A)
   - Sort by nutrition grade (A to E, E to A)

5. **Product Detail Page**
   - Comprehensive product information display
   - Product image with fallback
   - Full ingredients list
   - Detailed nutritional values (energy, fat, carbs, proteins, salt, sugars, fiber, saturated fat)
   - Product labels (vegan, gluten-free, etc.)
   - Categories and packaging information
   - Responsive design

6. **Responsive Design**
   - Fully responsive layout for mobile, tablet, and desktop
   - Mobile-first approach with TailwindCSS
   - Optimized grid layouts for different screen sizes

## Technology Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Routing**: React Router DOM 6.20.0
- **Styling**: TailwindCSS 3.3.6
- **API**: OpenFoodFacts REST API

## Project Structure

```
food-product-explorer/
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx      # Product card component
│   │   ├── ProductGrid.jsx      # Grid layout for products
│   │   └── SearchBar.jsx        # Reusable search input component
│   ├── pages/
│   │   ├── HomePage.jsx         # Main homepage with products list
│   │   └── ProductDetail.jsx    # Product detail page
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── App.jsx                  # Main app component with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Methodology

### 1. Project Setup
- Initialized React project using Vite for fast development and optimized builds
- Configured TailwindCSS for utility-first styling
- Set up React Router for navigation between pages

### 2. API Integration
- Created a centralized API service layer (`src/services/api.js`) to handle all OpenFoodFacts API calls
- Implemented functions for:
  - Fetching products by category
  - Searching products by name
  - Getting product details by barcode
  - Fetching available categories
  - General product listing with pagination

### 3. Component Architecture
- **Component-based design**: Broke down the UI into reusable components
  - `ProductCard`: Displays individual product information
  - `ProductGrid`: Manages the grid layout and loading states
  - `SearchBar`: Reusable search input with clear functionality
- **Page components**: 
  - `HomePage`: Main page with search, filters, sorting, and product listing
  - `ProductDetail`: Detailed product view with comprehensive information

### 4. State Management
- Used React hooks (useState, useEffect, useCallback) for local state management
- Implemented efficient state updates to minimize unnecessary re-renders
- Managed search terms, filters, pagination, and sorting states

### 5. User Experience Enhancements
- Loading states with skeleton screens for better perceived performance
- Error handling for API failures
- Empty states when no products are found
- Smooth pagination with "Load More" button
- Visual indicators for nutrition grades (color-coded badges)
- Responsive design ensuring usability across all devices

### 6. Data Handling
- Filtered out products without names to ensure quality display
- Implemented client-side sorting for instant feedback
- Handled edge cases (missing images, incomplete data)
- Graceful fallbacks for missing product information

### 7. Styling Approach
- Used TailwindCSS utility classes for rapid development
- Implemented responsive grid layouts (1 column mobile, 2 tablet, 3-4 desktop)
- Color-coded nutrition grades for quick visual reference
- Hover effects and transitions for better interactivity

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## API Endpoints Used

- Base URL: `https://world.openfoodfacts.org/`
- Get products: `/cgi/search.pl?action=process&page_size={size}&page={page}&json=true`
- Search by name: `/cgi/search.pl?search_terms={name}&page_size={size}&page={page}&json=true`
- Search by category: `/cgi/search.pl?action=process&tagtype_0=categories&tag_contains_0=contains&tag_0={category}&page_size={size}&page={page}&json=true`
- Get product by barcode: `/api/v0/product/{barcode}.json`
- Get categories: `/categories.json`

## Key Implementation Details

### Pagination
- Implemented "Load More" functionality instead of infinite scroll for better control
- Loads 24 products per page
- Maintains scroll position while loading more products

### Search & Filtering
- Name search filters products in real-time
- Barcode search uses dedicated API endpoint for accurate results
- Category filter resets search terms for clean filtering
- All filters work together seamlessly

### Sorting
- Client-side sorting for instant results
- Supports sorting by name (alphabetical) and nutrition grade
- Maintains sort order when loading more products

### Error Handling
- Graceful error messages for API failures
- Fallback images for missing product images
- Handles missing or incomplete product data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Time Taken

**Total Development Time**: Approximately 4-5 hours

Breakdown:
- Project setup and configuration: 30 minutes
- API service layer development: 45 minutes
- Component development: 2 hours
- Homepage with search, filter, and sort: 1.5 hours
- Product detail page: 45 minutes
- Styling and responsive design: 1 hour
- Testing and bug fixes: 30 minutes
- Documentation: 30 minutes

## Future Enhancements (Optional)

- Add cart functionality with state management (Redux/Context API)
- Implement favorites/wishlist feature
- Add product comparison functionality
- Implement advanced filters (nutrition range, allergens)
- Add product history/recently viewed
- Implement offline support with service workers
- Add unit and integration tests

## Notes

- The OpenFoodFacts API is maintained by a French non-profit organization
- If the API server is not responding, wait a few moments before retrying
- Some products may have incomplete data, which is handled gracefully
- The application filters out products without names to ensure quality display

## License

This project is created for evaluation purposes only.
