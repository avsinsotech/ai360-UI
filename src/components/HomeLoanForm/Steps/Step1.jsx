import React from 'react';
import { TI, TA, Radio } from '../SharedComponents';
import { t, ts, tOpt } from '../HomeLoanTranslations';

const onesMr = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहेतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस', 'एकेचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी', 'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव'];

export function numberToWordsMr(n) {
    if (!n || isNaN(n)) return '';
    n = parseInt(n, 10);
    if (n === 0) return 'शून्य';
    let result = '';
    if (n >= 10000000) { result += numberToWordsMr(Math.floor(n / 10000000)) + ' कोटी '; n %= 10000000; }
    if (n >= 100000) { result += numberToWordsMr(Math.floor(n / 100000)) + ' लाख '; n %= 100000; }
    if (n >= 1000) { result += numberToWordsMr(Math.floor(n / 1000)) + ' हजार '; n %= 1000; }
    if (n >= 100) { result += onesMr[Math.floor(n / 100)] + ' शे '; n %= 100; }
    if (n > 0) result += onesMr[n] + ' ';
    return result.trim() + ' रुपये फक्त';
}

const onesEn = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tensEn = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

export function numberToWordsEn(n) {
    if (!n || isNaN(n)) return '';
    n = parseInt(n, 10);
    if (n === 0) return 'Zero';
    const convert = (num) => {
        let res = '';
        if (num >= 10000000) { res += convert(Math.floor(num / 10000000)) + ' Crore '; num %= 10000000; }
        if (num >= 100000) { res += convert(Math.floor(num / 100000)) + ' Lakh '; num %= 100000; }
        if (num >= 1000) { res += convert(Math.floor(num / 1000)) + ' Thousand '; num %= 1000; }
        if (num >= 100) { res += onesEn[Math.floor(num / 100)] + ' Hundred '; num %= 100; }
        if (num > 0) {
            if (num < 20) res += onesEn[num];
            else { res += tensEn[Math.floor(num / 10)]; if (num % 10 > 0) res += ' ' + onesEn[num % 10]; }
        }
        return res.trim();
    };
    return convert(n) + ' Rupees Only';
}

