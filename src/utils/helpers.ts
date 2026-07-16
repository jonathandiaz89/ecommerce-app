// Generar ID único
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

// Formatear precio chileno
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0
  }).format(price);
};

// Verificar si es cumpleaños
export const isBirthday = (birthDate: string): boolean => {
  const today = new Date();
  const birth = new Date(birthDate);
  return today.getMonth() === birth.getMonth() && 
         today.getDate() === birth.getDate();
};

// Calcular descuento
export const calculateDiscount = (price: number, discountPercent: number): number => {
  return price * (1 - discountPercent / 100);
};