const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      title: "Portfolio Website",
      description: "Personal Portfolio Website",
      tech: "React.js, Node.js"
    },
    {
      title: "Weather App",
      description: "Weather Forecast Application",
      tech: "JavaScript, API"
    },
    {
      title: "To Do App",
      description: "Task Management Application",
      tech: "HTML, CSS, JavaScript"
    }
  ]);
});

module.exports = router;