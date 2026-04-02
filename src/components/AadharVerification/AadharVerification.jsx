import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Fingerprint, Send, ShieldCheck, Loader2, RotateCcw, User, Calendar, MapPin, Phone, ChevronLeft, CheckCircle2, AlertCircle, Search, Download, FileText, Smartphone } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import jsPDF from 'jspdf';
import CustomerAccountForm from './CustomerAccountForm';
import SecurityInfoWidget from '../Shared/SecurityInfoWidget';
import HowItWorksWidget from '../Shared/HowItWorksWidget';
import './AadharVerification.css';
import API_BASE_URL from '../../config';

const AADHAAR_API_BASE = `${API_BASE_URL}/AadharProxy`;

const formatAadhaar = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
};

const validateAadhaar = (num) => {
  const digits = num.replace(/\s/g, '');
  return /^\d{12}$/.test(digits);
};

export default function AadharVerification() {
  const { showToast, balance } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [aadhaarData, setAadhaarData] = useState(null);
  const [otpTimer, setOtpTimer] = useState(0);
  const [clientId, setClientId] = useState('');
  const [history, setHistory] = useState([]);
  const [showAccountForm, setShowAccountForm] = useState(false);
  const [selectedForAccount, setSelectedForAccount] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [existingAccounts, setExistingAccounts] = useState([]);
  const [reportModeData, setReportModeData] = useState(null);
  const [agreedToAadhar, setAgreedToAadhar] = useState(false);
  const recordsPerPage = 10;

  const filteredHistory = history.filter(record =>
    record.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.aadhaarNo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredHistory.length / recordsPerPage);
  const currentRecords = filteredHistory.slice((currentPage - 1) * recordsPerPage, currentPage * recordsPerPage);

  useEffect(() => {
    fetchHistory();
    fetchExistingAccounts();
  }, []);

  const fetchExistingAccounts = async () => {
    try {
      const resp = await fetch(`${API_BASE_URL}/membership`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      if (resp.ok) {
        const data = await resp.json();
        setExistingAccounts(data || []);
      }
    } catch (err) {
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${AADHAAR_API_BASE}/history`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      if (response.ok) {
        const data = await response.json();
        setHistory((data || []).sort((a, b) => new Date(b.verifiedAt) - new Date(a.verifiedAt)));
      } else {
        setHistory([]);
      }
    } catch (err) {
      setHistory([]);
    }
  };

  // Extract full Aadhaar from rawResponse (for older masked records)
  const getFullAadhaar = (record) => {
    if (record.rawResponse) {
      try {
        const raw = JSON.parse(record.rawResponse);
        // Check our injected field first
        if (raw._fullAadhaar) return raw._fullAadhaar;
        const d = raw.data || raw;
        const fullNo = d.aadhaar_number || d.adharNo || d.aadhaar || d.AadhaarNo || '';
        if (fullNo && fullNo.length >= 12) return fullNo;
      } catch (e) { /* ignore */ }
      // Try to find adharNo=XXXX in the raw string (from request echo)
      const paramMatch = record.rawResponse.match(/adharNo["=:]\s*["']?(\d{12})/i);
      if (paramMatch) return paramMatch[1];
      // Last resort: find any 12-digit number
      const digitMatch = record.rawResponse.match(/\d{12}/);
      if (digitMatch) return digitMatch[0];
    }
    return record.aadhaarNo || 'N/A';
  };

  const saveToHistory = async (data, rawNum, rawResponse) => {
    try {
      // Inject full Aadhaar into rawResponse so it's always recoverable
      let enrichedRaw = rawResponse || '';
      try {
        const parsed = JSON.parse(enrichedRaw);
        parsed._fullAadhaar = rawNum;
        enrichedRaw = JSON.stringify(parsed);
      } catch (e) {
        enrichedRaw = JSON.stringify({ _fullAadhaar: rawNum, _originalResponse: enrichedRaw });
      }

      const payload = {
        AadhaarNo: rawNum,
        Name: data.fullName,
        Dob: data.dob,
        Gender: data.gender,
        Address: typeof data.address === 'string' ? data.address : `${data.address.house || ''}, ${data.address.street || ''}, ${data.address.locality || ''}, ${data.address.district || ''}, ${data.address.state || ''} - ${data.address.pincode || ''}`,
        Photo: data.photo || '',
        RawResponse: enrichedRaw
      };
      const resp = await fetch(`${AADHAAR_API_BASE}/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}`
        },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        fetchHistory();
      }
    } catch (err) {
    }
  };

  const handleAadhaarChange = (e) => {
    setAadhaarNumber(formatAadhaar(e.target.value));
    setError('');
  };

  const handleOtpChange = (e) => {
    setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
    setError('');
  };

  const startTimer = () => {
    setOtpTimer(30);
    const interval = setInterval(() => {
      setOtpTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOtp = async () => {
    const rawNumber = aadhaarNumber.replace(/\s/g, '');
    if (!validateAadhaar(rawNumber)) {
      setError('Invalid 12-digit Aadhaar number');
      return;
    }

    // Check if Aadhaar is already verified (scan history)
    const isAlreadyVerified = history.some(record => getFullAadhaar(record) === rawNumber);
    if (isAlreadyVerified) {
      showToast('This Aadhaar number has already been verified.', 'warning');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const url = `${AADHAAR_API_BASE}/send-otp?adharNo=${rawNumber}`;
      const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      const responseText = await response.text();
      if (!response.ok) throw new Error(`Server error: ${responseText.substring(0, 100)}`);

      try {
        const parsed = JSON.parse(responseText);
        if (parsed.status === false) throw new Error(parsed.message || 'Provider error');
        if (parsed.data && parsed.data.client_id) setClientId(parsed.data.client_id);
        else if (parsed.clientId) setClientId(parsed.clientId);
        else if (parsed.ClientID) setClientId(parsed.ClientID);
      } catch (e) {
        if (e.message !== 'Unexpected token < in JSON at position 0' && !e.message.includes('Unexpected token')) throw e;
      }
      setStep(2);
      startTimer();
    } catch (err) {
      setError('OTP Failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setError('Enter 6-digit OTP');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const rawNumber = aadhaarNumber.replace(/\s/g, '');
      const params = new URLSearchParams({
        Clientiid: clientId || '1',
        ClientID: clientId || '1',
        OTP: otp,
        BankName: 'AVS',
        adharNo: rawNumber
      });
      const response = await fetch(`${AADHAAR_API_BASE}/verify-otp?${params.toString()}`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      const responseText = await response.text();
      if (!response.ok) throw new Error(`Server error: ${responseText.substring(0, 100)}`);

      let parsedData = null;
      try { parsedData = JSON.parse(responseText); } catch (e) { }

      const maskedNum = 'XXXX XXXX ' + rawNumber.slice(-4);
      if (parsedData) {
        const d = parsedData.data || parsedData;
        const addr = d.address || parsedData.address || {};

        let photoUrl = null;
        if (d.profile_image) photoUrl = d.profile_image.startsWith('data:image') ? d.profile_image : `data:image/jpeg;base64,${d.profile_image}`;
        else if (d.photo || d.Photo) {
          const img = d.photo || d.Photo;
          photoUrl = img.startsWith('data:image') ? img : `data:image/jpeg;base64,${img}`;
        }

        let formattedDob = d.dob || d.DOB || d.dateOfBirth || 'N/A';
        if (typeof formattedDob === 'string' && formattedDob.includes('-') && formattedDob.split('-')[0].length === 4) {
          const [yyyy, mm, dd] = formattedDob.split('-');
          formattedDob = `${dd}-${mm}-${yyyy}`;
        }

        let genderRaw = d.gender || d.Gender || 'N/A';
        let formattedGender = genderRaw !== 'N/A' && typeof genderRaw === 'string'
          ? genderRaw.charAt(0).toUpperCase() + genderRaw.slice(1).toLowerCase() : 'N/A';

        let phoneDisplay = 'Not Linked';
        if (d.mobile_verified === true || (d.mobile_hash && d.mobile_hash.trim().length > 0)) phoneDisplay = 'Linked';

        // PAN Match Check Logic
        const panRaw = d.pan_number || d.panNo || d.pan || d.pan_no || '';
        let extractedPan = panRaw;
        if (!extractedPan || extractedPan === 'N/A') {
          const panMatchReg = responseText.match(/[A-Z]{5}[0-9]{4}[A-Z]{1}/);
          if (panMatchReg) extractedPan = panMatchReg[0];
        }
        if (typeof extractedPan === 'string' && extractedPan.startsWith('pan_number:')) {
          extractedPan = extractedPan.replace('pan_number:', '');
        }

        let panMatchResult = { isMatch: false };
        const fullName = d.full_name || d.name || d.fullName || d.Name || 'N/A';

        try {
          const params = new URLSearchParams({ name: fullName });
          if (extractedPan && extractedPan !== 'N/A') params.append('pan', extractedPan);

          const pmResp = await fetch(`${AADHAAR_API_BASE}/check-pan-match?${params.toString()}`, {
            headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
          });
          if (pmResp.ok) {
            panMatchResult = await pmResp.json();
          }
        } catch (e) { console.error("PAN Match Error:", e); }

        const finalData = {
          fullName,
          dob: formattedDob,
          gender: formattedGender,
          phone: phoneDisplay,
          address: {
            house: addr.house || '', street: addr.street || addr.loc || '', landmark: addr.landmark || '',
            locality: addr.vtc || addr.po || addr.locality || '', district: addr.dist || addr.district || '',
            state: addr.state || '', pincode: d.zip || addr.pincode || addr.pc || ''
          },
          photo: photoUrl, aadhaarNo: rawNumber,
          panMatchResult,
          extractedPan: extractedPan || 'N/A'
        };
        setAadhaarData(finalData);
        saveToHistory(finalData, rawNumber, responseText);
      } else {
        const fallbackData = {
          fullName: 'Data received', dob: 'N/A', gender: 'N/A', phone: 'N/A',
          address: { house: '', street: '', landmark: '', locality: '', district: '', state: '', pincode: '' },
          photo: null, aadhaarNo: rawNumber
        };
        setAadhaarData(fallbackData);
        saveToHistory(fallbackData, rawNumber, responseText);
      }
      setStep(3);
    } catch (err) {
      setError('Verification Failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = (data) => {
    setSelectedForAccount({
      ...data,
      aadhaarNo: getFullAadhaar(data)
    });
    setShowAccountForm(true);
  };

  const handleApplyLoan = (record) => {
    const fullRecord = {
      ...record,
      aadhaarNo: getFullAadhaar(record)
    };
    navigate('/home-loan', { state: { aadharData: fullRecord } });
  };

  const handleResendOtp = async () => {
    if (otpTimer > 0) return;
    setLoading(true); setError(''); setOtp('');
    try {
      const rawNumber = aadhaarNumber.replace(/\s/g, '');
      const response = await fetch(`${AADHAAR_API_BASE}/send-otp?adharNo=${rawNumber}`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      if (!response.ok) throw new Error('Failed to resend OTP');
      startTimer();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1); setAadhaarNumber(''); setOtp(''); setError(''); setAadhaarData(null); setClientId(''); setOtpTimer(0); setAgreedToAadhar(false);
  };

  const handleDownloadPdf = async (record) => {
    setLoading(true);
    try {
      let raw = {};
      try { raw = JSON.parse(record.rawResponse || '{}'); } catch (e) { }
      const d = raw.data || raw || {};

      const aadhaar = record.aadhaarNo || d.aadhaar_number || d.adharNo || 'N/A';
      const name = record.name || d.full_name || d.name || 'N/A';
      const dob = record.dob || d.dob || d.dob_date || 'N/A';
      const gender = record.gender || d.gender || 'N/A';
      const address = record.address || 'N/A';
      const photo = record.photo || d.profile_image || d.photo || '';

      let panMatchResult = { isMatch: false };
      const panRaw = d.pan_number || d.panNo || d.pan || d.pan_no || '';
      let extractedPan = panRaw;
      if (!extractedPan || extractedPan === 'N/A') {
        const panMatchReg = (record.rawResponse || '').match(/[A-Z]{5}[0-9]{4}[A-Z]{1}/);
        if (panMatchReg) extractedPan = panMatchReg[0];
      }
      if (typeof extractedPan === 'string' && extractedPan.startsWith('pan_number:')) {
        extractedPan = extractedPan.replace('pan_number:', '');
      }

      try {
        const params = new URLSearchParams({ name });
        if (extractedPan && extractedPan !== 'N/A') params.append('pan', extractedPan);

        const pmResp = await fetch(`${AADHAAR_API_BASE}/check-pan-match?${params.toString()}`, {
          headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
        });
        if (pmResp.ok) panMatchResult = await pmResp.json();
      } catch (e) { }

      let clientName = 'Authorized Bank';
      try {
        const codeToFetch = record.clientCode || sessionStorage.getItem('ClientCode'); // Fallback to current session
        if (codeToFetch) {
          const resp = await fetch(`${API_BASE_URL}/Client/${codeToFetch}`, {
            headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
          });
          if (resp.ok) {
            const cData = await resp.json();
            if (cData && cData.name) clientName = cData.name;
          }
        }
      } catch (err) { }

      const printContainer = document.createElement('div');
      printContainer.style.position = 'absolute';
      printContainer.style.left = '-9999px';

      printContainer.innerHTML = `
        <div id="pdf-content" style="width: 210mm; min-height: 296mm; padding: 25mm 20mm; font-family: sans-serif; color: #000; background: white; box-sizing: border-box; position: relative;">
          <!-- Content Border -->
          <div style="position: absolute; top: 10mm; left: 10mm; right: 10mm; bottom: 10mm; border: 4px solid #000; pointer-events: none;"></div>

          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="margin: 0; font-size: 28px; font-weight: bold; color: #000;">${clientName || 'Authorized Bank'}</h1>
            <h3 style="margin: 10px 0 5px; font-size: 18px; font-weight: bold;">Aadhar And Pan Verification Certificate</h3>
            <h4 style="margin: 0; font-size: 15px; font-weight: bold;">TO WHOMSOEVER IT MAY CONCERN</h4>
          </div>

          <p style="font-size: 15px; line-height: 1.6; margin-bottom: 25px;">
            This is to Certify that <strong>${name}</strong> Adhar no. <strong>${aadhaar}</strong> are verified form 
            <span style="color: blue; text-decoration: underline;">https://uidai.gov.in/</span> using with OTP 
            ${panMatchResult.isMatch ? `and also verified Pan No. <strong>${panMatchResult.panNo}</strong>` : ''}
          </p>

          <div style="border: 2px solid #000; display: flex; margin-bottom: 40px;">
            <div style="flex: 1; padding: 20px; border-right: 2px solid #000;">
              <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
                <tr><td style="padding: 6px 0; font-weight: bold;">Name : ${name}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">Adhar Number : ${aadhaar}</td></tr>
                ${panMatchResult.isMatch ? `
                <tr><td style="padding: 6px 0; font-weight: bold;">Pan Number : ${panMatchResult.panNo}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold; color: green;">PAN Verified Successfully</td></tr>
                ` : ''}
                <tr><td style="padding: 6px 0; font-weight: bold;">DOB : ${dob}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">Gender : ${gender}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold; line-height: 1.4;">Address : ${address}</td></tr>
              </table>
            </div>
            <div style="width: 200px; display: flex; align-items: center; justify-content: center; background: #fff; padding: 15px;">
              ${photo ? `<img src="${photo}" style="max-width: 160px; max-height: 200px; object-fit: cover; border: 1px solid #ddd;" />` : `<div style="width: 140px; height: 170px; border: 1px dashed #ccc; display: flex; align-items: center; justify-content: center; color: #999;">Photo</div>`}
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; margin-top: 60px; font-size: 14px;">
            <div style="width: 45%;">
              <p style="font-weight: bold; margin-bottom: 40px;">(Signature of the Authorised Signatory)</p>
              <p>Name : ________________________</p>
              <p style="margin: 15px 0;">Designation : _________________</p>
              <p>Phone no. : ___________________</p>
              <p style="margin-top: 50px;">(Bank Seal)</p>
            </div>
            <div style="width: 45%;">
              <p style="font-weight: bold; margin-bottom: 40px;">(Signature of the Branch Manager)</p>
              <p>Name : ________________________</p>
              <p style="margin: 15px 0;">Designation : _________________</p>
              <p>Date : ________________________</p>
              <p style="margin-top: 50px; text-align: right; font-weight: bold;">Verified By: manager</p>
              <p style="text-align: right; font-weight: bold;"></p>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(printContainer);

      const opt = {
        margin: 0,
        filename: `Aadhar_Certificate_${aadhaar.slice(-4)}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      await html2pdf().from(printContainer.querySelector('#pdf-content')).set(opt).save();
      document.body.removeChild(printContainer);
    } catch (err) {
      console.error("PDF Error:", err);
      showToast("Error generating PDF: " + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  if (showAccountForm) {
    return (
      <CustomerAccountForm
        isOpen={true}
        onClose={() => setShowAccountForm(false)}
        initialData={selectedForAccount}
        onAccountCreated={fetchExistingAccounts}
      />
    );
  }

  if (reportModeData) {
    return (
      <CustomerAccountForm
        isOpen={true}
        onClose={() => setReportModeData(null)}
        initialData={reportModeData}
        readOnlyAndShowReport={true}
      />
    );
  }

  return (
    <div className="aadhar-module-v3">
      <div className="aadhar-grid">
        {/* Left Column: Form and Informational Cards */}
        <div className="vh-col-left">
          {/* Main Verification Form */}
          {step === 1 && (
            <div className="vh-card vh-form-card animate-fade-in">
              <div className="vh-card-header">
                <div className="vh-card-icon"><Fingerprint size={20} /></div>
                <div className="vh-card-titles">
                  <h2>Aadhaar Number</h2>
                  <p>UIDAI Authenticated Verification</p>
                </div>
              </div>
              <div className="vh-form-group">
                <label>Enter 12-digit Aadhaar</label>
                <input
                  type="text"
                  value={aadhaarNumber}
                  onChange={handleAadhaarChange}
                  placeholder="Enter Aadhar No."
                  maxLength={14}
                  className="vh-input"
                  autoFocus
                  onKeyDown={e => e.key === 'Enter' && handleSendOtp()}
                />
                <span className="vh-hint">OTP will be sent to the registered mobile</span>
              </div>

              <div className="vh-form-group" style={{ marginBottom: '1rem' }}>
                <label className="checkbox-container" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'normal', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={agreedToAadhar}
                    onChange={(e) => setAgreedToAadhar(e.target.checked)}
                    style={{ width: '18px', height: '18px' }}
                  />
                  <span>Click to agree to Aadhaar verification and continue your application.</span>
                </label>
              </div>

              {error && <div className="vh-alert error"><AlertCircle size={16} /> {error}</div>}
              <div className="vh-form-actions-wrap">
                <button className="vh-btn-teal" onClick={handleSendOtp} disabled={loading || aadhaarNumber.replace(/\s/g, '').length < 12 || !agreedToAadhar}>
                  {loading ? <><Loader2 size={18} className="animate-spin" /> Processing...</> : <><Send size={18} /> Send OTP</>}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="vh-card vh-form-card animate-fade-in">
              <div className="vh-card-header">
                <div className="vh-card-icon"><ShieldCheck size={20} /></div>
                <div className="vh-card-titles">
                  <h2>OTP Verification</h2>
                  <p>Sent to Aadhaar ending in {aadhaarNumber.slice(-4)}</p>
                </div>
              </div>
              <div className="vh-form-group">
                <input
                  type="text"
                  value={otp}
                  onChange={handleOtpChange}
                  placeholder="● ● ● ● ● ●"
                  maxLength={6}
                  className="vh-input otp-center"
                  autoFocus
                  onKeyDown={e => e.key === 'Enter' && handleVerifyOtp()}
                />
              </div>
              <div className="vh-actions-space">
                <button className="vh-btn-text" onClick={() => { setStep(1); setOtp(''); setError(''); }}><ChevronLeft size={16} /> Back</button>
                {otpTimer > 0 ? <span className="vh-timer">Resend in {otpTimer}s</span> : <button className="vh-btn-link" onClick={handleResendOtp} disabled={loading}>Resend OTP</button>}
              </div>
              {error && <div className="vh-alert error"><AlertCircle size={16} /> {error}</div>}
              <div className="vh-form-actions-wrap">
                <button className="vh-btn-teal" onClick={handleVerifyOtp} disabled={loading || otp.length < 6}>
                  {loading ? <><Loader2 size={18} className="animate-spin" /> Verifying...</> : <><ShieldCheck size={18} /> Verify OTP</>}
                </button>
              </div>
            </div>
          )}

          {step === 3 && aadhaarData && (
            <div className="vh-card vh-result-card animate-fade-in">
              <div className="vh-result-banner success">
                <CheckCircle2 size={18} /> Verification Successful
              </div>
              <div className="vh-result-body">
                <div className="vh-result-profile">
                  {aadhaarData.photo ? <img src={aadhaarData.photo} className="vh-profile-img" alt="photo" /> : <div className="vh-profile-placeholder"><User size={24} /></div>}
                  <div className="vh-profile-info">
                    <h3>{aadhaarData.fullName}</h3>
                    <p>{aadhaarData.aadhaarNo}</p>
                    <span className="vh-badge-verified"><ShieldCheck size={10} /> Verified</span>
                  </div>
                </div>
                <div className="vh-details-grid">
                  <div className="vh-detail-item"><label>DOB</label><span>{aadhaarData.dob}</span></div>
                  <div className="vh-detail-item"><label>Gender</label><span>{aadhaarData.gender}</span></div>
                  <div className="vh-detail-item"><label>Mobile</label><span>{aadhaarData.phone}</span></div>
                  {aadhaarData.panMatchResult?.isMatch && (
                    <div className="vh-detail-item success"><label>PAN No.</label><span>{aadhaarData.panMatchResult.panNo}</span></div>
                  )}
                  <div className="vh-detail-item full"><label>Address</label><span>{aadhaarData.address.house}, {aadhaarData.address.locality}, {aadhaarData.address.district}, {aadhaarData.address.state} - {aadhaarData.address.pincode}</span></div>
                </div>
                <div className="vh-result-actions">
                  <button className="vh-btn-teal" onClick={() => handleCreateAccount(aadhaarData)}>
                    <User size={18} /> Create Account
                  </button>
                  <button className="vh-btn-outline" onClick={handleReset}>
                    <RotateCcw size={18} /> New Verification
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
              <div className={`vh-step-item ${step >= 2 ? 'active' : ''}`}>
                <div className="vh-step-circle"><ShieldCheck size={18} /></div>
                <span>Secure Auth</span>
              </div>
              <div className="vh-step-line" />
              <div className={`vh-step-item ${step >= 3 ? 'active' : ''}`}>
                <div className="vh-step-circle"><CheckCircle2 size={18} /></div>
                <span>Get Results</span>
              </div>
            </div>
          </div>

          {/* Trusted Badges Grid */}
          {/* <div className="vh-features-grid">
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
            <div className="vh-feature-card">
              <div className="vh-feature-icon"><RotateCcw size={18} /></div>
              <div className="vh-feature-text">
                <h4>No Data Retention</h4>
                <p>No PII stored</p>
              </div>
            </div>
            <div className="vh-feature-card">
              <div className="vh-feature-icon"><Smartphone size={18} /></div>
              <div className="vh-feature-text">
                <h4>Real-Time</h4>
                <p>Ultra-fast API</p>
              </div>
            </div>
          </div> */}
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
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="vh-history-body">
              <table className="vh-table">
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>AADHAAR</th>
                    <th>DATE</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRecords.length > 0 ? currentRecords.map(record => (
                    <tr key={record.id || record.aadhaarNo + Math.random()}>
                      <td className="vh-td-name">{record.name}</td>
                      <td className="vh-td-code">{getFullAadhaar(record)}</td>
                      <td className="vh-td-date">{new Date(record.verifiedAt).toLocaleDateString()} {new Date(record.verifiedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td>
                        <div className="vh-td-actions">
                          <button onClick={() => handleDownloadPdf(record)} title="Download Certificate"><Download size={16} /></button>
                          <button onClick={() => handleCreateAccount(record)} title="Create Account"><User size={16} /></button>
                          <button onClick={() => handleApplyLoan(record)} title="Apply for Home Loan" className="btn-action-loan"><ShieldCheck size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="4" className="vh-no-data">No history available</td></tr>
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
