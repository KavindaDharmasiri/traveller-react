import DashboardLayout from '../../common/layouts/DashboardLayout'

function UserDashboard() {
  const menuItems = [
    { label: 'Dashboard', href: '#', icon: '🏠' },
    { label: 'My Bookings', href: '#', icon: '📅' },
    { label: 'Destinations', href: '#', icon: '🌍' },
    { label: 'Favorites', href: '#', icon: '❤️' },
    { label: 'Profile', href: '#', icon: '👤' },
    { label: 'Support', href: '#', icon: '💬' },
  ]

  const user = { name: 'John Doe', role: 'Traveller' }

  return (
    <DashboardLayout 
      menuItems={menuItems} 
      userType="user" 
      title="My Dashboard" 
      user={user}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <h3 className="text-lg font-semibold mb-2">Upcoming Trips</h3>
          <p className="text-3xl font-bold">3</p>
          <p className="text-blue-100 text-sm">Next: Paris in 5 days</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
          <h3 className="text-lg font-semibold mb-2">Completed Trips</h3>
          <p className="text-3xl font-bold">12</p>
          <p className="text-green-100 text-sm">Last: Tokyo</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
          <h3 className="text-lg font-semibold mb-2">Reward Points</h3>
          <p className="text-3xl font-bold">2,450</p>
          <p className="text-purple-100 text-sm">Redeem for discounts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Recent Bookings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium">Paris City Tour</h4>
                <p className="text-sm text-gray-600">March 15-20, 2024</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Confirmed</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium">Bali Beach Resort</h4>
                <p className="text-sm text-gray-600">April 10-17, 2024</p>
              </div>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">Pending</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Recommended for You</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-pink-400 rounded-lg"></div>
              <div>
                <h4 className="font-medium">Santorini Sunset</h4>
                <p className="text-sm text-gray-600">Greece • 5 days</p>
                <p className="text-sm font-semibold text-blue-600">$899</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg"></div>
              <div>
                <h4 className="font-medium">Swiss Alps Adventure</h4>
                <p className="text-sm text-gray-600">Switzerland • 7 days</p>
                <p className="text-sm font-semibold text-blue-600">$1,299</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default UserDashboard