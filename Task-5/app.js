const express = require("express");
const path = require("path");

const app = express();
const PORT = 3005;

const taskRoutes = require("./routes/taskRoutes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// REST API routes
app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
    console.log(`Task-5 server running at http://localhost:${PORT}`);
});
