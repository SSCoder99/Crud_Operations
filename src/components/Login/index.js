import React, { useState } from 'react';
import Swal from 'sweetalert2';
import backgroundImage from '../../images/loginBG.jpg'

const Login = ({ setIsAuthenticated }) => {
  const adminEmail = 'admin@test.com';
  const adminPassword = 'qwerty123';

  const [email, setEmail] = useState('admin@test.com');
  const [password, setPassword] = useState('qwerty123');

  const handleLogin = e => {
    e.preventDefault();

    if (email === adminEmail && password === adminPassword) {
      Swal.fire({
        timer: 1500,
        showConfirmButton: false,
        willOpen: () => {
          Swal.showLoading();
        },
        willClose: () => {
          localStorage.setItem('is_authenticated', true);
          setIsAuthenticated(true);

          Swal.fire({
            icon: 'success',
            title: 'Successfully logged in!',
            showConfirmButton: false,
            timer: 1500,
          });
        },
      });
    } else {
      Swal.fire({
        timer: 1500,
        showConfirmButton: false,
        willOpen: () => {
          Swal.showLoading();
        },
        willClose: () => {
          Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Incorrect email or password.',
            showConfirmButton: true,
          });
        },
      });
    }
  };

  return (
    <>
      <style>{`
        .small-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        form {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          padding: 40px 30px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
          color: white;
        }

        form h1 {
          text-align: center;
          margin-bottom: 30px;
          color: white;
        }

        form label {
          display: block;
          margin-bottom: 8px;
          font-size: 14px;
          color: #ffffff;
        }

        form input[type="email"],
        form input[type="password"] {
          width: 100%;
          padding: 12px;
          margin-bottom: 20px;
          border: none;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-size: 14px;
          outline: none;
        }

        form input[type="email"]::placeholder,
        form input[type="password"]::placeholder {
          color: #bbbbbb;
        }

        form input[type="submit"] {
          width: 100%;
          padding: 12px;
          background-color: #ffffff;
          color: #000;
          font-weight: bold;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        form input[type="submit"]:hover {
          background-color: #0e0303ff;
        }
      `}</style>

      <div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '100vh',
        }}
      >
        <div className="small-container">
          <form onSubmit={handleLogin}>
            <h1>Admin Login</h1>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="admin@test.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="qwerty123"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <input style={{ marginTop: '12px' }} type="submit" value="Login" />
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
