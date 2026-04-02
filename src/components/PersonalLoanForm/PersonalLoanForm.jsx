// import React, { useState, useRef, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { useApp } from "../../context/AppContext";
// import loanService from "../../services/loanService";
// import './PersonalLoanForm.css';
// import PersonalLoanPrint from "./PersonalLoanPrint";
// import '../../i18n';

// // ─── Number to Words ────────────────────────────────────────────────────────
// const onesMr = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहेतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस', 'एकेचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी', 'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव'];

// function numberToWordsMr(n) {
//     if (!n || isNaN(n)) return '';
//     n = parseInt(n);
//     if (n === 0) return 'शून्य';
//     let result = '';
//     if (n >= 10000000) { result += numberToWordsMr(Math.floor(n / 10000000)) + ' कोटी '; n %= 10000000; }
//     if (n >= 100000) { result += numberToWordsMr(Math.floor(n / 100000)) + ' लाख '; n %= 100000; }
//     if (n >= 1000) { result += numberToWordsMr(Math.floor(n / 1000)) + ' हजार '; n %= 1000; }
//     if (n >= 100) { result += onesMr[Math.floor(n / 100)] + ' शे '; n %= 100; }
//     if (n > 0) result += onesMr[n] + ' ';
//     return result.trim() + ' रुपये फक्त';
// }

// const onesEn = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
// const tensEn = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

// function numberToWordsEn(n) {
//     if (!n || isNaN(n)) return '';
//     n = parseInt(n);
//     if (n === 0) return 'Zero';
//     const convert = (num) => {
//         let res = '';
//         if (num >= 10000000) { res += convert(Math.floor(num / 10000000)) + ' Crore '; num %= 10000000; }
//         if (num >= 100000) { res += convert(Math.floor(num / 100000)) + ' Lakh '; num %= 100000; }
//         if (num >= 1000) { res += convert(Math.floor(num / 1000)) + ' Thousand '; num %= 1000; }
//         if (num >= 100) { res += onesEn[Math.floor(num / 100)] + ' Hundred '; num %= 100; }
//         if (num > 0) {
//             if (num < 20) res += onesEn[num];
//             else { res += tensEn[Math.floor(num / 10)]; if (num % 10 > 0) res += ' ' + onesEn[num % 10]; }
//         }
//         return res.trim();
//     };
//     return convert(n) + ' Rupees Only';
// }

// const initState = {
//     dinank: '', saCra: '', karjKhate: '', shakha: '',
//     arjdarNaav: '', arjdarVay: '',
//     saharjdarNaav: '', saharjdarVay: '',
//     karjRakkam: '', akshari: '',
//     paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
//     karan: '',
//     vaivahik: 'विवाहित', avalambun: '',
//     jameen1Naav: '', jameen1Vay: '',
//     jameen2Naav: '', jameen2Vay: '',
//     extraGuarantors: [],
//     bPhoto: null, bNaav: '', bVay: '', bSabasadNo: '', bShares: '', bSharesRakkam: '', bVadilNaav: '', bVadilVay: '', bAaiNaav: '', bAaiVay: '', bPatta: '', bPinKod: '', bDurdhvani: '', bMobile: '', bEmail: '', bJageSwaarup: [], bKalavadhi_m: '', bKalavadhi_v: '', bVaivahik: 'विवाहित', bAvalambun: '', bEmpType: 'नोकरी', bCompany: '', bCompanyPatta: '', bCompanyPin: '', bCompanyTel: '', bCompanyMobile: '', bCompanyEmail: '', bVibhag: '', bHudda: '', bEmpCode: '', bKarj_m: '', bKarj_v: '', bSeva: '', bMonthlyVetan: '', bKapat: '', bNiwal: '', bVaarshik: '', bKharcha: '', bNiwalVaarshik: '', bKutumb: '', bKutumbType: 'मासिक', bShetiNaav: '', bShetiNaate: '', bGaavMukkam: '', bGaavPost: '', bGaavTaluka: '', bGaavJilha: '', bGaavRajya: '', bGaavPin: '', bGaavDurdhvani: '', bGaavMobile: '', bPurvKarjPrakar: '', bPurvKhate: '', bPurvRakkam: '', bPurvDin1: '', bPurvDin2: '', bJam94aKarjdarNaav: '', bJam94aPrakar: '', bJam94aKhate: '', bJam94aRakkam: '', bJam94aDin1: '', bJam94aDin2: '', bJam94bKarjdarNaav: '', bJam94bPrakar: '', bJam94bKhate: '', bJam94bRakkam: '', bJam94bDin1: '', bJam94bDin2: '', bKutumb95Naav: '', bKutumb95Prakar: '', bKutumb95Khate: '', bKutumb95Rakkam: '', bKutumb95Din1: '', bKutumb95Din2: '', bBank96Naav: '', bBank96Shakha: '', bBank96Prakar: '', bBank96Khate: '', bBank96Rakkam: '', bBank96Din1: '', bBank96Din2: '',
//     g1Photo: null, g1Naav: '', g1Vay: '', g1SabasadNo: '', g1Shares: '', g1SharesRakkam: '', g1VadilNaav: '', g1VadilVay: '', g1AaiNaav: '', g1AaiVay: '', g1Patta: '', g1PinKod: '', g1Durdhvani: '', g1Mobile: '', g1Email: '', g1JageSwaarup: [], g1Kalavadhi_m: '', g1Kalavadhi_v: '', g1Vaivahik: 'विवाहित', g1Avalambun: '', g1EmpType: 'नोकरी', g1Company: '', g1CompanyPatta: '', g1CompanyPin: '', g1CompanyTel: '', g1CompanyMobile: '', g1CompanyEmail: '', g1Vibhag: '', g1Hudda: '', g1EmpCode: '', g1Karj_m: '', g1Karj_v: '', g1Seva: '', g1MonthlyVetan: '', g1Kapat: '', g1Niwal: '', g1Vaarshik: '', g1Kharcha: '', g1NiwalVaarshik: '', g1Kutumb: '', g1KutumbType: 'मासिक', g1ShetiNaav: '', g1ShetiNaate: '', g1GaavMukkam: '', g1GaavPost: '', g1GaavTaluka: '', g1GaavJilha: '', g1GaavRajya: '', g1GaavPin: '', g1GaavMobile: '', g1PurvKarjPrakar: '', g1PurvKhate: '', g1PurvRakkam: '', g1PurvDin1: '', g1PurvDin2: '', g1Jam94aKarjdarNaav: '', g1Jam94aPrakar: '', g1Jam94aKhate: '', g1Jam94aRakkam: '', g1Jam94aDin1: '', g1Jam94aDin2: '', g1Jam94bKarjdarNaav: '', g1Jam94bPrakar: '', g1Jam94bKhate: '', g1Jam94bRakkam: '', g1Jam94bDin1: '', g1Jam94bDin2: '', g1Kutumb95Naav: '', g1Kutumb95Prakar: '', g1Kutumb95Khate: '', g1Kutumb95Rakkam: '', g1Kutumb95Din1: '', g1Kutumb95Din2: '', g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
//     g2Photo: null, g2Naav: '', g2Vay: '', g2SabasadNo: '', g2Shares: '', g2SharesRakkam: '', g2VadilNaav: '', g2VadilVay: '', g2AaiNaav: '', g2AaiVay: '', g2Patta: '', g2PinKod: '', g2Durdhvani: '', g2Mobile: '', g2Email: '', g2JageSwaarup: [], g2Kalavadhi_m: '', g2Kalavadhi_v: '', g2Vaivahik: 'विवाहित', g2Avalambun: '', g2EmpType: 'नोकरी', g2Company: '', g2CompanyPatta: '', g2CompanyPin: '', g2CompanyTel: '', g2CompanyMobile: '', g2CompanyEmail: '', g2Vibhag: '', g2Hudda: '', g2EmpCode: '', g2Karj_m: '', g2Karj_v: '', g2Seva: '', g2MonthlyVetan: '', g2Kapat: '', g2Niwal: '', g2Vaarshik: '', g2Kharcha: '', g2NiwalVaarshik: '', g2Kutumb: '', g2KutumbType: 'मासिक', g2ShetiNaav: '', g2ShetiNaate: '', g2GaavMukkam: '', g2GaavPost: '', g2GaavTaluka: '', g2GaavJilha: '', g2GaavRajya: '', g2GaavPin: '', g2GaavMobile: '', g2PurvKarjPrakar: '', g2PurvKhate: '', g2PurvRakkam: '', g2PurvDin1: '', g2PurvDin2: '', g2Jam94aKarjdarNaav: '', g2Jam94aPrakar: '', g2Jam94aKhate: '', g2Jam94aRakkam: '', g2Jam94aDin1: '', g2Jam94aDin2: '', g2Jam94bKarjdarNaav: '', g2Jam94bPrakar: '', g2Jam94bKhate: '', g2Jam94bRakkam: '', g2Jam94bDin1: '', g2Jam94bDin2: '', g2Kutumb95Naav: '', g2Kutumb95Prakar: '', g2Kutumb95Khate: '', g2Kutumb95Rakkam: '', g2Kutumb95Din1: '', g2Kutumb95Din2: '', g2Bank96Naav: '', g2Bank96Shakha: '', g2Bank96Prakar: '', g2Bank96Khate: '', g2Bank96Rakkam: '', g2Bank96Din1: '', g2Bank96Din2: '',
//     niyamArjdarNaav: '', niyamArjdarSahi: '', niyamJam1Naav: '', niyamJam1Sahi: '', niyamJam2Naav: '', niyamJam2Sahi: '', niyamJam3Naav: '', niyamJam3Sahi: '', niyamTikaan: '', niyamDinank: '', officeArjdarNaav: '', officeSabasadCr: '', officeArjCr: '', officeKaran: '', officeDinank: '',
// };

