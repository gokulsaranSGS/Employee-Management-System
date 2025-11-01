import React, { useEffect, useState } from "react";

function App() {
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: ""
  });

  //define what the form is doing 
  const [editingEmployee,setEditingEmployee] = useState(null);

  // Fetch all employees
  const fetchEmployees = async () => {
    const res = await fetch("http://localhost:8081/api/employees");
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add new employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(newEmployee.firstName === ""||newEmployee.lastName === ""||newEmployee.department === ""||newEmployee.email === ""||newEmployee.salary === ""){
      alert("Enter all the details in the form ");
      return;
    }
    const res = await fetch("http://localhost:8081/api/employees/addEmployee", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEmployee),
    });
    const msg = await res.text();
    alert(msg);
    fetchEmployees(); // reload employees after adding
  };
  
  //Delete employee
  const deleteEmployee = async (id) =>{
    if (!id) {
    alert("Employee ID is missing!");
    return;
  }
  const res = await fetch(`http://localhost:8081/api/employees/deleteEmployee/${id}`, {
    method: "DELETE",
  });
    const msg = await res.text();
    alert(msg);
    fetchEmployees();
  }
  
  //Update employee
const handleUpdate = async (e) => {
  e.preventDefault();
  // console.log("Sending for update: ",editingEmployee);
  const res = await fetch(`http://localhost:8081/api/employees/updateEmployee/${editingEmployee.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(editingEmployee)
  });
  const msg = await res.text();
  alert(msg);
  setEditingEmployee(null);
  fetchEmployees();
};


  return (
    <div style={{ margin: "40px" }}>
      <h2>👩‍💼 Employee Management System</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
  type="text"
  placeholder="First Name"
  value={editingEmployee ? editingEmployee.firstName : newEmployee.firstName}
  onChange={(e) =>
    editingEmployee
      ? setEditingEmployee({ ...editingEmployee, firstName: e.target.value })
      : setNewEmployee({ ...newEmployee, firstName: e.target.value })
  }
/>

<input
  type="text"
  placeholder="Last Name"
  value={editingEmployee ? editingEmployee.lastName : newEmployee.lastName}
  onChange={(e) =>
    editingEmployee
      ? setEditingEmployee({ ...editingEmployee, lastName: e.target.value })
      : setNewEmployee({ ...newEmployee, lastName: e.target.value })
  }
/>

<input
  type="text"
  placeholder="Email"
  value={editingEmployee ? editingEmployee.email : newEmployee.email}
  onChange={(e) =>
    editingEmployee
      ? setEditingEmployee({ ...editingEmployee, email: e.target.value })
      : setNewEmployee({ ...newEmployee, email: e.target.value })
  }
/>

<input
  type="text"
  placeholder="Department"
  value={editingEmployee ? editingEmployee.department : newEmployee.department}
  onChange={(e) =>
    editingEmployee
      ? setEditingEmployee({ ...editingEmployee, department: e.target.value })
      : setNewEmployee({ ...newEmployee, department: e.target.value })
  }
/>

<input
  type="number"
  placeholder="Salary"
  min={0} 
  value={editingEmployee ? editingEmployee.salary : newEmployee.salary}
  onChange={(e) =>
    editingEmployee
      ? setEditingEmployee({ ...editingEmployee, salary: e.target.value })
      : setNewEmployee({ ...newEmployee, salary: e.target.value })
  }
/>

        {editingEmployee?<button onClick={handleUpdate}>Update Employee</button>: <button type="submit">Add Employee</button>}
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Created At</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.firstName}</td>
              <td>{e.lastName}</td>
              <td>{e.email}</td>
              <td>{e.department}</td>
              <td>{e.salary}</td>
              <td>{new Date(e.createdAt).toLocaleString()}</td>
              <td><button onClick={()=>setEditingEmployee(e)}>Update</button></td>
              <td><button onClick={()=>deleteEmployee(e.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
