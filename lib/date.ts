export const formatDate = (value: string, language: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  try {
    return new Intl.DateTimeFormat(language, {
      dateStyle: 'medium',
    }).format(date);
  } catch (error) {
    return date.toLocaleDateString();
  }
};
