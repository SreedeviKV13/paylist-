const express = require("express");
const cors = require("cors");
const db = require("./db");
const employeeRoutes = require("./routes/employeeRoutes");
const payslipRoutes = require("./routes/payslipRoutes");

const app = express();

app.use(cors({
  origin: "*"
}));
// ✅ FIRST: middleware
app.use(express.json());

// ✅ THEN routes
app.use("/employees", employeeRoutes);
app.use("/payslips", payslipRoutes);

app.get("/", (req, res) => {
  res.send("Employee Payslip Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
