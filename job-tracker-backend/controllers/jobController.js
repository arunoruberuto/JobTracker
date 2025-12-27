const pool = require('../config/db');

exports.addJob = async (req, res) => {
  try {
    // Kendala dengan deadline di frontend, jadi dihapus dulu, nanti ditangani di frontend
    const { company_name, job_title, status, notes, applied_at, event_date } = req.body;
    const userId = req.session.userId;

    if (!userId) return res.status(401).json({ error: "ログインしてください！" });

    // Hapus 'deadline' dan $8 dari query !
    const newJob = await pool.query(
      `INSERT INTO applications (user_id, company_name, job_title, status, notes, applied_at, event_date) 
      VALUES ($1, $2, $3, $4, $5, COALESCE($6, CURRENT_TIMESTAMP), $7) 
      RETURNING *`,
      [userId, company_name, job_title, status, notes, applied_at || null, event_date || null]
    );
    res.json(newJob.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyJobs = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ error: "ログインしてください！" });

    const jobs = await pool.query("SELECT * FROM applications WHERE user_id = $1", [userId]);
    res.json(jobs.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes, event_date } = req.body;
    const userId = req.session.userId;

    const updatedJob = await pool.query(
      "UPDATE applications SET status = $1, notes = $2, event_date = $3 WHERE id = $4 AND user_id = $5 RETURNING *",
      [status, notes, event_date, id, userId]
    );
    res.json(updatedJob.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.userId;

    await pool.query("DELETE FROM applications WHERE id = $1 AND user_id = $2", [id, userId]);
    res.json({ message: "応募データを削除しました" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};