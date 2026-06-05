import { Product } from "../data/mockData";
import { Check } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-3">{product.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>

        <div className="space-y-2 mb-4">
          {product.features.map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-gray-600">
              <Check size={16} className="text-accent mr-2 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <button className="w-full bg-primary hover:bg-blue-900 text-white py-3 rounded-lg font-semibold transition-colors">
          了解更多
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
