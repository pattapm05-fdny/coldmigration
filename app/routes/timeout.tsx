import { Link } from "react-router";

export default function TimeoutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full text-center p-8 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-bold text-amber-600 mb-4">Session Expired</h1>
        <p className="text-gray-600 mb-6">
          Your session has timed out. Please log in again to continue.
        </p>
        <div className="space-x-4">
          <Link
            to="/login"
            className="inline-block py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Admin Login
          </Link>
          <Link
            to="/login-euser"
            className="inline-block py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            User Login
          </Link>
        </div>
      </div>
    </div>
  );
}
