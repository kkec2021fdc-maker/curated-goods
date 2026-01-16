
// @description The main application component that orchestrates the layout and renders the product catalog.
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import { SAMPLE_PRODUCTS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream font-sans text-warmBrown selection:bg-caramel/20">
      <Header />
      <main>
        <Hero />
        
        {/* Featured Products Section */}
        <section id="featured" className="py-20 px-4 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2">
              <span className="text-caramel font-bold tracking-widest text-xs uppercase">Curated Collection</span>
              <h2 className="text-3xl md:text-4xl font-bold">今日精選好物</h2>
              <p className="text-warmBrown/60 max-w-md">每一件商品都經過我們嚴格挑選，確保兼具美感與實用性。</p>
            </div>
            <div className="flex items-center gap-6">
              <button className="text-sm font-semibold border-b-2 border-caramel pb-1">熱門商品</button>
              <button className="text-sm font-medium text-warmBrown/40 hover:text-warmBrown pb-1 smooth-transition">最新到貨</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SAMPLE_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Newsletter / Call to Action */}
        <section className="bg-warmBrown py-24 px-4 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">加入質感生活圈</h2>
            <p className="text-white/70 mb-10 text-lg">訂閱我們的電子報，搶先獲得新品上市通知與專屬購物優惠。</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="輸入您的電子郵件" 
                className="flex-grow px-6 py-4 rounded-xl border-none focus:ring-2 focus:ring-caramel text-warmBrown bg-white/95"
              />
              <button className="bg-caramel text-white px-10 py-4 rounded-xl hover:bg-caramel/90 smooth-transition font-bold shadow-lg shadow-caramel/20">
                立即訂閱
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-cream-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="font-bold text-2xl mb-6">質感<span className="text-caramel">好物</span>分享</h3>
              <p className="text-warmBrown/60 text-base leading-relaxed max-w-sm">
                生活不該只是生存。我們致力於分享那些能為日常帶來溫度與靈感的器物，陪你一起打造理想的生活樣貌。
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">關於我們</h4>
              <ul className="space-y-4 text-sm text-warmBrown/60">
                <li><a href="#" className="hover:text-caramel smooth-transition">品牌故事</a></li>
                <li><a href="#" className="hover:text-caramel smooth-transition">聯絡我們</a></li>
                <li><a href="#" className="hover:text-caramel smooth-transition">合作提案</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">服務條款</h4>
              <ul className="space-y-4 text-sm text-warmBrown/60">
                <li><a href="#" className="hover:text-caramel smooth-transition">購物與配送</a></li>
                <li><a href="#" className="hover:text-caramel smooth-transition">退換貨須知</a></li>
                <li><a href="#" className="hover:text-caramel smooth-transition">隱私權政策</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-cream-dark flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-warmBrown/40">
              © 2024 質感好物分享. All rights reserved.
            </div>
            <div className="flex gap-6 text-xl text-warmBrown/60">
              <a href="#" className="hover:text-caramel smooth-transition"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="hover:text-caramel smooth-transition"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" className="hover:text-caramel smooth-transition"><i className="fa-brands fa-line"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
