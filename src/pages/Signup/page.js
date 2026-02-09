import React, { useState } from 'react';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }
    console.log("Dữ liệu đăng ký:", formData);
    alert(`Đăng ký thành công cho tài khoản: ${formData.username}`);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSignup} style={styles.form}>
        <h2 style={styles.title}>Đăng Ký Tài Khoản</h2>
        
        <div style={styles.inputGroup}>
          <label>Họ và tên:</label>
          <input 
            type="text" 
            name="username"
            value={formData.username} 
            onChange={handleChange} 
            placeholder="Nguyễn Văn A"
            style={styles.input}
            required 
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Email:</label>
          <input 
            type="email" 
            name="email"
            value={formData.email} 
            onChange={handleChange} 
            placeholder="email@example.com"
            style={styles.input}
            required 
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Mật khẩu:</label>
          <input 
            type="password" 
            name="password"
            value={formData.password} 
            onChange={handleChange} 
            placeholder="********"
            style={styles.input}
            required 
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Xác nhận mật khẩu:</label>
          <input 
            type="password" 
            name="confirmPassword"
            value={formData.confirmPassword} 
            onChange={handleChange} 
            placeholder="********"
            style={styles.input}
            required 
          />
        </div>

        <button type="submit" style={styles.button}>Đăng ký ngay</button>
        
        <p style={styles.footerText}>
          Đã có tài khoản? <span style={{color: '#007bff', cursor: 'pointer'}}>Đăng nhập</span>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f2f5',
    fontFamily: 'Arial, sans-serif'
  },
  form: {
    padding: '2rem',
    borderRadius: '12px',
    backgroundColor: '#fff',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
    width: '360px'
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
    color: '#333',
    fontSize: '24px'
  },
  inputGroup: {
    marginBottom: '1.2rem',
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    padding: '12px',
    marginTop: '6px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px'
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#28a745', // Màu xanh lá cho nút đăng ký
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    marginTop: '10px'
  },
  footerText: {
    textAlign: 'center',
    marginTop: '15px',
    fontSize: '14px',
    color: '#666'
  }
};