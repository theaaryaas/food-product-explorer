import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProductByBarcode } from '../services/api';

const ProductDetail = () => {
  const { barcode } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductByBarcode(barcode);
        if (data.status === 1 && data.product) {
          setProduct(data.product);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (barcode) {
      fetchProduct();
    }
  }, [barcode]);

  const getNutritionGradeColor = (grade) => {
    const colors = {
      'a': 'bg-green-600 text-white',
      'b': 'bg-green-500 text-white',
      'c': 'bg-yellow-500 text-white',
      'd': 'bg-orange-500 text-white',
      'e': 'bg-red-600 text-white',
    };
    return colors[grade?.toLowerCase()] || 'bg-gray-500 text-white';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-32 mb-6"></div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-100 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 transition-colors duration-200">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-12 text-center">
          <p className="text-red-600 text-lg font-semibold mb-2">{error || 'Product not found'}</p>
          <p className="text-gray-600 text-sm">Please try a different barcode or product.</p>
        </div>
      </div>
    );
  }

  const imageUrl = product.image_url || product.image_front_url || product.image_small_url || '/placeholder.png';
  const nutritionGrade = product.nutriscore_grade || product.nutrition_grade_fr || 'N/A';
  const nutriments = product.nutriments || {};
  const labels = product.labels_tags || [];
  const categories = product.categories_tags || [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium mb-8 transition-colors duration-200">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Products
      </Link>

      <div className="card-base overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-gray-50 rounded-lg p-8 border border-gray-200">
            {imageUrl && imageUrl !== '/placeholder.png' ? (
              <img
                src={imageUrl}
                alt={product.product_name || 'Product'}
                className="max-w-full max-h-96 object-contain"
                onError={(e) => {
                  e.target.src = '/placeholder.png';
                }}
              />
            ) : (
              <div className="text-gray-300 text-6xl font-light">PRODUCT</div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                {product.product_name || 'Unknown Product'}
              </h1>
              {nutritionGrade && nutritionGrade !== 'N/A' && (
                <div className={`${getNutritionGradeColor(nutritionGrade)} font-semibold px-4 py-2 rounded text-sm uppercase tracking-wide flex-shrink-0`}>
                  {nutritionGrade}
                </div>
              )}
            </div>

            {product.brands && (
              <div className="border-b border-gray-100 pb-4">
                <p className="text-sm text-gray-600 mb-1">Brand</p>
                <p className="text-base font-semibold text-gray-900">{product.brands}</p>
              </div>
            )}

            {product.quantity && (
              <div className="border-b border-gray-100 pb-4">
                <p className="text-sm text-gray-600 mb-1">Quantity</p>
                <p className="text-base font-semibold text-gray-900">{product.quantity}</p>
              </div>
            )}

            {categories.length > 0 && (
              <div className="border-b border-gray-100 pb-4">
                <p className="text-sm font-medium text-gray-700 mb-3">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 5).map((cat, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                    >
                      {cat.split(':').pop()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {labels.length > 0 && (
              <div className="pb-4">
                <p className="text-sm font-medium text-gray-700 mb-3">Labels</p>
                <div className="flex flex-wrap gap-2">
                  {labels.map((label, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium border border-emerald-200"
                    >
                      {label.split(':').pop().replace(/-/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Ingredients */}
        {product.ingredients_text && (
          <div className="px-8 py-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h2>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{product.ingredients_text}</p>
            </div>
          </div>
        )}

        {/* Nutritional Information */}
        <div className="px-8 py-8 border-t border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Nutritional Information</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {nutriments.energy_kcal_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Energy</p>
                <p className="text-xl font-bold text-gray-900">
                  {Math.round(nutriments.energy_kcal_100g)}
                </p>
                <p className="text-xs text-gray-500 mt-1">kcal per 100g</p>
              </div>
            )}
            {nutriments.fat_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Fat</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.fat_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
            {nutriments.carbohydrates_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Carbs</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.carbohydrates_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
            {nutriments.proteins_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Protein</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.proteins_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
            {nutriments.salt_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Salt</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.salt_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
            {nutriments.sugars_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Sugars</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.sugars_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
            {nutriments.fiber_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Fiber</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.fiber_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
            {nutriments.saturated_fat_100g && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Saturated Fat</p>
                <p className="text-xl font-bold text-gray-900">
                  {nutriments.saturated_fat_100g}g
                </p>
                <p className="text-xs text-gray-500 mt-1">per 100g</p>
              </div>
            )}
          </div>
          {Object.keys(nutriments).length === 0 && (
            <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
              <p className="text-gray-600">Nutritional information not available</p>
            </div>
          )}
        </div>

        {/* Additional Info */}
        {product.packaging && (
          <div className="px-8 py-6 border-t border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Packaging</h2>
            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
              <p className="text-gray-700">{product.packaging}</p>
            </div>
          </div>
        )}

        {product.stores && (
          <div className="px-8 py-6 border-t border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Stores</h2>
            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
              <p className="text-gray-700">{product.stores}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
