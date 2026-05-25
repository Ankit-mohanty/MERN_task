import { HTTP_STATUS } from '../constants/index.js';

export const sendSuccess = (res, data = {}, message = 'Success', statusCode = HTTP_STATUS.OK) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...data,
  });
};

export const sendCreated = (res, data = {}, message = 'Created successfully') => {
  return sendSuccess(res, data, message, HTTP_STATUS.CREATED);
};

export const sendError = (res, message = 'An error occurred', statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, errors = null) => {
  const response = {
    success: false,
    message,
  };

  if (errors) response.errors = errors;

  return res.status(statusCode).json(response);
};

export const sendNotFound = (res, message = 'Resource not found') => {
  return sendError(res, message, HTTP_STATUS.NOT_FOUND);
};

export const sendUnauthorized = (res, message = 'Unauthorized') => {
  return sendError(res, message, HTTP_STATUS.UNAUTHORIZED);
};

export const sendForbidden = (res, message = 'Forbidden') => {
  return sendError(res, message, HTTP_STATUS.FORBIDDEN);
};

export const sendBadRequest = (res, message = 'Bad request', errors = null) => {
  return sendError(res, message, HTTP_STATUS.BAD_REQUEST, errors);
};

export const paginatedResponse = (res, data, pagination, message = 'Success') => {
  return res.status(HTTP_STATUS.OK).json({
    success: true,
    message,
    data,
    pagination,
  });
};
