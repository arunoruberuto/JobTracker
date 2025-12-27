const pool = require('../config/db');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = await pool.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id",
      [username, email, hashedPassword]
    );
    res.status(201).json({ message: "登録完了！", userId: newUser.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;
    const user = await pool.query(
      "SELECT * FROM users WHERE email = $1 OR username = $1", 
      [identifier]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({ error: "ログイン情報が正しくありません" });
    }

    const isValid = await bcrypt.compare(password, user.rows[0].password);
    if (!isValid) {
      return res.status(401).json({ error: "ログイン情報が正しくありません" });
    }

    req.session.userId = user.rows[0].id;
    res.json({ message: "ログイン完了", username: user.rows[0].username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: "ログアウト失敗" });
    res.clearCookie('sid'); 
    res.json({ message: "ログアウト完了" });
  });
};