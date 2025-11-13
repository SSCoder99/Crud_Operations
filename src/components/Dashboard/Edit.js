import React, { useState } from 'react';
import Swal from 'sweetalert2';
import '../style.css';

const Edit = ({ employees, selectedEmployee, setEmployees, setIsEditing }) => {
  const id = selectedEmployee.id;
  const [firstName, setFirstName] = useState(selectedEmployee.firstName);
  const [lastName, setLastName] = useState(selectedEmployee.lastName);
  const [email, setEmail] = useState(selectedEmployee.email);
  const [salary, setSalary] = useState(selectedEmployee.salary);
  const [date, setDate] = useState(selectedEmployee.date);

  const handleUpdate = e => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !salary || !date) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const updatedEmployee = { id, firstName, lastName, email, salary, date };
    const updatedList = employees.map(emp => (emp.id === id ? updatedEmployee : emp));

    localStorage.setItem('employees_data', JSON.stringify(updatedList));
    setEmployees(updatedList);
    setIsEditing(false);

    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: `${firstName} ${lastName}'s data has been updated.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleUpdate} className="form-box">
        <h1>Edit User</h1>

        <label htmlFor="firstName">First Name</label>
        <input id="firstName" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />

        <label htmlFor="lastName">Last Name</label>
        <input id="lastName" type="text" value={lastName} onChange={e => setLastName(e.target.value)} />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} />

        <label htmlFor="salary">Salary ($)</label>
        <input id="salary" type="number" value={salary} onChange={e => setSalary(e.target.value)} />

        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          onClick={(e) => e.target.showPicker && e.target.showPicker()}
        />


        <div className="form-buttons">
          <input type="submit" value="Update" />
          <input className="muted-button" type="button" value="Cancel" onClick={() => setIsEditing(false)} />
        </div>
      </form>
    </div>
  );
};

export default Edit;
