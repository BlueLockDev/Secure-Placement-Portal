import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';

export default function VerifyOTP() {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const { verifyOTP, verifyRegistrationOTP, sendOTP, pendingUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // All OTP verification on this page is for login MFA
  // (Registration no longer requires OTP verification)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Login MFA OTP verification
      const verifiedUser = await verifyOTP(otp);
      if (verifiedUser?.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (verifiedUser?.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setError('');
    setResendLoading(true);
    try {
      if (pendingUser?.email) {
        await sendOTP(pendingUser.email);
        alert('OTP resent successfully! Check your email or console.');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Shield className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Verify OTP</h2>
          <p className="text-gray-600 mt-2">
            Enter the 6-digit code sent to your email
          </p>
          {pendingUser?.email && (
            <p className="text-sm text-gray-500 mt-1">{pendingUser.email}</p>
          )}
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <Input
              label="Enter OTP"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              required
            />

            <Button type="submit" fullWidth disabled={loading || otp.length !== 6}>
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </Button>

            <button
              type="button"
              onClick={handleResendOTP}
              disabled={resendLoading}
              className="w-full text-sm text-blue-600 hover:text-blue-500 mt-2 disabled:text-gray-400"
            >
              {resendLoading ? 'Sending...' : "Didn't receive the code? Resend OTP"}
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}
