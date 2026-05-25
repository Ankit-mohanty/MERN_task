const userStore = require("../models/userStore");

exports.getForm = (req, res) => {
    res.render("form", { errors: [] });
};

exports.submitForm = (req, res) => {
    const { name, email, age, password } = req.body;
    const errors = [];

    // Validation
    if (!name || !email || !age || !password) {
        errors.push("All fields are required");
    }

    if (!email.includes("@")) {
        errors.push("Invalid email");
    }

    if (parseInt(age) < 18) {
        errors.push("Age must be 18+");
    }

    if (password.length < 6) {
        errors.push("Password too short");
    }

    if (errors.length > 0) {
        return res.render("form", { errors });
    }

    // Store user
    userStore.addUser({ name, email, age });

    res.render("success", { users: userStore.getUsers() });
};