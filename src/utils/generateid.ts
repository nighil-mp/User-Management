export const generateId = (): string => {
  return "USR" + Math.floor(100000 + Math.random() * 900000);
};