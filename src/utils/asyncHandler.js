const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    if (typeof next !== 'function') {
      console.error('FATAL: asyncHandler received non-function next:', typeof next, next);
      return res.status(500).json({
        statusCode: 500,
        message: 'Internal server error: middleware chain broken',
        error: 'next is not a function at handler registration'
      });
    }
    Promise.resolve(requestHandler(req, res, next)).catch((err) => {
      next(err);
    });
  };
};
export { asyncHandler };
