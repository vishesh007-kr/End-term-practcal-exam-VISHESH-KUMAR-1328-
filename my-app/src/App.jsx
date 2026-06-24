import { useState } from 'react';
import './app.css';

export default function App() {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!day || !month || !year) return;
    
    const today = new Date();
    const birth = new Date(year, month - 1, day);
    if (isNaN(birth.getTime())) return; // Validates real dates (e.g. rejects Feb 31)

    let y = today.getFullYear() - birth.getFullYear();
    let m = today.getMonth() - birth.getMonth();
    let d = today.getDate() - birth.getDate();

    if (d < 0) {
      d += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      m--;
    }
    if (m < 0) { m += 12; y--; }

    setAge({ y, m, d });
  };

  return (
    <div className="calculator-container">
      <h2>Age Calculator</h2>
      
      <div className="input-group">
        <input type="text" placeholder="DD" maxLength="2" value={day} onChange={e => setDay(e.target.value.replace(/\D/g, ''))} style={{ width: '45px' }} />
        <input type="text" placeholder="MM" maxLength="2" value={month} onChange={e => setMonth(e.target.value.replace(/\D/g, ''))} style={{ width: '45px' }} />
        <input type="text" placeholder="YYYY" maxLength="4" value={year} onChange={e => setYear(e.target.value.replace(/\D/g, ''))} style={{ width: '65px' }} />
        <button onClick={calculateAge}>Calculate Age</button>
      </div>
      
      {age && (
        <div className="result-box">
          <div className="result-card"><span className="result-val">{age.y}</span> Years</div>
          <div className="result-card"><span className="result-val">{age.m}</span> Months</div>
          <div className="result-card"><span className="result-val">{age.d}</span> Days</div>
        </div>
      )}
    </div>
  );
}