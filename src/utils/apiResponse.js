export const successRes = (res, data, message = "Success", code = 200) => {
  return res.status(code).json({
    status: 'success',
    code: message,
    data
  });
};

export const errorRes = (res, data, message = "Error", code = 500) => {
  return res.status(code).json({
    status: 'error',
    code: message,
    data
  });
};
