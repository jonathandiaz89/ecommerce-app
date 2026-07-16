// Validar email con dominios permitidos
export const validateEmail = (email: string): { isValid: boolean; message?: string } => {
  const allowedDomains = ['gmail.com', 'inacap.cl'];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Formato de correo inválido' };
  }
  
  const domain = email.split('@')[1];
  if (!allowedDomains.includes(domain)) {
    return { 
      isValid: false, 
      message: 'Solo se permiten dominios @gmail.com o @inacap.cl' 
    };
  }
  
  return { isValid: true };
};

// Validar contraseña
export const validatePassword = (password: string): { isValid: boolean; message?: string } => {
  if (password.length < 8) {
    return { isValid: false, message: 'La contraseña debe tener al menos 8 caracteres' };
  }
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Debe tener al menos una mayúscula' };
  }
  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Debe tener al menos una minúscula' };
  }
  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'Debe tener al menos un número' };
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return { isValid: false, message: 'Debe tener al menos un carácter especial' };
  }
  return { isValid: true };
};

// Validar edad (mayor de 18)
export const validateAge = (birthDate: string): { isValid: boolean; message?: string } => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  if (age < 18) {
    return { isValid: false, message: 'Debes ser mayor de 18 años para registrarte' };
  }
  return { isValid: true };
};