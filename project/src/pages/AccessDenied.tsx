import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';
import Button from '../components/Button';

export default function AccessDenied() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 rounded-full p-6">
            <ShieldAlert className="h-16 w-16 text-red-600" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Access Denied
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          You don't have permission to access this page. This could be because:
        </p>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8 text-left">
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>Your account role doesn't have access to this resource</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>You're trying to access an admin or recruiter-only page</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>Your session may have expired</span>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <Button
            variant="primary"
            fullWidth
            onClick={() => navigate('/')}
          >
            <Home className="h-5 w-5 mr-2 inline" />
            Go to Home
          </Button>

          <Button
            variant="secondary"
            fullWidth
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>
        </div>

        <p className="text-sm text-gray-500 mt-8">
          If you believe this is an error, please contact the administrator.
        </p>
      </div>
    </div>
  );
}
