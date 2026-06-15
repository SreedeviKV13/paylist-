const db = require("../db");

// GET ALL EMPLOYEES
const getAllEmployees = (req, res) => {
  const sql = "SELECT * FROM employees";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ADD EMPLOYEE
const addEmployee = (req, res) => {
  const {
    employee_id,
    employee_name,
    designation,
    joining_date,
    basic_salary,
    hra_percent,
    da_percent,
    allowance_percent,
    esi_percent,
    pf_percent
  } = req.body;

  const sql = `
    INSERT INTO employees (
      employee_id,
      employee_name,
      designation,
      joining_date,
      basic_salary,
      hra_percent,
      da_percent,
      allowance_percent,
      esi_percent,
      pf_percent
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employee_id,
      employee_name,
      designation,
      joining_date,
      basic_salary,
      hra_percent,
      da_percent,
      allowance_percent,
      esi_percent,
      pf_percent
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Employee Added Successfully" });
    }
  );
};

// UPDATE EMPLOYEE
const updateEmployee = (req, res) => {
  const { id } = req.params;

  const {
    employee_name,
    designation,
    joining_date,
    basic_salary,
    hra_percent,
    da_percent,
    allowance_percent,
    esi_percent,
    pf_percent
  } = req.body;

  const sql = `
    UPDATE employees
    SET
      employee_name=?,
      designation=?,
      joining_date=?,
      basic_salary=?,
      hra_percent=?,
      da_percent=?,
      allowance_percent=?,
      esi_percent=?,
      pf_percent=?
    WHERE employee_id=?
  `;

  db.query(
    sql,
    [
      employee_name,
      designation,
      joining_date,
      basic_salary,
      hra_percent,
      da_percent,
      allowance_percent,
      esi_percent,
      pf_percent,
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Employee Updated Successfully" });
    }
  );
};

// DELETE EMPLOYEE
const deleteEmployee = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM employees WHERE employee_id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json({ message: "Employee Deleted Successfully" });
  });
};

// GET EMPLOYEE BY ID
const getEmployeeById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM employees WHERE employee_id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(result[0]);
  });
};

module.exports = {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeById
};