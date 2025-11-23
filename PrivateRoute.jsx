function PrivateRoute({ user, role, allowedRoles, children }) {

  // 1. No user → go to login
  if (!user) return <Navigate to="/login" />;

  // 2. Role is still loading → avoid redirect loop
  if (role === null) return <Typography>Loading...</Typography>;

  // 3. User logged in but wrong role
  if (!allowedRoles.includes(role)) return <Navigate to="/login" />;

  // 4. All good → show page
  return children;
}
