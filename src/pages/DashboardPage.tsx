import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign, ShoppingBag, Users, TrendingUp, Package,
  ArrowUpRight, ArrowDownRight, BarChart3, PieChart
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useAuth } from '../context/AuthContext';

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenueGrowth: number;
  ordersGrowth: number;
  productsGrowth: number;
  customersGrowth: number;
}

const salesData = [
  { name: 'Jan', sales: 4000, orders: 240 },
  { name: 'Feb', sales: 3000, orders: 139 },
  { name: 'Mar', sales: 5000, orders: 380 },
  { name: 'Apr', sales: 4780, orders: 390 },
  { name: 'May', sales: 5890, orders: 480 },
  { name: 'Jun', sales: 6390, orders: 520 },
  { name: 'Jul', sales: 7490, orders: 610 },
];

const categoryData = [
  { name: 'Electronics', value: 35 },
  { name: 'Jewelry', value: 20 },
  { name: "Men's", value: 25 },
  { name: "Women's", value: 20 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

const recentOrders = [
  { id: '#1001', customer: 'Alice Johnson', product: 'Mens Casual Premium Slim Fit T-Shirt', amount: 22.30, status: 'Completed' },
  { id: '#1002', customer: 'Bob Smith', product: 'WD 2TB External Hard Drive', amount: 64.00, status: 'Processing' },
  { id: '#1003', customer: 'Carol White', product: 'Lock and Love Women\'s Removable', amount: 9.85, status: 'Completed' },
  { id: '#1004', customer: 'David Brown', product: 'Solid Gold Petite Micropave', amount: 168.00, status: 'Shipped' },
  { id: '#1005', customer: 'Eve Davis', product: 'Fjallraven - Foldsack No. 1 Backpack', amount: 109.95, status: 'Pending' },
];

const statCards: { key: keyof Stats; label: string; icon: typeof DollarSign; format: (v: number) => string; growthKey: string; color: string }[] = [
  { key: 'totalRevenue', label: 'Total Revenue', icon: DollarSign, format: (v) => `$${v.toLocaleString()}`, growthKey: 'revenueGrowth', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30' },
  { key: 'totalOrders', label: 'Total Orders', icon: ShoppingBag, format: (v) => v.toLocaleString(), growthKey: 'ordersGrowth', color: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30' },
  { key: 'totalProducts', label: 'Products', icon: Package, format: (v) => v.toString(), growthKey: 'productsGrowth', color: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30' },
  { key: 'totalCustomers', label: 'Customers', icon: Users, format: (v) => v.toLocaleString(), growthKey: 'customersGrowth', color: 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats] = useState<Stats>({
    totalRevenue: 45231,
    totalOrders: 1253,
    totalProducts: 20,
    totalCustomers: 3892,
    revenueGrowth: 12.5,
    ordersGrowth: 8.2,
    productsGrowth: 4.1,
    customersGrowth: 15.3,
  });

  const [productStats, setProductStats] = useState<{ category: string; count: number; avgPrice: number }[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const products = await response.json();
        const categoryMap = new Map<string, { count: number; total: number }>();
        products.forEach((p: { category: string; price: number }) => {
          const existing = categoryMap.get(p.category) || { count: 0, total: 0 };
          categoryMap.set(p.category, { count: existing.count + 1, total: existing.total + p.price });
        });
        const result = Array.from(categoryMap.entries()).map(([category, data]) => ({
          category,
          count: data.count,
          avgPrice: Math.round((data.total / data.count) * 100) / 100,
        }));
        setProductStats(result);
      } catch {
        // fallback
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, {user?.firstname}! Here's what's happening.</p>
        </div>
        <Link to="/products/create" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium">
          <Package size={16} /> Add Product
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ key, label, icon: Icon, format, growthKey, color }) => {
          const growth = stats[growthKey as keyof Stats] as number;
          const isPositive = growth >= 0;
          return (
            <div key={key} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                  <Icon size={20} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {growth}%
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{format(stats[key])}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sales chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Sales Overview</h3>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                labelStyle={{ color: '#94a3b8' }}
              />
              <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
              <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category pie chart */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center gap-2 mb-4">
            <PieChart size={18} className="text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Categories</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RePieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                {categoryData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </RePieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {categoryData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs text-slate-600 dark:text-slate-400">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Stats & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product categories */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Product Categories</h3>
          </div>
          {productStats.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 text-sm text-center py-8">Loading...</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={productStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Recent orders */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Orders</h3>
            </div>
            <Link to="/products" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-2 px-2 text-xs font-medium text-slate-500 dark:text-slate-400">ID</th>
                  <th className="text-left py-2 px-2 text-xs font-medium text-slate-500 dark:text-slate-400">Customer</th>
                  <th className="text-right py-2 px-2 text-xs font-medium text-slate-500 dark:text-slate-400">Amount</th>
                  <th className="text-right py-2 px-2 text-xs font-medium text-slate-500 dark:text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="py-2.5 px-2 font-mono text-xs text-indigo-600 dark:text-indigo-400">{order.id}</td>
                    <td className="py-2.5 px-2 text-slate-900 dark:text-white">{order.customer}</td>
                    <td className="py-2.5 px-2 text-right font-medium text-slate-900 dark:text-white">${order.amount.toFixed(2)}</td>
                    <td className="py-2.5 px-2 text-right">
                      <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                        order.status === 'Completed' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' :
                        order.status === 'Shipped' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                        order.status === 'Processing' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                        'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
