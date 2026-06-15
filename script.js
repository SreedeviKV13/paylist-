const API_URL = "http://127.0.0.1:5000";

// =====================
// LOAD EMPLOYEES (index.html)
// =====================
async function loadEmployees() {
  console.log("SCRIPT RUNNING");

  try {
    const res = await fetch(`${API_URL}/employees`);

    console.log("STATUS:", res.status);

    if (!res.ok) throw new Error(`Server error: ${res.status}`);

    const data = await res.json();

    console.log("DATA:", data);

    if (!data.length) {
      document.getElementById("employeeList").innerHTML = "No employees found.";
      return;
    }

    const rows = data.map(emp => `
      <tr>
        <td>${emp.employee_id}</td>
        <td>${emp.employee_name}</td>
        <td>${emp.designation}</td>
        <td>₹${emp.basic_salary}</td>
        <td><a href="payslip.html?id=${emp.employee_id}">Generate Payslip</a></td>
      </tr>
    `).join("");

    document.getElementById("employeeList").innerHTML = `
      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Basic Salary</th>
            <th>Payslip</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

  } catch (err) {
    console.error("ERROR:", err);
    document.getElementById("employeeList").innerHTML =
      `<p style="color:red;">Failed to load employees: ${err.message}</p>`;
  }
}

const params = new URLSearchParams(window.location.search);
const empId  = params.get("id");

async function loadEmployee() {
  if (!empId) {
    document.getElementById("empInfo").innerHTML =
      "<p style='color:red;'>No employee ID provided in URL.</p>";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/employees/${empId}`);

    if (!res.ok) throw new Error(`Employee not found (status ${res.status})`);

    const emp = await res.json();

    document.getElementById("empInfo").innerHTML = `
      <h3>${emp.employee_name}</h3>
      <p><b>ID:</b> ${emp.employee_id}</p>
      <p><b>Designation:</b> ${emp.designation}</p>
      <p><b>Basic Salary:</b> ₹${emp.basic_salary}</p>
    `;

  } catch (error) {
    console.error(error);
    document.getElementById("empInfo").innerHTML =
      `<p style="color:red;">Error loading employee: ${error.message}</p>`;
  }
}


async function generatePayslip() {
  if (!empId) {
    document.getElementById("result").innerHTML =
      "<p style='color:red;'>No employee ID found.</p>";
    return;
  }

  try {
    const leaves = Number(document.getElementById("leaves").value) || 0;

    const res = await fetch(`${API_URL}/payslips`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        employeeId: empId,
        leaves: leaves
      })
    });

    if (!res.ok) throw new Error(`Payslip error: ${res.status}`);

    const data = await res.json();

    console.log("Payslip response:", data);

    document.getElementById("result").innerHTML = `
      <h3>Payslip Summary</h3>
      <p><b>Basic Salary:</b> ₹${(data.gross_salary - data.hra - data.da - data.allowance).toFixed(2)}</p>
      <p><b>HRA:</b> ₹${data.hra}</p>
      <p><b>DA:</b> ₹${data.da}</p>
      <p><b>Allowance:</b> ₹${data.allowance}</p>
      <p><b>Gross Salary:</b> ₹${data.gross_salary}</p>
      <hr>
      <p><b>ESI Deduction:</b> ₹${data.esi}</p>
      <p><b>PF Deduction:</b> ₹${data.pf}</p>
      <p><b>Leave Deduction (${data.leaves} days):</b> ₹${data.leave_deduction}</p>
      <hr>
      <h3>Net Salary: ₹${data.net_salary}</h3>
    `;

  } catch (error) {
    console.error(error);
    document.getElementById("result").innerHTML =
      `<p style="color:red;">Error generating payslip: ${error.message}</p>`;
  }
}


if (document.getElementById("employeeList")) {
  loadEmployees();
}

if (document.getElementById("empInfo")) {
  loadEmployee();
}

console.log("API URL:", API_URL);