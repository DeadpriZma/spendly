import {CATEGORIES} from './categories.js';

export function validateExpense({ title, amount, category, date }) {

  if (!title || title.trim() === '') {
    return 'Title is required';
  }

  if (!amount || typeof amount !== 'number' || amount <= 0) {
    return 'Valid amount is required, must be above 0';
  }

  if (!category || !CATEGORIES.includes(category)) {
    return 'Invalid category';
  }

  if (!date) {
    return 'Invalid date';
  }

  return null;
}