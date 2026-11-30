const express = require("express");
const app = express();

const PORT = 3001;


const registrations = [];

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index");
});

// Registration route
app.post("/register", (req, res) => {

    const {
        name,
        email,
        mobile,
        age,
        gender,
        course,
        password,
        confirmPassword
    } = req.body;

    // Server-side validation
    if (!name || !/^[a-zA-Z ]+$/.test(name.trim())) {
        return res.status(400).render("index", {
            serverError: "Please enter a valid name."
        });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).render("index", {
            serverError: "Please enter a valid email."
        });
    }

    if (!/^[0-9]{10}$/.test(mobile || "")) {
        return res.status(400).render("index", {
            serverError: "Mobile number must contain 10 digits."
        });
    }

    const studentAge = Number(age);

    if (!Number.isInteger(studentAge) ||
        studentAge < 18 || studentAge > 60) {
        return res.status(400).render("index", {
            serverError: "Age must be between 18 and 60."
        });
    }

    if (!["Male", "Female", "Other"].includes(gender)) {
        return res.status(400).render("index", {
            serverError: "Please select a valid gender."
        });
    }

    const allowedCourses = [
        "Full Stack Development",
        "Web Development",
        "Python Programming",
        "Data Science"
    ];

    if (!allowedCourses.includes(course)) {
        return res.status(400).render("index", {
            serverError: "Please select a valid course."
        });
    }

    if (!password || password.length < 8) {
        return res.status(400).render("index", {
            serverError: "Password must contain at least 8 characters."
        });
    }

    if (password !== confirmPassword) {
        return res.status(400).render("index", {
            serverError: "Passwords do not match."
        });
    }

    // Store validated data temporarily
    // Password is intentionally not stored.
    const student = {
        name: name.trim(),
        email: email.trim(),
        mobile,
        age: studentAge,
        gender,
        course
    };

    registrations.push(student);

    console.log("New Registration:", student);
    console.log("Total Registrations:", registrations.length);

    res.render("success", { student });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


