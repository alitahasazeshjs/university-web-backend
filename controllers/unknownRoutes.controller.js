export default function handleUnknownRoute(req, res) {
  res.status(404).json({
    success: false,
    message: "Route doesn't match!",
  });
}