// // ─── Helper Components ──────────────────────────────────────────────────────
// function TI({ label, name, data, setData, type = 'text', className = '', required = false, ...rest }) {
//     return (
//         <div className={`field ${className}`}>
//             <label>{label} {required && <span style={{ color: '#ef4444' }}>*</span>}</label>
//             <input
//                 type={type}
//                 value={data[name] ?? ''}
//                 onChange={e => setData(p => ({ ...p, [name]: e.target.value }))}
//                 {...rest}
//             />
//         </div>
//     );
// }

// function TA({ label, name, data, setData, rows = 1 }) {
//     return (
//         <div className="field">
//             <label>{label}</label>
//             <textarea rows={rows} value={data[name] ?? ''} onChange={e => setData(p => ({ ...p, [name]: e.target.value }))} />
//         </div>
//     );
// }

// function Radio({ label, name, options, data, setData }) {
//     return (
//         <div className="field">
//             <label>{label}</label>
//             <div className="radio-group">
//                 {options.map(o => (
//                     <label key={o.val} className="radio-item">
//                         <input type="radio" name={name} value={o.val} checked={data[name] === o.val} onChange={() => setData(p => ({ ...p, [name]: o.val }))} />
//                         {o.label}
//                     </label>
//                 ))}
//             </div>
//         </div>
//     );
// }

// function CheckGroup({ label, name, options, data, setData }) {
//     const vals = data[name] || [];
//     return (
//         <div className="field">
//             <label>{label}</label>
//             <div className="checkbox-group">
//                 {options.map(o => (
//                     <label key={o.val} className="cb-item">
//                         <input type="checkbox" checked={vals.includes(o.val)}
//                             onChange={() => setData(p => {
//                                 const cur = p[name] || [];
//                                 return { ...p, [name]: cur.includes(o.val) ? cur.filter(x => x !== o.val) : [...cur, o.val] };
//                             })} />
//                         {o.label}
//                     </label>
//                 ))}
//             </div>
//         </div>
//     );
// }

// function PhotoUpload({ label, name, data, setData, t }) {
//     const ref = useRef();
//     const handleFile = e => {
//         const f = e.target.files[0];
//         if (!f) return;
//         const reader = new FileReader();
//         reader.onload = ev => setData(p => ({ ...p, [name]: ev.target.result }));
//         reader.readAsDataURL(f);
//     };
//     return (
//         <div className="field" style={{ alignItems: 'flex-start' }}>
//             <div className="photo-upload" onClick={() => ref.current.click()}>
//                 {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span><span>{t('personal_loan.labels.upload_photo')}</span></>}
//             </div>
//             <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
//         </div>
//     );
// }

// // ─── Reusable Person Block ──────────────────────────────────────────────────
// function PersonBlock({ prefix, data, setData, title, t, lang = "mr" }) {
//     const ti = (labelKey, name, type = 'text', extra = {}) => <TI label={t(`personal_loan.labels.${labelKey}`)} name={prefix + name} data={data} setData={setData} type={type} {...extra} />;

//     const jageOpts = [
//         { val: 'स्वःमालकीचे', label: t('personal_loan.options.self_owned') },
//         { val: 'वडिलोपार्जित', label: t('personal_loan.options.ancestral') },
//         { val: 'पागडीची', label: t('personal_loan.options.pagadi') },
//         { val: 'कंपनी क्वार्टर्स', label: t('personal_loan.options.company_quarters') },
//         { val: 'भाडेतत्त्वावर', label: t('personal_loan.options.rented') }
//     ];

//     const maritalOpts = [
//         { val: 'विवाहित', label: t('personal_loan.options.married') },
//         { val: 'अविवाहित', label: t('personal_loan.options.unmarried') }
//     ];

//     const empOpts = [
//         { val: 'नोकरी', label: t('personal_loan.options.job') },
//         { val: 'व्यवसाय', label: t('personal_loan.options.business') }
//     ];

//     return (
//         <>
//             <div className="section-header">
//                 <div className="section-bar" />
//                 <h3>{title}</h3>
//             </div>
//             <div className="grid">
//                 <div style={{ gridColumn: 'span 3', display: 'flex', gap: 24, padding: '0 10px' }}>
//                     <PhotoUpload label={t('personal_loan.labels.photo')} name={prefix + 'Photo'} data={data} setData={setData} t={t} />
//                     <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
//                         <div className="grid cols-1" style={{ border: 'none', padding: 0, gap: '12px' }}>
//                             {ti('applicant_name', 'Naav', 'text', { required: true })}
//                             <div className="grid cols-2" style={{ border: 'none', padding: 0, gap: '16px' }}>
//                                 {ti('age', 'Vay', 'number')}
//                                 {ti('member_no', 'SabasadNo')}
//                             </div>
//                         </div>
//                         <div className="grid cols-2" style={{ border: 'none', padding: 0, marginTop: 12, gap: '16px' }}>
//                             {ti('shares_count', 'Shares', 'number')}
//                             {ti('shares_amount', 'SharesRakkam', 'number')}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div className="grid cols-3">
//                 {ti('father_husband_name', 'VadilNaav')}
//                 {ti('age', 'VadilVay', 'number')}
//                 <div />
//                 {ti('mother_name', 'AaiNaav')}
//                 {ti('age', 'AaiVay', 'number')}
//             </div>

//             <div className="grid cols-1">
//                 <TA label={t('personal_loan.labels.residential_address')} name={prefix + 'Patta'} data={data} setData={setData} rows={1} />
//             </div>

//             <div className="grid cols-3">
//                 {ti('pin_code', 'PinKod')}
//                 {ti('telephone', 'Durdhvani')}
//                 {ti('mobile', 'Mobile', 'text', { required: prefix === 'b' })}
//                 {ti('email', 'Email')}
//                 {ti('dependents', 'Avalambun', 'number')}
//                 <Radio label={t('personal_loan.labels.marital_status')} name={prefix + 'Vaivahik'} options={maritalOpts} data={data} setData={setData} />
//             </div>

//             <div className="grid cols-1">
//                 <CheckGroup label={t('personal_loan.labels.property_type')} name={prefix + 'JageSwaarup'} options={jageOpts} data={data} setData={setData} />
//             </div>

//             <div className="grid cols-3">
//                 {ti('duration_months', 'Kalavadhi_m', 'number')}
//                 {ti('duration_years', 'Kalavadhi_v', 'number')}
//             </div>

//             <div className="section-header">
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.job_details_title')}</h3>
//             </div>
//             <div className="grid cols-3">
//                 <Radio label={t('personal_loan.labels.job_type')} name={prefix + 'EmpType'} options={empOpts} data={data} setData={setData} />
//                 {ti('company_name', 'Company')}
//                 {ti('department', 'Vibhag')}
//                 {ti('designation', 'Hudda')}
//                 {ti('employee_code', 'EmpCode')}
//                 <div />
//             </div>
//             <div className="grid cols-1">
//                 <TA label={t('personal_loan.labels.company_address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} rows={1} />
//             </div>
//             <div className="grid cols-3">
//                 {ti('pin_code', 'CompanyPin')}
//                 {ti('telephone', 'CompanyTel')}
//                 {ti('mobile', 'CompanyMobile')}
//                 {ti('email', 'CompanyEmail')}
//                 {ti('retirement_date', 'Seva', 'date')}
//                 <div />
//                 {ti('duration_months', 'Karj_m', 'number')}
//                 {ti('duration_years', 'Karj_v', 'number')}
//             </div>

//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.income_details_title')}</h3>
//             </div>
//             <div className="grid cols-3">
//                 {ti('monthly_salary', 'MonthlyVetan', 'number')}
//                 {ti('deductions', 'Kapat', 'number')}
//                 {ti('net_salary', 'Niwal', 'number')}
//                 {ti('annual_income', 'Vaarshik', 'number')}
//                 {ti('total_expenses', 'Kharcha', 'number')}
//                 {ti('net_annual_income', 'NiwalVaarshik', 'number')}
//                 {ti('family_net_income', 'Kutumb', 'number')}
//                 <Radio label={t('personal_loan.labels.income_period')} name={prefix + 'KutumbType'} options={[{ val: 'मासिक', label: t('personal_loan.options.monthly') }, { val: 'वार्षिक', label: t('personal_loan.options.yearly') }]} data={data} setData={setData} />
//             </div>

//             {/* Property / Village Address */}
//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.house_farm_address')}</h3>
//             </div>
//             <div className="grid cols-1">
//                 {ti('property_owner', 'ShetiNaav')}
//             </div>
//             <div className="grid cols-3" style={{ borderTop: 'none' }}>
//                 {ti('relation', 'ShetiNaate')}
//                 {ti('village_address', 'GaavMukkam')}
//                 {ti('post', 'GaavPost')}
//                 {ti('taluka', 'GaavTaluka')}
//                 {ti('district', 'GaavJilha')}
//                 {ti('state', 'GaavRajya')}
//                 {ti('pin_code', 'GaavPin')}
//                 {ti('mobile', 'GaavMobile')}
//             </div>

