// Tipos para Productos
export interface Product {
  id: string | number;
  name: string;
  category: string;
  price: number;
  offerPrice?: number;
  stock: number;
  description: string;
  image: string;
  isOnSale?: boolean;
}

// Tipos para Usuarios
export interface User {
  id?: string;
  name: string;
  email: string;
  password: string;
  birthDate: string;
  isBlocked?: boolean;
  loginAttempts?: number;
}

// Tipos para el Carrito
export interface CartItem {
  productId: string | number;
  quantity: number;
  product: Product;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

// Tipos para la API (JSONPlaceholder)
export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Contexto de Autenticación
export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Omit<User, 'id'>) => Promise<boolean>;
  blockUser: (email: string) => void;
  checkBirthday: (birthDate: string) => boolean;
}