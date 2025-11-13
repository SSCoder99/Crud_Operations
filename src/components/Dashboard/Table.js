import React, { useState, useEffect } from 'react';

const Table = ({ employees, handleEdit, handleDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 7;

  // Pagination calculations
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = employees.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(employees.length / recordsPerPage);

  // ✅ Automatically adjust currentPage if records shrink (like after deletion)
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [employees, totalPages, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Keep IDs in order
  employees.forEach((employee, i) => {
    employee.id = i + 1;
  });

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: null,
  });

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    border: '3px solid black',
  };

  const thStyle = {
    border: '2px solid black',
    padding: '10px',
    textAlign: 'left',
    fontWeight: 'bold',
    backgroundColor: 'lightgrey',
    color: 'black',
  };

  const tdStyle = {
    border: '2px solid black',
    backgroundColor: 'white',
    padding: '8px',
    textAlign: 'left',
  };

  const buttonStyle = {
    backgroundColor: '#3085d6',
    color: '#fff',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#d33',
  };

  const paginationButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f1f1f1',
    color: '#333',
    border: '1px solid #ccc',
    margin: '0 4px',
  };

  const activePageStyle = {
    ...paginationButtonStyle,
    backgroundColor: '#3085d6',
    color: '#fff',
  };

  return (
    <div style={{ marginTop: '10px' }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={{ ...thStyle, textAlign: 'center' }}>No.</th>
            <th style={thStyle}>First Name</th>
            <th style={thStyle}>Last Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Salary</th>
            <th style={{ ...thStyle, textAlign: 'center' }}>Date</th>
            <th style={{ ...thStyle, textAlign: 'center' }} colSpan={2}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {currentRecords.length > 0 ? (
            currentRecords.map((employee, i) => (
              <tr key={employee.id}>
                <td style={{ ...tdStyle, textAlign: 'center' }}>
                  {indexOfFirstRecord + i + 1}
                </td>
                <td style={tdStyle}>{employee.firstName}</td>
                <td style={tdStyle}>{employee.lastName}</td>
                <td style={tdStyle}>{employee.email}</td>
                <td style={tdStyle}>{formatter.format(employee.salary)}</td>
                <td style={{ ...tdStyle, textAlign: 'center' }}>{employee.date}</td>
                <td style={{ ...tdStyle, textAlign: 'center' }}>
                  <button onClick={() => handleEdit(employee.id)} style={buttonStyle}>
                    Edit
                  </button>
                </td>
                <td style={{ ...tdStyle, textAlign: 'center' }}>
                  <button onClick={() => handleDelete(employee.id)} style={deleteButtonStyle}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td style={tdStyle} colSpan={8}>
                No Users
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {employees.length > recordsPerPage && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '10px',
            marginBottom: '5px',
          }}
        >
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            style={paginationButtonStyle}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => handlePageChange(index + 1)}
              style={
                currentPage === index + 1
                  ? activePageStyle
                  : paginationButtonStyle
              }
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            style={paginationButtonStyle}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Table;
