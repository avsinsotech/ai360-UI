import React from 'react';
import { T, tb } from '../HomeLoanTranslations';

export default function Step8({ data, handlePrint, handleSubmit, lang = "mr" }) {
  const rv = T.review;

  const propLabel = data.propertyType === 'resale'
    ? rv.resale[lang]
    : rv.construction[lang];

  const reviewSections = [
    {
      title: rv.loanRequest?.[lang],
      items: [
        [rv.name?.[lang], data.arjdarNaav],
        [rv.age?.[lang], data.arjdarVay],
        [rv.coApplicant?.[lang], data.saharjdarNaav],
        [rv.loanAmt?.[lang], data.karjRakkam],
        [rv.period?.[lang], data.paratfedKalavadhi ? `${data.paratfedKalavadhi} ${rv.months?.[lang]}` : ''],
        [rv.purpose?.[lang], data.karan],
      ]
    },
    {
      title: rv.applicant?.[lang],
      items: [
        [rv.name?.[lang], data.bNaav],
        [rv.age?.[lang], data.bVay],
        [rv.mobile?.[lang], data.bMobile],
        [rv.salary?.[lang], data.bMonthlyVetan],
        [rv.company?.[lang], data.bCompany],
      ]
    },
    {
      title: rv.guarantors?.[lang] || (lang === 'mr' ? 'जामीनदार' : 'Guarantors'),
      items: [
        [(rv.name?.[lang] || 'Name') + " 1", data.jameen1Naav],
        [(rv.name?.[lang] || 'Name') + " 2", data.jameen2Naav],
        [(rv.name?.[lang] || 'Name') + " 3", data.jameen3Naav],
      ]
    },
    {
      title: rv.property?.[lang],
      items: [
        [rv.propType?.[lang], propLabel],
        [rv.seller?.[lang], data.vikretaNaav],
        [rv.district?.[lang], data.jilha],
        [rv.price?.[lang], data.ekunKharedi],
      ]
    },
  ];

  return (
    <div className="hl-review-page">
      <div className="hl-review-header">
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--hl-navy)' }}>
          {rv.headReview?.[lang]}
        </div>
        <p style={{ margin: '4px 0 0 0', opacity: 0.7, fontSize: 13 }}>
          {lang === 'en'
            ? 'Please review your application details before printing.'
            : 'कृपया प्रिंट करण्यापूर्वी आपल्या अर्जाचा तपशील तपासा.'}
        </p>
      </div>

      <div className="hl-review-container">
        {reviewSections.map(sec => (
          <div key={sec.title} className="hl-review-card">
            <h4>{sec.title}</h4>
            <div className="hl-review-grid">
              {sec.items.map(([l, v]) => (
                <div key={l} className="hl-rv-item">
                  <div className="hl-rv-label">{l}</div>
                  <div className="hl-rv-val">{v || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', justifyContent: 'center', gap: 16 }}>
        <button className="btn-view-print" onClick={() => handlePrint(false)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {tb('viewPrintBtn', lang)}
        </button>

        <button className="btn-submit" onClick={handleSubmit}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          {tb('submitBtn', lang)}
        </button>
      </div>
    </div>
  );
}
