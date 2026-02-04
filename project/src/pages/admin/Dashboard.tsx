import { useState } from 'react';
import { Users, FileText, CheckCircle, XCircle, Clock, Shield } from 'lucide-react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import Button from '../../components/Button';

const mockApplications = [
  {
    id: 'APP001',
    studentName: 'John Doe',
    studentId: 'STU001',
    position: 'Software Engineering Intern',
    company: 'Tech Corp',
    appliedDate: '2024-01-15',
    status: 'under_review',
    resume: 'john_doe_resume.pdf',
  },
  {
    id: 'APP002',
    studentName: 'Jane Smith',
    studentId: 'STU002',
    position: 'Data Science Intern',
    company: 'Analytics Inc',
    appliedDate: '2024-01-10',
    status: 'approved',
    resume: 'jane_smith_resume.pdf',
  },
  {
    id: 'APP003',
    studentName: 'Mike Johnson',
    studentId: 'STU003',
    position: 'Frontend Developer Intern',
    company: 'WebDev Solutions',
    appliedDate: '2024-01-05',
    status: 'rejected',
    resume: 'mike_johnson_resume.pdf',
  },
  {
    id: 'APP004',
    studentName: 'Sarah Williams',
    studentId: 'STU004',
    position: 'Backend Developer Intern',
    company: 'Cloud Systems',
    appliedDate: '2024-01-12',
    status: 'under_review',
    resume: 'sarah_williams_resume.pdf',
  },
];

export default function AdminDashboard() {
  const [applications, setApplications] = useState(mockApplications);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const handleApprove = (appId: string) => {
    setApplications(
      applications.map((app) =>
        app.id === appId ? { ...app, status: 'approved' } : app
      )
    );
    alert(`Application ${appId} approved successfully!`);
  };

  const handleReject = (appId: string) => {
    setApplications(
      applications.map((app) =>
        app.id === appId ? { ...app, status: 'rejected' } : app
      )
    );
    alert(`Application ${appId} rejected.`);
  };

  const filteredApplications =
    filterStatus === 'all'
      ? applications
      : applications.filter((app) => app.status === filterStatus);

  const stats = {
    total: applications.length,
    approved: applications.filter((app) => app.status === 'approved').length,
    rejected: applications.filter((app) => app.status === 'rejected').length,
    pending: applications.filter((app) => app.status === 'under_review').length,
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      under_review: {
        text: 'Under Review',
        className: 'bg-yellow-100 text-yellow-800',
      },
      approved: {
        text: 'Approved',
        className: 'bg-green-100 text-green-800',
      },
      rejected: {
        text: 'Rejected',
        className: 'bg-red-100 text-red-800',
      },
    };

    const config = configs[status as keyof typeof configs];

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.className}`}
      >
        {config.text}
      </span>
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-blue-600" />
            <span className="text-sm text-gray-600">Admin Access</span>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <FileText className="h-12 w-12 text-blue-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats.approved}
                </p>
              </div>
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-3xl font-bold text-red-600">
                  {stats.rejected}
                </p>
              </div>
              <XCircle className="h-12 w-12 text-red-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {stats.pending}
                </p>
              </div>
              <Clock className="h-12 w-12 text-yellow-600" />
            </div>
          </Card>
        </div>

        <Card title="Application Management">
          <div className="space-y-4">
            <div className="flex space-x-2">
              <Button
                variant={filterStatus === 'all' ? 'primary' : 'secondary'}
                onClick={() => setFilterStatus('all')}
              >
                All Applications
              </Button>
              <Button
                variant={filterStatus === 'under_review' ? 'primary' : 'secondary'}
                onClick={() => setFilterStatus('under_review')}
              >
                Pending
              </Button>
              <Button
                variant={filterStatus === 'approved' ? 'primary' : 'secondary'}
                onClick={() => setFilterStatus('approved')}
              >
                Approved
              </Button>
              <Button
                variant={filterStatus === 'rejected' ? 'primary' : 'secondary'}
                onClick={() => setFilterStatus('rejected')}
              >
                Rejected
              </Button>
            </div>

            <div className="space-y-4">
              {filteredApplications.map((app) => (
                <div
                  key={app.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Users className="h-5 w-5 text-gray-500" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {app.studentName}
                        </h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                        <p>
                          <span className="font-medium">Student ID:</span>{' '}
                          {app.studentId}
                        </p>
                        <p>
                          <span className="font-medium">Position:</span>{' '}
                          {app.position}
                        </p>
                        <p>
                          <span className="font-medium">Company:</span>{' '}
                          {app.company}
                        </p>
                        <p>
                          <span className="font-medium">Applied:</span>{' '}
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </p>
                        <p>
                          <span className="font-medium">Tracking ID:</span>{' '}
                          <span className="font-mono">{app.id}</span>
                        </p>
                        <p>
                          <span className="font-medium">Resume:</span>{' '}
                          <a
                            href="#"
                            className="text-blue-600 hover:underline"
                            onClick={(e) => {
                              e.preventDefault();
                              alert(`Opening ${app.resume}`);
                            }}
                          >
                            {app.resume}
                          </a>
                        </p>
                      </div>
                    </div>

                    {app.status === 'under_review' && (
                      <div className="flex space-x-2 ml-4">
                        <Button
                          variant="success"
                          onClick={() => handleApprove(app.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleReject(app.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    )}

                    {app.status === 'approved' && (
                      <div className="ml-4 flex items-center text-green-600">
                        <CheckCircle className="h-5 w-5 mr-2" />
                        <span className="text-sm font-medium">
                          Digitally Signed & Approved
                        </span>
                      </div>
                    )}

                    {app.status === 'rejected' && (
                      <div className="ml-4 flex items-center text-red-600">
                        <XCircle className="h-5 w-5 mr-2" />
                        <span className="text-sm font-medium">
                          Application Rejected
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
