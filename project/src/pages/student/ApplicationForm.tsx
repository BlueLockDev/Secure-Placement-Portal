import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText } from 'lucide-react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import ResumeUpload from '../../components/ResumeUpload';

export default function ApplicationForm() {
  const navigate = useNavigate();
  const [resume, setResume] = useState<{
    filename: string;
    originalName: string;
    size: number;
    uploadedAt: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    position: '',
    company: '',
    location: '',
    duration: '',
    description: '',
    whyApply: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleResumeUpload = async (file: File) => {
    try {
      setLoading(true);
      const formDataObj = new FormData();
      formDataObj.append('resume', file);

      const response = await fetch(
        'http://localhost:5000/api/resumes/upload',
        {
          method: 'POST',
          body: formDataObj,
          credentials: 'include',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
          },
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      const data = await response.json();
      setResume(data.resume);
    } catch (error: any) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleResumeDelete = async () => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    try {
      setLoading(true);
      const response = await fetch(
        'http://localhost:5000/api/resumes/delete',
        {
          method: 'DELETE',
          credentials: 'include',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setResume(null);
    } catch (error: any) {
      alert('Failed to delete resume: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResumeDownload = async () => {
    if (!resume) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/resumes/download/${resume.filename}`,
        {
          credentials: 'include',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Download failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = resume.originalName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error: any) {
      alert('Failed to download resume: ' + error.message);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!resume) {
      alert('Please upload your resume');
      return;
    }

    const trackingId = 'APP' + Math.random().toString().substring(2, 8);
    alert(
      `Application submitted successfully!\n\nTracking ID: ${trackingId}\n\nYou can track your application status using this ID.`
    );
    navigate('/student/dashboard');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            New Internship Application
          </h1>
          <p className="text-gray-600 mt-2">
            Fill in the details below to apply for an internship position
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card title="Position Details">
            <div className="space-y-4">
              <Input
                label="Position Title"
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g., Software Engineering Intern"
                required
              />

              <Input
                label="Company Name"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g., Tech Corp"
                required
              />

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., San Francisco, CA"
                  required
                />

                <Input
                  label="Duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 3 months"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the internship role and responsibilities"
                  required
                />
              </div>
            </div>
          </Card>

          <Card title="Application Details">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Why do you want to apply for this position?
                </label>
                <textarea
                  name="whyApply"
                  value={formData.whyApply}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Explain your interest and qualifications for this position"
                  required
                />
              </div>
            </div>
          </Card>

          <Card title="Resume Upload">
            <ResumeUpload
              onUpload={handleResumeUpload}
              onDelete={handleResumeDelete}
              onDownload={handleResumeDownload}
              resume={resume || undefined}
              disabled={loading}
            />
          </Card>

          <Card>
            <div className="space-y-4">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  required
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">
                  I confirm that all the information provided is accurate and I
                  agree to the terms and conditions of the application process.
                </span>
              </div>
            </div>
          </Card>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/student/dashboard')}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