export default function Step1({ data, setData, errors, lang = "mr", addGuarantor, removeGuarantor }) {
  const fi = (labelKey, name, type = 'text', extra = {}) => (
    <TI
      label={t(labelKey, lang)}
      name={name}
      data={data}
      setData={setData}
      type={type}
      error={errors[name]}
      required={name === 'arjdarNaav' || name === 'karjRakkam'}
      {...extra}
    />
  );

  return (
    <div>
      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('basicInfo', lang)}</h3>
      </div>
      <div className="grid cols-4">
        {fi('dinank', 'dinank', 'date')}
        {fi('shakha', 'shakha')}
        {fi('saCra', 'saCra')}
        {fi('karjKhate', 'karjKhate')}
      </div>

      <div className="section-header" style={{ marginTop: 24 }}>
        <div className="section-bar" />
        <h3>{ts('loanDetails', lang)}</h3>
      </div>
      <div className="grid cols-2">
        {fi('arjdarNaav', 'arjdarNaav')}
        {fi('arjdarVay', 'arjdarVay', 'number')}
        {fi('coApplicant', 'saharjdarNaav')}
        {fi('saharjdarVay', 'saharjdarVay', 'number')}
      </div>

      <div className="grid cols-2" style={{ paddingTop: 0 }}>
        {fi('karjRakkam', 'karjRakkam', 'number', {
          onChange: (e) => {
            const val = e.target.value;
            const words = lang === 'mr' ? numberToWordsMr(val) : numberToWordsEn(val);
            setData(p => ({ ...p, karjRakkam: val, akshari: words }));
          }
        })}
        {fi('akshari', 'akshari', 'text', { readOnly: true, style: { background: '#f8f9fa' } })}
      </div>

      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('paratfed', 'paratfedKalavadhi', 'number')}
        {fi('pahilaHapta', 'pahilaHapta', 'number')}
        {fi('tarikh', 'tarikh', 'number')}
      </div>

      <div className="grid cols-1" style={{ paddingTop: 0 }}>
        <TA label={t('karan', lang)} name="karan" data={data} setData={setData} rows={1} />
      </div>

      <div className="grid cols-2" style={{ paddingTop: 0 }}>
        <Radio
          label={t('vaivahik', lang)}
          name="vaivahik"
          options={tOpt('vaivahik', lang)}
          mrOptions={tOpt('vaivahik', 'mr')}
          data={data}
          setData={setData}
        />
        {fi('avalambuun', 'avalambuun', 'number')}
      </div>

      {/* Guarantors Section EXACT MATCH DESIGN */}
      <div style={{ backgroundColor: '#f8fafc', padding: '24px 16px', border: '1px solid #e2e8f0', borderRadius: '8px', marginTop: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', borderLeft: '3px solid #0e1a40', paddingLeft: '10px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
            {ts('guarantorInfo', lang)}
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Card for Guarantor 1 */}
          <div style={{ background: '#ffffff', borderRadius: '8px', border: '1.5px solid #e1e7f5', padding: '16px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0e1a40', marginBottom: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '6px' }}>
              १) {t('guarantor', lang)}
            </div>
            <div className="grid cols-2" style={{ gap: '20px', padding: 0 }}>
              {fi('arjdarNaav', 'jameen1Naav')}
              {fi('arjdarVay', 'jameen1Vay', 'number')}
            </div>
          </div>

          {/* Card for Guarantor 2 */}
          <div style={{ background: '#ffffff', borderRadius: '8px', border: '1.5px solid #e1e7f5', padding: '16px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0e1a40', marginBottom: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '6px' }}>
              २) {t('guarantor', lang)}
            </div>
            <div className="grid cols-2" style={{ gap: '20px', padding: 0 }}>
              {fi('arjdarNaav', 'jameen2Naav')}
              {fi('arjdarVay', 'jameen2Vay', 'number')}
            </div>
          </div>

          {/* Card for Guarantor 3 (was fixed, now removable if added) */}
          {/* <div style={{ background: '#ffffff', borderRadius: '8px', border: '1.5px solid #e1e7f5', padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '6px', marginBottom: '14px' }}>
              <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0e1a40' }}>३) {t('guarantor', lang)}</div>
            </div>
            <div className="grid cols-2" style={{ gap: '20px', padding: 0 }}>
              {fi('arjdarNaav', 'jameen3Naav')}
              {fi('arjdarVay', 'jameen3Vay', 'number')}
            </div>
          </div> */}

          {/* Dynamic Extra Guarantors (4+) */}
          {(data.extraGuarantors || []).map((g, idx) => (
            <div key={g.id} style={{ background: '#ffffff', borderRadius: '8px', border: '1.5px solid #e1e7f5', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '6px', marginBottom: '14px' }}>
                <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0e1a40' }}>{idx + 3}) {t('guarantor', lang)}</div>
                <button 
                  type="button" 
                  onClick={() => removeGuarantor(g.id)} 
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>
              <div className="grid cols-2" style={{ gap: '20px', padding: 0 }}>
                 <TI 
                   label={t('arjdarNaav', lang)} 
                   name="naav" 
                   data={g} 
                   setData={(valFunc) => setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x) }))} 
                 />
                 <TI 
                   label={t('arjdarVay', lang)} 
                   name="vay" 
                   data={g} 
                   setData={(valFunc) => setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x) }))} 
                   type="number"
                 />
              </div>
            </div>
          ))}
        </div>

        <button 
          type="button"
          onClick={addGuarantor}
          style={{ 
            marginTop: '20px', background: 'none', border: 'none', color: '#2563eb', 
            fontWeight: 800, cursor: 'pointer', fontSize: '14px',
            display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <span style={{ fontSize: '20px' }}></span> {ts('addGuarantor', lang)}
        </button>
      </div>
    </div>
  );
}
