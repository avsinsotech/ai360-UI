import { useState, useEffect } from 'react';
import { Search, UserPlus, Loader2, ShieldCheck, User } from 'lucide-react';
import CustomerAccountForm from './CustomerAccountForm';
import API_BASE_URL from '../../config';
import './MembershipPage.css';

export default function MembershipPage() {
  const [history, setHistory] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [isReportMode, setIsReportMode] = useState(false);
  const recordsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([fetchHistory(), fetchMemberships()]);
    setLoading(false);
  };

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE_URL}/AadharProxy/history`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      if (resp.ok) {
        const data = await resp.json();
        const sorted = (data || []).sort((a, b) => new Date(b.verifiedAt) - new Date(a.verifiedAt));
        setHistory(sorted);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    } finally {
      // setLoading(false); // Controlled by fetchData
    }
  };

  const fetchMemberships = async () => {
    try {
      const resp = await fetch(`${API_BASE_URL}/membership`, {
        headers: { 'Authorization': `Bearer ${sessionStorage.getItem('tushgpt_jwt')}` }
      });
      if (resp.ok) {
        const data = await resp.json();
        setMemberships(data || []);
      }
    } catch (err) {
      console.error('Failed to fetch memberships:', err);
    }
  };

  const getMembershipForAadhaar = (aadhaar) => {
    if (!aadhaar || aadhaar === 'N/A') return null;
    const cleanAadhar = aadhaar.replace(/\s/g, '');
    return memberships.find(m => (m.aadhaar || '').replace(/\s/g, '') === cleanAadhar);
  };

  const filteredHistory = history.filter(r =>
    (r.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (r.aadhaarNo || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Extract full Aadhaar from rawResponse (the saved API response has the unmasked number)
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
      // Try to find adharNo=XXXX in the raw string
      const paramMatch = record.rawResponse.match(/adharNo["=:]\s*["']?(\d{12})/i);
      if (paramMatch) return paramMatch[1];
      // Last resort: find any 12-digit number
      const digitMatch = record.rawResponse.match(/\d{12}/);
      if (digitMatch) return digitMatch[0];
    }
    return record.aadhaarNo || 'N/A';
  };

  const totalPages = Math.ceil(filteredHistory.length / recordsPerPage);
  const currentRecords = filteredHistory.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const handleCreateAccount = (record) => {
    // Build initialData from the verified Aadhaar record
    let address = record.address || '';
    let photo = record.photo || '';
    const aadhar = getFullAadhaar(record);

    // Try parsing rawResponse for richer data
    if (record.rawResponse) {
      try {
        const raw = JSON.parse(record.rawResponse);
        const d = raw.data || raw;
        if (!photo && (d.profile_image || d.photo || d.Photo)) {
          const img = d.profile_image || d.photo || d.Photo;
          photo = img.startsWith('data:image') ? img : `data:image/jpeg;base64,${img}`;
        }
      } catch (e) { /* ignore parse errors */ }
    }

    setSelectedRecord({
      name: record.name,
      fullName: record.name,
      aadhaarNo: aadhar,
      dob: record.dob,
      address: address,
      phone: record.phone || '',
      photo: photo,
    });
    setIsReportMode(false);
  };

  const handleDownloadPdf = (record) => {
    const aadhar = getFullAadhaar(record);
    const membership = getMembershipForAadhaar(aadhar);
    if (membership) {
      setSelectedRecord(membership);
      setIsReportMode(true);
    }
  };

  // If a record is selected, show the CustomerAccountForm
  if (selectedRecord) {
    return (
      <CustomerAccountForm
        isOpen={true}
        onClose={() => { setSelectedRecord(null); setIsReportMode(false); }}
        initialData={selectedRecord}
        readOnlyAndShowReport={isReportMode}
        onAccountCreated={() => {
          setSelectedRecord(null);
          setIsReportMode(false);
          fetchData();
        }}
      />
    );
  }

  return (
    <div className="membership-page">
      {/* Header */}
      <div className="mp-header">
        <div className="mp-header-left">
          <div className="mp-icon-wrap">
            <UserPlus size={22} />
          </div>
          <div>
            <h2>Membership Registration</h2>
            <p>Select a verified Aadhaar record to create a new member account</p>
          </div>
        </div>
        <div className="mp-search-wrap">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by name or Aadhaar..."
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="mp-stats">
        <div className="mp-stat-card">
          <span className="mp-stat-num">{history.length}</span>
          <span className="mp-stat-label">Total Verified</span>
        </div>
        <div className="mp-stat-card">
          <span className="mp-stat-num">{filteredHistory.length}</span>
          <span className="mp-stat-label">Matching Records</span>
        </div>
      </div>

      {/* Table */}
      <div className="mp-table-card">
        {loading ? (
          <div className="mp-loading">
            <Loader2 size={28} className="animate-spin" />
            <span>Loading verified records...</span>
          </div>
        ) : (
          <>
            <div className="mp-table-wrap">
              <table className="mp-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Photo</th>
                    <th>Name</th>
                    <th>Aadhaar No.</th>
                    <th>DOB</th>
                    <th>Verified On</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRecords.length > 0 ? currentRecords.map((record, idx) => (
                    <tr key={record.id || idx}>
                      <td className="mp-td-num">{(currentPage - 1) * recordsPerPage + idx + 1}</td>
                      <td>
                        {record.photo ? (
                          <img src={record.photo} alt="" className="mp-photo" />
                        ) : (
                          <div className="mp-photo-placeholder"><User size={16} /></div>
                        )}
                      </td>
                      <td className="mp-td-name">{record.name || 'N/A'}</td>
                      <td><span className="mp-td-code">{getFullAadhaar(record)}</span></td>
                      <td>{record.dob || 'N/A'}</td>
                      <td className="mp-td-date">
                        {record.verifiedAt ? new Date(record.verifiedAt).toLocaleDateString('en-IN', {
                          day: '2-digit', month: 'short', year: 'numeric'
                        }) : 'N/A'}
                      </td>
                      <td>
                        {getMembershipForAadhaar(getFullAadhaar(record)) ? (
                          <button className="mp-download-btn" onClick={() => handleDownloadPdf(record)}>
                            <ShieldCheck size={14} />
                            Download PDF
                          </button>
                        ) : (
                          <button className="mp-create-btn" onClick={() => handleCreateAccount(record)}>
                            <UserPlus size={14} />
                            Create Account
                          </button>
                        )}
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="7" className="mp-no-data">
                        {searchTerm ? `No records matching "${searchTerm}"` : 'No verified Aadhaar records found'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mp-pagination">
                <span>Page {currentPage} of {totalPages}</span>
                <div className="mp-page-btns">
                  <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>← Prev</button>
                  <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next →</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
