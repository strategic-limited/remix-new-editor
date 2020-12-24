export const TYPES = {
  URL: 'isUrl',
  WEBHOOK: 'webhook',
  MAX_TEXT_LENGTH: 'maxTextLength',
};

export const VALIDATION_TYPES = {
  WARNING: 'warning',
  ERROR: 'error',
};

// eslint-disable-next-line no-useless-escape
export const WEBHOOK_REGEX = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/;
// eslint-disable-next-line no-useless-escape
export const URL_REGEX = /^((https?|ftp)\:\/\/)?([a-z0-9]{1})((\.[a-z0-9-])|([a-z0-9-]))*\.([a-z]{2,6})(\/?)$/;
export const EMAIL_REGEX = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/;

export const FIRST_PHONE_REGEX = /^\+\d{1}-\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;
export const SECOND_PHONE_REGEX = /^\+\d{11}$/;
export const THIRD_PHONE_REGEX = /^\+\d{1}-\d{3}-\d{3}-\d{4}$/;
