const { AppError } = require('./errorHandler');

const ROLE_PERMISSIONS = {
  Admin: [
    'users:read', 'users:write',
    'infrastructure:read', 'infrastructure:write',
    'monitoring:read',
    'reports:read', 'reports:write',
    'pricing:read',
  ],
  Manager: [
    'infrastructure:read',
    'monitoring:read',
    'reports:read', 'reports:write',
    'pricing:read',
  ],
  Staff: [
    'monitoring:read',
    'reports:read',
  ],
};

function authorize(...requiredPermissions) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401));
    }

    const userPermissions = ROLE_PERMISSIONS[req.user.role] || [];
    const hasPermission = requiredPermissions.every((perm) =>
      userPermissions.includes(perm)
    );

    if (!hasPermission) {
      return next(
        new AppError(
          `Access denied. Role '${req.user.role}' lacks required permissions.`,
          403
        )
      );
    }

    next();
  };
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. Role '${req.user.role}' is not authorized for this action.`,
          403
        )
      );
    }

    next();
  };
}

module.exports = { authorize, authorizeRoles, ROLE_PERMISSIONS };
