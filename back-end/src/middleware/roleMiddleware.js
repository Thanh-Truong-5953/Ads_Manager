// roleMiddleware(role) => checks req.user.role
module.exports = function roleMiddleware(requiredRole) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthenticated' });
    if (req.user.role !== requiredRole && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden: insufficient privileges' });
    }
    next();
  };
};
