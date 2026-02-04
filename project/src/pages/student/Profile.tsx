import { useState } from 'react';
import { Upload, User, Mail, Phone, FileText } from 'lucide-react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';

export default function StudentProfile() {
  const { user } = useAuth();
  const [resume, setResume] = useState<File | null>(null);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1234567890',
    studentId: user?.studentId || '',
    department: 'Computer Science',
    year: '3rd Year',
    cgpa: '8.5',
  });

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResume(e.target.files[0]);
      alert('Resume uploaded successfully!');
    }
  };

  const handleSave = () => {
    alert('Profile updated successfully!');
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card title="Personal Information">
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  value={profileData.name}
                  onChange={(e) =>
                    setProfileData({ ...profileData, name: e.target.value })
                  }
                  icon={<User className="h-5 w-5" />}
                />

                <Input
                  label="Email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
                  icon={<Mail className="h-5 w-5" />}
                />

                <Input
                  label="Phone Number"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData({ ...profileData, phone: e.target.value })
                  }
                  icon={<Phone className="h-5 w-5" />}
                />

                <Input
                  label="Student ID"
                  value={profileData.studentId}
                  disabled
                />
              </div>
            </Card>

            <Card title="Academic Information">
              <div className="space-y-4">
                <Input
                  label="Department"
                  value={profileData.department}
                  onChange={(e) =>
                    setProfileData({
                      ...profileData,
                      department: e.target.value,
                    })
                  }
                />

                <Input
                  label="Year"
                  value={profileData.year}
                  onChange={(e) =>
                    setProfileData({ ...profileData, year: e.target.value })
                  }
                />

                <Input
                  label="CGPA"
                  value={profileData.cgpa}
                  onChange={(e) =>
                    setProfileData({ ...profileData, cgpa: e.target.value })
                  }
                />
              </div>
            </Card>

            <div className="flex justify-end">
              <Button onClick={handleSave} variant="primary">
                Save Changes
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Card title="Resume">
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    {resume
                      ? resume.name
                      : 'No resume uploaded'}
                  </p>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                    />
                    <span className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Resume
                    </span>
                  </label>
                  <p className="text-xs text-gray-500 mt-2">
                    PDF, DOC, or DOCX (Max 5MB)
                  </p>
                </div>

                {resume && (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded text-sm">
                    Resume uploaded successfully!
                  </div>
                )}
              </div>
            </Card>

            <Card title="Profile Completion">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Profile Progress</span>
                  <span className="font-semibold text-blue-600">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full w-[85%]"></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Complete your profile to increase visibility to recruiters
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
