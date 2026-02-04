import { Eye, FileText, Users, Briefcase } from 'lucide-react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import Button from '../../components/Button';

const assignedApplications = [
  {
    id: 'APP001',
    studentName: 'John Doe',
    studentId: 'STU001',
    position: 'Software Engineering Intern',
    email: 'john@student.com',
    phone: '+1234567890',
    cgpa: '8.5',
    department: 'Computer Science',
    year: '3rd Year',
    resume: 'john_doe_resume.pdf',
    appliedDate: '2024-01-15',
  },
  {
    id: 'APP004',
    studentName: 'Sarah Williams',
    studentId: 'STU004',
    position: 'Backend Developer Intern',
    email: 'sarah@student.com',
    phone: '+0987654321',
    cgpa: '9.0',
    department: 'Computer Science',
    year: '4th Year',
    resume: 'sarah_williams_resume.pdf',
    appliedDate: '2024-01-12',
  },
];

export default function RecruiterDashboard() {
  const handleViewResume = (resume: string) => {
    alert(`Opening resume: ${resume}`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Recruiter Dashboard
          </h1>
          <div className="flex items-center space-x-2">
            <Briefcase className="h-6 w-6 text-blue-600" />
            <span className="text-sm text-gray-600">Read-Only Access</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Assigned Applications</p>
                <p className="text-3xl font-bold text-gray-900">
                  {assignedApplications.length}
                </p>
              </div>
              <FileText className="h-12 w-12 text-blue-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Positions</p>
                <p className="text-3xl font-bold text-gray-900">2</p>
              </div>
              <Briefcase className="h-12 w-12 text-blue-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Candidates Reviewed</p>
                <p className="text-3xl font-bold text-gray-900">
                  {assignedApplications.length}
                </p>
              </div>
              <Users className="h-12 w-12 text-blue-600" />
            </div>
          </Card>
        </div>

        <Card title="Assigned Applications">
          <div className="space-y-6">
            {assignedApplications.map((app) => (
              <div
                key={app.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {app.studentName}
                    </h3>
                    <p className="text-blue-600 font-medium">{app.position}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {app.studentId}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Contact Details</p>
                    <p className="text-sm">
                      <span className="font-medium">Email:</span> {app.email}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Phone:</span> {app.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-1">
                      Academic Details
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Department:</span>{' '}
                      {app.department}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Year:</span> {app.year}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">CGPA:</span> {app.cgpa}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Applied:</span>{' '}
                    {new Date(app.appliedDate).toLocaleDateString()}
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="primary"
                      onClick={() => handleViewResume(app.resume)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Resume
                    </Button>
                  </div>
                </div>

                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> You have read-only access. Contact the
                    admin to approve or reject applications.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
