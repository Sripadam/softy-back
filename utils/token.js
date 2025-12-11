const jwt = require('jsonwebtoken');

const signAccessToken = (payload) => jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
const signRefreshToken = (payload) => jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });

const verifyAccessToken = token => jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
const verifyRefreshToken = token => jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken };
