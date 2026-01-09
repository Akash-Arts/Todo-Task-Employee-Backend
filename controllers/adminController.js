const User = require("../models/User");
const bcrypt = require("bcryptjs");


exports.createEmployee = async (req, res) => {
  try {
    const { name, email, employeeId, companyMail, designation, password } =
      req.body;

    if (
      !name ||
      !email ||
      !employeeId ||
      !companyMail ||
      !designation ||
      !password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingEmployee = await User.findOne({
      $or: [{ email }, { employeeId }],
    });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = await User.create({
      name,
      email,
      employeeId,
      companyMail,
      designation,
      password: hashedPassword,
      role: "employee",
    });

    res.status(201).json(employee);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getEmployees = async (req, res) => {
  console.log("getemployees")
  try {
    const employees = await User.find({ role: "employee" }).select("-password"); // Exclude password
    res.status(200).json(employees);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
