import React, { useState } from 'react';
import Swal from 'sweetalert2';
import '../style.css';

const Add = ({ employees, setEmployees, setIsAdding }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [salary, setSalary] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = e => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !salary || !date) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const id = employees.length + 1;
    const newEmployee = { id, firstName, lastName, email, salary, date };
    employees.push(newEmployee);

    localStorage.setItem('employees_data', JSON.stringify(employees));
    setEmployees(employees);
    setIsAdding(false);

    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: `${firstName} ${lastName}'s data has been added.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleAdd} className="form-box">
        <h1>Add User</h1>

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
          <input type="submit" value="Add" />
          <input className="muted-button" type="button" value="Cancel" onClick={() => setIsAdding(false)} />
        </div>
      </form>
    </div>
  );
};

export default Add;
