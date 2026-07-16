import axios from 'axios';
import { generateId } from '../utils/helpers';
import type { ApiUser, User } from '../types/index';

const API_URL = 'https://jsonplaceholder.typicode.com';

export const fetchUsersFromApi = async (): Promise<ApiUser[]> => {
  try {
    const response = await axios.get<ApiUser[]>(`${API_URL}/users`);
    return response.data.slice(0, 3); // Solo los primeros 3
  } catch (error) {
    console.error('Error fetching users from API:', error);
    throw error;
  }
};

export const mapApiUserToAppUser = (apiUser: ApiUser): Omit<User, 'id'> => {
  return {
    name: apiUser.name,
    email: apiUser.email,
    password: 'Inacap123', // Contraseña por defecto
    birthDate: '2000-01-01', // Fecha por defecto
    isBlocked: false,
    loginAttempts: 0
  };
};

export const loadApiUsers = async (existingUsers: User[]): Promise<User[]> => {
  try {
    // Verificar si ya se cargaron los usuarios de la API
    const hasApiUsers = existingUsers.some(user => 
      user.email === 'Sincere@april.biz' || 
      user.email === 'Shanna@melissa.tv' || 
      user.email === 'Nathan@yesenia.net'
    );
    
    if (hasApiUsers) {
      console.log('Usuarios API ya cargados');
      return existingUsers;
    }
    
    const apiUsers = await fetchUsersFromApi();
    const mappedUsers = apiUsers.map(apiUser => ({
      ...mapApiUserToAppUser(apiUser),
      id: generateId()
    }));
    
    console.log('Usuarios API cargados:', mappedUsers);
    return [...existingUsers, ...mappedUsers];
  } catch (error) {
    console.error('Error loading API users:', error);
    return existingUsers;
  }
};