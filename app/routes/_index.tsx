import { Link } from "react-router";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-lg w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Travel Approval Request
          </h1>
          <p className="mt-2 text-gray-600">
            Welcome to the Travel Approval Request System
          </p>
        </div>
        <div className="space-y-4">
          <Link
            to="/login"
            className="block w-full text-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Administrator Login
          </Link>
          <Link
            to="/login-euser"
            className="block w-full text-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            User Login
          </Link>
          <Link
            to="/request/new"
            className="block w-full text-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
          >
            Fill Out a Travel Approval Request
          </Link>
        </div>
        <p className="text-center">
          <Link to="/faq" className="text-sm text-blue-600 hover:text-blue-500">
            Frequently Asked Questions
          </Link>
        </p>
      </div>
    </div>
  );
}
