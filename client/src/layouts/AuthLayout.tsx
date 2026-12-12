import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-6">
      <div className="max-w-md w-full space-y-6">
        {/* Logo/Brand */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary">
            Shakthi Picture Framing
          </h1>
          <p className="mt-2 text-gray-600">
            Premium framing solutions
          </p>
          <div className="mt-4 flex justify-end">
            <Button asChild variant="outline" className="text-black hover:text-black">
              <Link to="/">
                <ArrowLeft aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>

        {/* Auth Form Content */}
        <div className="bg-white py-8 px-6 shadow-lg rounded-lg">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
