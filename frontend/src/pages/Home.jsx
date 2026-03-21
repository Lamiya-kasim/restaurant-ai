import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Home() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-950 via-red-900 to-orange-800">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <div className="text-2xl font-black text-white">🍽️ Restaurant<span className="text-orange-400">AI</span></div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-orange-200 text-sm">👋 {user.name}</span>
              <Link to="/menu" className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-4 py-2 rounded-xl transition hover:scale-105">
                Browse Menu
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-xl transition">
                  Admin
                </Link>
              )}
              <button onClick={logout} className="text-orange-300 hover:text-white text-sm transition">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-orange-200 hover:text-white transition font-medium">Login</Link>
              <Link to="/register" className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-4 py-2 rounded-xl transition hover:scale-105">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-4 py-24">
        <div className="text-8xl mb-6 animate-bounce">🍽️</div>
        <h1 className="text-6xl font-black text-white mb-4 leading-tight">
          Dining Powered<br /><span className="text-orange-400">by AI</span>
        </h1>
        <p className="text-orange-200 text-xl max-w-xl mb-10">
          Get personalized meal recommendations, order your favorites, and track your food in real time.
        </p>
        <div className="flex gap-4">
          <Link to="/menu" className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-2xl transition-all hover:scale-105 shadow-lg shadow-orange-500/30 text-lg">
            🍕 Browse Menu
          </Link>
          <Link to="/register" className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-all hover:scale-105 border border-white/20 text-lg">
            ✨ Get Started
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 pb-20 max-w-5xl mx-auto">
        {[
          { icon: '🤖', title: 'AI Recommendations', desc: 'Tell us your cravings and our AI suggests the perfect dish for you' },
          { icon: '⚡', title: 'Live Order Tracking', desc: 'Track your order in real time from kitchen to your table' },
          { icon: '🍳', title: 'Fresh & Delicious', desc: 'Every dish crafted with the finest ingredients by our expert chefs' },
        ].map((f, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition">
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
            <p className="text-orange-200 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}