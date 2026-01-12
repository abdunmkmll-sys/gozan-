
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CategoryBar from './components/CategoryBar';
import Cart from './components/Cart';
import AIShoppingAssistant from './components/AIShoppingAssistant';
import { PRODUCTS } from './constants';
import { Product, CartItem, Category } from './types';

const ITEMS_PER_PAGE = 24;

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(Category.ALL);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // إعادة تعيين عدد المنتجات المرئية عند تغيير الفلترة أو البحث
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [activeCategory, searchQuery]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === Category.ALL || p.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
                            p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen flex flex-col font-['Tajawal']">
      <Navbar 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
      />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Hero Section */}
        <section className="relative rounded-3xl overflow-hidden bg-gray-900 h-[400px] mb-12 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero" 
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
          <div className="relative h-full flex flex-col justify-center items-start p-10 sm:p-20 max-w-2xl text-right">
            <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 leading-tight">
              اكتشف <span className="text-indigo-400">الفخامة</span> في كل تفصيل
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              لدينا الآن أكثر من 1,100 منتج فاخر، بما في ذلك أسطول من السيارات الخارقة التي تتجاوز قيمتها المليون ريال.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveCategory(Category.CARS)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-xl shadow-indigo-500/20"
              >
                سيارات فاخرة
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold transition-all">
                تصفح الكل
              </button>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-black text-gray-900">المتجر الفاخر</h2>
              <p className="text-gray-500 text-sm mt-1">عرض {Math.min(visibleCount, filteredProducts.length)} من {filteredProducts.length} منتج متاح</p>
            </div>
            <div className="relative w-full md:w-96">
              <input 
                type="text" 
                placeholder="ابحث بين 1,100+ منتج..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-100 rounded-2xl py-3 px-12 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none shadow-sm transition-all text-right"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          <CategoryBar 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />
        </div>

        {/* Products Grid */}
        {displayedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6">
              {displayedProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart} 
                />
              ))}
            </div>
            
            {visibleCount < filteredProducts.length && (
              <div className="mt-12 text-center">
                <button 
                  onClick={handleLoadMore}
                  className="bg-white border border-gray-200 text-gray-900 px-10 py-3 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm"
                >
                  تحميل المزيد من المنتجات
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-bold text-gray-900 mb-2">عذراً، لم نجد نتائج</h3>
            <p className="text-gray-500">حاول تغيير معايير البحث أو اختيار تصنيف آخر.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-right">
          <div className="space-y-4">
            <h3 className="text-xl font-black text-indigo-600">اطلب وما هويصلك طلبك</h3>
            <p className="text-gray-500 leading-relaxed text-sm">أضخم وجهة للتسوق الفاخر. نوفر أكثر من 1,100 منتج متنوع، من العطور وحتى السيارات الخارقة.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">الأقسام الرئيسية</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li><button onClick={() => setActiveCategory(Category.CARS)} className="hover:text-indigo-600 transition-colors">سيارات فاخرة</button></li>
              <li><button onClick={() => setActiveCategory(Category.WATCHES)} className="hover:text-indigo-600 transition-colors">ساعات فخمة</button></li>
              <li><button onClick={() => setActiveCategory(Category.PERFUMES)} className="hover:text-indigo-600 transition-colors">عطور ملكية</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">الدعم</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>تتبع طلبك</li>
              <li>خدمة العملاء</li>
              <li>الشحن والتوصيل</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">نشرتنا الإخبارية</h4>
            <div className="flex gap-2">
              <button className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm">اشترك</button>
              <input type="email" placeholder="بريدك الإلكتروني" className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 flex-grow outline-none text-right text-sm" />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-50 text-center text-gray-400 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} اطلب وما هويصلك طلبك
        </div>
      </footer>

      {/* Overlays */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />
      <AIShoppingAssistant />

      <style>{`
        @keyframes slide-in-left { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes slide-in-bottom { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-in-left { animation: slide-in-left 0.4s ease-out; }
        .animate-slide-in-bottom { animation: slide-in-bottom 0.3s ease-out; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
