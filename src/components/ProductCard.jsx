import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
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

  const imageUrl = product.image_url || product.image_small_url || product.image_front_url || '/placeholder.png';
  const nutritionGrade = product.nutriscore_grade || product.nutrition_grade_fr || 'N/A';
  const category = product.categories_tags?.[0]?.split(':').pop() || product.categories || 'Uncategorized';
  const ingredients = product.ingredients_text || 'Ingredients not available';

  return (
    <Link to={`/product/${product.code || product._id}`} className="block group">
      <div className="card-interactive h-full flex flex-col overflow-hidden">
        <div className="relative h-56 bg-gray-50 flex items-center justify-center overflow-hidden">
          {imageUrl && imageUrl !== '/placeholder.png' ? (
            <img
              src={imageUrl}
              alt={product.product_name || 'Product'}
              className="w-full h-full object-contain p-6 group-hover:scale-[1.02] transition-transform duration-300"
              onError={(e) => {
                e.target.src = '/placeholder.png';
              }}
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <svg className="w-16 h-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          )}
          {nutritionGrade && nutritionGrade !== 'N/A' && (
            <div className={`absolute top-3 right-3 ${getNutritionGradeColor(nutritionGrade)} font-semibold px-3 py-1.5 rounded-lg text-xs uppercase tracking-wide shadow-sm`}>
              {nutritionGrade}
            </div>
          )}
        </div>
        <div className="p-6 flex-grow flex flex-col">
          <h3 className="text-base font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200 leading-snug">
            {product.product_name || 'Unknown Product'}
          </h3>
          <div className="mb-3">
            <span className="inline-block text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
              {category}
            </span>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 flex-grow leading-relaxed mb-4">
            {ingredients.length > 100 ? `${ingredients.substring(0, 100)}...` : ingredients}
          </p>
          <div className="pt-4 border-t border-gray-100">
            <span className="text-sm font-medium text-blue-600 group-hover:text-blue-700 flex items-center gap-1.5 transition-colors duration-200">
              View Details
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
