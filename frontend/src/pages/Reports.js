import React, { useState } from 'react';
import api from '../api/axios';
import './Reports.css';

const Reports = () => {
  const [dailyDate, setDailyDate] = useState(new Date().toISOString().split('T')[0]);
  const [monthlyMonth, setMonthlyMonth] = useState(
    new Date().toISOString().substring(0, 7)
  );
  const [dailyFormat, setDailyFormat] = useState('csv');
  const [monthlyFormat, setMonthlyFormat] = useState('csv');
  const [loading, setLoading] = useState({ daily: false, monthly: false });
  const [error, setError] = useState('');

  const downloadDailyReport = async () => {
    setLoading({ ...loading, daily: true });
    setError('');

    try {
      const response = await api.get('/api/reports/daily', {
        params: {
          date: dailyDate,
          format: dailyFormat
        },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `daily-report-${dailyDate}.${dailyFormat}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate daily report');
    } finally {
      setLoading({ ...loading, daily: false });
    }
  };

  const downloadMonthlyReport = async () => {
    setLoading({ ...loading, monthly: true });
    setError('');

    try {
      const response = await api.get('/api/reports/monthly', {
        params: {
          month: monthlyMonth,
          format: monthlyFormat
        },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `monthly-report-${monthlyMonth}.${monthlyFormat}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate monthly report');
    } finally {
      setLoading({ ...loading, monthly: false });
    }
  };

  return (
    <div className="reports-page">
      <h1>Reports</h1>
      <p className="reports-subtitle">
        Generate and download daily or monthly stock movement reports in CSV or PDF format
      </p>

      {error && <div className="error-message">{error}</div>}

      <div className="reports-container">
        <div className="report-card">
          <h2>Daily Report</h2>
          <p>Generate a report of all stock movements for a specific day</p>
          
          <div className="report-form">
            <div className="form-group">
              <label htmlFor="daily-date">Date</label>
              <input
                type="date"
                id="daily-date"
                value={dailyDate}
                onChange={(e) => setDailyDate(e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="daily-format">Format</label>
              <select
                id="daily-format"
                value={dailyFormat}
                onChange={(e) => setDailyFormat(e.target.value)}
                className="form-select"
              >
                <option value="csv">CSV</option>
                <option value="pdf">PDF</option>
              </select>
            </div>
            
            <button
              onClick={downloadDailyReport}
              disabled={loading.daily}
              className="btn-primary btn-download"
            >
              {loading.daily ? 'Generating...' : 'Download Daily Report'}
            </button>
          </div>
        </div>

        <div className="report-card">
          <h2>Monthly Report</h2>
          <p>Generate a comprehensive report of all stock movements for a specific month</p>
          
          <div className="report-form">
            <div className="form-group">
              <label htmlFor="monthly-month">Month</label>
              <input
                type="month"
                id="monthly-month"
                value={monthlyMonth}
                onChange={(e) => setMonthlyMonth(e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="monthly-format">Format</label>
              <select
                id="monthly-format"
                value={monthlyFormat}
                onChange={(e) => setMonthlyFormat(e.target.value)}
                className="form-select"
              >
                <option value="csv">CSV</option>
                <option value="pdf">PDF</option>
              </select>
            </div>
            
            <button
              onClick={downloadMonthlyReport}
              disabled={loading.monthly}
              className="btn-primary btn-download"
            >
              {loading.monthly ? 'Generating...' : 'Download Monthly Report'}
            </button>
          </div>
        </div>
      </div>

      <div className="reports-info">
        <h3>Report Information</h3>
        <ul>
          <li><strong>Daily Report:</strong> Contains all stock movements (IN/OUT) for the selected date, including product details, quantities, users, and timestamps.</li>
          <li><strong>Monthly Report:</strong> Contains a summary and detailed list of all stock movements for the selected month, including totals for IN/OUT movements and net value calculations.</li>
          <li><strong>CSV Format:</strong> Comma-separated values file that can be opened in Excel or any spreadsheet application.</li>
          <li><strong>PDF Format:</strong> Portable Document Format that can be viewed in any PDF reader and is suitable for printing.</li>
        </ul>
      </div>
    </div>
  );
};

export default Reports;
