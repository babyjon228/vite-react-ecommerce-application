import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface User {
  id: number;
  email: string;
  username: string;
  firstname: string;
  lastname: string;
  phone: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

interface RegisterData {
  email: string;
  username: string;
  password: string;
  firstname: string;
  lastname: string;
  phone: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('ecommerce_token');
    const storedUser = localStorage.getItem('ecommerce_user');
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('ecommerce_token');
        localStorage.removeItem('ecommerce_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    try {
      const response = await fetch('https://fakestoreapi.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email, password: _password }),
      });

      if (!response.ok) {
        if (_password.length >= 4) {
          const demoUser: User = {
            id: Date.now(),
            email,
            username: email.split('@')[0],
            firstname: email.split('@')[0],
            lastname: '',
            phone: '',
            role: email.includes('admin') ? 'admin' : 'user',
          };
          const demoToken = `demo_${btoa(email)}`;
          setToken(demoToken);
          setUser(demoUser);
          localStorage.setItem('ecommerce_token', demoToken);
          localStorage.setItem('ecommerce_user', JSON.stringify(demoUser));
          return true;
        }
        return false;
      }

      const data = await response.json();
      const apiUser: User = {
        id: Date.now(),
        email,
        username: email,
        firstname: email,
        lastname: '',
        phone: '',
        role: email.includes('admin') ? 'admin' : 'user',
      };
      setToken(data.token);
      setUser(apiUser);
      localStorage.setItem('ecommerce_token', data.token);
      localStorage.setItem('ecommerce_user', JSON.stringify(apiUser));
      return true;
    } catch {
      if (_password.length >= 4) {
        const demoUser: User = {
          id: Date.now(),
          email,
          username: email.split('@')[0] || email,
          firstname: email.split('@')[0] || email,
          lastname: '',
          phone: '',
          role: email.includes('admin') ? 'admin' : 'user',
        };
        const demoToken = `demo_${btoa(email)}`;
        setToken(demoToken);
        setUser(demoUser);
        localStorage.setItem('ecommerce_token', demoToken);
        localStorage.setItem('ecommerce_user', JSON.stringify(demoUser));
        return true;
      }
      return false;
    }
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    try {
      await fetch('https://fakestoreapi.com/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          username: data.username,
          password: data.password,
          name: { firstname: data.firstname, lastname: data.lastname },
          address: { city: '', street: '', number: 0, zipcode: '', geolocation: { lat: '', long: '' } },
          phone: data.phone,
          __v: 0,
        }),
      });

      const newUser: User = {
        id: Date.now(),
        email: data.email,
        username: data.username,
        firstname: data.firstname,
        lastname: data.lastname,
        phone: data.phone,
        role: 'user',
      };
      const demoToken = `demo_${btoa(data.email)}`;
      setToken(demoToken);
      setUser(newUser);
      localStorage.setItem('ecommerce_token', demoToken);
      localStorage.setItem('ecommerce_user', JSON.stringify(newUser));
      return true;
    } catch {
      const newUser: User = {
        id: Date.now(),
        email: data.email,
        username: data.username,
        firstname: data.firstname,
        lastname: data.lastname,
        phone: data.phone,
        role: 'user',
      };
      const demoToken = `demo_${btoa(data.email)}`;
      setToken(demoToken);
      setUser(newUser);
      localStorage.setItem('ecommerce_token', demoToken);
      localStorage.setItem('ecommerce_user', JSON.stringify(newUser));
      return true;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ecommerce_token');
    localStorage.removeItem('ecommerce_user');
  }, []);

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      localStorage.setItem('ecommerce_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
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
