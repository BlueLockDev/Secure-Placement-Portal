import { Link } from 'react-router-dom';
import { FileText, Upload, CheckCircle, Clock, XCircle } from 'lucide-react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import Button from '../../components/Button';

const mockApplications = [
  {
    id: 'APP001',
    position: 'Software Engineering Intern',
    company: 'Tech Corp',
    appliedDate: '2024-01-15',
    status: 'under_review',
  },
  {
    id: 'APP002',
    position: 'Data Science Intern',
    company: 'Analytics Inc',
    appliedDate: '2024-01-10',
    status: 'approved',
  },
  {
    id: 'APP003',
    position: 'Frontend Developer Intern',
    company: 'WebDev Solutions',
    appliedDate: '2024-01-05',
    status: 'rejected',
  },
];

export default function StudentDashboard() {
  const getStatusBadge = (status: string) => {
    const configs = {
      under_review: {
        icon: Clock,
        text: 'Under Review',
        className: 'bg-yellow-100 text-yellow-800',
      },
      approved: {
        icon: CheckCircle,
        text: 'Approved',
        className: 'bg-green-100 text-green-800',
      },
      rejected: {
        icon: XCircle,
        text: 'Rejected',
        className: 'bg-red-100 text-red-800',
      },
    };

    const config = configs[status as keyof typeof configs];
    const Icon = config.icon;

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.className}`}
      >
        <Icon className="h-4 w-4 mr-1" />
        {config.text}
      </span>
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <Link to="/student/apply">
            <Button variant="primary">
              <FileText className="h-5 w-5 mr-2 inline" />
              Apply for Internship
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900">
                  {mockApplications.length}
                </p>
              </div>
              <FileText className="h-12 w-12 text-blue-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-3xl font-bold text-green-600">
                  {
                    mockApplications.filter((app) => app.status === 'approved')
                      .length
                  }
                </p>
              </div>
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Under Review</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {
                    mockApplications.filter(
                      (app) => app.status === 'under_review'
                    ).length
                  }
                </p>
              </div>
              <Clock className="h-12 w-12 text-yellow-600" />
            </div>
          </Card>
        </div>

        <Card title="Quick Actions">
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/student/apply">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer">
                <FileText className="h-8 w-8 text-blue-600 mb-2" />
                <h3 className="font-semibold text-gray-900">
                  New Application
                </h3>
                <p className="text-sm text-gray-600">
                  Apply for a new internship position
                </p>
              </div>
            </Link>

            <Link to="/student/profile">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-blue-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Upload Resume</h3>
                <p className="text-sm text-gray-600">
                  Update your resume and profile
                </p>
              </div>
            </Link>
          </div>
        </Card>

        <Card title="My Applications">
          <div className="space-y-4">
            {mockApplications.map((app) => (
              <div
                key={app.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {app.position}
                    </h3>
                    <p className="text-gray-600">{app.company}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Applied: {new Date(app.appliedDate).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-500">
                      Tracking ID:{' '}
                      <span className="font-mono font-semibold">{app.id}</span>
                    </p>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    {getStatusBadge(app.status)}
                    <Link
                      to={`/student/application/${app.id}`}
                      className="text-sm text-blue-600 hover:text-blue-500"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