//             {/* Previous Loan */}
//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.prev_loan')}</h3>
//             </div>
//             <div className="grid cols-3">
//                 {ti('loan_type', 'PurvKarjPrakar')}
//                 {ti('loan_acc_no', 'PurvKhate')}
//                 {ti('loan_amount', 'PurvRakkam', 'number')}
//                 {ti('loan_taken_date', 'PurvDin1', 'date')}
//                 {ti('loan_repayment_date', 'PurvDin2', 'date')}
//             </div>

//             {/* As Guarantor */}
//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.as_guarantor')}</h3>
//             </div>
//             <div className="grid cols-1">
//                 <div className="sub-card">
//                     <div className="sub-card-title">अ) {t('personal_loan.labels.borrower_name')}</div>
//                     <div className="grid cols-1" style={{ border: 'none', padding: 0 }}>
//                         {ti('applicant_name', 'Jam94aKarjdarNaav')}
//                     </div>
//                     <div className="grid cols-3" style={{ border: 'none', padding: 0, marginTop: 12 }}>
//                         {ti('loan_type', 'Jam94aPrakar')}
//                         {ti('loan_acc_no', 'Jam94aKhate')}
//                         {ti('loan_amount', 'Jam94aRakkam', 'number')}
//                         {ti('loan_taken_date', 'Jam94aDin1', 'date')}
//                         {ti('loan_repayment_date', 'Jam94aDin2', 'date')}
//                     </div>
//                 </div>
//                 <div className="sub-card">
//                     <div className="sub-card-title">ब) {t('personal_loan.labels.borrower_name')}</div>
//                     <div className="grid cols-1" style={{ border: 'none', padding: 0 }}>
//                         {ti('applicant_name', 'Jam94bKarjdarNaav')}
//                     </div>
//                     <div className="grid cols-3" style={{ border: 'none', padding: 0, marginTop: 12 }}>
//                         {ti('loan_type', 'Jam94bPrakar')}
//                         {ti('loan_acc_no', 'Jam94bKhate')}
//                         {ti('loan_amount', 'Jam94bRakkam', 'number')}
//                         {ti('loan_taken_date', 'Jam94bDin1', 'date')}
//                         {ti('loan_repayment_date', 'Jam94bDin2', 'date')}
//                     </div>
//                 </div>
//             </div>

//             {/* Family Member Loan */}
//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.family_loan')}</h3>
//             </div>
//             <div className="grid cols-3">
//                 {ti('applicant_name', 'Kutumb95Naav')}
//                 {ti('loan_type', 'Kutumb95Prakar')}
//                 {ti('loan_acc_no', 'Kutumb95Khate')}
//                 {ti('loan_amount', 'Kutumb95Rakkam', 'number')}
//                 {ti('loan_taken_date', 'Kutumb95Din1', 'date')}
//                 {ti('loan_repayment_date', 'Kutumb95Din2', 'date')}
//             </div>

//             {/* Other Bank Loan */}
//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.other_bank_loan')}</h3>
//             </div>
//             <div className="grid cols-3">
//                 {ti('bank_name', 'Bank96Naav')}
//                 {ti('branch', 'Bank96Shakha')}
//                 {ti('loan_type', 'Bank96Prakar')}
//                 {ti('loan_acc_no', 'Bank96Khate')}
//                 {ti('loan_amount', 'Bank96Rakkam', 'number')}
//                 {ti('loan_taken_date', 'Bank96Din1', 'date')}
//                 {ti('loan_repayment_date', 'Bank96Din2', 'date')}
//             </div>
//         </>
//     );
// }

// // ─── Main Component ─────────────────────────────────────────────────────────
// export default function PersonalLoanForm() {
//     const { clientInfo, showToast } = useApp();
//     const location = useLocation();
//     const navigate = useNavigate();
//     const { t, i18n } = useTranslation();
//     const [step, setStep] = useState(0);
//     const [data, setData] = useState(initState);
//     const [searchId, setSearchId] = useState('');
//     const [showPreview, setShowPreview] = useState(false);

//     const lang = i18n.language;
//     const aadharAppliedRef = useRef(false);
//     const draftLoadedRef = useRef(false);

//     const draftKey = location.state?.aadharData?.id
//         ? `pl_form_draft_${location.state.aadharData.id}`
//         : 'pl_form_draft_general';

//     const handleLoad = async () => {
//         if (!searchId) {
//             showToast('Please enter an Application ID', 'warning');
//             return;
//         }
//         try {
//             showToast('Fetching data...', 'info');
//             const fetched = await loanService.getLoan(searchId);
//             if (!fetched) {
//                 showToast('Application not found', 'error');
//                 return;
//             }
//             // Map comma-separated strings back to arrays for checkboxes
//             const mapped = Object.fromEntries(
//                 Object.entries(fetched).map(([k, v]) => {
//                     if (['bJageSwaarup', 'g1JageSwaarup', 'g2JageSwaarup'].includes(k) && typeof v === 'string') {
//                         return [k, v.split(', ').filter(x => x)];
//                     }
//                     if (k === 'extraGuarantors') {
//                         if (typeof v === 'string') {
//                             try { return [k, JSON.parse(v)]; } catch { return [k, []]; }
//                         }
//                         return [k, Array.isArray(v) ? v : []];
//                     }
//                     return [k, v];
//                 })
//             );
//             setData(mapped);
//             showToast('Data loaded successfully!', 'success');
//         } catch (err) {
//             console.error('Load error:', err);
//             showToast('Failed to load data. Please check the ID.', 'error');
//         }
//     };

//     useEffect(() => {
//         try {
//             const saved = localStorage.getItem(draftKey);
//             if (saved) {
//                 setData(p => ({ ...p, ...JSON.parse(saved) }));
//                 if (!draftLoadedRef.current) {
//                     showToast(t('personal_loan.buttons.draft_loaded'), 'success');
//                     draftLoadedRef.current = true;
//                 }
//             }
//         } catch (e) { console.error("Error loading draft", e); }
//     }, [draftKey, t, showToast]);

//     useEffect(() => {
//         const timer = setTimeout(() => {
//             localStorage.setItem(draftKey, JSON.stringify(data));
//         }, 1000);
//         return () => clearTimeout(timer);
//     }, [data, draftKey]);

//     const handleRakkam = e => {
//         const v = e.target.value;
//         const func = lang === 'mr' ? numberToWordsMr : numberToWordsEn;
//         setData(p => ({ ...p, karjRakkam: v, akshari: func(v) }));
//     };

//     const addGuarantor = () => {
//         setData(p => ({
//             ...p,
//             extraGuarantors: [...(p.extraGuarantors || []), { id: Date.now(), Naav: '', Vay: '' }]
//         }));
//     };
//     const removeGuarantor = (id) => {
//         setData(p => ({
//             ...p,
//             extraGuarantors: p.extraGuarantors.filter(g => g.id !== id)
//         }));
//     };

//     const ti = (labelKey, name, type = 'text', required = false) => <TI label={t(`personal_loan.labels.${labelKey}`)} name={name} data={data} setData={setData} type={type} required={required} />;

//     const applyAadharData = (record) => {
//         const calculateAge = (dobStr) => {
//             if (!dobStr) return '';
//             const dob = new Date(dobStr.includes('-') && dobStr.split('-')[0].length !== 4 ? dobStr.split('-').reverse().join('-') : dobStr);
//             const age = new Date().getFullYear() - dob.getFullYear();
//             return age.toString();
//         };
//         const age = calculateAge(record.dob);
//         setData(prev => ({
//             ...prev,
//             arjdarNaav: record.name, arjdarVay: age,
//             bNaav: record.name, bVay: age, bPatta: record.address, bPhoto: record.photo,
//             bMobile: record.phone !== 'Linked' ? record.phone : prev.bMobile,
//             bPinKod: record.address?.match(/\d{6}/)?.[0] || prev.bPinKod
//         }));
//         if (!aadharAppliedRef.current) {
//             showToast('Details autofilled from Aadhaar', 'success');
//             aadharAppliedRef.current = true;
//         }
//     };

//     useEffect(() => {
//         if (location.state?.aadharData) applyAadharData(location.state.aadharData);
//     }, [location.state]);

//     const handleReset = () => {
//         if (window.confirm(t('personal_loan.buttons.reset_confirm'))) {
//             localStorage.removeItem(draftKey);
//             setData(initState);
//             setStep(0);
//             showToast(t('personal_loan.buttons.reset_success'), 'success');
//             window.scrollTo(0, 0);
//         }
//     };

//     const handleSubmit = async () => {
//         try {
//             showToast('Saving application...', 'info');
//             // Clean payload: stringify arrays and nullify empty strings for backend compatibility
//             const payload = Object.fromEntries(
//                 Object.entries(data).map(([k, v]) => {
//                     if (v === '') return [k, null];
//                     if (Array.isArray(v) && k !== 'extraGuarantors') return [k, v.join(', ')];
//                     return [k, v];
//                 })
//             );

