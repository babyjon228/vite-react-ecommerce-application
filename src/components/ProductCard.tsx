import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '../services/api';
import StarRating from './StarRating';
import { cn } from '../utils/cn';

interface ProductCardProps {
  product: Product;
  onQuickView?: (id: number) => void;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-square bg-slate-50 dark:bg-slate-700 p-6 flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              className={cn(
                'p-2 rounded-full bg-white dark:bg-slate-800 shadow-md hover:bg-indigo-50 dark:hover:bg-slate-700',
                'text-slate-600 dark:text-slate-300 transition-colors'
              )}
              title="Quick View"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `/products/${product.id}`;
              }}
            >
              <Eye size={16} />
            </button>
            <button
              className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-md hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
              title="Add to Cart"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </Link>
      <div className="p-4 space-y-2">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm font-medium text-slate-900 dark:text-white line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="text-xs text-slate-500 dark:text-slate-400 capitalize bg-slate-100 dark:bg-slate-700 inline-block px-2 py-0.5 rounded-full">
          {product.category}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
          <StarRating rating={product.rating?.rate || 0} count={product.rating?.count} />
        </div>
      </div>
    </div>
  );
}
