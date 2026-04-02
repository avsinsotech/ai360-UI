import React, { useState, useEffect } from 'react';
import { Briefcase, Search, FileText, CheckCircle, Database, Loader2, AlertCircle, Eye, ShieldCheck, History, User, RotateCcw, Download, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import SecurityInfoWidget from '../../Shared/SecurityInfoWidget';
import HowItWorksWidget from '../../Shared/HowItWorksWidget';
import '../../AadharVerification/AadharVerification.css';
import API_BASE_URL from '../../../config';

const UDYAM_API_BASE = `${API_BASE_URL}/UdyamProxy`;

export default function UdyamVerification() {
  const { showToast, balance, user } = useApp();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('pending'); // pending, verified
  const [formData, setFormData] = useState({ udyamNo: '' });
  const [udyamData, setUdyamData] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showHistoryDetail, setShowHistoryDetail] = useState(null);
  const recordsPerPage = 10;

  // PDF Generation function
  const handleDownloadPdf = async (record) => {
    let refId = 'N/A';
    try {
      const rw = JSON.parse(record.rawResponse);
      if (rw.reference_id) refId = rw.reference_id;
    } catch (e) { }

    // Fetch the authentic full Bank Name (Client Name) dynamically from the backend
    let clientName = 'Authorized Bank';
    try {
      const codeToFetch = record.clientCode || user?.clientCode;
      if (codeToFetch) {
        const resp = await fetch(`${API_BASE_URL}/Client/${codeToFetch}`, {
          headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
        });
        if (resp.ok) {
          const cData = await resp.json();
          if (cData && cData.name) {
            clientName = cData.name;
          } else {
            clientName = codeToFetch;
          }
        } else {
          clientName = codeToFetch;
        }
      }
    } catch (err) {
      if (record.clientCode) clientName = record.clientCode;
    }

    const printContainer = document.createElement('div');
    printContainer.style.position = 'absolute';
    printContainer.style.left = '-9999px';
    printContainer.style.top = '0';
    printContainer.innerHTML = `
      <div style="width: 7.5in; padding: 0.4in; box-sizing: border-box; font-family: 'Arial', sans-serif; background: #fff; color: #000; border: 2px solid #000; margin: 0 auto; min-height: 10in;">
        
        <div style="text-align: center; margin-bottom: 25px;">
          <h1 style="margin: 0; font-size: 24px; font-weight: bold; color: #000;">${clientName}</h1>
          <h3 style="margin: 5px 0 5px 0; font-size: 16px; font-weight: bold; color: #000;">Udyam (MSME) Verification Certificate</h3>
          <p style="margin: 0; font-size: 14px; text-transform: uppercase;">TO WHOMSOEVER IT MAY CONCERN</p>
        </div>

        <div style="margin-bottom: 25px;">
          <p style="margin: 0; font-size: 13px; line-height: 1.5;">This is to Certify that ${record.name}, Udyam No. ${record.udyamNo} are verified from https://udyamregistration.gov.in/.</p>
        </div>

        <div style="border: 2px solid #000; padding: 20px; margin-bottom: 50px;">
          <table style="width: 100%; font-size: 13px; line-height: 2;">
            <tr><td style="width: 40%; font-weight: bold;">Status</td><td>: success</td></tr>
            <tr><td style="width: 40%; font-weight: bold;">Udyam Number</td><td>: ${record.udyamNo}</td></tr>
            <tr><td style="width: 40%; font-weight: bold;">Enterprise Name</td><td>: ${record.name}</td></tr>
            <tr><td style="width: 40%; font-weight: bold;">Reference ID</td><td>: ${refId}</td></tr>
            <tr><td style="width: 40%; font-weight: bold;">Verification Status</td><td>: VALID</td></tr>
          </table>
        </div>

        <div style="display: flex; justify-content: space-between; font-size: 13px; line-height: 2; margin-top: 60px;">
          <div style="width: 45%;">
            <p style="font-weight: bold; margin-bottom: 15px;">Signature of the Authorised Signatory</p>
            <p style="margin:0;">Name:<span style="border-bottom: 1px solid #000; display: inline-block; width: 200px; margin-left:10px;"></span></p>
            <p style="margin:0;">Designation:<span style="border-bottom: 1px solid #000; display: inline-block; width: 163px; margin-left:10px;"></span></p>
            <p style="margin:0;">Phone no.:<span style="border-bottom: 1px solid #000; display: inline-block; width: 173px; margin-left:10px;"></span></p>
            <p style="margin-top: 40px;">(Bank Seal)</p>
          </div>
          <div style="width: 45%;">
            <p style="font-weight: bold; margin-bottom: 15px;">Signature of the Branch Manager</p>
            <p style="margin:0;">Name:<span style="border-bottom: 1px solid #000; display: inline-block; width: 200px; margin-left:10px;"></span></p>
            <p style="margin:0;">Designation:<span style="border-bottom: 1px solid #000; display: inline-block; width: 163px; margin-left:10px;"></span></p>
            <p style="margin:0;">Date:<span style="border-bottom: 1px solid #000; display: inline-block; width: 207px; margin-left:10px;"></span></p>
            <p style="margin-top: 40px; margin-left: 20px;">Verified By : User</p>
          </div>
        </div>

      </div>
    `;
    document.body.appendChild(printContainer);

    try {
      const { default: html2pdf } = await import('html2pdf.js');
      const opt = {
        margin: 0.2,
        filename: `Udyam_Certificate_${record.udyamNo}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };
      await html2pdf().from(printContainer.firstElementChild).set(opt).save();
    } catch (err) {
      console.error('PDF generation error:', err);
    } finally {
      document.body.removeChild(printContainer);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${UDYAM_API_BASE}/history?pageSize=100`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      if (response.ok) {
        const data = await response.json();
        setHistory(data.items || []);
      }
    } catch (err) { }
  };

  const handleVerify = async (e) => {
    if (e) e.preventDefault();
    if (!formData.udyamNo || formData.udyamNo.length < 5) {
      setError('Please enter a valid Udyam Registration Number.');
      showToast('Please enter a valid Udyam Registration Number.', 'warning');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${UDYAM_API_BASE}/verify?udyam=${formData.udyamNo.toUpperCase()}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });
      const responseText = await response.text();

      if (!response.ok) {
        if (response.status === 402) throw new Error('Insufficient credits for Udyam verification.');
        if (response.status === 409) {
          try {
            const errData = JSON.parse(responseText);
            throw new Error(errData.message || 'Warning: This Udyam has already been verified.');
          } catch (e) {
            if (e.message.includes('already been verified')) throw e;
            throw new Error('Warning: This Udyam number has already been successfully verified by your organization.');
          }
        }
        throw new Error(`Server error: ${responseText.substring(0, 100)}`);
      }

      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch (e) {
        throw new Error('Verification failed: Invalid Udyam number or provider unavailable.');
      }

      // Standard failure checks
      if (parsed.status === false || parsed.status === 'failed' || parsed.status === 'Failed' || parsed.error || (parsed.status_code && parsed.status_code !== 200 && parsed.status_code !== 101)) {
        throw new Error(parsed.message || parsed.error || 'Udyam Verification Failed.');
      }

      const d = parsed.data || parsed;
      let returnedName = d.enterprise_name || d.name || d.Name || d.fullName || 'N/A';

      const finalData = {
        name: returnedName,
        udyamNo: formData.udyamNo.toUpperCase(),
        enterpriseType: d.enterprise_type || d.type || 'N/A',
        majorActivity: d.major_activity || d.activity || 'N/A',
        status: 'Active'
      };

      setUdyamData(finalData);
      setStatus('verified');
      showToast('Udyam Verification Successful', 'success');
      fetchHistory();
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetVerification = () => {
    setStatus('pending');
    setFormData({ udyamNo: '' });
    setUdyamData(null);
    setError('');
  };

  const filteredHistory = history.filter(record =>
    record.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.udyamNo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredHistory.length / recordsPerPage);
  const currentRecords = filteredHistory.slice((currentPage - 1) * recordsPerPage, currentPage * recordsPerPage);

  return (
    <div className="vh-module-container">
      <div className="aadhar-grid">
        {/* Left Column: Form and Informational Cards */}
        <div className="vh-col-left">
          {status === 'pending' ? (
            <div className="vh-card vh-form-card animate-fade-in">
              <div className="vh-card-header">
                <div className="vh-card-icon"><Briefcase size={20} /></div>
                <div className="vh-card-titles">
                  <h2>Udyam Details</h2>
                  <p>Verify Ministry of Micro, Small and Medium Enterprises Records</p>
                </div>
              </div>

              <form onSubmit={handleVerify} className="vh-form-grid-v2">
                <div className="vh-form-group required">
                  <label>Udyam Registration No.</label>
                  <input
                    type="text"
                    className="vh-input uppercase"
                    placeholder="UDYAM-XX-00-0000000"
                    maxLength={19}
                    pattern="^UDYAM-[A-Z]{2}-[0-9]{2}-[0-9]{7}$"
                    title="Please enter a valid 19-character Udyam Number (e.g., UDYAM-MH-00-1234567)"
                    value={formData.udyamNo}
                    onChange={e => { setFormData({ ...formData, udyamNo: e.target.value.toUpperCase() }); setError(''); }}
                    required
                  />
                  <span className="vh-hint">Look for the 19-digit unique MSME registration identifier printed on the Udyam certificate.</span>
                </div>

                <div className="vh-form-actions-wrap" style={{ gridColumn: '1 / -1' }}>
                  <button type="submit" className="vh-btn-teal" disabled={loading}>
                    {loading ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
                    {loading ? 'Verifying...' : 'Search Udyam'}
                  </button>
                </div>
              </form>

              {error && <div className="vh-alert error"><AlertCircle size={16} /> {error}</div>}
            </div>
          ) : (
            <div className="vh-card vh-result-card animate-fade-in">
              <div className="vh-result-banner success">
                <CheckCircle size={18} /> Verification Successful
              </div>
              <div className="vh-result-body">
                <div className="vh-result-profile">
                  <div className="vh-profile-placeholder"><Briefcase size={32} /></div>
                  <div className="vh-profile-info">
                    <h3>{udyamData?.name}</h3>
                    <p style={{ textTransform: 'uppercase' }}>{udyamData?.udyamNo}</p>
                    <span className="vh-badge-verified">Active Entity</span>
                  </div>
                </div>
                <div className="vh-details-grid">
                  <div className="vh-detail-item"><label>Enterprise Type</label><span>{udyamData?.enterpriseType}</span></div>
                  <div className="vh-detail-item"><label>Major Activity</label><span>{udyamData?.majorActivity}</span></div>
                  <div className="vh-detail-item" style={{ gridColumn: '1 / -1' }}><label>Status Check</label><span style={{ color: '#10b981', fontWeight: 600 }}>Active and Valid</span></div>
                </div>
                <div className="vh-result-actions">
                  <button className="vh-btn-teal" onClick={resetVerification}>
                    Verify Another
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Verification Process Card */}
          <div className="vh-card vh-process-card">
            <div className="vh-process-header">
              <h3>VERIFICATION PROCESS</h3>
              <p>Simple, secure, and instant</p>
            </div>
            <div className="vh-stepper">
              <div className="vh-step-item active">
                <div className="vh-step-circle"><FileText size={18} /></div>
                <span>Input Data</span>
              </div>
              <div className="vh-step-line" />
              <div className="vh-step-item">
                <div className="vh-step-circle"><ShieldCheck size={18} /></div>
                <span>Secure Auth</span>
              </div>
              <div className="vh-step-line" />
              <div className="vh-step-item">
                <div className="vh-step-circle"><CheckCircle2 size={18} /></div>
                <span>Get Results</span>
              </div>
            </div>
          </div>

          {/* Trusted Badges Grid */}
          <div className="vh-features-grid">
            <div className="vh-feature-card">
              <div className="vh-feature-icon"><ShieldCheck size={18} /></div>
              <div className="vh-feature-text">
                <h4>256-Bit Encryption</h4>
                <p>End-to-end encrypted</p>
              </div>
            </div>
            <div className="vh-feature-card">
              <div className="vh-feature-icon"><CheckCircle2 size={18} /></div>
              <div className="vh-feature-text">
                <h4>100% Compliant</h4>
                <p>RBI & Govt standard</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: History */}
        <div className="vh-col-right">
          <div className="vh-card vh-history-card">
            <div className="vh-history-header">
              <h3>Recent Verifications</h3>
              <div className="vh-search-wrap">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                />
              </div>
            </div>
            <div className="vh-history-body">
              <table className="vh-table">
                <thead>
                  <tr>
                    <th>ENTERPRISE NAME</th>
                    <th>UDYAM NO</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRecords.length > 0 ? currentRecords.map(record => (
                    <tr key={record.id || record.udyamNo + Math.random()}>
                      <td className="vh-td-name">{record.name}</td>
                      <td className="vh-td-code">{record.udyamNo}</td>
                      <td>
                        <div className="vh-td-actions">
                          <button
                            title="Download Certificate"
                            onClick={() => handleDownloadPdf(record)}
                          >
                            <Download size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="3" className="vh-no-data">No history found</td></tr>
                  )}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className="vh-table-footer">
                  <span className="vh-page-info">Page {currentPage} of {totalPages}</span>
                  <div className="vh-pagination">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>Prev</button>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
