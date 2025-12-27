import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLoginSuccess }) {
  const [identifier, setIdentifier] = useState(''); 
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        identifier, 
        password
      }, { withCredentials: true });
      
      alert(res.data.message);
      onLoginSuccess(res.data.username); 
    } catch (err) {
      alert("ログイン失敗: " + (err.response?.data?.error || "エラー"));
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', width: '300px', borderRadius: '8px' }}>
      <h2>ログイン</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="text" 
          placeholder="メールアドレスまたはユーザー名" 
          value={identifier} 
          onChange={(e) => setIdentifier(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', width: '100%', boxSizing: 'border-box' }}
        />
        <input 
          type="password" 
          placeholder="パスワード" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', width: '100%', boxSizing: 'border-box' }}
        />
        <button type="submit" style={{ width: '100%', cursor: 'pointer' }}>ログイン</button>
      </form>
    </div>
  );
}

export default Login;