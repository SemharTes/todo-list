export const MAX_TITLE_LENGTH = 100;

// Clean up text before it's saved
export function sanitizeTodoTitle(title) {
  return title
    .replace(/[<>]/g, "") // remove angle brackets so no HTML tags get saved
    .replace(/\s+/g, " ") // collapse repeated spaces, tabs and line breaks
    .trim();
}

// Return an error message, or "" if the title is valid
export function validateTodoTitle(title) {
  const cleanTitle = sanitizeTodoTitle(title);
  if (!cleanTitle) {
    return "Todo title is required.";
  }
  if (cleanTitle.length > MAX_TITLE_LENGTH) {
    return `Todo title must be ${MAX_TITLE_LENGTH} characters or fewer.`;
  }
  return "";
}

export function isValidTodoTitle(title) {
  return validateTodoTitle(title) === "";
}
