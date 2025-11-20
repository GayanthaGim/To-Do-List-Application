import { format, isPast, isToday, isTomorrow } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return null;
  
  const dateObj = new Date(date);
  
  if (isToday(dateObj)) {
    return 'Today';
  }
  
  if (isTomorrow(dateObj)) {
    return 'Tomorrow';
  }
  
  if (isPast(dateObj)) {
    return format(dateObj, 'MMM d, yyyy');
  }
  
  return format(dateObj, 'MMM d, yyyy');
};

export const isOverdue = (date, completed) => {
  if (!date || completed) return false;
  return isPast(new Date(date)) && !isToday(new Date(date));
};

