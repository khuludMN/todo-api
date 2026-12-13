export function requireKey(req, res, next) {
if (req.headers["x-api-key"] !== "secret") {
return res.status(401).json({
error: "Unauthorized"
});
}

next();
}