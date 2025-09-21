function Home({ setCurrentView }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex justify-between items-center px-8 py-4 bg-slate-800 text-white">
        <h1 className="text-2xl font-bold">Traveller</h1>
        <nav className="flex gap-8">
          <a href="#destinations" className="hover:text-blue-300">Destinations</a>
          <a href="#about" className="hover:text-blue-300">About</a>
          <a href="#contact" className="hover:text-blue-300">Contact</a>
        </nav>
      </header>
      
      <main className="flex-1 p-8">
        <section className="text-center py-16 bg-gradient-to-br from-blue-500 to-purple-600 text-white mb-12 rounded-lg">
          <h2 className="text-5xl font-bold mb-4">Discover Amazing Places</h2>
          <p className="text-xl mb-6">Your next adventure awaits</p>
          <div className="space-y-4">
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 text-lg rounded-md transition-colors block">
              Start Exploring
            </button>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => setCurrentView('admin')}
                className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2 rounded-md transition-colors"
              >
                Admin Dashboard
              </button>
              <button 
                onClick={() => setCurrentView('user')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                User Dashboard
              </button>
              <button 
                onClick={() => setCurrentView('provider')}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Provider Dashboard
              </button>
            </div>
          </div>
        </section>
        
        <section id="destinations">
          <h3 className="text-3xl font-bold text-center mb-8">Popular Destinations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg text-center shadow-lg">
              <h4 className="text-xl font-semibold mb-2">Paris</h4>
              <p className="text-gray-600">City of Light</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg text-center shadow-lg">
              <h4 className="text-xl font-semibold mb-2">Tokyo</h4>
              <p className="text-gray-600">Modern Metropolis</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg text-center shadow-lg">
              <h4 className="text-xl font-semibold mb-2">Bali</h4>
              <p className="text-gray-600">Tropical Paradise</p>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-slate-700 text-white text-center py-4">
        <p>&copy; 2024 Traveller. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Home