//             if (payload.extraGuarantors && Array.isArray(payload.extraGuarantors)) {
//                 payload.extraGuarantors = payload.extraGuarantors.map(g =>
//                     Object.fromEntries(
//                         Object.entries(g).map(([k, v]) => {
//                             if (v === '') return [k, null];
//                             if (Array.isArray(v)) return [k, v.join(', ')];
//                             return [k, v];
//                         })
//                     )
//                 );
//             }
//             const res = await loanService.saveLoan(payload);
//             showToast(`Personal loan application submitted successfully! App No: ${res.applicationNo}`, 'success');
//             localStorage.removeItem(draftKey);
//             setStep(0); setData(initState); navigate('/loans');
//         } catch (error) {
//             console.error('Submit error:', error);
//             showToast('Failed to submit application. Please check your connection.', 'error');
//         }
//     };

//     const stepsList = [
//         t('personal_loan.steps.step_1'),
//         t('personal_loan.steps.step_2'),
//         t('personal_loan.steps.step_3'),
//         t('personal_loan.steps.step_4'),
//         ...(data.extraGuarantors || []).map((_, idx) => `${t('personal_loan.labels.guarantor')} ${idx + 3}`),
//         t('personal_loan.steps.step_5')
//     ];

//     const next = () => { setStep(s => Math.min(s + 1, stepsList.length - 1)); window.scrollTo(0, 0); };
//     const prev = () => { setStep(s => Math.max(s - 1, 0)); window.scrollTo(0, 0); };

//     const stepContent = [
//         <div key="step1">
//             {/* SEARCH SECTION */}
//             <div className="section-card" style={{ marginBottom: 24, padding: '15px 20px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
//                     <div style={{ flex: 1 }}>
//                         <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 5 }}>
//                             Load Existing Application / आधी अर्ज असेल तर आयडी टाका
//                         </label>
//                         <input
//                             type="number"
//                             placeholder="Enter Application ID"
//                             value={searchId}
//                             onChange={e => setSearchId(e.target.value)}
//                             style={{ width: '100%', padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6 }}
//                         />
//                     </div>
//                     <button
//                         onClick={handleLoad}
//                         className="btn btn-secondary"
//                         style={{ marginTop: 22, height: 38, padding: '0 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}
//                     >
//                         Fetch Data / माहिती मिळवा
//                     </button>
//                 </div>
//             </div>

//             <div className="section-header">
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.basic_info')}</h3>
//             </div>
//             <div className="section-card">
//                 <div className="section-row" style={{ gridTemplateColumns: '1fr 1fr 2fr 1.5fr' }}>
//                     {ti('date', 'dinank', 'date')}
//                     {ti('branch', 'shakha')}
//                     {ti('member_no_technical', 'saCra')}
//                     {ti('loan_acc_no', 'karjKhate')}
//                 </div>
//             </div>

//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.loan_details')}</h3>
//             </div>
//             <div className="section-card">
//                 <div className="section-row" style={{ gridTemplateColumns: '3fr 1fr' }}>
//                     {ti('applicant_name', 'arjdarNaav', 'text', true)}
//                     {ti('age', 'arjdarVay', 'number')}
//                 </div>
//                 <div className="section-row" style={{ gridTemplateColumns: '3fr 1fr' }}>
//                     {ti('co_applicant', 'saharjdarNaav')}
//                     {ti('co_applicant_age', 'saharjdarVay', 'number', false)}
//                 </div>
//                 <div className="section-row" style={{ gridTemplateColumns: '1.2fr 3fr' }}>
//                     <div className="field">
//                         <label>{t('personal_loan.labels.loan_amount')} <span style={{ color: '#ef4444' }}>*</span></label>
//                         <input type="number" value={data.karjRakkam} onChange={handleRakkam} />
//                     </div>
//                     <div className="field">
//                         <label>{t('personal_loan.labels.in_words')}</label>
//                         <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
//                     </div>
//                 </div>
//                 <div className="section-row" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
//                     {ti('repayment_period', 'paratfedKalavadhi', 'number')}
//                     {ti('first_installment', 'pahilaHapta', 'number')}
//                     {ti('installment_date', 'tarikh', 'number')}
//                 </div>
//                 <div className="section-row" style={{ gridTemplateColumns: '1fr' }}>
//                     <TA label={t('personal_loan.labels.purpose')} name="karan" data={data} setData={setData} rows={1} />
//                 </div>
//             </div>

//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.applicant_info')}</h3>
//             </div>
//             <div className="section-card">
//                 <div className="section-row" style={{ gridTemplateColumns: '1.5fr 1fr 1.2fr' }}>
//                     <Radio label={t('personal_loan.labels.marital_status')} name="vaivahik" options={[{ val: 'विवाहित', label: t('personal_loan.options.married') }, { val: 'अविवाहित', label: t('personal_loan.options.unmarried') }]} data={data} setData={setData} />
//                     {ti('dependents', 'avalambun', 'number')}
//                 </div>
//             </div>

//             <div className="section-header" style={{ marginTop: 24 }}>
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.sections.guarantors_info')}</h3>
//             </div>
//             <div className="grid cols-1">
//                 <div className="sub-card">
//                     <div className="sub-card-title">१) {t('personal_loan.labels.guarantor')}</div>
//                     <div className="grid cols-2" style={{ border: 'none', padding: 0 }}>
//                         {ti('applicant_name', 'jameen1Naav')}
//                         {ti('age', 'jameen1Vay', 'number')}
//                     </div>
//                 </div>
//                 <div className="sub-card">
//                     <div className="sub-card-title">२) {t('personal_loan.labels.guarantor')}</div>
//                     <div className="grid cols-2" style={{ border: 'none', padding: 0 }}>
//                         {ti('applicant_name', 'jameen2Naav')}
//                         {ti('age', 'jameen2Vay', 'number')}
//                     </div>
//                 </div>
//                 {(data.extraGuarantors || []).map((g, idx) => (
//                     <div className="sub-card" key={g.id}>
//                         <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                             <span>{idx + 3}) {t('personal_loan.labels.guarantor')}</span>
//                             <button className="delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
//                                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
//                             </button>
//                         </div>
//                         <div className="grid cols-2" style={{ border: 'none', padding: 0 }}>
//                             <TI label={t('personal_loan.labels.applicant_name')} name="Naav" data={g} setData={(valFunc) => setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x) }))} />
//                             <TI label={t('personal_loan.labels.age')} name="Vay" data={g} setData={(valFunc) => setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x) }))} type="number" />
//                         </div>
//                     </div>
//                 ))}
//                 <button className="add-guarantor-link" onClick={addGuarantor}>
//                     <span className="plus-icon"></span> {t('personal_loan.buttons.add_guarantor')}
//                 </button>
//             </div>
//         </div>,

//         <PersonBlock key="borrower" prefix="b" data={data} setData={setData} title={t('personal_loan.steps.step_2')} t={t} lang={lang} />,
//         <PersonBlock key="g1" prefix="g1" data={data} setData={setData} title={t('personal_loan.steps.step_3')} t={t} lang={lang} />,
//         <PersonBlock key="g2" prefix="g2" data={data} setData={setData} title={t('personal_loan.steps.step_4')} t={t} lang={lang} />,

//         ...(data.extraGuarantors || []).map((g, idx) => (
//             <PersonBlock
//                 key={g.id}
//                 prefix=""
//                 data={g}
//                 setData={(valFunc) => setData(p => ({
//                     ...p,
//                     extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x)
//                 }))}
//                 title={`${t('personal_loan.labels.guarantor')} ${idx + 3}`}
//                 t={t}
//                 lang={lang}
//             />
//         )),

//         <div key="final">
//             <div className="section-header">
//                 <div className="section-bar" />
//                 <h3>{t('personal_loan.steps.step_5')}</h3>
//             </div>
//             <div className="grid cols-1">
//                 <p style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
//                     Review all details before printing and submitting.
//                 </p>
//                 <div style={{ display: 'flex', gap: 12, justifyContent: 'center', paddingBottom: 20 }}>
//                     <button className="btn-print" onClick={() => { setShowPreview(true); window.scrollTo(0, 0); }} style={{ background: '#0e1a40', color: 'white', border: 'none', padding: '10px 20px', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
//                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
//                         {t('personal_loan.buttons.preview_print')}
//                     </button>
//                     <button className="btn-submit" onClick={handleSubmit} style={{ background: '#22c55e', color: 'white', border: 'none', padding: '10px 20px', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
//                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
//                         {t('personal_loan.buttons.submit')}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     ];

