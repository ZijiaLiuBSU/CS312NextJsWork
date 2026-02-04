export default function handler(req, res) {
  res.status(200).json({
    course: "Next.js Intro Activity",
    message: "This data is from an API route in Next.js.",
    time: new Date().toLocaleString(),
  });
}
