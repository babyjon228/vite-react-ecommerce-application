import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Heart, Star, Truck, Shield, RefreshCw, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/Modal';
import Button from '../components/Button';
import StarRating from '../components/StarRating';
import type { Product } from '../services/api';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const fetchProduct = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!response.ok) throw new Error('Product not found');
      const data = await response.json();
      setProduct(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleDelete = async () => {
    try {
      await fetch(`https://fakestoreapi.com/products/${id}`, { method: 'DELETE' });
      addToast('Product deleted successfully', 'success');
      navigate('/products');
    } catch {
      addToast('Product deleted (simulated)', 'success');
      navigate('/products');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-square bg-slate-200 dark:bg-slate-700 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
            <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
          <Star size={28} className="text-red-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Product not found</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">{error || 'This product does not exist.'}</p>
        <Link to="/products" className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
        <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Products</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white truncate">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-96 max-w-full object-contain" />
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-medium bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full capitalize">
                {product.category}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{product.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <StarRating rating={product.rating?.rate || 0} count={product.rating?.count} showText size={20} />
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{product.description}</p>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Quantity:</span>
            <div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                −
              </button>
              <span className="px-4 py-2 text-sm font-medium text-slate-900 dark:text-white border-x border-slate-300 dark:border-slate-600 min-w-[48px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Heart size={18} />
            </button>
          </div>

          {/* Admin actions */}
          {isAdmin && (
            <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
              <Button variant="secondary" onClick={() => navigate(`/products/${id}/edit`)}>
                <Edit size={16} className="mr-1" /> Edit
              </Button>
              <Button variant="danger" onClick={() => setDeleteModalOpen(true)}>
                <Trash2 size={16} className="mr-1" /> Delete
              </Button>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
            <div className="flex flex-col items-center text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
              <Truck size={18} className="text-indigo-600 dark:text-indigo-400 mb-1" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
              <Shield size={18} className="text-indigo-600 dark:text-indigo-400 mb-1" />
              <span className="text-xs text-slate-600 dark:text-slate-400">2 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
              <RefreshCw size={18} className="text-indigo-600 dark:text-indigo-400 mb-1" />
              <span className="text-xs text-slate-600 dark:text-slate-400">30 Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Product"
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        variant="danger"
      >
        <p className="text-slate-600 dark:text-slate-300">
          Are you sure you want to delete <strong className="text-slate-900 dark:text-white">{product.title}</strong>?
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
