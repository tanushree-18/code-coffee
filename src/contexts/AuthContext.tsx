import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: 'employer' | 'employee';
  businessName?: string;
  address?: string;
  skills?: string[];
}

interface AuthContextType {
  user: User | null;
  login: (phone: string, otp: string, role: 'employer' | 'employee') => Promise<boolean>;
  register: (userData: Partial<User>) => Promise<string>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (phone: string, otp: string, role: 'employer' | 'employee'): Promise<boolean> => {
    // Mock OTP verification - any 4 digit number works
    if (otp.length === 4) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const existingUser = users.find((u: User) => u.phone === phone && u.role === role);
      
      if (existingUser) {
        setUser(existingUser);
        localStorage.setItem('user', JSON.stringify(existingUser));
        return true;
      }
    }
    return false;
  };

  const register = async (userData: Partial<User>): Promise<string> => {
    const id = `${userData.role}_${Date.now()}`;
    const newUser: User = {
      id,
      name: userData.name || '',
      phone: userData.phone || '',
      email: userData.email,
      role: userData.role!,
      businessName: userData.businessName,
      address: userData.address,
      skills: userData.skills || []
    };

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return id;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: User) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};