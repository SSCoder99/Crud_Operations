/* eslint-disable no-unused-vars */
import React from 'react';
import Logout from '../Logout';
import dp from '../../images/dp.jpg';

const Header = ({ setIsAdding, setIsAuthenticated }) => {
  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '10px', // reduced space
      }}
    >
      <h1 style={{ marginBottom: '10px' }}>SS Coder - Crud Operations</h1>

      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '10px', // reduced vertical gap
          marginBottom: '8px', // tighter layout
        }}
      >
        {/* Left side: Add Employee button */}
        <button
          onClick={() => setIsAdding(true)}
          style={{
            backgroundColor: '#3085d6',
            color: '#fff',
            border: 'none',
            padding: '10px 16px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Add User
        </button>

        {/* Center: Profile image */}
        <img
          src={dp}
          alt="Pic"
          style={{
            width: '65px',
            height: '65px',
            objectFit: 'cover',
            borderRadius: '50%',
            border: '1px solid black',
          }}
        />

        {/* Right side: Logout button (styled like Delete button) */}
        <Logout setIsAuthenticated={setIsAuthenticated} />

      </div>
    </header>
  );
};

export default Header;
