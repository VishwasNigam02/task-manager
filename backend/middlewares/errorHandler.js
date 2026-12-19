// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  if (err.name === "ValidationError" || err.name === "CastError" || err.name === "MulterError") {
    status = 400;
  }
  if (status === 500) console.error(err);
  res.status(status).json({ message: err.message });
};
