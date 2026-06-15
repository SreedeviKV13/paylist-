const express = require("express");
const router = express.Router();

const {
  generatePayslip,
  getAllPayslips,
  getPayslipByEmployee
} = require("../controllers/payslipController");

router.post("/", generatePayslip);
router.get("/", getAllPayslips);
router.get("/:id", getPayslipByEmployee);

module.exports = router;