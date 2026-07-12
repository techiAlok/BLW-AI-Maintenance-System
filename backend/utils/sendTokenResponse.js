/**
 * Signs a JWT for the given user, sets it as an httpOnly cookie (for browser
 * clients that want cookie-based auth), and also returns it in the JSON body
 * (for clients like mobile apps or Postman that prefer header-based auth).
 */
const sendTokenResponse = (user, statusCode, res, message = 'Success') => {
  const token = user.getSignedJwtToken();
  const refreshToken = user.getSignedRefreshToken();

  const cookieExpireDays = Number(process.env.JWT_COOKIE_EXPIRE) || 1;
  const cookieOptions = {
    expires: new Date(Date.now() + cookieExpireDays * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  };

  res
    .status(statusCode)
    .cookie('token', token, cookieOptions)
    .json({
      success: true,
      message,
      token,
      refreshToken,
      user: user.toSafeObject(),
    });
};

module.exports = sendTokenResponse;
