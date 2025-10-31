import { ShoppingCart, LogOut, User, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

type HeaderProps = {
  cartItemsCount: number;
  onCartClick: () => void;
  onOrdersClick: () => void;
};

export function Header({ cartItemsCount, onCartClick, onOrdersClick }: HeaderProps) {
  const { user, signOut } = useAuth();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">MHP Cafeteria</h1>
            <p className="text-sm text-gray-600">Most Happening Place - Vignan University</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOrdersClick}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Package className="w-5 h-5" />
              <span className="hidden sm:inline">My Orders</span>
            </button>

            <button
              onClick={onCartClick}
              className="relative flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
              <User className="w-5 h-5 text-gray-700" />
              <span className="text-sm text-gray-700 hidden sm:inline">
                {user?.user_metadata?.full_name || user?.email}
              </span>
            </div>

            <button
              onClick={signOut}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
