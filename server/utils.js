export const formatNote = (text) => {
  if (!text || !text.trim()) throw new Error("Note cannot be empty");
  return text.trim();
};