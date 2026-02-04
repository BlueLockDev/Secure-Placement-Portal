import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, XCircle, FileText, User, Briefcase } from 'lucide-react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import Button from '../../components/Button';

const mockApplicationData: Record<string, any> = {
  APP001: {
    id: 'APP001',
    position: 'Software Engineering Intern',
    company: 'Tech Corp',
    appliedDate: '2024-01-15',
    status: 'under_review',
    timeline: [
      {
        status: 'Submitted',
        date: '2024-01-15',
        completed: true,
        description: 'Application submitted successfully',
      },
      {
        status: 'Under Review',
        date: '2024-01-16',
        completed: true,
        description: 'Application is being reviewed by the admin',
      },
      {
        status: 'Approved/Rejected',
        date: 'Pending',
        completed: false,
        description: 'Waiting for final decision',
      },
    ],
  },
  APP002: {
    id: 'APP002',
    position: 'Data Science Intern',
    company: 'Analytics Inc',
    appliedDate: '2024-01-10',
    status: 'approved',
    timeline: [
      {
        status: 'Submitted',
        date: '2024-01-10',
        completed: true,
        description: 'Application submitted successfully',
      },
      {
        status: 'Under Review',
        date: '2024-01-11',
        completed: true,
        description: 'Application reviewed by admin',
      },
      {
        status: 'Approved',
        date: '2024-01-12',
        completed: true,
        description: 'Application approved with digital signature',
      },
    ],
  },
  APP003: {
    id: 'APP003',
    position: 'Frontend Developer Intern',
    company: 'WebDev Solutions',
    appliedDate: '2024-01-05',
    status: 'rejected',
    timeline: [
      {
        status: 'Submitted',
        date: '2024-01-05',
        completed: true,
        description: 'Application submitted successfully',
      },
      {
        status: 'Under Review',
        date: '2024-01-06',
        completed: true,
        description: 'Application reviewed by admin',
      },
      {
        status: 'Rejected',
        date: '2024-01-07',
        completed: true,
        description: 'Application rejected',
      },
    ],
  },
};

export default function ApplicationStatus() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const application = id ? mockApplicationData[id] : null;

  if (!application) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Application Not Found
          </h2>
          <p className="text-gray-600 mt-2">
            The application ID you're looking for doesn't exist.
          </p>
          <Button
            onClick={() => navigate('/student/dashboard')}
            variant="primary"
            className="mt-4"
          >
            Back to Dashboard
          </Button>
        </div>
      </Layout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600';
      case 'rejected':
        return 'text-red-600';
      default:
        return 'text-yellow-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-8 w-8" />;
      case 'rejected':
        return <XCircle className="h-8 w-8" />;
      default:
        return <Clock className="h-8 w-8" />;
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            Application Status
          </h1>
          <Button
            variant="secondary"
            onClick={() => navigate('/student/dashboard')}
          >
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                {getStatusIcon(application.status)}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {application.position}
                  </h2>
                  <p className="text-gray-600">{application.company}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Tracking ID</p>
                <p className="text-lg font-mono font-semibold text-blue-600">
                  {application.id}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start space-x-3">
                <FileText className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Applied On</p>
                  <p className="font-medium text-gray-900">
                    {new Date(application.appliedDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Briefcase className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Position</p>
                  <p className="font-medium text-gray-900">
                    {application.position}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <User className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Company</p>
                  <p className="font-medium text-gray-900">
                    {application.company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Application Timeline">
          <div className="space-y-6">
            {application.timeline.map((step: any, index: number) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {step.completed ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <Clock className="h-6 w-6" />
                    )}
                  </div>
                  {index < application.timeline.length - 1 && (
                    <div
                      className={`w-1 h-16 ${
                        step.completed ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>

                <div className="flex-1 pb-8">
                  <h3
                    className={`font-semibold ${
                      step.completed ? 'text-gray-900' : 'text-gray-500'
                    }`}
                  >
                    {step.status}
                  </h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {application.status === 'approved' && (
          <Card>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-green-900">
                    Application Approved
                  </h4>
                  <p className="text-sm text-green-800 mt-1">
                    Your application has been approved with a digital signature.
                    You will be contacted by the company soon.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {application.status === 'rejected' && (
          <Card>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <XCircle className="h-6 w-6 text-red-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-red-900">
                    Application Rejected
                  </h4>
                  <p className="text-sm text-red-800 mt-1">
                    Unfortunately, your application was not successful this time.
                    You can apply for other positions.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
}
