import React, { useState } from 'react';
import axios from 'axios'; 
import './App.css';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';

// Quotes
const ganbatteQuotes = [
  "継続は力なり",
  "七転び八起き",
  "一期一会",
  "明日は明日の風が吹く",
  "一生懸命",
  "夢は逃げない。逃げるのはいつも自分だ ",
  "自分を信じて",
  "終わり良ければすべて良し",
  "千里の道も一歩から",
  "今の苦労は将来の宝"
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState('login');
  const [username, setUsername] = useState('ユーザー'); 
  const [quote, setQuote] = useState(''); 

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
      setIsLoggedIn(false); 
      setView('login'); 
    } catch (err) {
      console.error("ログアウト失敗", err);
    }
  };

  const onLoginSuccess = (userData) => { 
    console.log("Diterima di App:", userData);
    setIsLoggedIn(true);
    
    if (userData) {
      setUsername(userData); 
    }
    
    setQuote(ganbatteQuotes[Math.floor(Math.random() * ganbatteQuotes.length)]);
  };

  return (
    <div className="container" style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>💼 就活管理システム</h1>
      <hr style={{ width: '100%', marginBottom: '30px' }} />
      
      {!isLoggedIn ? (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* LOGIKA FORM */}
          {view === 'login' ? (
            <>
              <Login onLoginSuccess={onLoginSuccess} />
              <div style={{ textAlign: 'center', marginTop: '20px', width: '100%' }}>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '5px' }}>
                  アカウントをお持ちではありませんか？
                </p>
                <button 
                  onClick={() => setView('register')} 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#3b82f6', 
                    cursor: 'pointer', 
                    fontSize: '14px',
                    fontWeight: '500',
                    padding: '0',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => e.target.style.textDecoration = 'underline'} 
                  onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                >
                  新規会員登録はこちら
                </button>
              </div>
            </>
          ) : (
            <>
              <Register onRegisterSuccess={() => setView('login')} />
              <div style={{ textAlign: 'center', marginTop: '20px', width: '100%' }}>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '5px' }}>
                  既にアカウントをお持ちですか？
                </p>
                <button 
                  onClick={() => setView('login')} 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#3b82f6', 
                    cursor: 'pointer', 
                    fontSize: '14px',
                    fontWeight: '500',
                    padding: '0',
                    textDecoration: 'none', 
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => e.target.style.textDecoration = 'underline'} 
                  onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                >
                  ログインはこちら
                </button>
              </div>
            </>
          )}

        </div>
      ) : (
        <div style={{ width: '95%', display: 'flex', flexDirection: 'column' }}>
          {/* Header Bar */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            width: '96.8%', 
            marginBottom: '20px',
            padding: '10px 15px',
            background: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ textAlign: 'left', borderLeft: '4px solid #3b82f6', paddingLeft: '15px' }}>
              <span style={{ fontWeight: 'bold', color: '#1e293b', display: 'block', fontSize: '16px' }}>
                こんにちは、{username}さん！ 👋
              </span>
              <span style={{ 
                fontSize: '15px', 
                color: '#475569', 
                lineHeight: '1.6',
                display: 'inline-block',
                marginTop: '4px'
              }}>
                {quote}
              </span>
            </div>
            
            <button onClick={handleLogout} className="logout-btn" style={{ margin: 0 }}>
              ログアウト
            </button>
          </div>

          <Dashboard />
        </div>
      )}
    </div>
  );
}

export default App;