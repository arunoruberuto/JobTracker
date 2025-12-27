import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [status, setStatus] = useState('応募済');
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = [
    "応募済", "説明会", "ES済", "書類選考", "一次面接", "二次面接", "最終面接", "内定", "不採用"
  ];

  const fetchJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/jobs/all', { withCredentials: true });
      setJobs(res.data);
    } catch (err) { console.error("データ取得失敗しました"); }
  };

  useEffect(() => { fetchJobs(); }, []);

  const addJob = async (e) => {
    e.preventDefault();
    try {
      const now = new Date().toISOString(); 
      await axios.post('http://localhost:5000/api/jobs/add', {
        company_name: company, 
        job_title: position, 
        status: status,
        notes: noteInput,
        applied_at: now 
      }, { withCredentials: true });
      
      setCompany(''); 
      setPosition(''); 
      setNoteInput(''); 
      fetchJobs();
    } catch (err) { alert("追加に失敗しました"); }
  };

  const deleteJob = async (id) => {
    if (window.confirm("本当に削除しますか？")) {
      await axios.delete(`http://localhost:5000/api/jobs/${id}`, { withCredentials: true });
      fetchJobs();
    }
  };

  const updateJobData = async (id, newStatus, newNotes, newEvent) => {
    try {
      await axios.put(`http://localhost:5000/api/jobs/${id}`, { 
        status: newStatus, 
        notes: newNotes,
        event_date: newEvent 
      }, { withCredentials: true });
      fetchJobs();
    } catch (err) { console.error("Update gagal"); }
  };

  // --- FUNGSI DOWNLOAD PDF  ---
const downloadPDF = () => {
    const dateInputs = document.querySelectorAll('input[type="datetime-local"]');
    const tempElements = [];

    // Hide input, ganti dengan teks biasa sementara
    dateInputs.forEach(input => {
      const parent = input.parentNode;
      const textNode = document.createElement('span');
      
      const val = input.value ? input.value.replace('T', ' ') : '-';
      textNode.innerText = val;
      textNode.style.fontSize = '11px';
      
      parent.insertBefore(textNode, input);
      input.style.display = 'none'; 
      tempElements.push({ parent, textNode, input });
    });

    // Ambil Screenshot
    html2canvas(document.querySelector(".container"), { 
      scale: 3, 
      useCORS: true 
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Job_Tracker_Fixed_${new Date().toISOString().split('T')[0]}.pdf`);

      tempElements.forEach(({ parent, textNode, input }) => {
        parent.removeChild(textNode);
        input.style.display = 'inline-block';
      });
    });
  };

  const totalJobs = jobs.length;
  const interviewJobs = jobs.filter(j => j.status.includes('面接')).length;
  const offerJobs = jobs.filter(j => j.status === '内定').length;
  const rejectedJobs = jobs.filter(j => j.status === '不採用').length;

  return (
    <div className="container" style={{ padding: '20px' }}>
      <h2>➕ 新規応募登録</h2>
      <form onSubmit={addJob}>
        <input placeholder="企業名" value={company} onChange={(e)=>setCompany(e.target.value)} required />
        <input placeholder="職種" value={position} onChange={(e)=>setPosition(e.target.value)} required />
        <input placeholder="備考 (ノート)" value={noteInput} onChange={(e)=>setNoteInput(e.target.value)} />
        <select value={status} onChange={(e)=>setStatus(e.target.value)}>
          {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <button type="submit">追加</button>
      </form>

      <hr />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>📋 応募管理一覧</h2>
        <button 
          onClick={downloadPDF} 
          style={{ 
            background: '#10b981', 
            color: 'white', 
            padding: '10px 22px', 
            borderRadius: '8px', 
            cursor: 'pointer',
            border: 'none',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#059669';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#10b981';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
          }}
        >
          {/* Icon Download */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          PDF出力
        </button>
      </div>
      
      <div id="stat-box" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <div className="stat-card">合計: <strong>{totalJobs}</strong></div>
        <div className="stat-card" style={{ color: '#2563eb' }}>面接: <strong>{interviewJobs}</strong></div>
        <div className="stat-card" style={{ color: '#059669' }}>内定: <strong>{offerJobs}</strong></div>
        <div className="stat-card" style={{ color: '#dc2626' }}>不採用: <strong>{rejectedJobs}</strong></div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text"
          placeholder="🔍 企業名や職種で検索。。。"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '97.2%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
        />
      </div>

      <table id="job-table">
        <thead>
          <tr>
            <th>追加日付</th>
            <th>企業名</th>
            <th>職種</th>
            <th>イベント日程</th>
            <th>選考ステータス</th>
            <th>備考（ノート）</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {jobs
            .filter(job => 
              job.company_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
              job.job_title.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .sort((a, b) => b.id - a.id) 
            .map((job) => (
            <tr key={job.id}>
              <td style={{ fontSize: '11px', color: '#64748b', whiteSpace: 'nowrap' }}>
                {job.applied_at ? new Date(job.applied_at).toLocaleString('ja-JP', {
                  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
                }) : '-'}
              </td>
              <td style={{ fontWeight: 'bold' }}>{job.company_name}</td>
              <td>{job.job_title}</td>
              <td>
                <input 
                  type="datetime-local"
                  value={job.event_date ? new Date(job.event_date).toLocaleString('sv-SE').replace(' ', 'T').slice(0, 16) : ''}
                  onChange={(e) => updateJobData(job.id, job.status, job.notes, e.target.value)}
                  style={{ fontSize: '11px' }}
                />
              </td>
              <td>
                <select 
                  value={job.status} 
                  onChange={(e) => updateJobData(job.id, e.target.value, job.notes, job.event_date)}
                >
                  {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </td>
              <td>
                <input 
                  defaultValue={job.notes} 
                  onBlur={(e) => updateJobData(job.id, job.status, e.target.value, job.event_date)}
                  className="note-input-cell"
                />
              </td>
              <td>
                <button 
                  onClick={() => deleteJob(job.id)} 
                  style={{
                    background: 'transparent',
                    color: '#94a3b8', 
                    border: 'none',
                    padding: '8px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ef4444'; 
                    e.currentTarget.style.background = '#fee2e2'; 
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.background = 'transparent';
                  }}
                  title="Hapus Lamaran"
                >
                  {/* SVG (Trash Icon) */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;