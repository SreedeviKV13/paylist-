const db = require("../db");

const generatePayslip = (req, res) => {
  const { employeeId, leaves } = req.body;

  if (!employeeId) {
    return res.status(400).json({ error: "employeeId is required" });
  }

  const empSql = "SELECT * FROM employees WHERE employee_id = ?";

  db.query(empSql, [employeeId], (err, empResult) => {
    if (err) return res.status(500).json(err);

    if (empResult.length === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }

    const emp = empResult[0];

    const basic_salary       = parseFloat(emp.basic_salary);
    const hra_percent        = parseFloat(emp.hra_percent);
    const da_percent         = parseFloat(emp.da_percent);
    const allowance_percent  = parseFloat(emp.allowance_percent);
    const esi_percent        = parseFloat(emp.esi_percent);
    const pf_percent         = parseFloat(emp.pf_percent);

    const hra       = (basic_salary * hra_percent) / 100;
    const da        = (basic_salary * da_percent) / 100;
    const allowance = (basic_salary * allowance_percent) / 100;
    const esi       = (basic_salary * esi_percent) / 100;
    const pf        = (basic_salary * pf_percent) / 100;

    const perDaySalary = basic_salary / 26;
    const leaveDeduct  = perDaySalary * Number(leaves || 0);

    const gross_salary = basic_salary + hra + da + allowance;
    const net_salary   = gross_salary - (esi + pf) - leaveDeduct;

    const sql = `INSERT INTO payslips (employee_id, basic_salary, hra, da, allowance, esi, pf, gross_salary, net_salary) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [emp.id || employeeId, basic_salary, hra, da, allowance, esi, pf, gross_salary, net_salary], (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message:         "Payslip Generated Successfully",
        gross_salary:    parseFloat(gross_salary.toFixed(2)),
        net_salary:      parseFloat(net_salary.toFixed(2)),
        hra:             parseFloat(hra.toFixed(2)),
        da:              parseFloat(da.toFixed(2)),
        allowance:       parseFloat(allowance.toFixed(2)),
        esi:             parseFloat(esi.toFixed(2)),
        pf:              parseFloat(pf.toFixed(2)),
        leave_deduction: parseFloat(leaveDeduct.toFixed(2)),
        leaves:          Number(leaves || 0)
      });
    });
  });
};
const getAllPayslips = (req, res) => {
  const sql = "SELECT * FROM payslips";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

const getPayslipByEmployee = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM payslips WHERE employee_id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

module.exports = {
  generatePayslip,
  getAllPayslips,
  getPayslipByEmployee
};