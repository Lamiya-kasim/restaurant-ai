import { useState, useEffect } from 'react';
import { ShoppingCart, Sparkles, Star, X, Plus, Minus } from 'lucide-react';

const API_BASE = 'http://localhost:3000/api';

const categoryEmojis = {
  All: '🍽️', Pizza: '🍕', Burgers: '🍔', Salads: '🥗',
  Pasta: '🍝', Desserts: '🍰', Drinks: '🥤',
};

export default function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [categories, setCategories] = useState(['All']);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenu();
    fetchRecommendations();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await fetch(`${API_BASE}/menu`);
      const data = await res.json();
      if (data.success) {
        setMenuItems(data.data);
        const cats = ['All', ...new Set(data.data.map(i => i.category))];
        setCategories(cats);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const res = await fetch(`${API_BASE}/menu/recommendations`);
      const data = await res.json();
      if (data.success) setRecommended(data.data);
    } catch (e) { console.error(e); }
  };

  const getAIRecommendation = async () => {
    setAiLoading(true);
    setAiMessage('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          messages: [{
            role: 'user',
            content: `You are a friendly restaurant AI. Our menu has: ${menuItems.map(i => `${i.name} (${i.category}, $${i.price})`).join(', ')}. 
            Give a warm, 2-3 sentence recommendation for what to order tonight. Be specific about 2 items and why they pair well together. Keep it conversational and fun!`
          }]
        })
      });
      const d = await res.json();
      setAiMessage(d.content?.[0]?.text || 'Try our chef specials tonight!');
    } catch {
      setAiMessage("Tonight's top picks: our Spaghetti Carbonara pairs beautifully with a Caesar Salad — comfort food meets freshness! Finish with the Chocolate Lava Cake for an unforgettable meal. 🍽️");
    } finally {
      setAiLoading(false);
    }
  };

  const filtered = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(i => i.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev
      .map(c => c.id === id ? { ...c, qty: c.qty + delta } : c)
      .filter(c => c.qty > 0)
    );
  };

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-amber-400">🍴 Our Menu</h1>
          <p className="text-gray-400 text-sm">Fresh ingredients, crafted with love</p>
        </div>
        <button
          onClick={() => setCartOpen(true)}
          className="relative bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2 rounded-full flex items-center gap-2 transition-all"
        >
          <ShoppingCart size={18} />
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* AI Recommendation Banner */}
        <div className="mb-8 bg-gradient-to-r from-purple-900/60 to-amber-900/40 border border-purple-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="text-purple-400" size={20} />
            <span className="text-purple-300 font-semibold">AI Chef's Recommendation</span>
          </div>
          {aiMessage ? (
            <p className="text-gray-200 leading-relaxed">{aiMessage}</p>
          ) : (
            <p className="text-gray-400">Let our AI suggest the perfect meal for you tonight!</p>
          )}
          <button
            onClick={getAIRecommendation}
            disabled={aiLoading}
            className="mt-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2"
          >
            <Sparkles size={15} />
            {aiLoading ? 'Thinking...' : 'Get AI Recommendation'}
          </button>
        </div>

        {/* Chef's Picks */}
        {recommended.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-amber-400 mb-4 flex items-center gap-2">
              <Star size={18} /> Chef's Picks
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {recommended.map(item => (
                <div key={item.id} className="min-w-[200px] bg-gray-800 border border-amber-500/30 rounded-xl overflow-hidden flex-shrink-0">
                  {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-full h-28 object-cover" />}
                  <div className="p-3">
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-amber-400 text-sm">${item.price.toFixed(2)}</p>
                    <button onClick={() => addToCart(item)}
                      className="mt-2 w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold py-1.5 rounded-lg transition-all">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-amber-500 text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {categoryEmojis[cat] || '🍴'} {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-800 rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(item => (
              <div key={item.id} className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all group">
                {item.imageUrl && (
                  <div className="overflow-hidden h-48">
                    <img src={item.imageUrl} alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-white">{item.name}</h3>
                    {item.isRecommended && (
                      <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full">⭐ Pick</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-400 font-bold text-lg">${item.price.toFixed(2)}</span>
                    <button onClick={() => addToCart(item)}
                      className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all flex items-center gap-1">
                      <Plus size={15} /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-sm bg-gray-900 border-l border-gray-700 flex flex-col">
            <div className="p-5 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold">Your Cart 🛒</h2>
              <button onClick={() => setCartOpen(false)}><X size={22} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <p className="text-gray-400 text-center mt-10">Your cart is empty</p>
              ) : cart.map(item => (
                <div key={item.id} className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
                  {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />}
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-amber-400 text-sm">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, -1)} className="bg-gray-700 hover:bg-gray-600 w-7 h-7 rounded-full flex items-center justify-center">
                      <Minus size={13} />
                    </button>
                    <span className="w-5 text-center text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="bg-gray-700 hover:bg-gray-600 w-7 h-7 rounded-full flex items-center justify-center">
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-700">
                <div className="flex justify-between text-lg font-bold mb-4">
                  <span>Total</span>
                  <span className="text-amber-400">${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-all">
                  Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}