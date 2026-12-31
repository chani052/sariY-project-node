export const validateRegister = ({ name, email, password }) => {
  if (typeof name !== 'string' || !name.trim()) 
    return 'Name is required';
  if (!/^\S+@\S+\.\S+$/.test(email))
     return 'Invalid email';
  if (typeof password !== 'string' || password.length < 8)
    return 'Password must be at least 8 characters';
  return null;
};