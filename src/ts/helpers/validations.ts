export const validateEmail = (email: string): boolean => {
  const normalizedEmail = email.trim();
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  return emailRegex.test(normalizedEmail);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};
