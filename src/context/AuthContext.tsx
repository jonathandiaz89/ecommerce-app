import React, { createContext, useContext, useEffect } from 'react';
import type { User, AuthContextType } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { validateEmail, validatePassword } from '../utils/validations';
import { loadApiUsers } from '../api/jsonplaceholder';
import { generateId, isBirthday } from '../utils/helpers';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useLocalStorage<User[]>('users', []);
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('currentUser', null);
  const [loginAttempts, setLoginAttempts] = useLocalStorage<Record<string, number>>('loginAttempts', {});

  // Cargar usuarios de la API al iniciar
  useEffect(() => {
    const initializeUsers = async () => {
      try {
        const updatedUsers = await loadApiUsers(users);
        if (updatedUsers.length !== users.length) {
          setUsers(updatedUsers);
        }
      } catch (error) {
        console.error('Error initializing users:', error);
      }
    };
    initializeUsers();
  }, []);

  const register = async (userData: Omit<User, 'id'>): Promise<boolean> => {
    // Validar que el email no exista
    const emailExists = users.some(user => user.email === userData.email);
    if (emailExists) {
      alert('Este correo ya está registrado');
      return false;
    }

    // Validar email
    const emailValidation = validateEmail(userData.email);
    if (!emailValidation.isValid) {
      alert(emailValidation.message);
      return false;
    }

    // Validar contraseña
    const passwordValidation = validatePassword(userData.password);
    if (!passwordValidation.isValid) {
      alert(passwordValidation.message);
      return false;
    }

    const newUser: User = {
      ...userData,
      id: generateId(),
      isBlocked: false,
      loginAttempts: 0
    };

    setUsers([...users, newUser]);
    return true;
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const user = users.find(u => u.email === email);
    
    if (!user) {
      alert('Usuario no encontrado');
      return false;
    }

    if (user.isBlocked) {
      alert('Esta cuenta está bloqueada');
      return false;
    }

    if (user.password !== password) {
      const attempts = (loginAttempts[email] || 0) + 1;
      setLoginAttempts({ ...loginAttempts, [email]: attempts });
      
      if (attempts >= 3) {
        // Bloquear usuario
        const updatedUsers = users.map(u => 
          u.email === email ? { ...u, isBlocked: true } : u
        );
        setUsers(updatedUsers);
        alert('Cuenta bloqueada por múltiples intentos fallidos');
      } else {
        alert(`Contraseña incorrecta. Intentos restantes: ${3 - attempts}`);
      }
      return false;
    }

    // Login exitoso - resetear intentos
    setLoginAttempts({ ...loginAttempts, [email]: 0 });
    setCurrentUser(user);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const blockUser = (email: string) => {
    const updatedUsers = users.map(u => 
      u.email === email ? { ...u, isBlocked: true } : u
    );
    setUsers(updatedUsers);
  };

  const checkBirthday = (birthDate: string): boolean => {
    return isBirthday(birthDate);
  };

  return (
    <AuthContext.Provider value={{
      user: currentUser,
      isAuthenticated: !!currentUser,
      login,
      logout,
      register,
      blockUser,
      checkBirthday
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};