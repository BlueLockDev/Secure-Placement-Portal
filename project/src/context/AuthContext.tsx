import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin' | 'recruiter';
  studentId?: string;
}

interface AuthContextType {
  user: User | null;
  pendingUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  verifyRegistrationOTP: (email: string, otp: string) => Promise<void>;
  sendOTP: (email: string) => Promise<void>;
  verifyOTP: (otp: string) => Promise<User>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [pendingUser, setPendingUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Login failed');
      }

      const data = await response.json();

      if (data.requiresMFA) {
        // User needs MFA verification
        setPendingUser({
          id: '0',
          name: email,
          email: email,
          role: 'student',
        });
      } else {
        // Direct login (no MFA)
        setUser({
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          role: data.user.role,
        });
      }
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (userData: any) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userData.email,
          password: userData.password,
          name: userData.name,
          phone: userData.phone,
          studentId: userData.studentId,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Registration failed');
      }

      const data = await response.json();

      // Store pending user email for OTP verification
      setPendingUser({
        id: '0',
        name: userData.name,
        email: userData.email,
        role: 'student',
        studentId: userData.studentId,
      });
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  };

  const verifyRegistrationOTP = async (email: string, otp: string) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/verify-registration-otp',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'OTP verification failed');
      }

      const data = await response.json();
      // Registration OTP verified - user can now login
      setPendingUser(null);
    } catch (error: any) {
      throw new Error(error.message || 'OTP verification failed');
    }
  };

  const verifyOTP = async (otp: string): Promise<User> => {
    try {
      const email = pendingUser?.email;
      if (!email) throw new Error('No pending user');

      const response = await fetch('http://localhost:5000/api/auth/mfa/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
        credentials: 'include',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Invalid OTP');
      }

      const data = await response.json();

      const newUser = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
      };

      setUser(newUser);
      setPendingUser(null);
      return newUser;
    } catch (error: any) {
      throw new Error(error.message || 'OTP verification failed');
    }
  };

  const sendOTP = async (email: string) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/mfa/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to send OTP');
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to send OTP');
    }
  };

  const logout = () => {
    setUser(null);
    setPendingUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        pendingUser,
        login,
        register,
        verifyRegistrationOTP,
        sendOTP,
        verifyOTP,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