//     return (
//         <div className="personal-loan-wrapper">
//             {showPreview ? (
//                 <div style={{ position: 'relative', minHeight: '100vh', background: '#ffffff', zIndex: 1001 }}>
//                     <div className="no-print" style={{
//                         position: 'sticky', top: 0,
//                         background: '#0e1a40', color: 'white', padding: '12px 24px',
//                         display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1002
//                     }}>
//                         <div style={{ fontWeight: 700 }}>{t('personal_loan.buttons.preview_print')}</div>
//                         <div style={{ display: 'flex', gap: 12 }}>
//                             <button onClick={() => window.print()} style={{ background: '#fdb913', color: '#000', border: 'none', padding: '6px 16px', borderRadius: 4, fontWeight: 700, cursor: 'pointer' }}>Print Now</button>
//                             <button onClick={() => setShowPreview(false)} style={{ background: 'transparent', color: 'white', border: '1px solid #fff', padding: '6px 16px', borderRadius: 4, cursor: 'pointer' }}>Close Preview</button>
//                         </div>
//                     </div>
//                     <div className="print-wrapper">
//                         <PersonalLoanPrint data={data} clientInfo={clientInfo} />
//                     </div>
//                 </div>
//             ) : (
//                 <div className="no-print">
//                     <div className="pl-progress-bar" style={{ justifyContent: 'space-between' }}>
//                         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                             <div className="pl-progress-pill">{step + 1} / {stepsList.length}</div>
//                             <div className="pl-progress-label">{stepsList[step]}</div>
//                         </div>
//                         <div className="pl-lang-switcher" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
//                             <button className="pl-reset-btn" onClick={handleReset} style={{
//                                 background: 'transparent', border: '1px solid #cbd5e1', color: '#64748b',
//                                 padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
//                                 cursor: 'pointer', marginRight: '8px'
//                             }}>
//                                 {t('personal_loan.buttons.reset_form')}
//                             </button>
//                             <button className={`pl-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('en')}>EN</button>
//                             <button className={`pl-lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('mr')}>मराठी</button>
//                         </div>
//                     </div>

//                     <div className="form-container">
//                         <div className="form-content">
//                             <div className="form-body">
//                                 {stepContent[step]}
//                             </div>

//                             <div className="nav-bar">
//                                 <button className={`btn-back ${step === 0 ? 'disabled' : ''}`} onClick={prev} disabled={step === 0}>
//                                     {t('personal_loan.buttons.back')}
//                                 </button>
//                                 <div className="nav-page-info">
//                                     {t('personal_loan.buttons.page')} {step + 1} / {stepsList.length}
//                                 </div>
//                                 {step < stepsList.length - 1 ? (
//                                     <button className="btn-next" onClick={next}>{t('personal_loan.buttons.save_next')}</button>
//                                 ) : (
//                                     <div style={{ width: 80 }}></div>
//                                 )}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useApp } from "../../context/AppContext";
import loanService from "../../services/loanService";
import './PersonalLoanForm.css';
import PersonalLoanPrint from "./PersonalLoanPrint";
import '../../i18n';

// ─── Number to Words ────────────────────────────────────────────────────────
const onesMr = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहेतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस', 'एकेचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी', 'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव'];

