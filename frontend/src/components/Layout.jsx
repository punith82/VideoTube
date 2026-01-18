import { Link, useNavigate } from 'react-router-dom'
import { FiSearch, FiMenu, FiBell } from 'react-icons/fi'
import { useState } from 'react'

export function Layout({ children }) {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`)
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <header className="sticky top-0 z-50 bg-[#0f0f0f] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center space-x-8">
              <button className="text-white hover:bg-gray-800 p-2 rounded-full">
                <FiMenu size={24} />
              </button>
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-red-600">VideoTube</span>
              </Link>
            </div>

            <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-8">
              <div className="flex">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  className="flex-1 bg-[#121212] border border-gray-700 rounded-l-full px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="bg-[#222222] border border-l-0 border-gray-700 rounded-r-full px-6 py-2 text-white hover:bg-[#303030]"
                >
                  <FiSearch size={20} />
                </button>
              </div>
            </form>

            <div className="flex items-center space-x-4">
              <button className="text-white hover:bg-gray-800 p-2 rounded-full">
                <FiBell size={24} />
              </button>
              <Link
                to="/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  )
}
