export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat('es-PE').format(date);