function numberToWordsMr(n) {
    if (!n || isNaN(n)) return '';
    n = parseInt(n);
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

function numberToWordsEn(n) {
    if (!n || isNaN(n)) return '';
    n = parseInt(n);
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

const initState = {
    dinank: '', saCra: '', karjKhate: '', shakha: '',
    saharjdarNaav: '', saharjdarVay: '',
    karjRakkam: '', akshari: '',
    paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
    karan: '',
    vaivahik: 'विवाहित', avalambun: '',
    extraGuarantors: [],
    bPhoto: null, bNaav: '', bVay: '', bSabasadNo: '', bShares: '', bSharesRakkam: '', bVadilNaav: '', bVadilVay: '', bAaiNaav: '', bAaiVay: '', bPatta: '', bPinKod: '', bDurdhvani: '', bMobile: '', bEmail: '', bJageSwaarup: [], bKalavadhi_m: '', bKalavadhi_v: '', bVaivahik: 'विवाहित', bAvalambun: '', bEmpType: 'नोकरी', bCompany: '', bCompanyPatta: '', bCompanyPin: '', bCompanyTel: '', bCompanyMobile: '', bCompanyEmail: '', bVibhag: '', bHudda: '', bEmpCode: '', bKarj_m: '', bKarj_v: '', bSeva: '', bMonthlyVetan: '', bKapat: '', bNiwal: '', bVaarshik: '', bKharcha: '', bNiwalVaarshik: '', bKutumb: '', bKutumbType: 'मासिक', bShetiNaav: '', bShetiNaate: '', bGaavMukkam: '', bGaavPost: '', bGaavTaluka: '', bGaavJilha: '', bGaavRajya: '', bGaavPin: '', bGaavDurdhvani: '', bGaavMobile: '', bPurvKarjPrakar: '', bPurvKhate: '', bPurvRakkam: '', bPurvDin1: '', bPurvDin2: '', bJam94aKarjdarNaav: '', bJam94aPrakar: '', bJam94aKhate: '', bJam94aRakkam: '', bJam94aDin1: '', bJam94aDin2: '', bJam94bKarjdarNaav: '', bJam94bPrakar: '', bJam94bKhate: '', bJam94bRakkam: '', bJam94bDin1: '', bJam94bDin2: '', bKutumb95Naav: '', bKutumb95Prakar: '', bKutumb95Khate: '', bKutumb95Rakkam: '', bKutumb95Din1: '', bKutumb95Din2: '', bBank96Naav: '', bBank96Shakha: '', bBank96Prakar: '', bBank96Khate: '', bBank96Rakkam: '', bBank96Din1: '', bBank96Din2: '',
    g1Photo: null, g1Naav: '', g1Vay: '', g1SabasadNo: '', g1Shares: '', g1SharesRakkam: '', g1VadilNaav: '', g1VadilVay: '', g1AaiNaav: '', g1AaiVay: '', g1Patta: '', g1PinKod: '', g1Durdhvani: '', g1Mobile: '', g1Email: '', g1JageSwaarup: [], g1Kalavadhi_m: '', g1Kalavadhi_v: '', g1Vaivahik: 'विवाहित', g1Avalambun: '', g1EmpType: 'नोकरी', g1Company: '', g1CompanyPatta: '', g1CompanyPin: '', g1CompanyTel: '', g1CompanyMobile: '', g1CompanyEmail: '', g1Vibhag: '', g1Hudda: '', g1EmpCode: '', g1Karj_m: '', g1Karj_v: '', g1Seva: '', g1MonthlyVetan: '', g1Kapat: '', g1Niwal: '', g1Vaarshik: '', g1Kharcha: '', g1NiwalVaarshik: '', g1Kutumb: '', g1KutumbType: 'मासिक', g1ShetiNaav: '', g1ShetiNaate: '', g1GaavMukkam: '', g1GaavPost: '', g1GaavTaluka: '', g1GaavJilha: '', g1GaavRajya: '', g1GaavPin: '', g1GaavMobile: '', g1PurvKarjPrakar: '', g1PurvKhate: '', g1PurvRakkam: '', g1PurvDin1: '', g1PurvDin2: '', g1Jam94aKarjdarNaav: '', g1Jam94aPrakar: '', g1Jam94aKhate: '', g1Jam94aRakkam: '', g1Jam94aDin1: '', g1Jam94aDin2: '', g1Jam94bKarjdarNaav: '', g1Jam94bPrakar: '', g1Jam94bKhate: '', g1Jam94bRakkam: '', g1Jam94bDin1: '', g1Jam94bDin2: '', g1Kutumb95Naav: '', g1Kutumb95Prakar: '', g1Kutumb95Khate: '', g1Kutumb95Rakkam: '', g1Kutumb95Din1: '', g1Kutumb95Din2: '', g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
    g2Photo: null, g2Naav: '', g2Vay: '', g2SabasadNo: '', g2Shares: '', g2SharesRakkam: '', g2VadilNaav: '', g2VadilVay: '', g2AaiNaav: '', g2AaiVay: '', g2Patta: '', g2PinKod: '', g2Durdhvani: '', g2Mobile: '', g2Email: '', g2JageSwaarup: [], g2Kalavadhi_m: '', g2Kalavadhi_v: '', g2Vaivahik: 'विवाहित', g2Avalambun: '', g2EmpType: 'नोकरी', g2Company: '', g2CompanyPatta: '', g2CompanyPin: '', g2CompanyTel: '', g2CompanyMobile: '', g2CompanyEmail: '', g2Vibhag: '', g2Hudda: '', g2EmpCode: '', g2Karj_m: '', g2Karj_v: '', g2Seva: '', g2MonthlyVetan: '', g2Kapat: '', g2Niwal: '', g2Vaarshik: '', g2Kharcha: '', g2NiwalVaarshik: '', g2Kutumb: '', g2KutumbType: 'मासिक', g2ShetiNaav: '', g2ShetiNaate: '', g2GaavMukkam: '', g2GaavPost: '', g2GaavTaluka: '', g2GaavJilha: '', g2GaavRajya: '', g2GaavPin: '', g2GaavMobile: '', g2PurvKarjPrakar: '', g2PurvKhate: '', g2PurvRakkam: '', g2PurvDin1: '', g2PurvDin2: '', g2Jam94aKarjdarNaav: '', g2Jam94aPrakar: '', g2Jam94aKhate: '', g2Jam94aRakkam: '', g2Jam94aDin1: '', g2Jam94aDin2: '', g2Jam94bKarjdarNaav: '', g2Jam94bPrakar: '', g2Jam94bKhate: '', g2Jam94bRakkam: '', g2Jam94bDin1: '', g2Jam94bDin2: '', g2Kutumb95Naav: '', g2Kutumb95Prakar: '', g2Kutumb95Khate: '', g2Kutumb95Rakkam: '', g2Kutumb95Din1: '', g2Kutumb95Din2: '', g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
    niyamArjdarNaav: '', niyamArjdarSahi: '', niyamJam1Naav: '', niyamJam1Sahi: '', niyamJam2Naav: '', niyamJam2Sahi: '', niyamJam3Naav: '', niyamJam3Sahi: '', niyamTikaan: '', niyamDinank: '', officeArjdarNaav: '', officeSabasadCr: '', officeArjCr: '', officeKaran: '', officeDinank: '',
};

// ─── Helper Components ──────────────────────────────────────────────────────
function TI({ label, name, data, setData, type = 'text', className = '', required = false, ...rest }) {
    return (
        <div className={`field ${className}`}>
            <label>{label} {required && <span style={{ color: '#ef4444' }}>*</span>}</label>
            <input
                type={type}
                value={data[name] ?? ''}
                onChange={e => setData(p => ({ ...p, [name]: e.target.value }))}
                {...rest}
            />
        </div>
    );
}

function TA({ label, name, data, setData, rows = 1 }) {
    return (
        <div className="field">
            <label>{label}</label>
            <textarea rows={rows} value={data[name] ?? ''} onChange={e => setData(p => ({ ...p, [name]: e.target.value }))} />
        </div>
    );
}

function Radio({ label, name, options, data, setData }) {
    return (
        <div className="field">
            <label>{label}</label>
            <div className="radio-group">
                {options.map(o => (
                    <label key={o.val} className="radio-item">
                        <input type="radio" name={name} value={o.val} checked={data[name] === o.val} onChange={() => setData(p => ({ ...p, [name]: o.val }))} />
                        {o.label}
                    </label>
                ))}
            </div>
        </div>
    );
}

function CheckGroup({ label, name, options, data, setData }) {
    const vals = data[name] || [];
    return (
        <div className="field">
            <label>{label}</label>
            <div className="checkbox-group">
                {options.map(o => (
                    <label key={o.val} className="cb-item">
                        <input type="checkbox" checked={vals.includes(o.val)}
                            onChange={() => setData(p => {
                                const cur = p[name] || [];
                                return { ...p, [name]: cur.includes(o.val) ? cur.filter(x => x !== o.val) : [...cur, o.val] };
                            })} />
                        {o.label}
                    </label>
                ))}
            </div>
        </div>
    );
}

function PhotoUpload({ label, name, data, setData, t }) {
    const ref = useRef();
    const handleFile = e => {
        const f = e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = ev => setData(p => ({ ...p, [name]: ev.target.result }));
        reader.readAsDataURL(f);
    };
    return (
        <div className="field" style={{ alignItems: 'flex-start' }}>
            <div className="photo-upload" onClick={() => ref.current.click()}>
                {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span><span>{t('personal_loan.labels.upload_photo')}</span></>}
            </div>
            <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
        </div>
    );
}

// ─── Reusable Person Block ──────────────────────────────────────────────────
function PersonBlock({ prefix, data, setData, title, t, lang = "mr" }) {
    const ti = (labelKey, name, type = 'text', extra = {}) => <TI label={t(`personal_loan.labels.${labelKey}`)} name={prefix + name} data={data} setData={setData} type={type} {...extra} />;

    const jageOpts = [
        { val: 'स्वःमालकीचे', label: t('personal_loan.options.self_owned') },
        { val: 'वडिलोपार्जित', label: t('personal_loan.options.ancestral') },
        { val: 'पागडीची', label: t('personal_loan.options.pagadi') },
        { val: 'कंपनी क्वार्टर्स', label: t('personal_loan.options.company_quarters') },
        { val: 'भाडेतत्त्वावर', label: t('personal_loan.options.rented') }
    ];

    const maritalOpts = [
        { val: 'विवाहित', label: t('personal_loan.options.married') },
        { val: 'अविवाहित', label: t('personal_loan.options.unmarried') }
    ];

    const empOpts = [
        { val: 'नोकरी', label: t('personal_loan.options.job') },
        { val: 'व्यवसाय', label: t('personal_loan.options.business') }
    ];

    return (
        <>
            <div className="section-header">
                <div className="section-bar" />
                <h3>{title}</h3>
            </div>
            <div className="grid">
                <div style={{ gridColumn: 'span 3', display: 'flex', gap: 24, padding: '0 10px' }}>
                    <PhotoUpload label={t('personal_loan.labels.photo')} name={prefix + 'Photo'} data={data} setData={setData} t={t} />
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div className="grid cols-1" style={{ border: 'none', padding: 0, gap: '12px' }}>
                            {ti('applicant_name', 'Naav', 'text', { required: true })}
                            <div className="grid cols-2" style={{ border: 'none', padding: 0, gap: '16px' }}>
                                {ti('age', 'Vay', 'number')}
                                {ti('member_no', 'SabasadNo')}
                            </div>
                        </div>
                        <div className="grid cols-2" style={{ border: 'none', padding: 0, marginTop: 12, gap: '16px' }}>
                            {ti('shares_count', 'Shares', 'number')}
                            {ti('shares_amount', 'SharesRakkam', 'number')}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid cols-3">
                {ti('father_husband_name', 'VadilNaav')}
                {ti('age', 'VadilVay', 'number')}
                <div />
                {ti('mother_name', 'AaiNaav')}
                {ti('age', 'AaiVay', 'number')}
            </div>

            <div className="grid cols-1">
                <TA label={t('personal_loan.labels.residential_address')} name={prefix + 'Patta'} data={data} setData={setData} rows={1} />
            </div>

            <div className="grid cols-3">
                {ti('pin_code', 'PinKod')}
                {ti('telephone', 'Durdhvani')}
                {ti('mobile', 'Mobile', 'text', { required: prefix === 'b' })}
                {ti('email', 'Email')}
                {ti('dependents', 'Avalambun', 'number')}
                <Radio label={t('personal_loan.labels.marital_status')} name={prefix + 'Vaivahik'} options={maritalOpts} data={data} setData={setData} />
            </div>

            <div className="grid cols-1">
                <CheckGroup label={t('personal_loan.labels.property_type')} name={prefix + 'JageSwaarup'} options={jageOpts} data={data} setData={setData} />
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'max-content 1fr 1fr', alignItems: 'center', marginTop: -5, gap: '20px' }}>
                <div className="field">
                    <label>{t('personal_loan.labels.residence_duration_label')}</label>
                </div>
                {ti('duration_months', 'Kalavadhi_m', 'number')}
                {ti('duration_years', 'Kalavadhi_v', 'number')}
            </div>

            <div className="section-header">
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.job_details_title')}</h3>
            </div>
            <div className="grid cols-3">
                <Radio label={t('personal_loan.labels.job_type')} name={prefix + 'EmpType'} options={empOpts} data={data} setData={setData} />
                {ti('company_name', 'Company')}
                {ti('department', 'Vibhag')}
                {ti('designation', 'Hudda')}
                {ti('employee_code', 'EmpCode')}
                <div />
            </div>
            <div className="grid cols-1">
                <TA label={t('personal_loan.labels.company_address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} rows={1} />
            </div>
            <div className="grid cols-3">
                {ti('pin_code', 'CompanyPin')}
                {ti('telephone', 'CompanyTel')}
                {ti('mobile', 'CompanyMobile')}
                {ti('email', 'CompanyEmail')}
                {ti('retirement_date', 'Seva', 'date')}
                <div />
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'max-content 1fr 1fr', alignItems: 'center', marginTop: -5, gap: '20px' }}>
                <div className="field">
                    <label>{t('personal_loan.labels.employment_duration_label')}</label>
                </div>
                {ti('duration_months', 'Karj_m', 'number')}
                {ti('duration_years', 'Karj_v', 'number')}
            </div>

            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.income_details_title')}</h3>
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'max-content 1fr 1fr 1fr', alignItems: 'center', gap: '20px' }}>
                <div className="field">
                    <label>{t('personal_loan.labels.if_salaried')}</label>
                </div>
                {ti('monthly_salary', 'MonthlyVetan', 'number')}
                {ti('deductions', 'Kapat', 'number')}
                {ti('net_salary', 'Niwal', 'number')}
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'max-content 1fr 1fr 1fr', alignItems: 'center', gap: '20px', borderTop: 'none' }}>
                <div className="field">
                    <label>{t('personal_loan.labels.if_business')}</label>
                </div>
                {ti('annual_income', 'Vaarshik', 'number')}
                {ti('total_expenses', 'Kharcha', 'number')}
                {ti('net_annual_income', 'NiwalVaarshik', 'number')}
            </div>
            <div className="grid cols-3" style={{ borderTop: 'none' }}>
                {ti('family_net_income', 'Kutumb', 'number')}
                <Radio label={t('personal_loan.labels.income_period')} name={prefix + 'KutumbType'} options={[{ val: 'मासिक', label: t('personal_loan.options.monthly') }, { val: 'वार्षिक', label: t('personal_loan.options.yearly') }]} data={data} setData={setData} />
                <div />
            </div>

            {/* Property / Village Address */}
            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.house_farm_address')}</h3>
            </div>
            <div className="grid cols-1">
                {ti('property_owner', 'ShetiNaav')}
            </div>
            <div className="grid cols-3" style={{ borderTop: 'none' }}>
                {ti('relation', 'ShetiNaate')}
                {ti('village_address', 'GaavMukkam')}
                {ti('post', 'GaavPost')}
                {ti('taluka', 'GaavTaluka')}
                {ti('district', 'GaavJilha')}
                {ti('state', 'GaavRajya')}
                {ti('pin_code', 'GaavPin')}
                {ti('mobile', 'GaavMobile')}
            </div>

            {/* Previous Loan */}
            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.prev_loan')}</h3>
            </div>
            <div className="grid cols-3">
                {ti('loan_type', 'PurvKarjPrakar')}
                {ti('loan_acc_no', 'PurvKhate')}
                {ti('loan_amount', 'PurvRakkam', 'number')}
                {ti('loan_taken_date', 'PurvDin1', 'date')}
                {ti('loan_repayment_date', 'PurvDin2', 'date')}
            </div>

            {/* As Guarantor */}
            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.as_guarantor')}</h3>
            </div>
            <div className="grid cols-1">
                <div className="sub-card">
                    <div className="sub-card-title">अ) {t('personal_loan.labels.borrower_name')}</div>
                    <div className="grid cols-1" style={{ border: 'none', padding: 0 }}>
                        {ti('applicant_name', 'Jam94aKarjdarNaav')}
                    </div>
                    <div className="grid cols-3" style={{ border: 'none', padding: 0, marginTop: 12 }}>
                        {ti('loan_type', 'Jam94aPrakar')}
                        {ti('loan_acc_no', 'Jam94aKhate')}
                        {ti('loan_amount', 'Jam94aRakkam', 'number')}
                        {ti('loan_taken_date', 'Jam94aDin1', 'date')}
                        {ti('loan_repayment_date', 'Jam94aDin2', 'date')}
                    </div>
                </div>
                <div className="sub-card">
                    <div className="sub-card-title">ब) {t('personal_loan.labels.borrower_name')}</div>
                    <div className="grid cols-1" style={{ border: 'none', padding: 0 }}>
                        {ti('applicant_name', 'Jam94bKarjdarNaav')}
                    </div>
                    <div className="grid cols-3" style={{ border: 'none', padding: 0, marginTop: 12 }}>
                        {ti('loan_type', 'Jam94bPrakar')}
                        {ti('loan_acc_no', 'Jam94bKhate')}
                        {ti('loan_amount', 'Jam94bRakkam', 'number')}
                        {ti('loan_taken_date', 'Jam94bDin1', 'date')}
                        {ti('loan_repayment_date', 'Jam94bDin2', 'date')}
                    </div>
                </div>
            </div>

            {/* Family Member Loan */}
            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.family_loan')}</h3>
            </div>
            <div className="grid cols-3">
                {ti('applicant_name', 'Kutumb95Naav')}
                {ti('loan_type', 'Kutumb95Prakar')}
                {ti('loan_acc_no', 'Kutumb95Khate')}
                {ti('loan_amount', 'Kutumb95Rakkam', 'number')}
                {ti('loan_taken_date', 'Kutumb95Din1', 'date')}
                {ti('loan_repayment_date', 'Kutumb95Din2', 'date')}
            </div>

            {/* Other Bank Loan */}
            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.other_bank_loan')}</h3>
            </div>
            <div className="grid cols-3">
                {ti('bank_name', 'Bank96Naav')}
                {ti('branch', 'Bank96Shakha')}
                {ti('loan_type', 'Bank96Prakar')}
                {ti('loan_acc_no', 'Bank96Khate')}
                {ti('loan_amount', 'Bank96Rakkam', 'number')}
                {ti('loan_taken_date', 'Bank96Din1', 'date')}
                {ti('loan_repayment_date', 'Bank96Din2', 'date')}
            </div>
        </>
    );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function PersonalLoanForm() {
    const { clientInfo, showToast } = useApp();
    const location = useLocation();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const [step, setStep] = useState(0);
    const [data, setData] = useState(initState);
    const [searchId, setSearchId] = useState('');
    const [showPreview, setShowPreview] = useState(false);

    const lang = i18n.language;
    const aadharAppliedRef = useRef(false);
    const draftLoadedRef = useRef(false);

    const draftKey = location.state?.aadharData?.id
        ? `pl_form_draft_${location.state.aadharData.id}`
        : 'pl_form_draft_general';

    const handleLoad = async () => {
        if (!searchId) {
            showToast('Please enter an Application ID', 'warning');
            return;
        }
        try {
            showToast('Fetching data...', 'info');
            const fetched = await loanService.getLoan(searchId);
            if (!fetched) {
                showToast('Application not found', 'error');
                return;
            }
            // Map comma-separated strings back to arrays for checkboxes
            const mapped = Object.fromEntries(
                Object.entries(fetched).map(([k, v]) => {
                    if (['bJageSwaarup', 'g1JageSwaarup', 'g2JageSwaarup'].includes(k) && typeof v === 'string') {
                        return [k, v.split(', ').filter(x => x)];
                    }
                    if (k === 'extraGuarantors') {
                        if (typeof v === 'string') {
                            try { return [k, JSON.parse(v)]; } catch { return [k, []]; }
                        }
                        return [k, Array.isArray(v) ? v : []];
                    }
                    return [k, v];
                })
            );
            setData(mapped);
            showToast('Data loaded successfully!', 'success');
        } catch (err) {
            console.error('Load error:', err);
            showToast('Failed to load data. Please check the ID.', 'error');
        }
    };

    useEffect(() => {
        try {
            const saved = localStorage.getItem(draftKey);
            if (saved) {
                setData(p => ({ ...p, ...JSON.parse(saved) }));
                if (!draftLoadedRef.current) {
                    showToast(t('personal_loan.buttons.draft_loaded'), 'success');
                    draftLoadedRef.current = true;
                }
            }
        } catch (e) { console.error("Error loading draft", e); }
    }, [draftKey, t, showToast]);

    useEffect(() => {
        const timer = setTimeout(() => {
            localStorage.setItem(draftKey, JSON.stringify(data));
        }, 1000);
        return () => clearTimeout(timer);
    }, [data, draftKey]);

    const handleRakkam = e => {
        const v = e.target.value;
        const func = lang === 'mr' ? numberToWordsMr : numberToWordsEn;
        setData(p => ({ ...p, karjRakkam: v, akshari: func(v) }));
    };

    const addGuarantor = () => {
        setData(p => ({
            ...p,
            extraGuarantors: [...(p.extraGuarantors || []), { id: Date.now(), Naav: '', Vay: '' }]
        }));
    };
    const removeGuarantor = (id) => {
        setData(p => ({
            ...p,
            extraGuarantors: p.extraGuarantors.filter(g => g.id !== id)
        }));
    };

    const ti = (labelKey, name, type = 'text', required = false) => <TI label={t(`personal_loan.labels.${labelKey}`)} name={name} data={data} setData={setData} type={type} required={required} />;

    const applyAadharData = (record) => {
        const calculateAge = (dobStr) => {
            if (!dobStr) return '';
            const dob = new Date(dobStr.includes('-') && dobStr.split('-')[0].length !== 4 ? dobStr.split('-').reverse().join('-') : dobStr);
            const age = new Date().getFullYear() - dob.getFullYear();
            return age.toString();
        };
        const age = calculateAge(record.dob);
        setData(prev => ({
            ...prev,
            arjdarNaav: record.name, arjdarVay: age,
            bNaav: record.name, bVay: age, bPatta: record.address, bPhoto: record.photo,
            bMobile: record.phone !== 'Linked' ? record.phone : prev.bMobile,
            bPinKod: record.address?.match(/\d{6}/)?.[0] || prev.bPinKod
        }));
        if (!aadharAppliedRef.current) {
            showToast('Details autofilled from Aadhaar', 'success');
            aadharAppliedRef.current = true;
        }
    };

    useEffect(() => {
        if (location.state?.aadharData) applyAadharData(location.state.aadharData);
    }, [location.state]);

    const handleReset = () => {
        if (window.confirm(t('personal_loan.buttons.reset_confirm'))) {
            localStorage.removeItem(draftKey);
            setData(initState);
            setStep(0);
            showToast(t('personal_loan.buttons.reset_success'), 'success');
            window.scrollTo(0, 0);
        }
    };

    const handleSubmit = async () => {
        try {
            showToast('Saving application...', 'info');
            // Clean payload: stringify arrays and nullify empty strings for backend compatibility
            const payload = Object.fromEntries(
                Object.entries(data).map(([k, v]) => {
                    if (v === '') return [k, null];
                    if (Array.isArray(v) && k !== 'extraGuarantors') return [k, v.join(', ')];
                    return [k, v];
                })
            );

            if (payload.extraGuarantors && Array.isArray(payload.extraGuarantors)) {
                payload.extraGuarantors = payload.extraGuarantors.map(g =>
                    Object.fromEntries(
                        Object.entries(g).map(([k, v]) => {
                            if (v === '') return [k, null];
                            if (Array.isArray(v)) return [k, v.join(', ')];
                            return [k, v];
                        })
                    )
                );
            }
            await loanService.saveLoan(payload);
            showToast('Personal loan application submitted successfully!', 'success');
            localStorage.removeItem(draftKey);
            setStep(0); setData(initState); navigate('/loans');
        } catch (error) {
            console.error('Submit error:', error);
            showToast('Failed to submit application. Please check your connection.', 'error');
        }
    };

    const stepsList = [
        t('personal_loan.steps.step_1'),
        t('personal_loan.steps.step_2'),
        t('personal_loan.steps.step_3'),
        t('personal_loan.steps.step_4'),
        ...(data.extraGuarantors || []).map((_, idx) => `${t('personal_loan.labels.guarantor')} ${idx + 3}`),
        t('personal_loan.steps.step_5')
    ];

    const next = () => { setStep(s => Math.min(s + 1, stepsList.length - 1)); window.scrollTo(0, 0); };
    const prev = () => { setStep(s => Math.max(s - 1, 0)); window.scrollTo(0, 0); };

    const stepContent = [
        <div key="step1">
            {/* SEARCH SECTION */}
            <div className="section-card" style={{ marginBottom: 24, padding: '15px 20px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 5 }}>
                            Load Existing Application / आधी अर्ज असेल तर आयडी टाका
                        </label>
                        <input
                            type="number"
                            placeholder="Enter Application ID"
                            value={searchId}
                            onChange={e => setSearchId(e.target.value)}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6 }}
                        />
                    </div>
                    <button
                        onClick={handleLoad}
                        className="btn btn-secondary"
                        style={{ marginTop: 22, height: 38, padding: '0 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}
                    >
                        Fetch Data / माहिती मिळवा
                    </button>
                </div>
            </div>

            <div className="section-header">
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.basic_info')}</h3>
            </div>
            <div className="section-card">
                <div className="section-row" style={{ gridTemplateColumns: '1fr 1fr 2fr 1.5fr' }}>
                    {ti('date', 'dinank', 'date')}
                    {ti('branch', 'shakha')}
                    {ti('member_no_technical', 'saCra')}
                    {ti('loan_acc_no', 'karjKhate')}
                </div>
            </div>

            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.loan_details')}</h3>
            </div>
            <div className="section-card">
                <div className="section-row" style={{ gridTemplateColumns: '3fr 1fr' }}>
                    {ti('applicant_name', 'bNaav', 'text', true)}
                    {ti('age', 'bVay', 'number')}
                </div>
                <div className="section-row" style={{ gridTemplateColumns: '3fr 1fr' }}>
                    {ti('co_applicant', 'saharjdarNaav')}
                    {ti('co_applicant_age', 'saharjdarVay', 'number', false)}
                </div>
                <div className="section-row" style={{ gridTemplateColumns: '1.2fr 3fr' }}>
                    <div className="field">
                        <label>{t('personal_loan.labels.loan_amount')} <span style={{ color: '#ef4444' }}>*</span></label>
                        <input type="number" value={data.karjRakkam} onChange={handleRakkam} />
                    </div>
                    <div className="field">
                        <label>{t('personal_loan.labels.in_words')}</label>
                        <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
                    </div>
                </div>
                <div className="section-row" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                    {ti('repayment_period', 'paratfedKalavadhi', 'number')}
                    {ti('first_installment', 'pahilaHapta', 'number')}
                    {ti('installment_date', 'tarikh', 'number')}
                </div>
                <div className="section-row" style={{ gridTemplateColumns: '1fr' }}>
                    <TA label={t('personal_loan.labels.purpose')} name="karan" data={data} setData={setData} rows={1} />
                </div>
            </div>

            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.applicant_info')}</h3>
            </div>
            <div className="section-card">
                <div className="section-row" style={{ gridTemplateColumns: '1.5fr 1fr 1.2fr' }}>
                    <Radio label={t('personal_loan.labels.marital_status')} name="vaivahik" options={[{ val: 'विवाहित', label: t('personal_loan.options.married') }, { val: 'अविवाहित', label: t('personal_loan.options.unmarried') }]} data={data} setData={setData} />
                    {ti('dependents', 'avalambun', 'number')}
                </div>
            </div>

            <div className="section-header" style={{ marginTop: 24 }}>
                <div className="section-bar" />
                <h3>{t('personal_loan.sections.guarantors_info')}</h3>
            </div>
            <div className="grid cols-1">
                <div className="sub-card">
                    <div className="sub-card-title">१) {t('personal_loan.labels.guarantor')}</div>
                    <div className="grid cols-2" style={{ border: 'none', padding: 0 }}>
                        {ti('applicant_name', 'g1Naav')}
                        {ti('age', 'g1Vay', 'number')}
                    </div>
                </div>
                <div className="sub-card">
                    <div className="sub-card-title">२) {t('personal_loan.labels.guarantor')}</div>
                    <div className="grid cols-2" style={{ border: 'none', padding: 0 }}>
                        {ti('applicant_name', 'g2Naav')}
                        {ti('age', 'g2Vay', 'number')}
                    </div>
                </div>
                {(data.extraGuarantors || []).map((g, idx) => (
                    <div className="sub-card" key={g.id}>
                        <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>{idx + 3}) {t('personal_loan.labels.guarantor')}</span>
                            <button className="delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            </button>
                        </div>
                        <div className="grid cols-2" style={{ border: 'none', padding: 0 }}>
                            <TI label={t('personal_loan.labels.applicant_name')} name="Naav" data={g} setData={(valFunc) => setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x) }))} />
                            <TI label={t('personal_loan.labels.age')} name="Vay" data={g} setData={(valFunc) => setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x) }))} type="number" />
                        </div>
                    </div>
                ))}
                <button className="add-guarantor-link" onClick={addGuarantor}>
                    <span className="plus-icon"></span> {t('personal_loan.buttons.add_guarantor')}
                </button>
            </div>
        </div>,

        <PersonBlock key="borrower" prefix="b" data={data} setData={setData} title={t('personal_loan.steps.step_2')} t={t} lang={lang} />,
        <PersonBlock key="g1" prefix="g1" data={data} setData={setData} title={t('personal_loan.steps.step_3')} t={t} lang={lang} />,
        <PersonBlock key="g2" prefix="g2" data={data} setData={setData} title={t('personal_loan.steps.step_4')} t={t} lang={lang} />,

        ...(data.extraGuarantors || []).map((g, idx) => (
            <PersonBlock
                key={g.id}
                prefix=""
                data={g}
                setData={(valFunc) => setData(p => ({
                    ...p,
                    extraGuarantors: p.extraGuarantors.map(x => x.id === g.id ? valFunc(x) : x)
                }))}
                title={`${t('personal_loan.labels.guarantor')} ${idx + 3}`}
                t={t}
                lang={lang}
            />
        )),

        <div key="final">
            <div className="section-header">
                <div className="section-bar" />
                <h3>{t('personal_loan.steps.step_5')}</h3>
            </div>
            <div className="grid cols-1">
                <p style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                    Review all details before printing and submitting.
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', paddingBottom: 20 }}>
                    <button className="btn-print" onClick={() => { setShowPreview(true); window.scrollTo(0, 0); }} style={{ background: '#0e1a40', color: 'white', border: 'none', padding: '10px 20px', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                        {t('personal_loan.buttons.preview_print')}
                    </button>
                    <button className="btn-submit" onClick={handleSubmit} style={{ background: '#22c55e', color: 'white', border: 'none', padding: '10px 20px', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {t('personal_loan.buttons.submit')}
                    </button>
                </div>
            </div>
        </div>
    ];

    return (
        <div className="personal-loan-wrapper">
            {showPreview ? (
                <div style={{ position: 'relative', minHeight: '100vh', background: '#ffffff', zIndex: 1001 }}>
                    <div className="no-print" style={{
                        position: 'sticky', top: 0,
                        background: '#0e1a40', color: 'white', padding: '12px 24px',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1002
                    }}>
                        <div style={{ fontWeight: 700 }}>{t('personal_loan.buttons.preview_print')}</div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button onClick={() => window.print()} style={{ background: '#fdb913', color: '#000', border: 'none', padding: '6px 16px', borderRadius: 4, fontWeight: 700, cursor: 'pointer' }}>Print Now</button>
                            <button onClick={() => setShowPreview(false)} style={{ background: 'transparent', color: 'white', border: '1px solid #fff', padding: '6px 16px', borderRadius: 4, cursor: 'pointer' }}>Close Preview</button>
                        </div>
                    </div>
                    <div className="print-wrapper">
                        <PersonalLoanPrint data={data} clientInfo={clientInfo} />
                    </div>
                </div>
            ) : (
                <div className="no-print">
                    <div className="pl-progress-bar" style={{ justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div className="pl-progress-pill">{step + 1} / {stepsList.length}</div>
                            <div className="pl-progress-label">{stepsList[step]}</div>
                        </div>
                        <div className="pl-lang-switcher" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <button className="pl-reset-btn" onClick={handleReset} style={{
                                background: 'transparent', border: '1px solid #cbd5e1', color: '#64748b',
                                padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                                cursor: 'pointer', marginRight: '8px'
                            }}>
                                {t('personal_loan.buttons.reset_form')}
                            </button>
                            <button className={`pl-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('en')}>EN</button>
                            <button className={`pl-lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('mr')}>मराठी</button>
                        </div>
                    </div>

                    <div className="form-container">
                        <div className="form-content">
                            <div className="form-body">
                                {stepContent[step]}
                            </div>

                            <div className="nav-bar">
                                <button className={`btn-back ${step === 0 ? 'disabled' : ''}`} onClick={prev} disabled={step === 0}>
                                    {t('personal_loan.buttons.back')}
                                </button>
                                <div className="nav-page-info">
                                    {t('personal_loan.buttons.page')} {step + 1} / {stepsList.length}
                                </div>
                                {step < stepsList.length - 1 ? (
                                    <button className="btn-next" onClick={next}>{t('personal_loan.buttons.save_next')}</button>
                                ) : (
                                    <div style={{ width: 80 }}></div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}