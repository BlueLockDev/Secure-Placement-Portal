import { Link } from 'react-router-dom';
import { Shield, Lock, Users, FileCheck } from 'lucide-react';
import Button from '../components/Button';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Shield className="h-20 w-20 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Secure Internship & Placement Portal
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive platform for managing internship and placement
            applications with enterprise-grade security and role-based access
            control.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/login">
              <Button variant="primary" className="px-8 py-3 text-lg">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="secondary" className="px-8 py-3 text-lg">
                Register as Student
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <Lock className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Secure Authentication
            </h3>
            <p className="text-gray-600">
              Multi-factor authentication with OTP verification ensures only
              authorized users can access the platform.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <Users className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Role-Based Access
            </h3>
            <p className="text-gray-600">
              Separate dashboards and permissions for students, admins, and
              recruiters with granular access control.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <FileCheck className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Encrypted Data
            </h3>
            <p className="text-gray-600">
              All sensitive data including resumes and personal information are
              encrypted at rest and in transit.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Easy Application Submission
                </h4>
                <p className="text-gray-600 text-sm">
                  Students can apply for internships with a simple form and
                  resume upload.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Real-Time Status Tracking
                </h4>
                <p className="text-gray-600 text-sm">
                  Track application status with encoded tracking IDs and
                  detailed timeline.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Admin Application Management
                </h4>
                <p className="text-gray-600 text-sm">
                  Admins can review, approve, or reject applications with signed
                  approval tracking.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Recruiter Dashboard
                </h4>
                <p className="text-gray-600 text-sm">
                  Recruiters can view assigned applications with read-only access
                  to student profiles.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Secure File Upload
                </h4>
                <p className="text-gray-600 text-sm">
                  Resume uploads with file type validation and secure storage.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Access Control
                </h4>
                <p className="text-gray-600 text-sm">
                  Unauthorized access attempts are logged and blocked
                  automatically.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Demo Credentials for Testing:</p>
          <div className="inline-block bg-gray-100 rounded-lg p-4 text-left text-sm">
            <p className="font-semibold mb-2">Admin:</p>
            <p className="font-mono text-xs">Email: admin@portal.com</p>
            <p className="font-mono text-xs">Password: Kj@9mL#pQx$2vN8wRt5!bZ</p>
            <p className="font-semibold mt-3 mb-2">Recruiter:</p>
            <p className="font-mono text-xs">Email: recruiter@company.com</p>
            <p className="font-mono text-xs">Password: Bz@4dF#sG7$hY2jK9p3!mX</p>
            <p className="font-semibold mt-3 mb-2">Student:</p>
            <p className="font-mono text-xs">Email: any@student.com</p>
            <p className="font-mono text-xs">Password: student123</p>
            <p className="text-gray-500 mt-2">OTP for all: 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
}
