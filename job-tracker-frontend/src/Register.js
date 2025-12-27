import React, { useState } from 'react';
import axios from 'axios';

function Register({ onRegisterSuccess }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', { 
        username,
        email, 
        password 
      });
      alert("ユーザー登録が完了しました！"); 
      onRegisterSuccess(); 
    } catch (err) {
      const errorMsg = err.response?.data?.error || "登録に失敗しました";
      alert(errorMsg);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', width: '300px', borderRadius: '8px' }}>
      <h2>新規会員登録</h2>
      <form onSubmit={handleRegister}>
        {/* Input Username */}
        <input 
          type="text" 
          placeholder="ユーザー名" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', width: '100%', boxSizing: 'border-box' }}
          required 
        />
        {/* Input Email */}
        <input 
          type="email" 
          placeholder="メールアドレス" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', width: '100%', boxSizing: 'border-box' }}
          required 
        />
        {/* Input Password */}
        <input 
          type="password" 
          placeholder="パスワード" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', width: '100%', boxSizing: 'border-box' }}
          required 
        />
        {/* Button */}
        <button type="submit" style={{ width: '100%', cursor: 'pointer' }}>
          アカウント作成
        </button>
      </form>
    </div>
  );
}

export default Register;