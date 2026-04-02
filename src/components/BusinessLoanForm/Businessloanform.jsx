// // // import React, { useState, useRef, useEffect } from "react";
// // // import { useTranslation } from "react-i18next";
// // // import './Businessloanform.css';
// // // import BusinessLoanPrint from "./Businessloanprint";

// // // // ─── Number to Words ───────────────────────────────────────────────────────
// // // const onesMr = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहेतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस', 'एकेचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी', 'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव'];

// // // function numberToWordsMr(n) {
// // //   if (!n || isNaN(n)) return '';
// // //   n = parseInt(n);
// // //   if (n === 0) return 'शून्य';
// // //   let result = '';
// // //   if (n >= 10000000) { result += numberToWordsMr(Math.floor(n / 10000000)) + ' कोटी '; n %= 10000000; }
// // //   if (n >= 100000) { result += numberToWordsMr(Math.floor(n / 100000)) + ' लाख '; n %= 100000; }
// // //   if (n >= 1000) { result += numberToWordsMr(Math.floor(n / 1000)) + ' हजार '; n %= 1000; }
// // //   if (n >= 100) { result += onesMr[Math.floor(n / 100)] + ' शे '; n %= 100; }
// // //   if (n > 0) result += onesMr[n] + ' ';
// // //   return result.trim() + ' रुपये फक्त';
// // // }

// // // const onesEn = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
// // // const tensEn = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

// // // function numberToWordsEn(n) {
// // //   if (!n || isNaN(n)) return '';
// // //   n = parseInt(n);
// // //   if (n === 0) return 'Zero';
// // //   const convert = (num) => {
// // //     let res = '';
// // //     if (num >= 10000000) { res += convert(Math.floor(num / 10000000)) + ' Crore '; num %= 10000000; }
// // //     if (num >= 100000) { res += convert(Math.floor(num / 100000)) + ' Lakh '; num %= 100000; }
// // //     if (num >= 1000) { res += convert(Math.floor(num / 1000)) + ' Thousand '; num %= 1000; }
// // //     if (num >= 100) { res += onesEn[Math.floor(num / 100)] + ' Hundred '; num %= 100; }
// // //     if (num > 0) {
// // //       if (num < 20) res += onesEn[num];
// // //       else { res += tensEn[Math.floor(num / 10)]; if (num % 10 > 0) res += ' ' + onesEn[num % 10]; }
// // //     }
// // //     return res.trim();
// // //   };
// // //   return convert(n) + ' Rupees Only';
// // // }

// // // // ─── Initial State ─────────────────────────────────────────────────────────
// // // const initState = {
// // //   // Basic loan info
// // //   dinank: '', saCra: '', karjKhate: '', shakha: '',
// // //   arjdarNaav: '', arjdarVay: '',
// // //   karjRakkam: '', akshari: '',
// // //   paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
// // //   karan: '',
// // //   vaivahik: 'विवाहित', avalambun: '',
// // //   jameen1Naav: '', jameen1Vay: '',
// // //   jameen2Naav: '', jameen2Vay: '',
// // //   jameen3Naav: '', jameen3Vay: '',
// // //   extraGuarantors: [],
// // //   thikan: '',

// // //   // Borrower (b prefix) - personal info
// // //   bPhoto: null, bNaav: '', bVay: '', bSabasadNo: '', bShares: '', bSharesRakkam: '',
// // //   bVadilNaav: '', bVadilVay: '', bAaiNaav: '', bAaiVay: '',
// // //   bPatta: '', bPinKod: '', bDurdhvani: '', bMobile: '', bEmail: '',
// // //   bJageSwaarup: [], bKalavadhi_m: '', bKalavadhi_v: '', bVaivahik: 'विवाहित', bAvalambun: '',
// // //   bCompany: '', bCompanyPatta: '', bCompanyPin: '', bCompanyTel: '', bCompanyMobile: '', bCompanyEmail: '',
// // //   bVibhag: '', bHudda: '', bEmpCode: '', bKarj_m: '', bKarj_v: '', bSeva: '',
// // //   bMonthlyVetan: '', bKapat: '', bNiwal: '',
// // //   bVaarshik: '', bKharcha: '', bNiwalVaarshik: '',
// // //   bKutumb: '', bKutumbType: 'मासिक',
// // //   bShetiNaav: '', bShetiNaate: '',
// // //   bGaavMukkam: '', bGaavPost: '', bGaavTaluka: '', bGaavJilha: '', bGaavRajya: '', bGaavPin: '', bGaavDurdhvani: '', bGaavMobile: '',
// // //   bPurvKarjPrakar: '', bPurvKhate: '', bPurvRakkam: '', bPurvDin1: '', bPurvDin2: '',
// // //   bJam94aKarjdarNaav: '', bJam94aPrakar: '', bJam94aKhate: '', bJam94aRakkam: '', bJam94aDin1: '', bJam94aDin2: '',
// // //   bJam94bKarjdarNaav: '', bJam94bPrakar: '', bJam94bKhate: '', bJam94bRakkam: '', bJam94bDin1: '', bJam94bDin2: '',
// // //   bKutumb95Naav: '', bKutumb95Prakar: '', bKutumb95Khate: '', bKutumb95Rakkam: '', bKutumb95Din1: '', bKutumb95Din2: '',
// // //   bBank96Naav: '', bBank96Shakha: '', bBank96Prakar: '', bBank96Khate: '', bBank96Rakkam: '', bBank96Din1: '', bBank96Din2: '',
// // //   bDinank: '', bThikan: '',

// // //   // Guarantor 1 (g1 prefix)
// // //   g1Photo: null, g1Naav: '', g1Vay: '', g1SabasadNo: '', g1Shares: '', g1SharesRakkam: '',
// // //   g1VadilNaav: '', g1VadilVay: '', g1AaiNaav: '', g1AaiVay: '',
// // //   g1Patta: '', g1PinKod: '', g1Durdhvani: '', g1Mobile: '', g1Email: '',
// // //   g1JageSwaarup: [], g1Kalavadhi_m: '', g1Kalavadhi_v: '', g1Vaivahik: 'विवाहित', g1Avalambun: '',
// // //   g1Company: '', g1CompanyPatta: '', g1CompanyPin: '', g1CompanyTel: '', g1CompanyMobile: '', g1CompanyEmail: '',
// // //   g1Vibhag: '', g1Hudda: '', g1EmpCode: '', g1Karj_m: '', g1Karj_v: '', g1Seva: '',
// // //   g1MonthlyVetan: '', g1Kapat: '', g1Niwal: '',
// // //   g1Vaarshik: '', g1Kharcha: '', g1NiwalVaarshik: '',
// // //   g1Kutumb: '', g1KutumbType: 'मासिक',
// // //   g1ShetiNaav: '', g1ShetiNaate: '',
// // //   g1GaavMukkam: '', g1GaavPost: '', g1GaavTaluka: '', g1GaavJilha: '', g1GaavRajya: '', g1GaavPin: '', g1GaavDurdhvani: '', g1GaavMobile: '',
// // //   g1PurvKarjPrakar: '', g1PurvKhate: '', g1PurvRakkam: '', g1PurvDin1: '', g1PurvDin2: '',
// // //   g1Jam94aKarjdarNaav: '', g1Jam94aPrakar: '', g1Jam94aKhate: '', g1Jam94aRakkam: '', g1Jam94aDin1: '', g1Jam94aDin2: '',
// // //   g1Jam94bKarjdarNaav: '', g1Jam94bPrakar: '', g1Jam94bKhate: '', g1Jam94bRakkam: '', g1Jam94bDin1: '', g1Jam94bDin2: '',
// // //   g1Kutumb95Naav: '', g1Kutumb95Prakar: '', g1Kutumb95Khate: '', g1Kutumb95Rakkam: '', g1Kutumb95Din1: '', g1Kutumb95Din2: '',
// // //   g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
// // //   g1Dinank: '', g1Thikan: '',

// // //   // Guarantor 2 (g2 prefix)
// // //   g2Photo: null, g2Naav: '', g2Vay: '', g2SabasadNo: '', g2Shares: '', g2SharesRakkam: '',
// // //   g2VadilNaav: '', g2VadilVay: '', g2AaiNaav: '', g2AaiVay: '',
// // //   g2Patta: '', g2PinKod: '', g2Durdhvani: '', g2Mobile: '', g2Email: '',
// // //   g2JageSwaarup: [], g2Kalavadhi_m: '', g2Kalavadhi_v: '', g2Vaivahik: 'विवाहित', g2Avalambun: '',
// // //   g2Company: '', g2CompanyPatta: '', g2CompanyPin: '', g2CompanyTel: '', g2CompanyMobile: '', g2CompanyEmail: '',
// // //   g2Vibhag: '', g2Hudda: '', g2EmpCode: '', g2Karj_m: '', g2Karj_v: '', g2Seva: '',
// // //   g2MonthlyVetan: '', g2Kapat: '', g2Niwal: '',
// // //   g2Vaarshik: '', g2Kharcha: '', g2NiwalVaarshik: '',
// // //   g2Kutumb: '', g2KutumbType: 'मासिक',
// // //   g2ShetiNaav: '', g2ShetiNaate: '',
// // //   g2GaavMukkam: '', g2GaavPost: '', g2GaavTaluka: '', g2GaavJilha: '', g2GaavRajya: '', g2GaavPin: '', g2GaavDurdhvani: '', g2GaavMobile: '',
// // //   g2PurvKarjPrakar: '', g2PurvKhate: '', g2PurvRakkam: '', g2PurvDin1: '', g2PurvDin2: '',
// // //   g2Jam94aKarjdarNaav: '', g2Jam94aPrakar: '', g2Jam94aKhate: '', g2Jam94aRakkam: '', g2Jam94aDin1: '', g2Jam94aDin2: '',
// // //   g2Jam94bKarjdarNaav: '', g2Jam94bPrakar: '', g2Jam94bKhate: '', g2Jam94bRakkam: '', g2Jam94bDin1: '', g2Jam94bDin2: '',
// // //   g2Kutumb95Naav: '', g2Kutumb95Prakar: '', g2Kutumb95Khate: '', g2Kutumb95Rakkam: '', g2Kutumb95Din1: '', g2Kutumb95Din2: '',
// // //   g2Bank96Naav: '', g2Bank96Shakha: '', g2Bank96Prakar: '', g2Bank96Khate: '', g2Bank96Rakkam: '', g2Bank96Din1: '', g2Bank96Din2: '',
// // //   g2Dinank: '', g2Thikan: '',

// // //   // Business Details (Page 5)
// // //   bizNature: '', bizType: '', bizJagaType: '', bizArea: '',
// // //   bizFirmName: '', bizAddress: '', bizAddress2: '', bizPin: '', bizTel: '', bizEmail: '',
// // //   bizPan: '', bizGumasta: '', bizSalesTax: '', bizVat: '', bizServiceTax: '', bizOtherLicense: '',
// // //   bizLicenseYes: null, bizResidentYes: null,
// // //   bizSince: '', bizExperience: '',
// // //   bizAnnualIncome: '', bizAnnualExpense: '', bizNetIncome: '',
// // //   bizCust1Naav: '', bizCust1Patta: '', bizCust1Patta2: '',
// // //   bizCust2Naav: '', bizCust2Patta: '', bizCust2Patta2: '',
// // //   bizSupp1Naav: '', bizSupp1Patta: '',
// // //   bizSupp2Naav: '', bizSupp2Patta: '',
// // //   bizExtra1: '', bizExtra2: '', bizExtra3: '', bizExtra4: '',

// // //   // Insurance & Tax (Page 6)
// // //   insCompany: '', insAddress: '', insPolicy: '',
// // //   insDurFrom_d: '', insDurFrom_m: '', insDurFrom_y: '',
// // //   insDurTo_d: '', insDurTo_m: '', insDurTo_y: '',
// // //   insAmount: '', insPremium: '', insPremiumType: '',
// // //   insLoanYes: null, insLoanBank: '', insLoanAddress: '', insLoanAmount: '',
// // //   insLoanDate_d: '', insLoanDate_m: '', insLoanDate_y: '', insLoanBalance: '',
// // //   itPan: '', itSince: '',
// // //   itYear1From: '', itYear1To: '', itAmount1: '', itDate1: '',
// // //   itYear2From: '', itYear2To: '', itAmount2: '', itDate2: '',
// // //   itYear3From: '', itYear3To: '', itAmount3: '', itDate3: '',
// // //   ptNo: '', ptSince: '',
// // //   ptYear1From: '', ptYear1To: '', ptAmount1: '', ptDate1: '',
// // //   ptYear2From: '', ptYear2To: '', ptAmount2: '', ptDate2: '',
// // //   ptYear3From: '', ptYear3To: '', ptAmount3: '', ptDate3: '',

// // //   // Collateral (Page 7)
// // //   colPropType: '', colPropTypeOther: '',
// // //   colAddress: '', colAddress2: '', colPin: '', colTel: '', colMobile: '',
// // //   colGalaArea: '', colBuildYear: '', colCitySurvey: '', colPlot: '', colWard: '',
// // //   colCompletionCert: '', colOCDate: '', colConveyanceDate: '', colHousingReg: '', colMemberNo: '',
// // //   colLandArea: '', colNADate: '', colLandCitySurvey: '', colLandPlot: '', colLandWard: '',
// // //   colGutNo: '', colHissaNo: '', colEast: '', colWest: '', colSouth: '', colNorth: '',
// // //   colGovtVal: '', colMarketVal: '',
// // //   colInsCompany: '', colInsAddress: '', colInsAddress2: '', colInsPolicy: '',
// // //   colInsDurFrom_d: '', colInsDurFrom_m: '', colInsDurFrom_y: '',
// // //   colInsDurTo_d: '', colInsDurTo_m: '', colInsDurTo_y: '',
// // //   colInsAmount: '', colInsPremium: '',
// // // };

// // // // ─── Helper Components ─────────────────────────────────────────────────────
// // // function TI({ label, name, data, setData, type = 'text', className = '', required = false, ...rest }) {
// // //   return (
// // //     <div className={`field ${className}`}>
// // //       <label>{label} {required && <span style={{ color: '#ef4444' }}>*</span>}</label>
// // //       <input
// // //         type={type}
// // //         value={data[name] || ''}
// // //         onChange={e => setData(p => ({ ...p, [name]: e.target.value }))}
// // //         {...rest}
// // //       />
// // //     </div>
// // //   );
// // // }

// // // function TA({ label, name, data, setData, rows = 1 }) {
// // //   return (
// // //     <div className="field">
// // //       <label>{label}</label>
// // //       <textarea rows={rows} value={data[name] || ''} onChange={e => setData(p => ({ ...p, [name]: e.target.value }))} />
// // //     </div>
// // //   );
// // // }

// // // function Radio({ label, name, options, data, setData }) {
// // //   return (
// // //     <div className="field">
// // //       <label>{label}</label>
// // //       <div className="radio-group">
// // //         {options.map(o => (
// // //           <label key={o.val} className="radio-item">
// // //             <input type="radio" name={name} value={o.val} checked={data[name] === o.val} onChange={() => setData(p => ({ ...p, [name]: o.val }))} />
// // //             {o.label}
// // //           </label>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // function CheckGroup({ label, name, options, data, setData }) {
// // //   const vals = data[name] || [];
// // //   return (
// // //     <div className="field">
// // //       <label>{label}</label>
// // //       <div className="checkbox-group">
// // //         {options.map(o => (
// // //           <label key={o.val} className="cb-item">
// // //             <input type="checkbox" checked={vals.includes(o.val)}
// // //               onChange={() => setData(p => {
// // //                 const cur = p[name] || [];
// // //                 return { ...p, [name]: cur.includes(o.val) ? cur.filter(x => x !== o.val) : [...cur, o.val] };
// // //               })} />
// // //             {o.label}
// // //           </label>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // function PhotoUpload({ label, name, data, setData }) {
// // //   const ref = useRef();
// // //   const handleFile = e => {
// // //     const f = e.target.files[0];
// // //     if (!f) return;
// // //     const reader = new FileReader();
// // //     reader.onload = ev => setData(p => ({ ...p, [name]: ev.target.result }));
// // //     reader.readAsDataURL(f);
// // //   };
// // //   return (
// // //     <div className="field" style={{ alignItems: 'flex-start' }}>
// // //       <label>{label}</label>
// // //       <div className="photo-upload" onClick={() => ref.current.click()}>
// // //         {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span><span>फोटो / Photo</span></>}
// // //       </div>
// // //       <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
// // //     </div>
// // //   );
// // // }

// // // // ─── Person Block (Borrower / Guarantors) ─────────────────────────────────
// // // function PersonBlock({ prefix, data, setData, title, lang }) {
// // //   const L = (mr, en) => lang === 'mr' ? mr : en;
// // //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// // //     <TI label={L(mr, en)} name={prefix + name} data={data} setData={setData} type={type} {...extra} />;

// // //   const jageOpts = [
// // //     { val: 'स्वःमालकीचे', label: L('स्वःमालकीचे', 'Self-owned') },
// // //     { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
// // //     { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
// // //     { val: 'कंपनी क्वार्टर्स', label: L('कंपनी क्वार्टर्स', 'Company Qtrs') },
// // //     { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
// // //   ];
// // //   const maritalOpts = [
// // //     { val: 'विवाहित', label: L('विवाहित', 'Married') },
// // //     { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') },
// // //   ];
// // //   const incomeOpts = [
// // //     { val: 'मासिक', label: L('मासिक', 'Monthly') },
// // //     { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
// // //   ];

// // //   return (
// // //     <div className="form-step-content">
// // //       {/* Personal Info */}
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {title} — {L('वैयक्तिक माहिती', 'Personal Information')}</div>
// // //         <div style={{ display: 'flex', gap: 24, padding: '0 10px' }}>
// // //           <PhotoUpload label={L('फोटो', 'Photo')} name={prefix + 'Photo'} data={data} setData={setData} />
// // //           <div style={{ flex: 1 }}>
// // //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //               {ti('संपूर्ण नाव', 'Full Name', 'Naav', 'text', { required: true })}
// // //               {ti('वय', 'Age', 'Vay', 'number')}
// // //               {ti('सभासद क्रमांक', 'Member No.', 'SabasadNo')}
// // //               {ti('भाग (शेअर्स) संख्या', 'Shares Count', 'Shares', 'number')}
// // //               {ti('शेअर्स रक्कम ₹', 'Shares Amount ₹', 'SharesRakkam', 'number')}
// // //             </div>
// // //           </div>
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('वडील/पतीचे नाव', "Father/Husband's Name", 'VadilNaav')}
// // //           {ti('वय', 'Age', 'VadilVay', 'number')}
// // //           <div />
// // //           {ti('आईचे नाव', "Mother's Name", 'AaiNaav')}
// // //           {ti('वय', 'Age', 'AaiVay', 'number')}
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <TA label={L('राहण्याचा पत्ता', 'Residential Address')} name={prefix + 'Patta'} data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('पिन कोड', 'Pin Code', 'PinKod')}
// // //           {ti('दूरध्वनी', 'Telephone', 'Durdhvani')}
// // //           {ti('मोबाईल', 'Mobile', 'Mobile', 'text', { required: prefix === 'b' })}
// // //           {ti('ई मेल', 'Email', 'Email')}
// // //           {ti('अवलंबून व्यक्ती', 'Dependents', 'Avalambun', 'number')}
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <CheckGroup
// // //             label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')}
// // //             name={prefix + 'JageSwaarup'}
// // //             options={jageOpts}
// // //             data={data} setData={setData}
// // //           />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('कालावधी (महिने)', 'Duration (Months)', 'Kalavadhi_m', 'number')}
// // //           {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Kalavadhi_v', 'number')}
// // //           <Radio label={L('वैवाहिक स्थिती', 'Marital Status')} name={prefix + 'Vaivahik'} options={maritalOpts} data={data} setData={setData} />
// // //         </div>
// // //       </div>

// // //       {/* Job Details */}
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('नोकरी/व्यवसायाचा तपशील', 'Job/Business Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('कंपनीचे नाव', 'Company Name', 'Company')}
// // //           {ti('विभाग', 'Department', 'Vibhag')}
// // //           {ti('हुद्दा', 'Designation', 'Hudda')}
// // //           {ti('कर्मचारी कोड', 'Employee Code', 'EmpCode')}
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <TA label={L('कंपनीचा पत्ता', 'Company Address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('पिन कोड', 'Pin Code', 'CompanyPin')}
// // //           {ti('दूरध्वनी', 'Telephone', 'CompanyTel')}
// // //           {ti('मोबाईल', 'Mobile', 'CompanyMobile')}
// // //           {ti('ई मेल/वेबसाईट', 'Email/Website', 'CompanyEmail')}
// // //           {ti('सेवानिवृत्ती दिनांक', 'Retirement Date', 'Seva', 'date')}
// // //           <div />
// // //           {ti('कालावधी (महिने)', 'Duration (Months)', 'Karj_m', 'number')}
// // //           {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Karj_v', 'number')}
// // //         </div>
// // //       </div>

// // //       {/* Income */}
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('उत्पन्नाचा तपशील', 'Income Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('एकूण मासिक वेतन ₹', 'Monthly Salary ₹', 'MonthlyVetan', 'number')}
// // //           {ti('एकूण कपात ₹', 'Deductions ₹', 'Kapat', 'number')}
// // //           {ti('निव्वळ वेतन ₹', 'Net Salary ₹', 'Niwal', 'number')}
// // //           {ti('वार्षिक उत्पन्न ₹', 'Annual Income ₹', 'Vaarshik', 'number')}
// // //           {ti('एकूण खर्च ₹', 'Total Expenses ₹', 'Kharcha', 'number')}
// // //           {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'NiwalVaarshik', 'number')}
// // //           {ti('कुटुंब निव्वळ उत्पन्न ₹', 'Family Net Income ₹', 'Kutumb', 'number')}
// // //           <Radio label={L('उत्पन्न कालावधी', 'Income Period')} name={prefix + 'KutumbType'} options={incomeOpts} data={data} setData={setData} />
// // //         </div>
// // //       </div>

// // //       {/* Property & Village */}
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('घर/शेती व गावचा पत्ता', 'Property & Village Address')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('घर/शेती मालकाचे नाव', 'Property Owner Name', 'ShetiNaav')}
// // //           {ti('नाते', 'Relation', 'ShetiNaate')}
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('मुक्काम', 'Village/Mukkam', 'GaavMukkam')}
// // //           {ti('पोस्ट', 'Post', 'GaavPost')}
// // //           {ti('तालुका', 'Taluka', 'GaavTaluka')}
// // //           {ti('जिल्हा', 'District', 'GaavJilha')}
// // //           {ti('राज्य', 'State', 'GaavRajya')}
// // //           {ti('पिन कोड', 'Pin Code', 'GaavPin')}
// // //           {ti('दूरध्वनी', 'Telephone', 'GaavDurdhvani')}
// // //           {ti('मोबाईल', 'Mobile', 'GaavMobile')}
// // //         </div>
// // //       </div>

// // //       {/* Previous Loans */}
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('मागील कर्जाचा तपशील (९३ - ९६)', 'Previous Loan Details (93-96)')}</div>
// // //         <div className="sub-card">
// // //           <div className="sub-card-title">९३. {L('संस्थेकडून पूर्वी कर्ज', 'Previous Loan from Institution')}</div>
// // //           <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //             {ti('कर्ज प्रकार', 'Loan Type', 'PurvKarjPrakar')}
// // //             {ti('खाते क्र.', 'A/C No.', 'PurvKhate')}
// // //             {ti('रक्कम ₹', 'Amount ₹', 'PurvRakkam', 'number')}
// // //             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'PurvDin1', 'date')}
// // //             {ti('कर्ज परतफेडीचा दिनांक', 'Repayment Date', 'PurvDin2', 'date')}
// // //           </div>
// // //         </div>

// // //         <div className="sub-card">
// // //           <div className="sub-card-title">९४. {L('जामिनदार असल्यास तपशील', 'As Guarantor Details')}</div>
// // //           {[
// // //             { key: 'Jam94a', mr: 'अ', en: 'A' },
// // //             { key: 'Jam94b', mr: 'ब', en: 'B' },
// // //           ].map(item => (
// // //             <div key={item.key} style={{ marginBottom: 12 }}>
// // //               <div style={{ fontSize: 12, fontWeight: 700, color: '#0e1a40', marginBottom: 6 }}>
// // //                 {lang === 'mr' ? item.mr : item.en})
// // //               </div>
// // //               <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //                 {ti('कर्जदाराचे नाव', "Borrower's Name", item.key + 'KarjdarNaav')}
// // //                 {ti('कर्ज प्रकार', 'Loan Type', item.key + 'Prakar')}
// // //                 {ti('खाते क्र.', 'A/C No.', item.key + 'Khate')}
// // //                 {ti('रक्कम ₹', 'Amount ₹', item.key + 'Rakkam', 'number')}
// // //                 {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', item.key + 'Din1', 'date')}
// // //                 {ti('परतफेडीचा दिनांक', 'Repayment Date', item.key + 'Din2', 'date')}
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         <div className="sub-card">
// // //           <div className="sub-card-title">९५. {L('कुटुंब सदस्यांनी घेतलेले कर्ज', 'Family Member Loans')}</div>
// // //           <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //             {ti('नाव', 'Name', 'Kutumb95Naav')}
// // //             {ti('कर्ज प्रकार', 'Loan Type', 'Kutumb95Prakar')}
// // //             {ti('खाते क्र.', 'A/C No.', 'Kutumb95Khate')}
// // //             {ti('रक्कम ₹', 'Amount ₹', 'Kutumb95Rakkam', 'number')}
// // //             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Kutumb95Din1', 'date')}
// // //             {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Kutumb95Din2', 'date')}
// // //           </div>
// // //         </div>

// // //         <div className="sub-card">
// // //           <div className="sub-card-title">९६. {L('इतर बँक/संस्थेकडून कर्ज', 'Loans from Other Banks/Institutions')}</div>
// // //           <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //             {ti('बँक/संस्थेचे नाव', 'Bank/Institution Name', 'Bank96Naav')}
// // //             {ti('शाखा', 'Branch', 'Bank96Shakha')}
// // //             {ti('कर्ज प्रकार', 'Loan Type', 'Bank96Prakar')}
// // //             {ti('खाते क्र.', 'A/C No.', 'Bank96Khate')}
// // //             {ti('रक्कम ₹', 'Amount ₹', 'Bank96Rakkam', 'number')}




// // //             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Bank96Din1', 'date')}
// // //             {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Bank96Din2', 'date')}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Business Details Block (Step 5) ──────────────────────────────────────
// // // function BusinessDetailsBlock({ data, setData, lang }) {
// // //   const L = (mr, en) => lang === 'mr' ? mr : en;
// // //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// // //     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

// // //   const bizTypeOpts = [
// // //     { val: 'पब्लिक लि.', label: L('पब्लिक लि.', 'Public Ltd.') },
// // //     { val: 'प्रा. लि.', label: L('प्रा. लि.', 'Pvt. Ltd.') },
// // //     { val: 'भागीदारी', label: L('भागीदारी', 'Partnership') },
// // //     { val: 'खाजगी', label: L('खाजगी', 'Proprietary') },
// // //     { val: 'लापारी', label: L('लापारी', 'Trade') },
// // //     { val: 'शेती', label: L('शेती', 'Agriculture') },
// // //     { val: 'इतर', label: L('इतर', 'Other') },
// // //   ];
// // //   const bizJagaOpts = [
// // //     { val: 'स्व:मालकीची', label: L('स्व:मालकीची', 'Self-owned') },
// // //     { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
// // //     { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
// // //     { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
// // //     { val: 'लिजवर', label: L('लिजवर', 'Lease') },
// // //   ];

// // //   return (
// // //     <div className="form-step-content">
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('अर्जदाराच्या व्यवसायाची माहिती', "Applicant's Business Information")}</div>

// // //         <div className="field-grid cols-1">
// // //           <TA label={L('व्यवसायाचे कामकाजाचे स्वरूप', 'Nature of Business Work')} name="bizNature" data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <Radio label={L('व्यवसायाचे स्वरूप', 'Business Type')} name="bizType" options={bizTypeOpts} data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <Radio label={L('व्यवसायाच्या जागेचे स्वरूप (अ)', 'Business Premises Type (a)')} name="bizJagaType" options={bizJagaOpts} data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'bizArea', 'number')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('कंपनी/फर्म माहिती', 'Company/Firm Information')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('कंपनी/फर्मचे नाव', 'Company/Firm Name', 'bizFirmName')}
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="bizAddress" data={data} setData={setData} />
// // //           <TA label="" name="bizAddress2" data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('पिन कोड', 'Pin Code', 'bizPin')}
// // //           {ti('दूरध्वनी/मोबाईल', 'Tel/Mobile', 'bizTel')}
// // //           {ti('ई मेल आयडी', 'Email ID', 'bizEmail')}
// // //           {ti('पॅन कार्ड क्र.', 'PAN Card No.', 'bizPan')}
// // //           {ti('गुमास्ता लायसन्स क्र.', 'Gumasta License No.', 'bizGumasta')}
// // //           {ti('विक्रीकर क्र.', 'Sales Tax No.', 'bizSalesTax')}
// // //           {ti('व्हॅट (VAT) क्र.', 'VAT No.', 'bizVat')}
// // //           {ti('सर्व्हिस टॅक्स क्र.', 'Service Tax No.', 'bizServiceTax')}
// // //           {ti('इतर लायसन्स', 'Other Licenses', 'bizOtherLicense')}
// // //         </div>

// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           <Radio
// // //             label={L('सर्व लायसन्स आहेत काय?', 'All Licenses Available?')}
// // //             name="bizLicenseYes"
// // //             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
// // //             data={data} setData={setData}
// // //           />
// // //           <Radio
// // //             label={L('लघुउद्योग/वाहन विभागाचे रहिवासी?', 'Small Industry/Transport Resident?')}
// // //             name="bizResidentYes"
// // //             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
// // //             data={data} setData={setData}
// // //           />
// // //         </div>

// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('व्यवसाय केव्हापासून?', 'Business Running Since', 'bizSince')}
// // //           {ti('व्यवसायाचा अनुभव', 'Business Experience', 'bizExperience')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('वार्षिक उत्पन्न तपशील', 'Annual Income Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('एकूण वार्षिक उत्पन्न ₹', 'Total Annual Income ₹', 'bizAnnualIncome', 'number')}
// // //           {ti('एकूण वार्षिक खर्च ₹', 'Total Annual Expenses ₹', 'bizAnnualExpense', 'number')}
// // //           {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'bizNetIncome', 'number')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('नियमित ग्राहक व पुरवठादार', 'Regular Customers & Suppliers')}</div>
// // //         {[1, 2].map(i => (
// // //           <div className="sub-card" key={`cust${i}`}>
// // //             <div className="sub-card-title">{L(`ग्राहक ${i}`, `Customer ${i}`)}</div>
// // //             <div className="field-grid cols-1" style={{ padding: 0 }}>
// // //               {ti('नाव', 'Name', `bizCust${i}Naav`)}
// // //               <TA label={L('पत्ता', 'Address')} name={`bizCust${i}Patta`} data={data} setData={setData} />
// // //             </div>
// // //           </div>
// // //         ))}
// // //         {[1, 2].map(i => (
// // //           <div className="sub-card" key={`supp${i}`}>
// // //             <div className="sub-card-title">{L(`पुरवठादार ${i}`, `Supplier ${i}`)}</div>
// // //             <div className="field-grid cols-1" style={{ padding: 0 }}>
// // //               {ti('नाव', 'Name', `bizSupp${i}Naav`)}
// // //               <TA label={L('पत्ता', 'Address')} name={`bizSupp${i}Patta`} data={data} setData={setData} />
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Insurance & Tax Block (Step 6) ───────────────────────────────────────
// // // function InsuranceTaxBlock({ data, setData, lang }) {
// // //   const L = (mr, en) => lang === 'mr' ? mr : en;
// // //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// // //     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

// // //   const yearRows = (prefix, labelKey) => (
// // //     <div className="sub-card">
// // //       <div className="sub-card-title">{L(labelKey, labelKey)}</div>
// // //       {[1, 2, 3].map(i => (
// // //         <div className="field-grid cols-3" style={{ padding: 0, marginBottom: 8 }} key={i}>
// // //           {ti('सन (From)', 'Year From', `${prefix}Year${i}From`)}
// // //           {ti('ते (To)', 'Year To', `${prefix}Year${i}To`)}
// // //           {ti('रक्कम ₹', 'Amount ₹', `${prefix}Amount${i}`, 'number')}
// // //           {ti('दिनांक', 'Filing Date', `${prefix}Date${i}`, 'date')}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="form-step-content">
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('जीवन विमा तपशील', 'Life Insurance Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('विमा कंपनीचे नाव', 'Insurance Company', 'insCompany')}
// // //           {ti('संपूर्ण पत्ता', 'Full Address', 'insAddress')}
// // //           {ti('पॉलिसी नंबर', 'Policy No.', 'insPolicy')}
// // //           {ti('विमा कालावधी (From)', 'Policy From', 'insDurFrom_d', 'date')}
// // //           {ti('विमा कालावधी (To)', 'Policy To', 'insDurTo_d', 'date')}
// // //           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'insAmount', 'number')}
// // //           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'insPremium', 'number')}
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <Radio
// // //             label={L('हप्ता भरण्याचा प्रकार', 'Premium Payment Type')}
// // //             name="insPremiumType"
// // //             options={[
// // //               { val: 'मासिक', label: L('मासिक', 'Monthly') },
// // //               { val: 'त्रैमासिक', label: L('त्रैमासिक', 'Quarterly') },
// // //               { val: 'अर्ध वार्षिक', label: L('अर्ध वार्षिक', 'Half-yearly') },
// // //               { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
// // //             ]}
// // //             data={data} setData={setData}
// // //           />
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('पॉलिसी तारणावर कर्ज', 'Loan Against Insurance Policy')}</div>
// // //         <div className="field-grid cols-1">
// // //           <Radio
// // //             label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
// // //             name="insLoanYes"
// // //             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
// // //             data={data} setData={setData}
// // //           />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'insLoanBank')}
// // //           {ti('संपूर्ण पत्ता', 'Full Address', 'insLoanAddress')}
// // //           {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'insLoanAmount', 'number')}
// // //           {ti('कर्ज दिनांक', 'Loan Date', 'insLoanDate_d', 'date')}
// // //           {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'insLoanBalance', 'number')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('आयकर (Income Tax) तपशील', 'Income Tax Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('पॅन कार्ड नंबर', 'PAN Card No.', 'itPan')}
// // //           {ti('आयकर भरणा केव्हापासून? (सन)', 'IT Filing Since (Year)', 'itSince')}
// // //         </div>
// // //         <div style={{ marginTop: 12 }}>
// // //           {yearRows('it', 'आयकर वर्षनिहाय तपशील / Income Tax Year-wise Details')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('व्यवसाय कर (Professional Tax) तपशील', 'Professional Tax Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('प्रोफेशनल टॅक्स नंबर', 'Professional Tax No.', 'ptNo')}
// // //           {ti('PT भरणा केव्हापासून? (सन)', 'PT Filing Since (Year)', 'ptSince')}
// // //         </div>
// // //         <div style={{ marginTop: 12 }}>
// // //           {yearRows('pt', 'व्यवसाय कर वर्षनिहाय तपशील / PT Year-wise Details')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('व्यवसाया विषयी अतिरिक्त माहिती', 'Additional Business Information')}</div>
// // //         <div className="field-grid cols-1">
// // //           {[1, 2, 3, 4].map(i => (
// // //             <TI key={i} label={`${i}.`} name={`bizExtra${i}`} data={data} setData={setData} />
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Collateral Block (Step 7) ─────────────────────────────────────────────
// // // function CollateralBlock({ data, setData, lang }) {
// // //   const L = (mr, en) => lang === 'mr' ? mr : en;
// // //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// // //     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

// // //   const propTypeOpts = [
// // //     { val: 'गाळा', label: L('गाळा', 'Shop/Gala') },
// // //     { val: 'फ्लॅट', label: L('फ्लॅट', 'Flat') },
// // //     { val: 'अकृषक शेत जमीन', label: L('अकृषक शेत जमीन', 'Non-agri Land') },
// // //     { val: 'शेत जमीन', label: L('शेत जमीन', 'Agri Land') },
// // //     { val: 'इतर', label: L('इतर', 'Other') },
// // //   ];

// // //   return (
// // //     <div className="form-step-content">
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('तारण मिळकतीचा तपशील', 'Collateral Property Details')}</div>
// // //         <div className="field-grid cols-1">
// // //           <Radio label={L('मिळकतीचे स्वरूप', 'Property Type')} name="colPropType" options={propTypeOpts} data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <TA label={L('मिळकतीचा संपूर्ण पत्ता', 'Full Address of Property')} name="colAddress" data={data} setData={setData} />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           {ti('पिन कोड', 'Pin Code', 'colPin')}
// // //           {ti('दूरध्वनी क्र.', 'Telephone No.', 'colTel')}
// // //           {ti('मोबाईल क्र.', 'Mobile No.', 'colMobile')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('गाळा/फ्लॅट तपशील', 'Shop/Flat Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'colGalaArea')}
// // //           {ti('इमारत बांधकाम वर्ष', 'Construction Year', 'colBuildYear')}
// // //           {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colCitySurvey')}
// // //           {ti('प्लॉट नंबर', 'Plot No.', 'colPlot')}
// // //           {ti('वॉर्ड नंबर', 'Ward No.', 'colWard')}
// // //           {ti('बांधकाम पूर्णत्वाचा दाखला दि.', 'Completion Certificate Date', 'colCompletionCert', 'date')}
// // //           {ti('ओ. सी. दिनांक', 'OC Date', 'colOCDate', 'date')}
// // //           {ti('कनव्हेन्स डिड दिनांक', 'Conveyance Deed Date', 'colConveyanceDate', 'date')}
// // //           {ti('हौसिंग सोसा. रजि. नं.', 'Housing Soc. Reg. No.', 'colHousingReg')}
// // //           {ti('सभासद नंबर', 'Member No.', 'colMemberNo')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('अकृषक/शेत जमीन तपशील', 'Non-agri/Agri Land Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('क्षेत्र (हेक्टर-आर)', 'Area (Hectare-Are)', 'colLandArea')}
// // //           {ti('एन. ए. ऑर्डर दिनांक', 'NA Order Date', 'colNADate', 'date')}
// // //           {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colLandCitySurvey')}
// // //           {ti('प्लॉट नंबर', 'Plot No.', 'colLandPlot')}
// // //           {ti('वॉर्ड नंबर', 'Ward No.', 'colLandWard')}
// // //           {ti('गट नंबर', 'Gut No.', 'colGutNo')}
// // //           {ti('हिस्सा नंबर', 'Hissa No.', 'colHissaNo')}
// // //           {ti('पूर्वेस (East Boundary)', 'East Boundary', 'colEast')}
// // //           {ti('पश्चिमेस (West Boundary)', 'West Boundary', 'colWest')}
// // //           {ti('दक्षिणेस (South Boundary)', 'South Boundary', 'colSouth')}
// // //           {ti('उत्तरेस (North Boundary)', 'North Boundary', 'colNorth')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('मिळकतीची किंमत', 'Property Valuation')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹', 'colGovtVal', 'number')}
// // //           {ti('बाजारभाव ₹', 'Market Value ₹', 'colMarketVal', 'number')}
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('तारण मिळकतीचा विमा', 'Collateral Property Insurance')}</div>
// // //         <div className="field-grid cols-3">
// // //           {ti('विमा कंपनीचे नाव', 'Insurance Company', 'colInsCompany')}
// // //           {ti('संपूर्ण पत्ता', 'Full Address', 'colInsAddress')}
// // //           {ti('पॉलिसी नंबर', 'Policy No.', 'colInsPolicy')}
// // //           {ti('विमा कालावधी (From)', 'Policy From', 'colInsDurFrom_d', 'date')}
// // //           {ti('विमा कालावधी (To)', 'Policy To', 'colInsDurTo_d', 'date')}
// // //           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'colInsAmount', 'number')}
// // //           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'colInsPremium', 'number')}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Main Component ────────────────────────────────────────────────────────
// // // export default function BusinessLoanForm() {
// // //   const { i18n } = useTranslation();
// // //   const [step, setStep] = useState(0);
// // //   const [data, setData] = useState(initState);
// // //   const [showPreview, setShowPreview] = useState(false);

// // //   // const lang = i18n.language;
// // //   const [lang, setLang] = useState(i18n.language || 'mr');
// // //   const L = (mr, en) => lang === 'mr' ? mr : en;

// // //   const stepsList = [
// // //     L('मूलभूत माहिती', 'Basic Information'),
// // //     L('कर्जदाराची माहिती', "Borrower's Information"),
// // //     L('जामिनदार क्र. १', 'Guarantor No. 1'),
// // //     L('जामिनदार क्र. २', 'Guarantor No. 2'),
// // //     L('व्यवसायाची माहिती', 'Business Information'),
// // //     L('विमा व करविषयक माहिती', 'Insurance & Tax Information'),
// // //     L('तारण मिळकत', 'Collateral Property'),
// // //     L('सारांश व सबमिट', 'Review & Submit'),
// // //   ];

// // //   // Persistence
// // //   useEffect(() => {
// // //     try {
// // //       const saved = localStorage.getItem('bl_form_draft');
// // //       if (saved) setData(p => ({ ...p, ...JSON.parse(saved) }));
// // //     } catch (e) { console.error("Error loading draft", e); }
// // //   }, []);

// // //   useEffect(() => {
// // //     const timer = setTimeout(() => {
// // //       localStorage.setItem('bl_form_draft', JSON.stringify(data));
// // //     }, 1000);
// // //     return () => clearTimeout(timer);
// // //   }, [data]);

// // //   // const toggleLang = (l) => {
// // //   //   i18n.changeLanguage(l);
// // //   //   if (data.karjRakkam) {
// // //   //     const fn = l === 'mr' ? numberToWordsMr : numberToWordsEn;
// // //   //     setData(p => ({ ...p, akshari: fn(p.karjRakkam) }));
// // //   //   }
// // //   // };


// // // // REPLACE with:
// // // const toggleLang = (l) => {
// // //   i18n.changeLanguage(l);
// // //   setLang(l);                          // ← this triggers the re-render
// // //   if (data.karjRakkam) {
// // //     const fn = l === 'mr' ? numberToWordsMr : numberToWordsEn;
// // //     setData(p => ({ ...p, akshari: fn(p.karjRakkam) }));
// // //   }
// // // };

// // //   const handleRakkam = e => {
// // //     const v = e.target.value;
// // //     const fn = lang === 'mr' ? numberToWordsMr : numberToWordsEn;
// // //     setData(p => ({ ...p, karjRakkam: v, akshari: fn(v) }));
// // //   };

// // //   const next = () => { setStep(s => Math.min(s + 1, stepsList.length - 1)); window.scrollTo(0, 0); };
// // //   const prev = () => { setStep(s => Math.max(s - 1, 0)); window.scrollTo(0, 0); };

// // //   const addGuarantor = () => {
// // //     setData(p => ({
// // //       ...p,
// // //       extraGuarantors: [...(p.extraGuarantors || []), { id: Date.now(), naav: '', vay: '' }]
// // //     }));
// // //   };
// // //   const removeGuarantor = (id) => {
// // //     setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.filter(g => g.id !== id) }));
// // //   };

// // //   const handleSubmit = () => {
// // //     localStorage.removeItem('bl_form_draft');
// // //     setStep(0);
// // //     setData(initState);
// // //     alert(L('व्यवसाय कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Business loan application submitted successfully!'));
// // //   };

// // //   // All guarantors count for display
// // //   const totalGuarantors = 2 + (data.extraGuarantors || []).length;
// // //   // Extra guarantor pages count
// // //   const extraGuarantorSteps = (data.extraGuarantors || []).map((g, i) => ({
// // //     id: g.id,
// // //     num: i + 3,
// // //     prefix: `eg${g.id}_`,
// // //     title: L(`जामिनदार क्र. ${i + 3}`, `Guarantor No. ${i + 3}`),
// // //   }));

// // //   const stepContent = [
// // //     // ── STEP 1: Basic Info ──
// // //     <div key={0}>
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('मूलभूत माहिती', 'Basic Information')}</div>
// // //         <div className="field-grid cols-3">
// // //           <TI label={L('दिनांक', 'Date')} name="dinank" data={data} setData={setData} type="date" />
// // //           <TI label={L('सभासद क्र.', 'Member No.')} name="saCra" data={data} setData={setData} />
// // //           <TI label={L('कर्ज खाते क्र.', 'Loan A/C No.')} name="karjKhate" data={data} setData={setData} />
// // //           <TI label={L('शाखा', 'Branch')} name="shakha" data={data} setData={setData} />
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('कर्जाचा तपशील', 'Loan Details')}</div>
// // //         <div className="field-grid cols-3">
// // //           <TI label={L('अर्जदाराचे नाव', "Applicant's Name")} name="arjdarNaav" data={data} setData={setData} required />
// // //           <TI label={L('वय', 'Age')} name="arjdarVay" data={data} setData={setData} type="number" />
// // //           <div />
// // //           <div className="field">
// // //             <label>{L('कर्ज रक्कम ₹', 'Loan Amount ₹')} <span style={{ color: '#ef4444' }}>*</span></label>
// // //             <input type="number" value={data.karjRakkam || ''} onChange={handleRakkam} />
// // //           </div>
// // //           <div className="field" style={{ gridColumn: 'span 2' }}>
// // //             <label>{L('अक्षरी', 'In Words')}</label>
// // //             <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
// // //           </div>
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           <TI label={L('परतफेड कालावधी (महिने)', 'Repayment Period (Months)')} name="paratfedKalavadhi" data={data} setData={setData} type="number" />
// // //           <TI label={L('पहिला हप्ता (महिन्यांनंतर)', 'First Installment (after months)')} name="pahilaHapta" data={data} setData={setData} type="number" />
// // //           <TI label={L('हप्ता तारीख', 'Installment Date')} name="tarikh" data={data} setData={setData} type="number" />
// // //         </div>
// // //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// // //           <TA label={L('कर्ज उद्देश/कारण', 'Loan Purpose/Reason')} name="karan" data={data} setData={setData} rows={2} />
// // //         </div>
// // //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// // //           <Radio
// // //             label={L('वैवाहिक स्थिती', 'Marital Status')}
// // //             name="vaivahik"
// // //             options={[{ val: 'विवाहित', label: L('विवाहित', 'Married') }, { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') }]}
// // //             data={data} setData={setData}
// // //           />
// // //           <TI label={L('अवलंबून व्यक्ती', 'Dependents')} name="avalambun" data={data} setData={setData} type="number" />
// // //         </div>
// // //       </div>

// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('जामिनदारांची माहिती', 'Guarantors Information')}</div>
// // //         <div className="field-grid cols-1">
// // //           <div className="sub-card">
// // //             <div className="sub-card-title">१) {L('जामिनदार', 'Guarantor')}</div>
// // //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen1Naav" data={data} setData={setData} />
// // //               <TI label={L('वय', 'Age')} name="jameen1Vay" data={data} setData={setData} type="number" />
// // //             </div>
// // //           </div>
// // //           <div className="sub-card">
// // //             <div className="sub-card-title">२) {L('जामिनदार', 'Guarantor')}</div>
// // //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen2Naav" data={data} setData={setData} />
// // //               <TI label={L('वय', 'Age')} name="jameen2Vay" data={data} setData={setData} type="number" />
// // //             </div>
// // //           </div>
// // //           <div className="sub-card">
// // //             <div className="sub-card-title">३) {L('जामिनदार', 'Guarantor')}</div>
// // //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen3Naav" data={data} setData={setData} />
// // //               <TI label={L('वय', 'Age')} name="jameen3Vay" data={data} setData={setData} type="number" />
// // //             </div>
// // //           </div>

// // //           {(data.extraGuarantors || []).map((g, idx) => (
// // //             <div className="sub-card" key={g.id}>
// // //               <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
// // //                 <span>{idx + 4}) {L('जामिनदार', 'Guarantor')}</span>
// // //                 <button className="bl-delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
// // //                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
// // //                 </button>
// // //               </div>
// // //               <div className="field-grid cols-3" style={{ padding: 0 }}>
// // //                 <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={`exG_naav_${g.id}`} data={data} setData={setData} />
// // //                 <TI label={L('वय', 'Age')} name={`exG_vay_${g.id}`} data={data} setData={setData} type="number" />
// // //               </div>
// // //             </div>
// // //           ))}

// // //           <button className="bl-add-guarantor-link" onClick={addGuarantor}>
// // //             <span style={{ fontSize: 18 }}>+</span> {L('जामिनदार जोडा', 'Add Guarantor')}
// // //           </button>

// // //           {totalGuarantors > 0 && (
// // //             <div style={{ fontSize: 11, color: '#64748b', marginTop: 8, padding: '6px 12px', background: '#f0f4ff', borderRadius: 4 }}>
// // //               ℹ️ {L(`एकूण ${totalGuarantors} जामिनदारांचे स्वतंत्र फॉर्म (पान) प्रिंटमध्ये समाविष्ट होतील.`, `Total ${totalGuarantors} guarantor detail pages will be included in the print.`)}
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>,

// // //     // ── STEP 2: Borrower ──
// // //     <PersonBlock key={1} prefix="b" data={data} setData={setData} title={L('कर्जदाराची माहिती', "Borrower's Information")} lang={lang} />,

// // //     // ── STEP 3: Guarantor 1 ──
// // //     <PersonBlock key={2} prefix="g1" data={data} setData={setData} title={L('जामिनदार क्रमांक १ ची माहिती', 'Guarantor No. 1 Information')} lang={lang} />,

// // //     // ── STEP 4: Guarantor 2 ──
// // //     <PersonBlock key={3} prefix="g2" data={data} setData={setData} title={L('जामिनदार क्रमांक २ ची माहिती', 'Guarantor No. 2 Information')} lang={lang} />,

// // //     // ── STEP 5: Business Details ──
// // //     <BusinessDetailsBlock key={4} data={data} setData={setData} lang={lang} />,

// // //     // ── STEP 6: Insurance & Tax ──
// // //     <InsuranceTaxBlock key={5} data={data} setData={setData} lang={lang} />,

// // //     // ── STEP 7: Collateral ──
// // //     <CollateralBlock key={6} data={data} setData={setData} lang={lang} />,

// // //     // ── STEP 8: Review ──
// // //     <div key={7}>
// // //       <div className="section">
// // //         <div className="section-title"><span>■</span> {L('सारांश', 'Review Summary')}</div>
// // //         {[
// // //           {
// // //             title: L('मूलभूत माहिती', 'Basic Info'),
// // //             items: [
// // //               [L('अर्जदाराचे नाव', "Applicant's Name"), data.arjdarNaav],
// // //               [L('कर्ज रक्कम ₹', 'Loan Amount ₹'), data.karjRakkam],
// // //               [L('कर्ज उद्देश', 'Loan Purpose'), data.karan],
// // //               [L('परतफेड कालावधी', 'Repayment Period'), data.paratfedKalavadhi ? `${data.paratfedKalavadhi} ${L('महिने', 'months')}` : ''],
// // //             ]
// // //           },
// // //           {
// // //             title: L('कर्जदाराची माहिती', "Borrower's Info"),
// // //             items: [
// // //               [L('नाव', 'Name'), data.bNaav],
// // //               [L('मोबाईल', 'Mobile'), data.bMobile],
// // //               [L('मासिक वेतन', 'Monthly Salary'), data.bMonthlyVetan],
// // //             ]
// // //           },
// // //           {
// // //             title: L('जामिनदार क्र. १', 'Guarantor No. 1'),
// // //             items: [
// // //               [L('नाव', 'Name'), data.g1Naav],
// // //               [L('मोबाईल', 'Mobile'), data.g1Mobile],
// // //             ]
// // //           },
// // //           {
// // //             title: L('जामिनदार क्र. २', 'Guarantor No. 2'),
// // //             items: [
// // //               [L('नाव', 'Name'), data.g2Naav],
// // //               [L('मोबाईल', 'Mobile'), data.g2Mobile],
// // //             ]
// // //           },
// // //           {
// // //             title: L('व्यवसायाची माहिती', 'Business Info'),
// // //             items: [
// // //               [L('फर्म नाव', 'Firm Name'), data.bizFirmName],
// // //               [L('व्यवसायाचे स्वरूप', 'Business Type'), data.bizType],
// // //               [L('निव्वळ वार्षिक उत्पन्न', 'Net Annual Income'), data.bizNetIncome],
// // //             ]
// // //           },
// // //           {
// // //             title: L('तारण मिळकत', 'Collateral'),
// // //             items: [
// // //               [L('मिळकतीचे स्वरूप', 'Property Type'), data.colPropType],
// // //               [L('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹'), data.colGovtVal],
// // //               [L('बाजारभाव ₹', 'Market Value ₹'), data.colMarketVal],
// // //             ]
// // //           },
// // //         ].map(sec => (
// // //           <div key={sec.title} className="review-section">
// // //             <h3>{sec.title}</h3>
// // //             <div className="review-grid">
// // //               {sec.items.map(([l, v]) => (
// // //                 <div key={l} className="review-item">
// // //                   <div className="rv-label">{l}</div>
// // //                   <div className="rv-val">{v || '—'}</div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //       <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center' }}>
// // //         <button className="bl-btn bl-btn-secondary" onClick={handleSubmit}>{L('सबमिट', 'Submit')}</button>
// // //         <button className="bl-btn bl-btn-primary" onClick={() => setShowPreview(true)}>{L('प्रिंट प्रीव्ह्यू', 'Print Preview')}</button>
// // //       </div>
// // //     </div>,
// // //   ];

// // //   // ── Preview Mode ──
// // //   if (showPreview) {
// // //     return (
// // //       <div className="business-loan-wrapper preview-mode">
// // //         <div className="bl-preview-toolbar no-print">
// // //           <button className="bl-btn bl-btn-secondary" onClick={() => setShowPreview(false)}>← {L('फॉर्मकडे परत', 'Back to Form')}</button>
// // //           <div className="bl-preview-title">{L('व्यवसाय कर्ज - प्रिंट प्रीव्ह्यू', 'Business Loan - Print Preview')}</div>
// // //           <button className="bl-btn bl-btn-primary" onClick={() => window.print()}>{L('प्रिंट करा', 'Print')}</button>
// // //         </div>
// // //         <div className="bl-preview-content">
// // //           <div className="bl-print-area-wrapper">
// // //             <BusinessLoanPrint data={data} clientInfo={{}} />
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   // ── Form Mode ──
// // //   return (
// // //     <div className="business-loan-wrapper no-print">
// // //       {/* Progress Bar */}
// // //       <div className="bl-progress-bar">
// // //         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
// // //           <div className="bl-progress-pill">{step + 1} / {stepsList.length}</div>
// // //           <div className="bl-progress-label">{stepsList[step]}</div>
// // //         </div>
// // //         <div className="bl-lang-switcher">
// // //           <button className={`bl-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => toggleLang('en')}>EN</button>
// // //           <button className={`bl-lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => toggleLang('mr')}>मराठी</button>
// // //         </div>
// // //       </div>

// // //       <div className="form-container">
// // //         <div className="form-card">
// // //           <div className="form-body">{stepContent[step]}</div>
// // //           <div className="nav-bar">
// // //             <button className={`bl-btn bl-btn-secondary ${step === 0 ? 'bl-btn-disabled' : ''}`} onClick={prev} disabled={step === 0}>
// // //               {L('मागे', 'Back')}
// // //             </button>
// // //             <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
// // //               {L('पान', 'Page')} {step + 1} / {stepsList.length}
// // //             </div>
// // //             {step < stepsList.length - 1 ? (
// // //               <button className="bl-btn bl-btn-primary" onClick={next}>{L('जतन करा व पुढे', 'Save & Next')}</button>
// // //             ) : (
// // //               <div style={{ width: 100 }} />
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Hidden print area */}
// // //       <div style={{ display: 'none' }}>
// // //         <BusinessLoanPrint data={data} clientInfo={{}} />
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import React, { useState, useRef, useEffect } from "react";
// // import './Businessloanform.css';
// // import BusinessLoanPrint from "./Businessloanprint";

// // // ─── Number to Words ───────────────────────────────────────────────────────
// // const onesMr = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहेतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस', 'एकेचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी', 'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव'];

// // function numberToWordsMr(n) {
// //   if (!n || isNaN(n)) return '';
// //   n = parseInt(n);
// //   if (n === 0) return 'शून्य';
// //   let result = '';
// //   if (n >= 10000000) { result += numberToWordsMr(Math.floor(n / 10000000)) + ' कोटी '; n %= 10000000; }
// //   if (n >= 100000) { result += numberToWordsMr(Math.floor(n / 100000)) + ' लाख '; n %= 100000; }
// //   if (n >= 1000) { result += numberToWordsMr(Math.floor(n / 1000)) + ' हजार '; n %= 1000; }
// //   if (n >= 100) { result += onesMr[Math.floor(n / 100)] + ' शे '; n %= 100; }
// //   if (n > 0) result += onesMr[n] + ' ';
// //   return result.trim() + ' रुपये फक्त';
// // }

// // const onesEn = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
// // const tensEn = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

// // function numberToWordsEn(n) {
// //   if (!n || isNaN(n)) return '';
// //   n = parseInt(n);
// //   if (n === 0) return 'Zero';
// //   const convert = (num) => {
// //     let res = '';
// //     if (num >= 10000000) { res += convert(Math.floor(num / 10000000)) + ' Crore '; num %= 10000000; }
// //     if (num >= 100000) { res += convert(Math.floor(num / 100000)) + ' Lakh '; num %= 100000; }
// //     if (num >= 1000) { res += convert(Math.floor(num / 1000)) + ' Thousand '; num %= 1000; }
// //     if (num >= 100) { res += onesEn[Math.floor(num / 100)] + ' Hundred '; num %= 100; }
// //     if (num > 0) {
// //       if (num < 20) res += onesEn[num];
// //       else { res += tensEn[Math.floor(num / 10)]; if (num % 10 > 0) res += ' ' + onesEn[num % 10]; }
// //     }
// //     return res.trim();
// //   };
// //   return convert(n) + ' Rupees Only';
// // }

// // // ─── Initial State ─────────────────────────────────────────────────────────
// // const initState = {
// //   dinank: '', saCra: '', karjKhate: '', shakha: '',
// //   arjdarNaav: '', arjdarVay: '',
// //   karjRakkam: '', akshari: '',
// //   paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
// //   karan: '',
// //   vaivahik: 'विवाहित', avalambun: '',
// //   jameen1Naav: '', jameen1Vay: '',
// //   jameen2Naav: '', jameen2Vay: '',
// //   jameen3Naav: '', jameen3Vay: '',
// //   extraGuarantors: [],
// //   thikan: '',

// //   bPhoto: null, bNaav: '', bVay: '', bSabasadNo: '', bShares: '', bSharesRakkam: '',
// //   bVadilNaav: '', bVadilVay: '', bAaiNaav: '', bAaiVay: '',
// //   bPatta: '', bPinKod: '', bDurdhvani: '', bMobile: '', bEmail: '',
// //   bJageSwaarup: [], bKalavadhi_m: '', bKalavadhi_v: '', bVaivahik: 'विवाहित', bAvalambun: '',
// //   bCompany: '', bCompanyPatta: '', bCompanyPin: '', bCompanyTel: '', bCompanyMobile: '', bCompanyEmail: '',
// //   bVibhag: '', bHudda: '', bEmpCode: '', bKarj_m: '', bKarj_v: '', bSeva: '',
// //   bMonthlyVetan: '', bKapat: '', bNiwal: '',
// //   bVaarshik: '', bKharcha: '', bNiwalVaarshik: '',
// //   bKutumb: '', bKutumbType: 'मासिक',
// //   bShetiNaav: '', bShetiNaate: '',
// //   bGaavMukkam: '', bGaavPost: '', bGaavTaluka: '', bGaavJilha: '', bGaavRajya: '', bGaavPin: '', bGaavDurdhvani: '', bGaavMobile: '',
// //   bPurvKarjPrakar: '', bPurvKhate: '', bPurvRakkam: '', bPurvDin1: '', bPurvDin2: '',
// //   bJam94aKarjdarNaav: '', bJam94aPrakar: '', bJam94aKhate: '', bJam94aRakkam: '', bJam94aDin1: '', bJam94aDin2: '',
// //   bJam94bKarjdarNaav: '', bJam94bPrakar: '', bJam94bKhate: '', bJam94bRakkam: '', bJam94bDin1: '', bJam94bDin2: '',
// //   bKutumb95Naav: '', bKutumb95Prakar: '', bKutumb95Khate: '', bKutumb95Rakkam: '', bKutumb95Din1: '', bKutumb95Din2: '',
// //   bBank96Naav: '', bBank96Shakha: '', bBank96Prakar: '', bBank96Khate: '', bBank96Rakkam: '', bBank96Din1: '', bBank96Din2: '',
// //   bDinank: '', bThikan: '',

// //   g1Photo: null, g1Naav: '', g1Vay: '', g1SabasadNo: '', g1Shares: '', g1SharesRakkam: '',
// //   g1VadilNaav: '', g1VadilVay: '', g1AaiNaav: '', g1AaiVay: '',
// //   g1Patta: '', g1PinKod: '', g1Durdhvani: '', g1Mobile: '', g1Email: '',
// //   g1JageSwaarup: [], g1Kalavadhi_m: '', g1Kalavadhi_v: '', g1Vaivahik: 'विवाहित', g1Avalambun: '',
// //   g1Company: '', g1CompanyPatta: '', g1CompanyPin: '', g1CompanyTel: '', g1CompanyMobile: '', g1CompanyEmail: '',
// //   g1Vibhag: '', g1Hudda: '', g1EmpCode: '', g1Karj_m: '', g1Karj_v: '', g1Seva: '',
// //   g1MonthlyVetan: '', g1Kapat: '', g1Niwal: '',
// //   g1Vaarshik: '', g1Kharcha: '', g1NiwalVaarshik: '',
// //   g1Kutumb: '', g1KutumbType: 'मासिक',
// //   g1ShetiNaav: '', g1ShetiNaate: '',
// //   g1GaavMukkam: '', g1GaavPost: '', g1GaavTaluka: '', g1GaavJilha: '', g1GaavRajya: '', g1GaavPin: '', g1GaavDurdhvani: '', g1GaavMobile: '',
// //   g1PurvKarjPrakar: '', g1PurvKhate: '', g1PurvRakkam: '', g1PurvDin1: '', g1PurvDin2: '',
// //   g1Jam94aKarjdarNaav: '', g1Jam94aPrakar: '', g1Jam94aKhate: '', g1Jam94aRakkam: '', g1Jam94aDin1: '', g1Jam94aDin2: '',
// //   g1Jam94bKarjdarNaav: '', g1Jam94bPrakar: '', g1Jam94bKhate: '', g1Jam94bRakkam: '', g1Jam94bDin1: '', g1Jam94bDin2: '',
// //   g1Kutumb95Naav: '', g1Kutumb95Prakar: '', g1Kutumb95Khate: '', g1Kutumb95Rakkam: '', g1Kutumb95Din1: '', g1Kutumb95Din2: '',
// //   g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
// //   g1Dinank: '', g1Thikan: '',

// //   g2Photo: null, g2Naav: '', g2Vay: '', g2SabasadNo: '', g2Shares: '', g2SharesRakkam: '',
// //   g2VadilNaav: '', g2VadilVay: '', g2AaiNaav: '', g2AaiVay: '',
// //   g2Patta: '', g2PinKod: '', g2Durdhvani: '', g2Mobile: '', g2Email: '',
// //   g2JageSwaarup: [], g2Kalavadhi_m: '', g2Kalavadhi_v: '', g2Vaivahik: 'विवाहित', g2Avalambun: '',
// //   g2Company: '', g2CompanyPatta: '', g2CompanyPin: '', g2CompanyTel: '', g2CompanyMobile: '', g2CompanyEmail: '',
// //   g2Vibhag: '', g2Hudda: '', g2EmpCode: '', g2Karj_m: '', g2Karj_v: '', g2Seva: '',
// //   g2MonthlyVetan: '', g2Kapat: '', g2Niwal: '',
// //   g2Vaarshik: '', g2Kharcha: '', g2NiwalVaarshik: '',
// //   g2Kutumb: '', g2KutumbType: 'मासिक',
// //   g2ShetiNaav: '', g2ShetiNaate: '',
// //   g2GaavMukkam: '', g2GaavPost: '', g2GaavTaluka: '', g2GaavJilha: '', g2GaavRajya: '', g2GaavPin: '', g2GaavDurdhvani: '', g2GaavMobile: '',
// //   g2PurvKarjPrakar: '', g2PurvKhate: '', g2PurvRakkam: '', g2PurvDin1: '', g2PurvDin2: '',
// //   g2Jam94aKarjdarNaav: '', g2Jam94aPrakar: '', g2Jam94aKhate: '', g2Jam94aRakkam: '', g2Jam94aDin1: '', g2Jam94aDin2: '',
// //   g2Jam94bKarjdarNaav: '', g2Jam94bPrakar: '', g2Jam94bKhate: '', g2Jam94bRakkam: '', g2Jam94bDin1: '', g2Jam94bDin2: '',
// //   g2Kutumb95Naav: '', g2Kutumb95Prakar: '', g2Kutumb95Khate: '', g2Kutumb95Rakkam: '', g2Kutumb95Din1: '', g2Kutumb95Din2: '',
// //   g2Bank96Naav: '', g2Bank96Shakha: '', g2Bank96Prakar: '', g2Bank96Khate: '', g2Bank96Rakkam: '', g2Bank96Din1: '', g2Bank96Din2: '',
// //   g2Dinank: '', g2Thikan: '',

// //   bizNature: '', bizType: '', bizJagaType: '', bizArea: '',
// //   bizFirmName: '', bizAddress: '', bizAddress2: '', bizPin: '', bizTel: '', bizEmail: '',
// //   bizPan: '', bizGumasta: '', bizSalesTax: '', bizVat: '', bizServiceTax: '', bizOtherLicense: '',
// //   bizLicenseYes: null, bizResidentYes: null,
// //   bizSince: '', bizExperience: '',
// //   bizAnnualIncome: '', bizAnnualExpense: '', bizNetIncome: '',
// //   bizCust1Naav: '', bizCust1Patta: '', bizCust1Patta2: '',
// //   bizCust2Naav: '', bizCust2Patta: '', bizCust2Patta2: '',
// //   bizSupp1Naav: '', bizSupp1Patta: '',
// //   bizSupp2Naav: '', bizSupp2Patta: '',
// //   bizExtra1: '', bizExtra2: '', bizExtra3: '', bizExtra4: '',

// //   insCompany: '', insAddress: '', insPolicy: '',
// //   insDurFrom_d: '', insDurFrom_m: '', insDurFrom_y: '',
// //   insDurTo_d: '', insDurTo_m: '', insDurTo_y: '',
// //   insAmount: '', insPremium: '', insPremiumType: '',
// //   insLoanYes: null, insLoanBank: '', insLoanAddress: '', insLoanAmount: '',
// //   insLoanDate_d: '', insLoanDate_m: '', insLoanDate_y: '', insLoanBalance: '',
// //   itPan: '', itSince: '',
// //   itYear1From: '', itYear1To: '', itAmount1: '', itDate1: '',
// //   itYear2From: '', itYear2To: '', itAmount2: '', itDate2: '',
// //   itYear3From: '', itYear3To: '', itAmount3: '', itDate3: '',
// //   ptNo: '', ptSince: '',
// //   ptYear1From: '', ptYear1To: '', ptAmount1: '', ptDate1: '',
// //   ptYear2From: '', ptYear2To: '', ptAmount2: '', ptDate2: '',
// //   ptYear3From: '', ptYear3To: '', ptAmount3: '', ptDate3: '',

// //   colPropType: '', colPropTypeOther: '',
// //   colAddress: '', colAddress2: '', colPin: '', colTel: '', colMobile: '',
// //   colGalaArea: '', colBuildYear: '', colCitySurvey: '', colPlot: '', colWard: '',
// //   colCompletionCert: '', colOCDate: '', colConveyanceDate: '', colHousingReg: '', colMemberNo: '',
// //   colLandArea: '', colNADate: '', colLandCitySurvey: '', colLandPlot: '', colLandWard: '',
// //   colGutNo: '', colHissaNo: '', colEast: '', colWest: '', colSouth: '', colNorth: '',
// //   colGovtVal: '', colMarketVal: '',
// //   colInsCompany: '', colInsAddress: '', colInsAddress2: '', colInsPolicy: '',
// //   colInsDurFrom_d: '', colInsDurFrom_m: '', colInsDurFrom_y: '',
// //   colInsDurTo_d: '', colInsDurTo_m: '', colInsDurTo_y: '',
// //   colInsAmount: '', colInsPremium: '',
// // };

// // // ─── Helper Components ─────────────────────────────────────────────────────
// // function TI({ label, name, data, setData, type = 'text', className = '', required = false, ...rest }) {
// //   return (
// //     <div className={`field ${className}`}>
// //       <label>{label} {required && <span style={{ color: '#ef4444' }}>*</span>}</label>
// //       <input
// //         type={type}
// //         value={data[name] || ''}
// //         onChange={e => setData(p => ({ ...p, [name]: e.target.value }))}
// //         {...rest}
// //       />
// //     </div>
// //   );
// // }

// // function TA({ label, name, data, setData, rows = 1 }) {
// //   return (
// //     <div className="field">
// //       <label>{label}</label>
// //       <textarea rows={rows} value={data[name] || ''} onChange={e => setData(p => ({ ...p, [name]: e.target.value }))} />
// //     </div>
// //   );
// // }

// // function Radio({ label, name, options, data, setData }) {
// //   return (
// //     <div className="field">
// //       <label>{label}</label>
// //       <div className="radio-group">
// //         {options.map(o => (
// //           <label key={String(o.val)} className="radio-item">
// //             <input type="radio" name={name} value={String(o.val)} checked={data[name] === o.val} onChange={() => setData(p => ({ ...p, [name]: o.val }))} />
// //             {o.label}
// //           </label>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // function CheckGroup({ label, name, options, data, setData }) {
// //   const vals = data[name] || [];
// //   return (
// //     <div className="field">
// //       <label>{label}</label>
// //       <div className="checkbox-group">
// //         {options.map(o => (
// //           <label key={o.val} className="cb-item">
// //             <input type="checkbox" checked={vals.includes(o.val)}
// //               onChange={() => setData(p => {
// //                 const cur = p[name] || [];
// //                 return { ...p, [name]: cur.includes(o.val) ? cur.filter(x => x !== o.val) : [...cur, o.val] };
// //               })} />
// //             {o.label}
// //           </label>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // function PhotoUpload({ label, name, data, setData }) {
// //   const ref = useRef();
// //   const handleFile = e => {
// //     const f = e.target.files[0];
// //     if (!f) return;
// //     const reader = new FileReader();
// //     reader.onload = ev => setData(p => ({ ...p, [name]: ev.target.result }));
// //     reader.readAsDataURL(f);
// //   };
// //   return (
// //     <div className="field" style={{ alignItems: 'flex-start' }}>
// //       <label>{label}</label>
// //       <div className="photo-upload" onClick={() => ref.current.click()}>
// //         {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span><span>फोटो / Photo</span></>}
// //       </div>
// //       <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
// //     </div>
// //   );
// // }

// // // ─── Person Block ──────────────────────────────────────────────────────────
// // function PersonBlock({ prefix, data, setData, title, lang }) {
// //   const L = (mr, en) => lang === 'mr' ? mr : en;
// //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// //     <TI label={L(mr, en)} name={prefix + name} data={data} setData={setData} type={type} {...extra} />;

// //   const jageOpts = [
// //     { val: 'स्वःमालकीचे', label: L('स्वःमालकीचे', 'Self-owned') },
// //     { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
// //     { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
// //     { val: 'कंपनी क्वार्टर्स', label: L('कंपनी क्वार्टर्स', 'Company Qtrs') },
// //     { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
// //   ];
// //   const maritalOpts = [
// //     { val: 'विवाहित', label: L('विवाहित', 'Married') },
// //     { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') },
// //   ];
// //   const incomeOpts = [
// //     { val: 'मासिक', label: L('मासिक', 'Monthly') },
// //     { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
// //   ];

// //   return (
// //     <div className="form-step-content">
// //       <div className="section">
// //         <div className="section-title"><span>■</span> {title} — {L('वैयक्तिक माहिती', 'Personal Information')}</div>
// //         <div style={{ display: 'flex', gap: 24, padding: '0 10px' }}>
// //           <PhotoUpload label={L('फोटो', 'Photo')} name={prefix + 'Photo'} data={data} setData={setData} />
// //           <div style={{ flex: 1 }}>
// //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// //               {ti('संपूर्ण नाव', 'Full Name', 'Naav', 'text', { required: true })}
// //               {ti('वय', 'Age', 'Vay', 'number')}
// //               {ti('सभासद क्रमांक', 'Member No.', 'SabasadNo')}
// //               {ti('भाग (शेअर्स) संख्या', 'Shares Count', 'Shares', 'number')}
// //               {ti('शेअर्स रक्कम ₹', 'Shares Amount ₹', 'SharesRakkam', 'number')}
// //             </div>
// //           </div>
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('वडील/पतीचे नाव', "Father/Husband's Name", 'VadilNaav')}
// //           {ti('वय', 'Age', 'VadilVay', 'number')}
// //           <div />
// //           {ti('आईचे नाव', "Mother's Name", 'AaiNaav')}
// //           {ti('वय', 'Age', 'AaiVay', 'number')}
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <TA label={L('राहण्याचा पत्ता', 'Residential Address')} name={prefix + 'Patta'} data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('पिन कोड', 'Pin Code', 'PinKod')}
// //           {ti('दूरध्वनी', 'Telephone', 'Durdhvani')}
// //           {ti('मोबाईल', 'Mobile', 'Mobile', 'text', { required: prefix === 'b' })}
// //           {ti('ई मेल', 'Email', 'Email')}
// //           {ti('अवलंबून व्यक्ती', 'Dependents', 'Avalambun', 'number')}
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <CheckGroup
// //             label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')}
// //             name={prefix + 'JageSwaarup'}
// //             options={jageOpts}
// //             data={data} setData={setData}
// //           />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('कालावधी (महिने)', 'Duration (Months)', 'Kalavadhi_m', 'number')}
// //           {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Kalavadhi_v', 'number')}
// //           <Radio label={L('वैवाहिक स्थिती', 'Marital Status')} name={prefix + 'Vaivahik'} options={maritalOpts} data={data} setData={setData} />
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('नोकरी/व्यवसायाचा तपशील', 'Job/Business Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('कंपनीचे नाव', 'Company Name', 'Company')}
// //           {ti('विभाग', 'Department', 'Vibhag')}
// //           {ti('हुद्दा', 'Designation', 'Hudda')}
// //           {ti('कर्मचारी कोड', 'Employee Code', 'EmpCode')}
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <TA label={L('कंपनीचा पत्ता', 'Company Address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('पिन कोड', 'Pin Code', 'CompanyPin')}
// //           {ti('दूरध्वनी', 'Telephone', 'CompanyTel')}
// //           {ti('मोबाईल', 'Mobile', 'CompanyMobile')}
// //           {ti('ई मेल/वेबसाईट', 'Email/Website', 'CompanyEmail')}
// //           {ti('सेवानिवृत्ती दिनांक', 'Retirement Date', 'Seva', 'date')}
// //           <div />
// //           {ti('कालावधी (महिने)', 'Duration (Months)', 'Karj_m', 'number')}
// //           {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Karj_v', 'number')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('उत्पन्नाचा तपशील', 'Income Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('एकूण मासिक वेतन ₹', 'Monthly Salary ₹', 'MonthlyVetan', 'number')}
// //           {ti('एकूण कपात ₹', 'Deductions ₹', 'Kapat', 'number')}
// //           {ti('निव्वळ वेतन ₹', 'Net Salary ₹', 'Niwal', 'number')}
// //           {ti('वार्षिक उत्पन्न ₹', 'Annual Income ₹', 'Vaarshik', 'number')}
// //           {ti('एकूण खर्च ₹', 'Total Expenses ₹', 'Kharcha', 'number')}
// //           {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'NiwalVaarshik', 'number')}
// //           {ti('कुटुंब निव्वळ उत्पन्न ₹', 'Family Net Income ₹', 'Kutumb', 'number')}
// //           <Radio label={L('उत्पन्न कालावधी', 'Income Period')} name={prefix + 'KutumbType'} options={incomeOpts} data={data} setData={setData} />
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('घर/शेती व गावचा पत्ता', 'Property & Village Address')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('घर/शेती मालकाचे नाव', 'Property Owner Name', 'ShetiNaav')}
// //           {ti('नाते', 'Relation', 'ShetiNaate')}
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('मुक्काम', 'Village/Mukkam', 'GaavMukkam')}
// //           {ti('पोस्ट', 'Post', 'GaavPost')}
// //           {ti('तालुका', 'Taluka', 'GaavTaluka')}
// //           {ti('जिल्हा', 'District', 'GaavJilha')}
// //           {ti('राज्य', 'State', 'GaavRajya')}
// //           {ti('पिन कोड', 'Pin Code', 'GaavPin')}
// //           {ti('दूरध्वनी', 'Telephone', 'GaavDurdhvani')}
// //           {ti('मोबाईल', 'Mobile', 'GaavMobile')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('मागील कर्जाचा तपशील (९३ - ९६)', 'Previous Loan Details (93-96)')}</div>
// //         <div className="sub-card">
// //           <div className="sub-card-title">९३. {L('संस्थेकडून पूर्वी कर्ज', 'Previous Loan from Institution')}</div>
// //           <div className="field-grid cols-3" style={{ padding: 0 }}>
// //             {ti('कर्ज प्रकार', 'Loan Type', 'PurvKarjPrakar')}
// //             {ti('खाते क्र.', 'A/C No.', 'PurvKhate')}
// //             {ti('रक्कम ₹', 'Amount ₹', 'PurvRakkam', 'number')}
// //             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'PurvDin1', 'date')}
// //             {ti('कर्ज परतफेडीचा दिनांक', 'Repayment Date', 'PurvDin2', 'date')}
// //           </div>
// //         </div>

// //         <div className="sub-card">
// //           <div className="sub-card-title">९४. {L('जामिनदार असल्यास तपशील', 'As Guarantor Details')}</div>
// //           {[
// //             { key: 'Jam94a', mr: 'अ', en: 'A' },
// //             { key: 'Jam94b', mr: 'ब', en: 'B' },
// //           ].map(item => (
// //             <div key={item.key} style={{ marginBottom: 12 }}>
// //               <div style={{ fontSize: 12, fontWeight: 700, color: '#0e1a40', marginBottom: 6 }}>
// //                 {lang === 'mr' ? item.mr : item.en})
// //               </div>
// //               <div className="field-grid cols-3" style={{ padding: 0 }}>
// //                 {ti('कर्जदाराचे नाव', "Borrower's Name", item.key + 'KarjdarNaav')}
// //                 {ti('कर्ज प्रकार', 'Loan Type', item.key + 'Prakar')}
// //                 {ti('खाते क्र.', 'A/C No.', item.key + 'Khate')}
// //                 {ti('रक्कम ₹', 'Amount ₹', item.key + 'Rakkam', 'number')}
// //                 {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', item.key + 'Din1', 'date')}
// //                 {ti('परतफेडीचा दिनांक', 'Repayment Date', item.key + 'Din2', 'date')}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="sub-card">
// //           <div className="sub-card-title">९५. {L('कुटुंब सदस्यांनी घेतलेले कर्ज', 'Family Member Loans')}</div>
// //           <div className="field-grid cols-3" style={{ padding: 0 }}>
// //             {ti('नाव', 'Name', 'Kutumb95Naav')}
// //             {ti('कर्ज प्रकार', 'Loan Type', 'Kutumb95Prakar')}
// //             {ti('खाते क्र.', 'A/C No.', 'Kutumb95Khate')}
// //             {ti('रक्कम ₹', 'Amount ₹', 'Kutumb95Rakkam', 'number')}
// //             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Kutumb95Din1', 'date')}
// //             {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Kutumb95Din2', 'date')}
// //           </div>
// //         </div>

// //         <div className="sub-card">
// //           <div className="sub-card-title">९६. {L('इतर बँक/संस्थेकडून कर्ज', 'Loans from Other Banks/Institutions')}</div>
// //           <div className="field-grid cols-3" style={{ padding: 0 }}>
// //             {ti('बँक/संस्थेचे नाव', 'Bank/Institution Name', 'Bank96Naav')}
// //             {ti('शाखा', 'Branch', 'Bank96Shakha')}
// //             {ti('कर्ज प्रकार', 'Loan Type', 'Bank96Prakar')}
// //             {ti('खाते क्र.', 'A/C No.', 'Bank96Khate')}
// //             {ti('रक्कम ₹', 'Amount ₹', 'Bank96Rakkam', 'number')}
// //             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Bank96Din1', 'date')}
// //             {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Bank96Din2', 'date')}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Business Details Block ────────────────────────────────────────────────
// // function BusinessDetailsBlock({ data, setData, lang }) {
// //   const L = (mr, en) => lang === 'mr' ? mr : en;
// //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// //     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

// //   const bizTypeOpts = [
// //     { val: 'पब्लिक लि.', label: L('पब्लिक लि.', 'Public Ltd.') },
// //     { val: 'प्रा. लि.', label: L('प्रा. लि.', 'Pvt. Ltd.') },
// //     { val: 'भागीदारी', label: L('भागीदारी', 'Partnership') },
// //     { val: 'खाजगी', label: L('खाजगी', 'Proprietary') },
// //     { val: 'लापारी', label: L('लापारी', 'Trade') },
// //     { val: 'शेती', label: L('शेती', 'Agriculture') },
// //     { val: 'इतर', label: L('इतर', 'Other') },
// //   ];
// //   const bizJagaOpts = [
// //     { val: 'स्व:मालकीची', label: L('स्व:मालकीची', 'Self-owned') },
// //     { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
// //     { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
// //     { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
// //     { val: 'लिजवर', label: L('लिजवर', 'Lease') },
// //   ];

// //   return (
// //     <div className="form-step-content">
// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('अर्जदाराच्या व्यवसायाची माहिती', "Applicant's Business Information")}</div>
// //         <div className="field-grid cols-1">
// //           <TA label={L('व्यवसायाचे कामकाजाचे स्वरूप', 'Nature of Business Work')} name="bizNature" data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <Radio label={L('व्यवसायाचे स्वरूप', 'Business Type')} name="bizType" options={bizTypeOpts} data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <Radio label={L('व्यवसायाच्या जागेचे स्वरूप (अ)', 'Business Premises Type (a)')} name="bizJagaType" options={bizJagaOpts} data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'bizArea', 'number')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('कंपनी/फर्म माहिती', 'Company/Firm Information')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('कंपनी/फर्मचे नाव', 'Company/Firm Name', 'bizFirmName')}
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="bizAddress" data={data} setData={setData} />
// //           <TA label="" name="bizAddress2" data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('पिन कोड', 'Pin Code', 'bizPin')}
// //           {ti('दूरध्वनी/मोबाईल', 'Tel/Mobile', 'bizTel')}
// //           {ti('ई मेल आयडी', 'Email ID', 'bizEmail')}
// //           {ti('पॅन कार्ड क्र.', 'PAN Card No.', 'bizPan')}
// //           {ti('गुमास्ता लायसन्स क्र.', 'Gumasta License No.', 'bizGumasta')}
// //           {ti('विक्रीकर क्र.', 'Sales Tax No.', 'bizSalesTax')}
// //           {ti('व्हॅट (VAT) क्र.', 'VAT No.', 'bizVat')}
// //           {ti('सर्व्हिस टॅक्स क्र.', 'Service Tax No.', 'bizServiceTax')}
// //           {ti('इतर लायसन्स', 'Other Licenses', 'bizOtherLicense')}
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           <Radio
// //             label={L('सर्व लायसन्स आहेत काय?', 'All Licenses Available?')}
// //             name="bizLicenseYes"
// //             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
// //             data={data} setData={setData}
// //           />
// //           <Radio
// //             label={L('लघुउद्योग/वाहन विभागाचे रहिवासी?', 'Small Industry/Transport Resident?')}
// //             name="bizResidentYes"
// //             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
// //             data={data} setData={setData}
// //           />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('व्यवसाय केव्हापासून?', 'Business Running Since', 'bizSince')}
// //           {ti('व्यवसायाचा अनुभव', 'Business Experience', 'bizExperience')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('वार्षिक उत्पन्न तपशील', 'Annual Income Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('एकूण वार्षिक उत्पन्न ₹', 'Total Annual Income ₹', 'bizAnnualIncome', 'number')}
// //           {ti('एकूण वार्षिक खर्च ₹', 'Total Annual Expenses ₹', 'bizAnnualExpense', 'number')}
// //           {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'bizNetIncome', 'number')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('नियमित ग्राहक व पुरवठादार', 'Regular Customers & Suppliers')}</div>
// //         {[1, 2].map(i => (
// //           <div className="sub-card" key={`cust${i}`}>
// //             <div className="sub-card-title">{L(`ग्राहक ${i}`, `Customer ${i}`)}</div>
// //             <div className="field-grid cols-1" style={{ padding: 0 }}>
// //               {ti('नाव', 'Name', `bizCust${i}Naav`)}
// //               <TA label={L('पत्ता', 'Address')} name={`bizCust${i}Patta`} data={data} setData={setData} />
// //             </div>
// //           </div>
// //         ))}
// //         {[1, 2].map(i => (
// //           <div className="sub-card" key={`supp${i}`}>
// //             <div className="sub-card-title">{L(`पुरवठादार ${i}`, `Supplier ${i}`)}</div>
// //             <div className="field-grid cols-1" style={{ padding: 0 }}>
// //               {ti('नाव', 'Name', `bizSupp${i}Naav`)}
// //               <TA label={L('पत्ता', 'Address')} name={`bizSupp${i}Patta`} data={data} setData={setData} />
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Insurance & Tax Block ─────────────────────────────────────────────────
// // function InsuranceTaxBlock({ data, setData, lang }) {
// //   const L = (mr, en) => lang === 'mr' ? mr : en;
// //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// //     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

// //   const yearRows = (prefix, labelKey) => (
// //     <div className="sub-card">
// //       <div className="sub-card-title">{labelKey}</div>
// //       {[1, 2, 3].map(i => (
// //         <div className="field-grid cols-3" style={{ padding: 0, marginBottom: 8 }} key={i}>
// //           {ti('सन (From)', 'Year From', `${prefix}Year${i}From`)}
// //           {ti('ते (To)', 'Year To', `${prefix}Year${i}To`)}
// //           {ti('रक्कम ₹', 'Amount ₹', `${prefix}Amount${i}`, 'number')}
// //           {ti('दिनांक', 'Filing Date', `${prefix}Date${i}`, 'date')}
// //         </div>
// //       ))}
// //     </div>
// //   );

// //   return (
// //     <div className="form-step-content">
// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('जीवन विमा तपशील', 'Life Insurance Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('विमा कंपनीचे नाव', 'Insurance Company', 'insCompany')}
// //           {ti('संपूर्ण पत्ता', 'Full Address', 'insAddress')}
// //           {ti('पॉलिसी नंबर', 'Policy No.', 'insPolicy')}
// //           {ti('विमा कालावधी (From)', 'Policy From', 'insDurFrom_d', 'date')}
// //           {ti('विमा कालावधी (To)', 'Policy To', 'insDurTo_d', 'date')}
// //           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'insAmount', 'number')}
// //           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'insPremium', 'number')}
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <Radio
// //             label={L('हप्ता भरण्याचा प्रकार', 'Premium Payment Type')}
// //             name="insPremiumType"
// //             options={[
// //               { val: 'मासिक', label: L('मासिक', 'Monthly') },
// //               { val: 'त्रैमासिक', label: L('त्रैमासिक', 'Quarterly') },
// //               { val: 'अर्ध वार्षिक', label: L('अर्ध वार्षिक', 'Half-yearly') },
// //               { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
// //             ]}
// //             data={data} setData={setData}
// //           />
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('पॉलिसी तारणावर कर्ज', 'Loan Against Insurance Policy')}</div>
// //         <div className="field-grid cols-1">
// //           <Radio
// //             label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
// //             name="insLoanYes"
// //             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
// //             data={data} setData={setData}
// //           />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'insLoanBank')}
// //           {ti('संपूर्ण पत्ता', 'Full Address', 'insLoanAddress')}
// //           {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'insLoanAmount', 'number')}
// //           {ti('कर्ज दिनांक', 'Loan Date', 'insLoanDate_d', 'date')}
// //           {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'insLoanBalance', 'number')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('आयकर (Income Tax) तपशील', 'Income Tax Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('पॅन कार्ड नंबर', 'PAN Card No.', 'itPan')}
// //           {ti('आयकर भरणा केव्हापासून? (सन)', 'IT Filing Since (Year)', 'itSince')}
// //         </div>
// //         <div style={{ marginTop: 12 }}>
// //           {yearRows('it', L('आयकर वर्षनिहाय तपशील', 'Income Tax Year-wise Details'))}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('व्यवसाय कर (Professional Tax) तपशील', 'Professional Tax Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('प्रोफेशनल टॅक्स नंबर', 'Professional Tax No.', 'ptNo')}
// //           {ti('PT भरणा केव्हापासून? (सन)', 'PT Filing Since (Year)', 'ptSince')}
// //         </div>
// //         <div style={{ marginTop: 12 }}>
// //           {yearRows('pt', L('व्यवसाय कर वर्षनिहाय तपशील', 'PT Year-wise Details'))}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('व्यवसाया विषयी अतिरिक्त माहिती', 'Additional Business Information')}</div>
// //         <div className="field-grid cols-1">
// //           {[1, 2, 3, 4].map(i => (
// //             <TI key={i} label={`${i}.`} name={`bizExtra${i}`} data={data} setData={setData} />
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Collateral Block ──────────────────────────────────────────────────────
// // function CollateralBlock({ data, setData, lang }) {
// //   const L = (mr, en) => lang === 'mr' ? mr : en;
// //   const ti = (mr, en, name, type = 'text', extra = {}) =>
// //     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

// //   const propTypeOpts = [
// //     { val: 'गाळा', label: L('गाळा', 'Shop/Gala') },
// //     { val: 'फ्लॅट', label: L('फ्लॅट', 'Flat') },
// //     { val: 'अकृषक शेत जमीन', label: L('अकृषक शेत जमीन', 'Non-agri Land') },
// //     { val: 'शेत जमीन', label: L('शेत जमीन', 'Agri Land') },
// //     { val: 'इतर', label: L('इतर', 'Other') },
// //   ];

// //   return (
// //     <div className="form-step-content">
// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('तारण मिळकतीचा तपशील', 'Collateral Property Details')}</div>
// //         <div className="field-grid cols-1">
// //           <Radio label={L('मिळकतीचे स्वरूप', 'Property Type')} name="colPropType" options={propTypeOpts} data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <TA label={L('मिळकतीचा संपूर्ण पत्ता', 'Full Address of Property')} name="colAddress" data={data} setData={setData} />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           {ti('पिन कोड', 'Pin Code', 'colPin')}
// //           {ti('दूरध्वनी क्र.', 'Telephone No.', 'colTel')}
// //           {ti('मोबाईल क्र.', 'Mobile No.', 'colMobile')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('गाळा/फ्लॅट तपशील', 'Shop/Flat Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'colGalaArea')}
// //           {ti('इमारत बांधकाम वर्ष', 'Construction Year', 'colBuildYear')}
// //           {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colCitySurvey')}
// //           {ti('प्लॉट नंबर', 'Plot No.', 'colPlot')}
// //           {ti('वॉर्ड नंबर', 'Ward No.', 'colWard')}
// //           {ti('बांधकाम पूर्णत्वाचा दाखला दि.', 'Completion Certificate Date', 'colCompletionCert', 'date')}
// //           {ti('ओ. सी. दिनांक', 'OC Date', 'colOCDate', 'date')}
// //           {ti('कनव्हेन्स डिड दिनांक', 'Conveyance Deed Date', 'colConveyanceDate', 'date')}
// //           {ti('हौसिंग सोसा. रजि. नं.', 'Housing Soc. Reg. No.', 'colHousingReg')}
// //           {ti('सभासद नंबर', 'Member No.', 'colMemberNo')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('अकृषक/शेत जमीन तपशील', 'Non-agri/Agri Land Details')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('क्षेत्र (हेक्टर-आर)', 'Area (Hectare-Are)', 'colLandArea')}
// //           {ti('एन. ए. ऑर्डर दिनांक', 'NA Order Date', 'colNADate', 'date')}
// //           {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colLandCitySurvey')}
// //           {ti('प्लॉट नंबर', 'Plot No.', 'colLandPlot')}
// //           {ti('वॉर्ड नंबर', 'Ward No.', 'colLandWard')}
// //           {ti('गट नंबर', 'Gut No.', 'colGutNo')}
// //           {ti('हिस्सा नंबर', 'Hissa No.', 'colHissaNo')}
// //           {ti('पूर्वेस (East Boundary)', 'East Boundary', 'colEast')}
// //           {ti('पश्चिमेस (West Boundary)', 'West Boundary', 'colWest')}
// //           {ti('दक्षिणेस (South Boundary)', 'South Boundary', 'colSouth')}
// //           {ti('उत्तरेस (North Boundary)', 'North Boundary', 'colNorth')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('मिळकतीची किंमत', 'Property Valuation')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹', 'colGovtVal', 'number')}
// //           {ti('बाजारभाव ₹', 'Market Value ₹', 'colMarketVal', 'number')}
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('तारण मिळकतीचा विमा', 'Collateral Property Insurance')}</div>
// //         <div className="field-grid cols-3">
// //           {ti('विमा कंपनीचे नाव', 'Insurance Company', 'colInsCompany')}
// //           {ti('संपूर्ण पत्ता', 'Full Address', 'colInsAddress')}
// //           {ti('पॉलिसी नंबर', 'Policy No.', 'colInsPolicy')}
// //           {ti('विमा कालावधी (From)', 'Policy From', 'colInsDurFrom_d', 'date')}
// //           {ti('विमा कालावधी (To)', 'Policy To', 'colInsDurTo_d', 'date')}
// //           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'colInsAmount', 'number')}
// //           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'colInsPremium', 'number')}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Main Component ────────────────────────────────────────────────────────
// // export default function BusinessLoanForm() {
// //   // ── Pure local state for language — NO i18n dependency ──
// //   const [lang, setLang] = useState('mr');
// //   const [step, setStep] = useState(0);
// //   const [data, setData] = useState(initState);
// //   const [showPreview, setShowPreview] = useState(false);

// //   const L = (mr, en) => lang === 'mr' ? mr : en;

// //   const stepsList = [
// //     L('मूलभूत माहिती', 'Basic Information'),
// //     L('कर्जदाराची माहिती', "Borrower's Information"),
// //     L('जामिनदार क्र. १', 'Guarantor No. 1'),
// //     L('जामिनदार क्र. २', 'Guarantor No. 2'),
// //     L('व्यवसायाची माहिती', 'Business Information'),
// //     L('विमा व करविषयक माहिती', 'Insurance & Tax Information'),
// //     L('तारण मिळकत', 'Collateral Property'),
// //     L('सारांश व सबमिट', 'Review & Submit'),
// //   ];

// //   // Persistence
// //   useEffect(() => {
// //     try {
// //       const saved = localStorage.getItem('bl_form_draft');
// //       if (saved) {
// //         const parsed = JSON.parse(saved);
// //         setData(p => ({ ...p, ...parsed }));
// //       }
// //     } catch (e) { console.error("Error loading draft", e); }
// //   }, []);

// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       localStorage.setItem('bl_form_draft', JSON.stringify(data));
// //     }, 1000);
// //     return () => clearTimeout(timer);
// //   }, [data]);

// //   // ── Language toggle — pure React state, no i18n ──
// //   const toggleLang = (l) => {
// //     setLang(l);
// //     // Update akshari if loan amount exists
// //     if (data.karjRakkam) {
// //       const fn = l === 'mr' ? numberToWordsMr : numberToWordsEn;
// //       setData(p => ({ ...p, akshari: fn(p.karjRakkam) }));
// //     }
// //   };

// //   const handleRakkam = e => {
// //     const v = e.target.value;
// //     const fn = lang === 'mr' ? numberToWordsMr : numberToWordsEn;
// //     setData(p => ({ ...p, karjRakkam: v, akshari: fn(v) }));
// //   };

// //   const next = () => { setStep(s => Math.min(s + 1, stepsList.length - 1)); window.scrollTo(0, 0); };
// //   const prev = () => { setStep(s => Math.max(s - 1, 0)); window.scrollTo(0, 0); };

// //   const addGuarantor = () => {
// //     setData(p => ({
// //       ...p,
// //       extraGuarantors: [...(p.extraGuarantors || []), { id: Date.now(), naav: '', vay: '' }]
// //     }));
// //   };
// //   const removeGuarantor = (id) => {
// //     setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.filter(g => g.id !== id) }));
// //   };

// //   const handleSubmit = () => {
// //     localStorage.removeItem('bl_form_draft');
// //     setStep(0);
// //     setData(initState);
// //     alert(L('व्यवसाय कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Business loan application submitted successfully!'));
// //   };

// //   const totalGuarantors = 2 + (data.extraGuarantors || []).length;

// //   const stepContent = [
// //     // ── STEP 1: Basic Info ──
// //     <div key={0}>
// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('मूलभूत माहिती', 'Basic Information')}</div>
// //         <div className="field-grid cols-3">
// //           <TI label={L('दिनांक', 'Date')} name="dinank" data={data} setData={setData} type="date" />
// //           <TI label={L('सभासद क्र.', 'Member No.')} name="saCra" data={data} setData={setData} />
// //           <TI label={L('कर्ज खाते क्र.', 'Loan A/C No.')} name="karjKhate" data={data} setData={setData} />
// //           <TI label={L('शाखा', 'Branch')} name="shakha" data={data} setData={setData} />
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('कर्जाचा तपशील', 'Loan Details')}</div>
// //         <div className="field-grid cols-3">
// //           <TI label={L('अर्जदाराचे नाव', "Applicant's Name")} name="arjdarNaav" data={data} setData={setData} required />
// //           <TI label={L('वय', 'Age')} name="arjdarVay" data={data} setData={setData} type="number" />
// //           <div />
// //           <div className="field">
// //             <label>{L('कर्ज रक्कम ₹', 'Loan Amount ₹')} <span style={{ color: '#ef4444' }}>*</span></label>
// //             <input type="number" value={data.karjRakkam || ''} onChange={handleRakkam} />
// //           </div>
// //           <div className="field" style={{ gridColumn: 'span 2' }}>
// //             <label>{L('अक्षरी', 'In Words')}</label>
// //             <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
// //           </div>
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           <TI label={L('परतफेड कालावधी (महिने)', 'Repayment Period (Months)')} name="paratfedKalavadhi" data={data} setData={setData} type="number" />
// //           <TI label={L('पहिला हप्ता (महिन्यांनंतर)', 'First Installment (after months)')} name="pahilaHapta" data={data} setData={setData} type="number" />
// //           <TI label={L('हप्ता तारीख', 'Installment Date')} name="tarikh" data={data} setData={setData} type="number" />
// //         </div>
// //         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
// //           <TA label={L('कर्ज उद्देश/कारण', 'Loan Purpose/Reason')} name="karan" data={data} setData={setData} rows={2} />
// //         </div>
// //         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
// //           <Radio
// //             label={L('वैवाहिक स्थिती', 'Marital Status')}
// //             name="vaivahik"
// //             options={[{ val: 'विवाहित', label: L('विवाहित', 'Married') }, { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') }]}
// //             data={data} setData={setData}
// //           />
// //           <TI label={L('अवलंबून व्यक्ती', 'Dependents')} name="avalambun" data={data} setData={setData} type="number" />
// //         </div>
// //       </div>

// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('जामिनदारांची माहिती', 'Guarantors Information')}</div>
// //         <div className="field-grid cols-1">
// //           <div className="sub-card">
// //             <div className="sub-card-title">१) {L('जामिनदार', 'Guarantor')}</div>
// //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// //               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen1Naav" data={data} setData={setData} />
// //               <TI label={L('वय', 'Age')} name="jameen1Vay" data={data} setData={setData} type="number" />
// //             </div>
// //           </div>
// //           <div className="sub-card">
// //             <div className="sub-card-title">२) {L('जामिनदार', 'Guarantor')}</div>
// //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// //               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen2Naav" data={data} setData={setData} />
// //               <TI label={L('वय', 'Age')} name="jameen2Vay" data={data} setData={setData} type="number" />
// //             </div>
// //           </div>
// //           <div className="sub-card">
// //             <div className="sub-card-title">३) {L('जामिनदार', 'Guarantor')}</div>
// //             <div className="field-grid cols-3" style={{ padding: 0 }}>
// //               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen3Naav" data={data} setData={setData} />
// //               <TI label={L('वय', 'Age')} name="jameen3Vay" data={data} setData={setData} type="number" />
// //             </div>
// //           </div>

// //           {(data.extraGuarantors || []).map((g, idx) => (
// //             <div className="sub-card" key={g.id}>
// //               <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
// //                 <span>{idx + 4}) {L('जामिनदार', 'Guarantor')}</span>
// //                 <button className="bl-delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
// //                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
// //                 </button>
// //               </div>
// //               <div className="field-grid cols-3" style={{ padding: 0 }}>
// //                 <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={`exG_naav_${g.id}`} data={data} setData={setData} />
// //                 <TI label={L('वय', 'Age')} name={`exG_vay_${g.id}`} data={data} setData={setData} type="number" />
// //               </div>
// //             </div>
// //           ))}

// //           <button className="bl-add-guarantor-link" onClick={addGuarantor}>
// //             <span style={{ fontSize: 18 }}>+</span> {L('जामिनदार जोडा', 'Add Guarantor')}
// //           </button>

// //           {totalGuarantors > 0 && (
// //             <div style={{ fontSize: 11, color: '#64748b', marginTop: 8, padding: '6px 12px', background: '#f0f4ff', borderRadius: 4 }}>
// //               ℹ️ {L(`एकूण ${totalGuarantors} जामिनदारांचे स्वतंत्र फॉर्म (पान) प्रिंटमध्ये समाविष्ट होतील.`, `Total ${totalGuarantors} guarantor detail pages will be included in the print.`)}
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>,

// //     // ── STEP 2: Borrower ──
// //     <PersonBlock key={1} prefix="b" data={data} setData={setData} title={L('कर्जदाराची माहिती', "Borrower's Information")} lang={lang} />,

// //     // ── STEP 3: Guarantor 1 ──
// //     <PersonBlock key={2} prefix="g1" data={data} setData={setData} title={L('जामिनदार क्रमांक १ ची माहिती', 'Guarantor No. 1 Information')} lang={lang} />,

// //     // ── STEP 4: Guarantor 2 ──
// //     <PersonBlock key={3} prefix="g2" data={data} setData={setData} title={L('जामिनदार क्रमांक २ ची माहिती', 'Guarantor No. 2 Information')} lang={lang} />,

// //     // ── STEP 5: Business Details ──
// //     <BusinessDetailsBlock key={4} data={data} setData={setData} lang={lang} />,

// //     // ── STEP 6: Insurance & Tax ──
// //     <InsuranceTaxBlock key={5} data={data} setData={setData} lang={lang} />,

// //     // ── STEP 7: Collateral ──
// //     <CollateralBlock key={6} data={data} setData={setData} lang={lang} />,

// //     // ── STEP 8: Review ──
// //     <div key={7}>
// //       <div className="section">
// //         <div className="section-title"><span>■</span> {L('सारांश', 'Review Summary')}</div>
// //         {[
// //           {
// //             title: L('मूलभूत माहिती', 'Basic Info'),
// //             items: [
// //               [L('अर्जदाराचे नाव', "Applicant's Name"), data.arjdarNaav],
// //               [L('कर्ज रक्कम ₹', 'Loan Amount ₹'), data.karjRakkam],
// //               [L('कर्ज उद्देश', 'Loan Purpose'), data.karan],
// //               [L('परतफेड कालावधी', 'Repayment Period'), data.paratfedKalavadhi ? `${data.paratfedKalavadhi} ${L('महिने', 'months')}` : ''],
// //             ]
// //           },
// //           {
// //             title: L('कर्जदाराची माहिती', "Borrower's Info"),
// //             items: [
// //               [L('नाव', 'Name'), data.bNaav],
// //               [L('मोबाईल', 'Mobile'), data.bMobile],
// //               [L('मासिक वेतन', 'Monthly Salary'), data.bMonthlyVetan],
// //             ]
// //           },
// //           {
// //             title: L('जामिनदार क्र. १', 'Guarantor No. 1'),
// //             items: [
// //               [L('नाव', 'Name'), data.g1Naav],
// //               [L('मोबाईल', 'Mobile'), data.g1Mobile],
// //             ]
// //           },
// //           {
// //             title: L('जामिनदार क्र. २', 'Guarantor No. 2'),
// //             items: [
// //               [L('नाव', 'Name'), data.g2Naav],
// //               [L('मोबाईल', 'Mobile'), data.g2Mobile],
// //             ]
// //           },
// //           {
// //             title: L('व्यवसायाची माहिती', 'Business Info'),
// //             items: [
// //               [L('फर्म नाव', 'Firm Name'), data.bizFirmName],
// //               [L('व्यवसायाचे स्वरूप', 'Business Type'), data.bizType],
// //               [L('निव्वळ वार्षिक उत्पन्न', 'Net Annual Income'), data.bizNetIncome],
// //             ]
// //           },
// //           {
// //             title: L('तारण मिळकत', 'Collateral'),
// //             items: [
// //               [L('मिळकतीचे स्वरूप', 'Property Type'), data.colPropType],
// //               [L('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹'), data.colGovtVal],
// //               [L('बाजारभाव ₹', 'Market Value ₹'), data.colMarketVal],
// //             ]
// //           },
// //         ].map(sec => (
// //           <div key={sec.title} className="review-section">
// //             <h3>{sec.title}</h3>
// //             <div className="review-grid">
// //               {sec.items.map(([l, v]) => (
// //                 <div key={l} className="review-item">
// //                   <div className="rv-label">{l}</div>
// //                   <div className="rv-val">{v || '—'}</div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //       <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center' }}>
// //         <button className="bl-btn bl-btn-secondary" onClick={handleSubmit}>{L('सबमिट', 'Submit')}</button>
// //         <button className="bl-btn bl-btn-primary" onClick={() => setShowPreview(true)}>{L('प्रिंट प्रीव्ह्यू', 'Print Preview')}</button>
// //       </div>
// //     </div>,
// //   ];

// //   // ── Preview Mode ──
// //   if (showPreview) {
// //     return (
// //       <div className="business-loan-wrapper preview-mode">
// //         <div className="bl-preview-toolbar no-print">
// //           <button className="bl-btn bl-btn-secondary" onClick={() => setShowPreview(false)}>← {L('फॉर्मकडे परत', 'Back to Form')}</button>
// //           <div className="bl-preview-title">{L('व्यवसाय कर्ज - प्रिंट प्रीव्ह्यू', 'Business Loan - Print Preview')}</div>
// //           <button className="bl-btn bl-btn-primary" onClick={() => window.print()}>{L('प्रिंट करा', 'Print')}</button>
// //         </div>
// //         <div className="bl-preview-content">
// //           <div className="bl-print-area-wrapper">
// //             <BusinessLoanPrint data={data} clientInfo={{}} lang={lang} />
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // ── Form Mode ──
// //   return (
// //     <div className="business-loan-wrapper no-print">
// //       {/* Progress Bar */}
// //       <div className="bl-progress-bar">
// //         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
// //           <div className="bl-progress-pill">{step + 1} / {stepsList.length}</div>
// //           <div className="bl-progress-label">{stepsList[step]}</div>
// //         </div>
// //         <div className="bl-lang-switcher">
// //           <button
// //             className={`bl-lang-btn ${lang === 'en' ? 'active' : ''}`}
// //             onClick={() => toggleLang('en')}
// //           >
// //             EN
// //           </button>
// //           <button
// //             className={`bl-lang-btn ${lang === 'mr' ? 'active' : ''}`}
// //             onClick={() => toggleLang('mr')}
// //           >
// //             मराठी
// //           </button>
// //         </div>
// //       </div>

// //       <div className="form-container">
// //         <div className="form-card">
// //           <div className="form-body">{stepContent[step]}</div>
// //           <div className="nav-bar">
// //             <button className={`bl-btn bl-btn-secondary ${step === 0 ? 'bl-btn-disabled' : ''}`} onClick={prev} disabled={step === 0}>
// //               {L('मागे', 'Back')}
// //             </button>
// //             <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
// //               {L('पान', 'Page')} {step + 1} / {stepsList.length}
// //             </div>
// //             {step < stepsList.length - 1 ? (
// //               <button className="bl-btn bl-btn-primary" onClick={next}>{L('जतन करा व पुढे', 'Save & Next')}</button>
// //             ) : (
// //               <div style={{ width: 100 }} />
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState, useRef, useEffect } from "react";
// import './Businessloanform.css';
// import BusinessLoanPrint from "./Businessloanprint";
// import {
//   saveStep1, updateStep1,
//   saveStep2, saveStep3, saveStep4,
//   saveExtraGuarantor,
//   saveStep5, saveStep6, saveStep7,
//   submitApplication,
// } from '../../services/Businessloanapi';
// // ─── Number to Words ───────────────────────────────────────────────────────
// const onesMr = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहेतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस', 'एकेचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी', 'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव'];

// function numberToWordsMr(n) {
//   if (!n || isNaN(n)) return '';
//   n = parseInt(n);
//   if (n === 0) return 'शून्य';
//   let result = '';
//   if (n >= 10000000) { result += numberToWordsMr(Math.floor(n / 10000000)) + ' कोटी '; n %= 10000000; }
//   if (n >= 100000) { result += numberToWordsMr(Math.floor(n / 100000)) + ' लाख '; n %= 100000; }
//   if (n >= 1000) { result += numberToWordsMr(Math.floor(n / 1000)) + ' हजार '; n %= 1000; }
//   if (n >= 100) { result += onesMr[Math.floor(n / 100)] + ' शे '; n %= 100; }
//   if (n > 0) result += onesMr[n] + ' ';
//   return result.trim() + ' रुपये फक्त';
// }

// const onesEn = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
// const tensEn = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

// function numberToWordsEn(n) {
//   if (!n || isNaN(n)) return '';
//   n = parseInt(n);
//   if (n === 0) return 'Zero';
//   const convert = (num) => {
//     let res = '';
//     if (num >= 10000000) { res += convert(Math.floor(num / 10000000)) + ' Crore '; num %= 10000000; }
//     if (num >= 100000) { res += convert(Math.floor(num / 100000)) + ' Lakh '; num %= 100000; }
//     if (num >= 1000) { res += convert(Math.floor(num / 1000)) + ' Thousand '; num %= 1000; }
//     if (num >= 100) { res += onesEn[Math.floor(num / 100)] + ' Hundred '; num %= 100; }
//     if (num > 0) {
//       if (num < 20) res += onesEn[num];
//       else { res += tensEn[Math.floor(num / 10)]; if (num % 10 > 0) res += ' ' + onesEn[num % 10]; }
//     }
//     return res.trim();
//   };
//   return convert(n) + ' Rupees Only';
// }

// // ─── Initial State ─────────────────────────────────────────────────────────
// const initState = {
//   dinank: '', saCra: '', karjKhate: '', shakha: '',
//   arjdarNaav: '', arjdarVay: '',
//   karjRakkam: '', akshari: '',
//   paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
//   karan: '',
//   vaivahik: 'विवाहित', avalambun: '',
//   jameen1Naav: '', jameen1Vay: '',
//   jameen2Naav: '', jameen2Vay: '',
//   jameen3Naav: '', jameen3Vay: '',
//   extraGuarantors: [],
//   thikan: '',

//   bPhoto: null, bNaav: '', bVay: '', bSabasadNo: '', bShares: '', bSharesRakkam: '',
//   bVadilNaav: '', bVadilVay: '', bAaiNaav: '', bAaiVay: '',
//   bPatta: '', bPinKod: '', bDurdhvani: '', bMobile: '', bEmail: '',
//   bJageSwaarup: [], bKalavadhi_m: '', bKalavadhi_v: '', bVaivahik: 'विवाहित', bAvalambun: '',
//   bCompany: '', bCompanyPatta: '', bCompanyPin: '', bCompanyTel: '', bCompanyMobile: '', bCompanyEmail: '',
//   bVibhag: '', bHudda: '', bEmpCode: '', bKarj_m: '', bKarj_v: '', bSeva: '',
//   bMonthlyVetan: '', bKapat: '', bNiwal: '',
//   bVaarshik: '', bKharcha: '', bNiwalVaarshik: '',
//   bKutumb: '', bKutumbType: 'मासिक',
//   bShetiNaav: '', bShetiNaate: '',
//   bGaavMukkam: '', bGaavPost: '', bGaavTaluka: '', bGaavJilha: '', bGaavRajya: '', bGaavPin: '', bGaavDurdhvani: '', bGaavMobile: '',
//   bPurvKarjPrakar: '', bPurvKhate: '', bPurvRakkam: '', bPurvDin1: '', bPurvDin2: '',
//   bJam94aKarjdarNaav: '', bJam94aPrakar: '', bJam94aKhate: '', bJam94aRakkam: '', bJam94aDin1: '', bJam94aDin2: '',
//   bJam94bKarjdarNaav: '', bJam94bPrakar: '', bJam94bKhate: '', bJam94bRakkam: '', bJam94bDin1: '', bJam94bDin2: '',
//   bKutumb95Naav: '', bKutumb95Prakar: '', bKutumb95Khate: '', bKutumb95Rakkam: '', bKutumb95Din1: '', bKutumb95Din2: '',
//   bBank96Naav: '', bBank96Shakha: '', bBank96Prakar: '', bBank96Khate: '', bBank96Rakkam: '', bBank96Din1: '', bBank96Din2: '',
//   bDinank: '', bThikan: '',

//   g1Photo: null, g1Naav: '', g1Vay: '', g1SabasadNo: '', g1Shares: '', g1SharesRakkam: '',
//   g1VadilNaav: '', g1VadilVay: '', g1AaiNaav: '', g1AaiVay: '',
//   g1Patta: '', g1PinKod: '', g1Durdhvani: '', g1Mobile: '', g1Email: '',
//   g1JageSwaarup: [], g1Kalavadhi_m: '', g1Kalavadhi_v: '', g1Vaivahik: 'विवाहित', g1Avalambun: '',
//   g1Company: '', g1CompanyPatta: '', g1CompanyPin: '', g1CompanyTel: '', g1CompanyMobile: '', g1CompanyEmail: '',
//   g1Vibhag: '', g1Hudda: '', g1EmpCode: '', g1Karj_m: '', g1Karj_v: '', g1Seva: '',
//   g1MonthlyVetan: '', g1Kapat: '', g1Niwal: '',
//   g1Vaarshik: '', g1Kharcha: '', g1NiwalVaarshik: '',
//   g1Kutumb: '', g1KutumbType: 'मासिक',
//   g1ShetiNaav: '', g1ShetiNaate: '',
//   g1GaavMukkam: '', g1GaavPost: '', g1GaavTaluka: '', g1GaavJilha: '', g1GaavRajya: '', g1GaavPin: '', g1GaavDurdhvani: '', g1GaavMobile: '',
//   g1PurvKarjPrakar: '', g1PurvKhate: '', g1PurvRakkam: '', g1PurvDin1: '', g1PurvDin2: '',
//   g1Jam94aKarjdarNaav: '', g1Jam94aPrakar: '', g1Jam94aKhate: '', g1Jam94aRakkam: '', g1Jam94aDin1: '', g1Jam94aDin2: '',
//   g1Jam94bKarjdarNaav: '', g1Jam94bPrakar: '', g1Jam94bKhate: '', g1Jam94bRakkam: '', g1Jam94bDin1: '', g1Jam94bDin2: '',
//   g1Kutumb95Naav: '', g1Kutumb95Prakar: '', g1Kutumb95Khate: '', g1Kutumb95Rakkam: '', g1Kutumb95Din1: '', g1Kutumb95Din2: '',
//   g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
//   g1Dinank: '', g1Thikan: '',

//   g2Photo: null, g2Naav: '', g2Vay: '', g2SabasadNo: '', g2Shares: '', g2SharesRakkam: '',
//   g2VadilNaav: '', g2VadilVay: '', g2AaiNaav: '', g2AaiVay: '',
//   g2Patta: '', g2PinKod: '', g2Durdhvani: '', g2Mobile: '', g2Email: '',
//   g2JageSwaarup: [], g2Kalavadhi_m: '', g2Kalavadhi_v: '', g2Vaivahik: 'विवाहित', g2Avalambun: '',
//   g2Company: '', g2CompanyPatta: '', g2CompanyPin: '', g2CompanyTel: '', g2CompanyMobile: '', g2CompanyEmail: '',
//   g2Vibhag: '', g2Hudda: '', g2EmpCode: '', g2Karj_m: '', g2Karj_v: '', g2Seva: '',
//   g2MonthlyVetan: '', g2Kapat: '', g2Niwal: '',
//   g2Vaarshik: '', g2Kharcha: '', g2NiwalVaarshik: '',
//   g2Kutumb: '', g2KutumbType: 'मासिक',
//   g2ShetiNaav: '', g2ShetiNaate: '',
//   g2GaavMukkam: '', g2GaavPost: '', g2GaavTaluka: '', g2GaavJilha: '', g2GaavRajya: '', g2GaavPin: '', g2GaavDurdhvani: '', g2GaavMobile: '',
//   g2PurvKarjPrakar: '', g2PurvKhate: '', g2PurvRakkam: '', g2PurvDin1: '', g2PurvDin2: '',
//   g2Jam94aKarjdarNaav: '', g2Jam94aPrakar: '', g2Jam94aKhate: '', g2Jam94aRakkam: '', g2Jam94aDin1: '', g2Jam94aDin2: '',
//   g2Jam94bKarjdarNaav: '', g2Jam94bPrakar: '', g2Jam94bKhate: '', g2Jam94bRakkam: '', g2Jam94bDin1: '', g2Jam94bDin2: '',
//   g2Kutumb95Naav: '', g2Kutumb95Prakar: '', g2Kutumb95Khate: '', g2Kutumb95Rakkam: '', g2Kutumb95Din1: '', g2Kutumb95Din2: '',
//   g2Bank96Naav: '', g2Bank96Shakha: '', g2Bank96Prakar: '', g2Bank96Khate: '', g2Bank96Rakkam: '', g2Bank96Din1: '', g2Bank96Din2: '',
//   g2Dinank: '', g2Thikan: '',

//   bizNature: '', bizType: '', bizJagaType: '', bizArea: '',
//   bizFirmName: '', bizAddress: '', bizAddress2: '', bizPin: '', bizTel: '', bizEmail: '',
//   bizPan: '', bizGumasta: '', bizSalesTax: '', bizVat: '', bizServiceTax: '', bizOtherLicense: '',
//   bizLicenseYes: null, bizResidentYes: null,
//   bizSince: '', bizExperience: '',
//   bizAnnualIncome: '', bizAnnualExpense: '', bizNetIncome: '',
//   bizCust1Naav: '', bizCust1Patta: '', bizCust1Patta2: '',
//   bizCust2Naav: '', bizCust2Patta: '', bizCust2Patta2: '',
//   bizSupp1Naav: '', bizSupp1Patta: '',
//   bizSupp2Naav: '', bizSupp2Patta: '',
//   bizExtra1: '', bizExtra2: '', bizExtra3: '', bizExtra4: '',

//   insCompany: '', insAddress: '', insPolicy: '',
//   insDurFrom_d: '', insDurFrom_m: '', insDurFrom_y: '',
//   insDurTo_d: '', insDurTo_m: '', insDurTo_y: '',
//   insAmount: '', insPremium: '', insPremiumType: '',
//   insLoanYes: null, insLoanBank: '', insLoanAddress: '', insLoanAmount: '',
//   insLoanDate_d: '', insLoanDate_m: '', insLoanDate_y: '', insLoanBalance: '',
//   itPan: '', itSince: '',
//   itYear1From: '', itYear1To: '', itAmount1: '', itDate1: '',
//   itYear2From: '', itYear2To: '', itAmount2: '', itDate2: '',
//   itYear3From: '', itYear3To: '', itAmount3: '', itDate3: '',
//   ptNo: '', ptSince: '',
//   ptYear1From: '', ptYear1To: '', ptAmount1: '', ptDate1: '',
//   ptYear2From: '', ptYear2To: '', ptAmount2: '', ptDate2: '',
//   ptYear3From: '', ptYear3To: '', ptAmount3: '', ptDate3: '',

//   colPropType: '', colPropTypeOther: '',
//   colAddress: '', colAddress2: '', colPin: '', colTel: '', colMobile: '',
//   colGalaArea: '', colBuildYear: '', colCitySurvey: '', colPlot: '', colWard: '',
//   colCompletionCert: '', colOCDate: '', colConveyanceDate: '', colHousingReg: '', colMemberNo: '',
//   colLandArea: '', colNADate: '', colLandCitySurvey: '', colLandPlot: '', colLandWard: '',
//   colGutNo: '', colHissaNo: '', colEast: '', colWest: '', colSouth: '', colNorth: '',
//   colGovtVal: '', colMarketVal: '',
//   colInsCompany: '', colInsAddress: '', colInsAddress2: '', colInsPolicy: '',
//   colInsDurFrom_d: '', colInsDurFrom_m: '', colInsDurFrom_y: '',
//   colInsDurTo_d: '', colInsDurTo_m: '', colInsDurTo_y: '',
//   colInsAmount: '', colInsPremium: '',
// };

// // ─── Helper to build per-extra-guarantor initial fields ────────────────────
// function buildExtraGuarantorFields(id) {
//   const prefix = `eg_${id}_`;
//   return {
//     [`${prefix}Photo`]: null,
//     [`${prefix}Naav`]: '', [`${prefix}Vay`]: '', [`${prefix}SabasadNo`]: '',
//     [`${prefix}Shares`]: '', [`${prefix}SharesRakkam`]: '',
//     [`${prefix}VadilNaav`]: '', [`${prefix}VadilVay`]: '',
//     [`${prefix}AaiNaav`]: '', [`${prefix}AaiVay`]: '',
//     [`${prefix}Patta`]: '', [`${prefix}PinKod`]: '', [`${prefix}Durdhvani`]: '',
//     [`${prefix}Mobile`]: '', [`${prefix}Email`]: '',
//     [`${prefix}JageSwaarup`]: [], [`${prefix}Kalavadhi_m`]: '', [`${prefix}Kalavadhi_v`]: '',
//     [`${prefix}Vaivahik`]: 'विवाहित', [`${prefix}Avalambun`]: '',
//     [`${prefix}Company`]: '', [`${prefix}CompanyPatta`]: '', [`${prefix}CompanyPin`]: '',
//     [`${prefix}CompanyTel`]: '', [`${prefix}CompanyMobile`]: '', [`${prefix}CompanyEmail`]: '',
//     [`${prefix}Vibhag`]: '', [`${prefix}Hudda`]: '', [`${prefix}EmpCode`]: '',
//     [`${prefix}Karj_m`]: '', [`${prefix}Karj_v`]: '', [`${prefix}Seva`]: '',
//     [`${prefix}MonthlyVetan`]: '', [`${prefix}Kapat`]: '', [`${prefix}Niwal`]: '',
//     [`${prefix}Vaarshik`]: '', [`${prefix}Kharcha`]: '', [`${prefix}NiwalVaarshik`]: '',
//     [`${prefix}Kutumb`]: '', [`${prefix}KutumbType`]: 'मासिक',
//     [`${prefix}ShetiNaav`]: '', [`${prefix}ShetiNaate`]: '',
//     [`${prefix}GaavMukkam`]: '', [`${prefix}GaavPost`]: '', [`${prefix}GaavTaluka`]: '',
//     [`${prefix}GaavJilha`]: '', [`${prefix}GaavRajya`]: '', [`${prefix}GaavPin`]: '',
//     [`${prefix}GaavDurdhvani`]: '', [`${prefix}GaavMobile`]: '',
//     [`${prefix}PurvKarjPrakar`]: '', [`${prefix}PurvKhate`]: '', [`${prefix}PurvRakkam`]: '',
//     [`${prefix}PurvDin1`]: '', [`${prefix}PurvDin2`]: '',
//     [`${prefix}Jam94aKarjdarNaav`]: '', [`${prefix}Jam94aPrakar`]: '', [`${prefix}Jam94aKhate`]: '',
//     [`${prefix}Jam94aRakkam`]: '', [`${prefix}Jam94aDin1`]: '', [`${prefix}Jam94aDin2`]: '',
//     [`${prefix}Jam94bKarjdarNaav`]: '', [`${prefix}Jam94bPrakar`]: '', [`${prefix}Jam94bKhate`]: '',
//     [`${prefix}Jam94bRakkam`]: '', [`${prefix}Jam94bDin1`]: '', [`${prefix}Jam94bDin2`]: '',
//     [`${prefix}Kutumb95Naav`]: '', [`${prefix}Kutumb95Prakar`]: '', [`${prefix}Kutumb95Khate`]: '',
//     [`${prefix}Kutumb95Rakkam`]: '', [`${prefix}Kutumb95Din1`]: '', [`${prefix}Kutumb95Din2`]: '',
//     [`${prefix}Bank96Naav`]: '', [`${prefix}Bank96Shakha`]: '', [`${prefix}Bank96Prakar`]: '',
//     [`${prefix}Bank96Khate`]: '', [`${prefix}Bank96Rakkam`]: '', [`${prefix}Bank96Din1`]: '',
//     [`${prefix}Bank96Din2`]: '', [`${prefix}Dinank`]: '', [`${prefix}Thikan`]: '',
//   };
// }

// // ─── Helper Components ─────────────────────────────────────────────────────
// function TI({ label, name, data, setData, type = 'text', className = '', required = false, ...rest }) {
//   return (
//     <div className={`field ${className}`}>
//       <label>{label} {required && <span style={{ color: '#ef4444' }}>*</span>}</label>
//       <input
//         type={type}
//         value={data[name] || ''}
//         onChange={e => setData(p => ({ ...p, [name]: e.target.value }))}
//         {...rest}
//       />
//     </div>
//   );
// }

// function TA({ label, name, data, setData, rows = 1 }) {
//   return (
//     <div className="field">
//       <label>{label}</label>
//       <textarea rows={rows} value={data[name] || ''} onChange={e => setData(p => ({ ...p, [name]: e.target.value }))} />
//     </div>
//   );
// }

// function Radio({ label, name, options, data, setData }) {
//   return (
//     <div className="field">
//       <label>{label}</label>
//       <div className="radio-group">
//         {options.map(o => (
//           <label key={String(o.val)} className="radio-item">
//             <input type="radio" name={name} value={String(o.val)} checked={data[name] === o.val} onChange={() => setData(p => ({ ...p, [name]: o.val }))} />
//             {o.label}
//           </label>
//         ))}
//       </div>
//     </div>
//   );
// }

// function CheckGroup({ label, name, options, data, setData }) {
//   const vals = data[name] || [];
//   return (
//     <div className="field">
//       <label>{label}</label>
//       <div className="checkbox-group">
//         {options.map(o => (
//           <label key={o.val} className="cb-item">
//             <input type="checkbox" checked={vals.includes(o.val)}
//               onChange={() => setData(p => {
//                 const cur = p[name] || [];
//                 return { ...p, [name]: cur.includes(o.val) ? cur.filter(x => x !== o.val) : [...cur, o.val] };
//               })} />
//             {o.label}
//           </label>
//         ))}
//       </div>
//     </div>
//   );
// }

// function PhotoUpload({ label, name, data, setData }) {
//   const ref = useRef();
//   const handleFile = e => {
//     const f = e.target.files[0];
//     if (!f) return;
//     const reader = new FileReader();
//     reader.onload = ev => setData(p => ({ ...p, [name]: ev.target.result }));
//     reader.readAsDataURL(f);
//   };
//   return (
//     <div className="field" style={{ alignItems: 'flex-start' }}>
//       <label>{label}</label>
//       <div className="photo-upload" onClick={() => ref.current.click()}>
//         {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span><span>फोटो / Photo</span></>}
//       </div>
//       <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
//     </div>
//   );
// }

// // ─── Person Block ──────────────────────────────────────────────────────────
// function PersonBlock({ prefix, data, setData, title, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={prefix + name} data={data} setData={setData} type={type} {...extra} />;

//   const jageOpts = [
//     { val: 'स्वःमालकीचे', label: L('स्वःमालकीचे', 'Self-owned') },
//     { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
//     { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
//     { val: 'कंपनी क्वार्टर्स', label: L('कंपनी क्वार्टर्स', 'Company Qtrs') },
//     { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
//   ];
//   const maritalOpts = [
//     { val: 'विवाहित', label: L('विवाहित', 'Married') },
//     { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') },
//   ];
//   const incomeOpts = [
//     { val: 'मासिक', label: L('मासिक', 'Monthly') },
//     { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
//   ];

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {title} — {L('वैयक्तिक माहिती', 'Personal Information')}</div>
//         <div style={{ display: 'flex', gap: 24, padding: '0 10px' }}>
//           <PhotoUpload label={L('फोटो', 'Photo')} name={prefix + 'Photo'} data={data} setData={setData} />
//           <div style={{ flex: 1 }}>
//             <div className="field-grid cols-3" style={{ padding: 0 }}>
//               {ti('संपूर्ण नाव', 'Full Name', 'Naav', 'text', { required: true })}
//               {ti('वय', 'Age', 'Vay', 'number')}
//               {ti('सभासद क्रमांक', 'Member No.', 'SabasadNo')}
//               {ti('भाग (शेअर्स) संख्या', 'Shares Count', 'Shares', 'number')}
//               {ti('शेअर्स रक्कम ₹', 'Shares Amount ₹', 'SharesRakkam', 'number')}
//             </div>
//           </div>
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('वडील/पतीचे नाव', "Father/Husband's Name", 'VadilNaav')}
//           {ti('वय', 'Age', 'VadilVay', 'number')}
//           <div />
//           {ti('आईचे नाव', "Mother's Name", 'AaiNaav')}
//           {ti('वय', 'Age', 'AaiVay', 'number')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('राहण्याचा पत्ता', 'Residential Address')} name={prefix + 'Patta'} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('पिन कोड', 'Pin Code', 'PinKod')}
//           {ti('दूरध्वनी', 'Telephone', 'Durdhvani')}
//           {ti('मोबाईल', 'Mobile', 'Mobile', 'text', { required: prefix === 'b' })}
//           {ti('ई मेल', 'Email', 'Email')}
//           {ti('अवलंबून व्यक्ती', 'Dependents', 'Avalambun', 'number')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <CheckGroup
//             label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')}
//             name={prefix + 'JageSwaarup'}
//             options={jageOpts}
//             data={data} setData={setData}
//           />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('कालावधी (महिने)', 'Duration (Months)', 'Kalavadhi_m', 'number')}
//           {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Kalavadhi_v', 'number')}
//           <Radio label={L('वैवाहिक स्थिती', 'Marital Status')} name={prefix + 'Vaivahik'} options={maritalOpts} data={data} setData={setData} />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('नोकरी/व्यवसायाचा तपशील', 'Job/Business Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('कंपनीचे नाव', 'Company Name', 'Company')}
//           {ti('विभाग', 'Department', 'Vibhag')}
//           {ti('हुद्दा', 'Designation', 'Hudda')}
//           {ti('कर्मचारी कोड', 'Employee Code', 'EmpCode')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('कंपनीचा पत्ता', 'Company Address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('पिन कोड', 'Pin Code', 'CompanyPin')}
//           {ti('दूरध्वनी', 'Telephone', 'CompanyTel')}
//           {ti('मोबाईल', 'Mobile', 'CompanyMobile')}
//           {ti('ई मेल/वेबसाईट', 'Email/Website', 'CompanyEmail')}
//           {ti('सेवानिवृत्ती दिनांक', 'Retirement Date', 'Seva', 'date')}
//           <div />
//           {ti('कालावधी (महिने)', 'Duration (Months)', 'Karj_m', 'number')}
//           {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Karj_v', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('उत्पन्नाचा तपशील', 'Income Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('एकूण मासिक वेतन ₹', 'Monthly Salary ₹', 'MonthlyVetan', 'number')}
//           {ti('एकूण कपात ₹', 'Deductions ₹', 'Kapat', 'number')}
//           {ti('निव्वळ वेतन ₹', 'Net Salary ₹', 'Niwal', 'number')}
//           {ti('वार्षिक उत्पन्न ₹', 'Annual Income ₹', 'Vaarshik', 'number')}
//           {ti('एकूण खर्च ₹', 'Total Expenses ₹', 'Kharcha', 'number')}
//           {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'NiwalVaarshik', 'number')}
//           {ti('कुटुंब निव्वळ उत्पन्न ₹', 'Family Net Income ₹', 'Kutumb', 'number')}
//           <Radio label={L('उत्पन्न कालावधी', 'Income Period')} name={prefix + 'KutumbType'} options={incomeOpts} data={data} setData={setData} />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('घर/शेती व गावचा पत्ता', 'Property & Village Address')}</div>
//         <div className="field-grid cols-3">
//           {ti('घर/शेती मालकाचे नाव', 'Property Owner Name', 'ShetiNaav')}
//           {ti('नाते', 'Relation', 'ShetiNaate')}
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('मुक्काम', 'Village/Mukkam', 'GaavMukkam')}
//           {ti('पोस्ट', 'Post', 'GaavPost')}
//           {ti('तालुका', 'Taluka', 'GaavTaluka')}
//           {ti('जिल्हा', 'District', 'GaavJilha')}
//           {ti('राज्य', 'State', 'GaavRajya')}
//           {ti('पिन कोड', 'Pin Code', 'GaavPin')}
//           {ti('दूरध्वनी', 'Telephone', 'GaavDurdhvani')}
//           {ti('मोबाईल', 'Mobile', 'GaavMobile')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('मागील कर्जाचा तपशील (९३ - ९६)', 'Previous Loan Details (93-96)')}</div>
//         <div className="sub-card">
//           <div className="sub-card-title">९३. {L('संस्थेकडून पूर्वी कर्ज', 'Previous Loan from Institution')}</div>
//           <div className="field-grid cols-3" style={{ padding: 0 }}>
//             {ti('कर्ज प्रकार', 'Loan Type', 'PurvKarjPrakar')}
//             {ti('खाते क्र.', 'A/C No.', 'PurvKhate')}
//             {ti('रक्कम ₹', 'Amount ₹', 'PurvRakkam', 'number')}
//             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'PurvDin1', 'date')}
//             {ti('कर्ज परतफेडीचा दिनांक', 'Repayment Date', 'PurvDin2', 'date')}
//           </div>
//         </div>

//         <div className="sub-card">
//           <div className="sub-card-title">९४. {L('जामिनदार असल्यास तपशील', 'As Guarantor Details')}</div>
//           {[
//             { key: 'Jam94a', mr: 'अ', en: 'A' },
//             { key: 'Jam94b', mr: 'ब', en: 'B' },
//           ].map(item => (
//             <div key={item.key} style={{ marginBottom: 12 }}>
//               <div style={{ fontSize: 12, fontWeight: 700, color: '#0e1a40', marginBottom: 6 }}>
//                 {lang === 'mr' ? item.mr : item.en})
//               </div>
//               <div className="field-grid cols-3" style={{ padding: 0 }}>
//                 {ti('कर्जदाराचे नाव', "Borrower's Name", item.key + 'KarjdarNaav')}
//                 {ti('कर्ज प्रकार', 'Loan Type', item.key + 'Prakar')}
//                 {ti('खाते क्र.', 'A/C No.', item.key + 'Khate')}
//                 {ti('रक्कम ₹', 'Amount ₹', item.key + 'Rakkam', 'number')}
//                 {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', item.key + 'Din1', 'date')}
//                 {ti('परतफेडीचा दिनांक', 'Repayment Date', item.key + 'Din2', 'date')}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="sub-card">
//           <div className="sub-card-title">९५. {L('कुटुंब सदस्यांनी घेतलेले कर्ज', 'Family Member Loans')}</div>
//           <div className="field-grid cols-3" style={{ padding: 0 }}>
//             {ti('नाव', 'Name', 'Kutumb95Naav')}
//             {ti('कर्ज प्रकार', 'Loan Type', 'Kutumb95Prakar')}
//             {ti('खाते क्र.', 'A/C No.', 'Kutumb95Khate')}
//             {ti('रक्कम ₹', 'Amount ₹', 'Kutumb95Rakkam', 'number')}
//             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Kutumb95Din1', 'date')}
//             {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Kutumb95Din2', 'date')}
//           </div>
//         </div>

//         <div className="sub-card">
//           <div className="sub-card-title">९६. {L('इतर बँक/संस्थेकडून कर्ज', 'Loans from Other Banks/Institutions')}</div>
//           <div className="field-grid cols-3" style={{ padding: 0 }}>
//             {ti('बँक/संस्थेचे नाव', 'Bank/Institution Name', 'Bank96Naav')}
//             {ti('शाखा', 'Branch', 'Bank96Shakha')}
//             {ti('कर्ज प्रकार', 'Loan Type', 'Bank96Prakar')}
//             {ti('खाते क्र.', 'A/C No.', 'Bank96Khate')}
//             {ti('रक्कम ₹', 'Amount ₹', 'Bank96Rakkam', 'number')}
//             {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Bank96Din1', 'date')}
//             {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Bank96Din2', 'date')}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Business Details Block ────────────────────────────────────────────────
// function BusinessDetailsBlock({ data, setData, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

//   const bizTypeOpts = [
//     { val: 'पब्लिक लि.', label: L('पब्लिक लि.', 'Public Ltd.') },
//     { val: 'प्रा. लि.', label: L('प्रा. लि.', 'Pvt. Ltd.') },
//     { val: 'भागीदारी', label: L('भागीदारी', 'Partnership') },
//     { val: 'खाजगी', label: L('खाजगी', 'Proprietary') },
//     { val: 'लापारी', label: L('लापारी', 'Trade') },
//     { val: 'शेती', label: L('शेती', 'Agriculture') },
//     { val: 'इतर', label: L('इतर', 'Other') },
//   ];
//   const bizJagaOpts = [
//     { val: 'स्व:मालकीची', label: L('स्व:मालकीची', 'Self-owned') },
//     { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
//     { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
//     { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
//     { val: 'लिजवर', label: L('लिजवर', 'Lease') },
//   ];

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('अर्जदाराच्या व्यवसायाची माहिती', "Applicant's Business Information")}</div>
//         <div className="field-grid cols-1">
//           <TA label={L('व्यवसायाचे कामकाजाचे स्वरूप', 'Nature of Business Work')} name="bizNature" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('व्यवसायाचे स्वरूप', 'Business Type')} name="bizType" options={bizTypeOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('व्यवसायाच्या जागेचे स्वरूप (अ)', 'Business Premises Type (a)')} name="bizJagaType" options={bizJagaOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'bizArea', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('कंपनी/फर्म माहिती', 'Company/Firm Information')}</div>
//         <div className="field-grid cols-3">
//           {ti('कंपनी/फर्मचे नाव', 'Company/Firm Name', 'bizFirmName')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="bizAddress" data={data} setData={setData} />
//           <TA label="" name="bizAddress2" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('पिन कोड', 'Pin Code', 'bizPin')}
//           {ti('दूरध्वनी/मोबाईल', 'Tel/Mobile', 'bizTel')}
//           {ti('ई मेल आयडी', 'Email ID', 'bizEmail')}
//           {ti('पॅन कार्ड क्र.', 'PAN Card No.', 'bizPan')}
//           {ti('गुमास्ता लायसन्स क्र.', 'Gumasta License No.', 'bizGumasta')}
//           {ti('विक्रीकर क्र.', 'Sales Tax No.', 'bizSalesTax')}
//           {ti('व्हॅट (VAT) क्र.', 'VAT No.', 'bizVat')}
//           {ti('सर्व्हिस टॅक्स क्र.', 'Service Tax No.', 'bizServiceTax')}
//           {ti('इतर लायसन्स', 'Other Licenses', 'bizOtherLicense')}
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           <Radio
//             label={L('सर्व लायसन्स आहेत काय?', 'All Licenses Available?')}
//             name="bizLicenseYes"
//             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
//             data={data} setData={setData}
//           />
//           <Radio
//             label={L('लघुउद्योग/वाहन विभागाचे रहिवासी?', 'Small Industry/Transport Resident?')}
//             name="bizResidentYes"
//             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
//             data={data} setData={setData}
//           />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('व्यवसाय केव्हापासून?', 'Business Running Since', 'bizSince')}
//           {ti('व्यवसायाचा अनुभव', 'Business Experience', 'bizExperience')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('वार्षिक उत्पन्न तपशील', 'Annual Income Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('एकूण वार्षिक उत्पन्न ₹', 'Total Annual Income ₹', 'bizAnnualIncome', 'number')}
//           {ti('एकूण वार्षिक खर्च ₹', 'Total Annual Expenses ₹', 'bizAnnualExpense', 'number')}
//           {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'bizNetIncome', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('नियमित ग्राहक व पुरवठादार', 'Regular Customers & Suppliers')}</div>
//         {[1, 2].map(i => (
//           <div className="sub-card" key={`cust${i}`}>
//             <div className="sub-card-title">{L(`ग्राहक ${i}`, `Customer ${i}`)}</div>
//             <div className="field-grid cols-1" style={{ padding: 0 }}>
//               {ti('नाव', 'Name', `bizCust${i}Naav`)}
//               <TA label={L('पत्ता', 'Address')} name={`bizCust${i}Patta`} data={data} setData={setData} />
//             </div>
//           </div>
//         ))}
//         {[1, 2].map(i => (
//           <div className="sub-card" key={`supp${i}`}>
//             <div className="sub-card-title">{L(`पुरवठादार ${i}`, `Supplier ${i}`)}</div>
//             <div className="field-grid cols-1" style={{ padding: 0 }}>
//               {ti('नाव', 'Name', `bizSupp${i}Naav`)}
//               <TA label={L('पत्ता', 'Address')} name={`bizSupp${i}Patta`} data={data} setData={setData} />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── Insurance & Tax Block ─────────────────────────────────────────────────
// function InsuranceTaxBlock({ data, setData, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

//   const yearRows = (prefix, labelKey) => (
//     <div className="sub-card">
//       <div className="sub-card-title">{labelKey}</div>
//       {[1, 2, 3].map(i => (
//         <div className="field-grid cols-3" style={{ padding: 0, marginBottom: 8 }} key={i}>
//           {ti('सन (From)', 'Year From', `${prefix}Year${i}From`)}
//           {ti('ते (To)', 'Year To', `${prefix}Year${i}To`)}
//           {ti('रक्कम ₹', 'Amount ₹', `${prefix}Amount${i}`, 'number')}
//           {ti('दिनांक', 'Filing Date', `${prefix}Date${i}`, 'date')}
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('जीवन विमा तपशील', 'Life Insurance Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('विमा कंपनीचे नाव', 'Insurance Company', 'insCompany')}
//           {ti('संपूर्ण पत्ता', 'Full Address', 'insAddress')}
//           {ti('पॉलिसी नंबर', 'Policy No.', 'insPolicy')}
//           {ti('विमा कालावधी (From)', 'Policy From', 'insDurFrom_d', 'date')}
//           {ti('विमा कालावधी (To)', 'Policy To', 'insDurTo_d', 'date')}
//           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'insAmount', 'number')}
//           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'insPremium', 'number')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio
//             label={L('हप्ता भरण्याचा प्रकार', 'Premium Payment Type')}
//             name="insPremiumType"
//             options={[
//               { val: 'मासिक', label: L('मासिक', 'Monthly') },
//               { val: 'त्रैमासिक', label: L('त्रैमासिक', 'Quarterly') },
//               { val: 'अर्ध वार्षिक', label: L('अर्ध वार्षिक', 'Half-yearly') },
//               { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
//             ]}
//             data={data} setData={setData}
//           />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('पॉलिसी तारणावर कर्ज', 'Loan Against Insurance Policy')}</div>
//         <div className="field-grid cols-1">
//           <Radio
//             label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
//             name="insLoanYes"
//             options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
//             data={data} setData={setData}
//           />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'insLoanBank')}
//           {ti('संपूर्ण पत्ता', 'Full Address', 'insLoanAddress')}
//           {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'insLoanAmount', 'number')}
//           {ti('कर्ज दिनांक', 'Loan Date', 'insLoanDate_d', 'date')}
//           {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'insLoanBalance', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('आयकर (Income Tax) तपशील', 'Income Tax Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('पॅन कार्ड नंबर', 'PAN Card No.', 'itPan')}
//           {ti('आयकर भरणा केव्हापासून? (सन)', 'IT Filing Since (Year)', 'itSince')}
//         </div>
//         <div style={{ marginTop: 12 }}>
//           {yearRows('it', L('आयकर वर्षनिहाय तपशील', 'Income Tax Year-wise Details'))}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('व्यवसाय कर (Professional Tax) तपशील', 'Professional Tax Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('प्रोफेशनल टॅक्स नंबर', 'Professional Tax No.', 'ptNo')}
//           {ti('PT भरणा केव्हापासून? (सन)', 'PT Filing Since (Year)', 'ptSince')}
//         </div>
//         <div style={{ marginTop: 12 }}>
//           {yearRows('pt', L('व्यवसाय कर वर्षनिहाय तपशील', 'PT Year-wise Details'))}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('व्यवसाया विषयी अतिरिक्त माहिती', 'Additional Business Information')}</div>
//         <div className="field-grid cols-1">
//           {[1, 2, 3, 4].map(i => (
//             <TI key={i} label={`${i}.`} name={`bizExtra${i}`} data={data} setData={setData} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Collateral Block ──────────────────────────────────────────────────────
// function CollateralBlock({ data, setData, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

//   const propTypeOpts = [
//     { val: 'गाळा', label: L('गाळा', 'Shop/Gala') },
//     { val: 'फ्लॅट', label: L('फ्लॅट', 'Flat') },
//     { val: 'अकृषक शेत जमीन', label: L('अकृषक शेत जमीन', 'Non-agri Land') },
//     { val: 'शेत जमीन', label: L('शेत जमीन', 'Agri Land') },
//     { val: 'इतर', label: L('इतर', 'Other') },
//   ];

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('तारण मिळकतीचा तपशील', 'Collateral Property Details')}</div>
//         <div className="field-grid cols-1">
//           <Radio label={L('मिळकतीचे स्वरूप', 'Property Type')} name="colPropType" options={propTypeOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('मिळकतीचा संपूर्ण पत्ता', 'Full Address of Property')} name="colAddress" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('पिन कोड', 'Pin Code', 'colPin')}
//           {ti('दूरध्वनी क्र.', 'Telephone No.', 'colTel')}
//           {ti('मोबाईल क्र.', 'Mobile No.', 'colMobile')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('गाळा/फ्लॅट तपशील', 'Shop/Flat Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'colGalaArea')}
//           {ti('इमारत बांधकाम वर्ष', 'Construction Year', 'colBuildYear')}
//           {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colCitySurvey')}
//           {ti('प्लॉट नंबर', 'Plot No.', 'colPlot')}
//           {ti('वॉर्ड नंबर', 'Ward No.', 'colWard')}
//           {ti('बांधकाम पूर्णत्वाचा दाखला दि.', 'Completion Certificate Date', 'colCompletionCert', 'date')}
//           {ti('ओ. सी. दिनांक', 'OC Date', 'colOCDate', 'date')}
//           {ti('कनव्हेन्स डिड दिनांक', 'Conveyance Deed Date', 'colConveyanceDate', 'date')}
//           {ti('हौसिंग सोसा. रजि. नं.', 'Housing Soc. Reg. No.', 'colHousingReg')}
//           {ti('सभासद नंबर', 'Member No.', 'colMemberNo')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('अकृषक/शेत जमीन तपशील', 'Non-agri/Agri Land Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('क्षेत्र (हेक्टर-आर)', 'Area (Hectare-Are)', 'colLandArea')}
//           {ti('एन. ए. ऑर्डर दिनांक', 'NA Order Date', 'colNADate', 'date')}
//           {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colLandCitySurvey')}
//           {ti('प्लॉट नंबर', 'Plot No.', 'colLandPlot')}
//           {ti('वॉर्ड नंबर', 'Ward No.', 'colLandWard')}
//           {ti('गट नंबर', 'Gut No.', 'colGutNo')}
//           {ti('हिस्सा नंबर', 'Hissa No.', 'colHissaNo')}
//           {ti('पूर्वेस (East Boundary)', 'East Boundary', 'colEast')}
//           {ti('पश्चिमेस (West Boundary)', 'West Boundary', 'colWest')}
//           {ti('दक्षिणेस (South Boundary)', 'South Boundary', 'colSouth')}
//           {ti('उत्तरेस (North Boundary)', 'North Boundary', 'colNorth')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('मिळकतीची किंमत', 'Property Valuation')}</div>
//         <div className="field-grid cols-3">
//           {ti('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹', 'colGovtVal', 'number')}
//           {ti('बाजारभाव ₹', 'Market Value ₹', 'colMarketVal', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('तारण मिळकतीचा विमा', 'Collateral Property Insurance')}</div>
//         <div className="field-grid cols-3">
//           {ti('विमा कंपनीचे नाव', 'Insurance Company', 'colInsCompany')}
//           {ti('संपूर्ण पत्ता', 'Full Address', 'colInsAddress')}
//           {ti('पॉलिसी नंबर', 'Policy No.', 'colInsPolicy')}
//           {ti('विमा कालावधी (From)', 'Policy From', 'colInsDurFrom_d', 'date')}
//           {ti('विमा कालावधी (To)', 'Policy To', 'colInsDurTo_d', 'date')}
//           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'colInsAmount', 'number')}
//           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'colInsPremium', 'number')}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Main Component ────────────────────────────────────────────────────────
// export default function BusinessLoanForm() {
//   const [lang, setLang] = useState('mr');
//   const [step, setStep] = useState(0);
//   const [data, setData] = useState(initState);
//   const [showPreview, setShowPreview] = useState(false);
// const [applicationId, setApplicationId] = useState(null);
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveError, setSaveError] = useState(null);
//   const L = (mr, en) => lang === 'mr' ? mr : en;

//   // ── Build dynamic steps list based on extraGuarantors ──
//   const extraGuarantors = data.extraGuarantors || [];

//   const stepsList = [
//     L('मूलभूत माहिती', 'Basic Information'),
//     L('कर्जदाराची माहिती', "Borrower's Information"),
//     L('जामिनदार क्र. १', 'Guarantor No. 1'),
//     L('जामिनदार क्र. २', 'Guarantor No. 2'),
//     // Dynamic extra guarantor steps
//     ...extraGuarantors.map((g, i) => L(`जामिनदार क्र. ${i +3}`, `Guarantor No. ${i + 3}`)),
//     L('व्यवसायाची माहिती', 'Business Information'),
//     L('विमा व करविषयक माहिती', 'Insurance & Tax Information'),
//     L('तारण मिळकत', 'Collateral Property'),
//     L('सारांश व सबमिट', 'Review & Submit'),
//   ];

//   // Persistence
//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem('bl_form_draft');
//       if (saved) {
//         const parsed = JSON.parse(saved);
//         setData(p => ({ ...p, ...parsed }));
//       }
//     } catch (e) { console.error("Error loading draft", e); }
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       localStorage.setItem('bl_form_draft', JSON.stringify(data));
//     }, 1000);
//     return () => clearTimeout(timer);
//   }, [data]);

//   const toggleLang = (l) => {
//     setLang(l);
//     if (data.karjRakkam) {
//       const fn = l === 'mr' ? numberToWordsMr : numberToWordsEn;
//       setData(p => ({ ...p, akshari: fn(p.karjRakkam) }));
//     }
//   };

//   const handleRakkam = e => {
//     const v = e.target.value;
//     const fn = lang === 'mr' ? numberToWordsMr : numberToWordsEn;
//     setData(p => ({ ...p, karjRakkam: v, akshari: fn(v) }));
//   };

//   // const next = () => { setStep(s => Math.min(s + 1, stepsList.length - 1)); window.scrollTo(0, 0); };
//   // Maps step index → which API to call
//   const saveCurrentStep = async (currentStep) => {
//     // Fixed step indices: 0=basic,1=borrower,2=g1,3=g2,[4..4+n]=extra,n+4=biz,n+5=ins,n+6=col,n+7=review
//     const numExtra = (data.extraGuarantors || []).length;

//     if (currentStep === 0) {
//       // Step 1 — Basic Info: create or update application
//       if (applicationId) {
//         await updateStep1(applicationId, data);
//       } else {
//         const result = await saveStep1(data);
//         setApplicationId(result.id);
//       }
//     } else if (currentStep === 1) {
//       if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
//       await saveStep2(applicationId, data);
//     } else if (currentStep === 2) {
//       await saveStep3(applicationId, data);
//     } else if (currentStep === 3) {
//       await saveStep4(applicationId, data);
//     } else if (currentStep >= 4 && currentStep < 4 + numExtra) {
//       // Extra guarantor step
//       const egIdx = currentStep - 4;
//       const g = (data.extraGuarantors || [])[egIdx];
//       if (g) await saveExtraGuarantor(applicationId, data, g, egIdx);
//     } else if (currentStep === 4 + numExtra) {
//       // Business Info
//       await saveStep5(applicationId, data);
//     } else if (currentStep === 5 + numExtra) {
//       // Insurance & Tax
//       await saveStep6(applicationId, data);
//     } else if (currentStep === 6 + numExtra) {
//       // Collateral
//       await saveStep7(applicationId, data);
//     }
//     // Review step (last) has no save API — handled by handleSubmit
//   };

//   const handleNext = async () => {
//     setIsSaving(true);
//     setSaveError(null);
//     try {
//       await saveCurrentStep(step);
//       setStep(s => Math.min(s + 1, stepsList.length - 1));
//       window.scrollTo(0, 0);
//     } catch (err) {
//       console.error('Save error:', err);
//       setSaveError(err?.response?.data?.message || err?.message || 'Error saving. Please try again.');
//     } finally {
//       setIsSaving(false);
//     }
//   };
//   const prev = () => { setStep(s => Math.max(s - 1, 0)); window.scrollTo(0, 0); };

//   const addGuarantor = () => {
//     const id = Date.now();
//     const newFields = buildExtraGuarantorFields(id);
//     setData(p => ({
//       ...p,
//       extraGuarantors: [...(p.extraGuarantors || []), { id }],
//       ...newFields,
//     }));
//   };

//   const removeGuarantor = (id) => {
//     setData(p => {
//       const updated = { ...p, extraGuarantors: p.extraGuarantors.filter(g => g.id !== id) };
//       // Clean up fields for removed guarantor
//       const prefix = `eg_${id}_`;
//       Object.keys(updated).forEach(k => { if (k.startsWith(prefix)) delete updated[k]; });
//       return updated;
//     });
//     // If current step was the removed guarantor's step, go back one
//     setStep(s => Math.max(s - 1, 0));
//   };

//   // const handleSubmit = () => {
//   //   localStorage.removeItem('bl_form_draft');
//   //   setStep(0);
//   //   setData(initState);
//   //   alert(L('व्यवसाय कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Business loan application submitted successfully!'));
//   // };
//   const handleSubmit = async () => {
//     if (!applicationId) {
//       alert(L('कृपया आधी फॉर्म सेव करा.', 'Please save the form first.'));
//       return;
//     }
//     setIsSaving(true);
//     setSaveError(null);
//     try {
//       await submitApplication(applicationId);
//       localStorage.removeItem('bl_form_draft');
//       setStep(0);
//       setData(initState);
//       setApplicationId(null);
//       alert(L('व्यवसाय कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Business loan application submitted successfully!'));
//     } catch (err) {
//       setSaveError(err?.response?.data?.message || 'Submit failed. Please try again.');
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const totalGuarantors = 2 + extraGuarantors.length;

//   // ── Build dynamic step content ──
//   // Fixed steps indices: 0=basic, 1=borrower, 2=g1, 3=g2, then extra guarantors, then biz, ins, col, review
//   const extraGuarantorSteps = extraGuarantors.map((g, idx) => (
//     <PersonBlock
//       key={`eg_${g.id}`}
//       prefix={`eg_${g.id}_`}
//       data={data}
//       setData={setData}
//       title={L(`जामिनदार क्रमांक ${idx + 3} ची माहिती`, `Guarantor No. ${idx + 3} Information`)}
//       lang={lang}
//     />
//   ));

//   const stepContent = [
//     // ── STEP 1: Basic Info ──
//     <div key={0}>
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('मूलभूत माहिती', 'Basic Information')}</div>
//         <div className="field-grid cols-3">
//           <TI label={L('दिनांक', 'Date')} name="dinank" data={data} setData={setData} type="date" />
//           <TI label={L('सभासद क्र.', 'Member No.')} name="saCra" data={data} setData={setData} />
//           <TI label={L('कर्ज खाते क्र.', 'Loan A/C No.')} name="karjKhate" data={data} setData={setData} />
//           <TI label={L('शाखा', 'Branch')} name="shakha" data={data} setData={setData} />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('कर्जाचा तपशील', 'Loan Details')}</div>
//         <div className="field-grid cols-3">
//           <TI label={L('अर्जदाराचे नाव', "Applicant's Name")} name="arjdarNaav" data={data} setData={setData} required />
//           <TI label={L('वय', 'Age')} name="arjdarVay" data={data} setData={setData} type="number" />
//           <div />
//           <div className="field">
//             <label>{L('कर्ज रक्कम ₹', 'Loan Amount ₹')} <span style={{ color: '#ef4444' }}>*</span></label>
//             <input type="number" value={data.karjRakkam || ''} onChange={handleRakkam} />
//           </div>
//           <div className="field" style={{ gridColumn: 'span 2' }}>
//             <label>{L('अक्षरी', 'In Words')}</label>
//             <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
//           </div>
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           <TI label={L('परतफेड कालावधी (महिने)', 'Repayment Period (Months)')} name="paratfedKalavadhi" data={data} setData={setData} type="number" />
//           <TI label={L('पहिला हप्ता (महिन्यांनंतर)', 'First Installment (after months)')} name="pahilaHapta" data={data} setData={setData} type="number" />
//           <TI label={L('हप्ता तारीख', 'Installment Date')} name="tarikh" data={data} setData={setData} type="number" />
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('कर्ज उद्देश/कारण', 'Loan Purpose/Reason')} name="karan" data={data} setData={setData} rows={2} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           <Radio
//             label={L('वैवाहिक स्थिती', 'Marital Status')}
//             name="vaivahik"
//             options={[{ val: 'विवाहित', label: L('विवाहित', 'Married') }, { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') }]}
//             data={data} setData={setData}
//           />
//           <TI label={L('अवलंबून व्यक्ती', 'Dependents')} name="avalambun" data={data} setData={setData} type="number" />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('जामिनदारांची माहिती', 'Guarantors Information')}</div>
//         <div className="field-grid cols-1">
//           <div className="sub-card">
//             <div className="sub-card-title">१) {L('जामिनदार', 'Guarantor')}</div>
//             <div className="field-grid cols-3" style={{ padding: 0 }}>
//               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen1Naav" data={data} setData={setData} />
//               <TI label={L('वय', 'Age')} name="jameen1Vay" data={data} setData={setData} type="number" />
//             </div>
//           </div>
//           <div className="sub-card">
//             <div className="sub-card-title">२) {L('जामिनदार', 'Guarantor')}</div>
//             <div className="field-grid cols-3" style={{ padding: 0 }}>
//               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen2Naav" data={data} setData={setData} />
//               <TI label={L('वय', 'Age')} name="jameen2Vay" data={data} setData={setData} type="number" />
//             </div>
//           </div>
//           {/* <div className="sub-card">
//             <div className="sub-card-title">३) {L('जामिनदार', 'Guarantor')}</div>
//             <div className="field-grid cols-3" style={{ padding: 0 }}>
//               <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen3Naav" data={data} setData={setData} />
//               <TI label={L('वय', 'Age')} name="jameen3Vay" data={data} setData={setData} type="number" />
//             </div>
//           </div> */}

//           {extraGuarantors.map((g, idx) => (
//             <div className="sub-card" key={g.id}>
//               <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <span>{idx + 3}) {L('जामिनदार', 'Guarantor')}</span>
//                 <button className="bl-delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
//                 </button>
//               </div>
//               <div className="field-grid cols-3" style={{ padding: 0 }}>
//                 <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={`eg_${g.id}_Naav`} data={data} setData={setData} />
//                 <TI label={L('वय', 'Age')} name={`eg_${g.id}_Vay`} data={data} setData={setData} type="number" />
//               </div>
//             </div>
//           ))}

//           <button className="bl-add-guarantor-link" onClick={addGuarantor}>
//             <span style={{ fontSize: 18 }}>+</span> {L('जामिनदार जोडा', 'Add Guarantor')}
//           </button>

//           {totalGuarantors > 0 && (
//             <div style={{ fontSize: 11, color: '#64748b', marginTop: 8, padding: '6px 12px', background: '#f0f4ff', borderRadius: 4 }}>
//               ℹ️ {L(`एकूण ${totalGuarantors} जामिनदारांचे स्वतंत्र फॉर्म (पान) प्रिंटमध्ये समाविष्ट होतील.`, `Total ${totalGuarantors} guarantor detail pages will be included in the print.`)}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>,

//     // ── STEP 2: Borrower ──
//     <PersonBlock key={1} prefix="b" data={data} setData={setData} title={L('कर्जदाराची माहिती', "Borrower's Information")} lang={lang} />,

//     // ── STEP 3: Guarantor 1 ──
//     <PersonBlock key={2} prefix="g1" data={data} setData={setData} title={L('जामिनदार क्रमांक १ ची माहिती', 'Guarantor No. 1 Information')} lang={lang} />,

//     // ── STEP 4: Guarantor 2 ──
//     <PersonBlock key={3} prefix="g2" data={data} setData={setData} title={L('जामिनदार क्रमांक २ ची माहिती', 'Guarantor No. 2 Information')} lang={lang} />,

//     // ── Dynamic Extra Guarantor Steps ──
//     ...extraGuarantorSteps,

//     // ── Business Details ──
//     <BusinessDetailsBlock key="biz" data={data} setData={setData} lang={lang} />,

//     // ── Insurance & Tax ──
//     <InsuranceTaxBlock key="ins" data={data} setData={setData} lang={lang} />,

//     // ── Collateral ──
//     <CollateralBlock key="col" data={data} setData={setData} lang={lang} />,

//     // ── Review ──
//     <div key="review">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('सारांश', 'Review Summary')}</div>
//         {[
//           {
//             title: L('मूलभूत माहिती', 'Basic Info'),
//             items: [
//               [L('अर्जदाराचे नाव', "Applicant's Name"), data.arjdarNaav],
//               [L('कर्ज रक्कम ₹', 'Loan Amount ₹'), data.karjRakkam],
//               [L('कर्ज उद्देश', 'Loan Purpose'), data.karan],
//               [L('परतफेड कालावधी', 'Repayment Period'), data.paratfedKalavadhi ? `${data.paratfedKalavadhi} ${L('महिने', 'months')}` : ''],
//             ]
//           },
//           {
//             title: L('कर्जदाराची माहिती', "Borrower's Info"),
//             items: [
//               [L('नाव', 'Name'), data.bNaav],
//               [L('मोबाईल', 'Mobile'), data.bMobile],
//               [L('मासिक वेतन', 'Monthly Salary'), data.bMonthlyVetan],
//             ]
//           },
//           {
//             title: L('जामिनदार क्र. १', 'Guarantor No. 1'),
//             items: [
//               [L('नाव', 'Name'), data.g1Naav],
//               [L('मोबाईल', 'Mobile'), data.g1Mobile],
//             ]
//           },
//           {
//             title: L('जामिनदार क्र. २', 'Guarantor No. 2'),
//             items: [
//               [L('नाव', 'Name'), data.g2Naav],
//               [L('मोबाईल', 'Mobile'), data.g2Mobile],
//             ]
//           },
//           ...extraGuarantors.map((g, i) => ({
//             title: L(`जामिनदार क्र. ${i + 4}`, `Guarantor No. ${i + 4}`),
//             items: [
//               [L('नाव', 'Name'), data[`eg_${g.id}_Naav`]],
//               [L('मोबाईल', 'Mobile'), data[`eg_${g.id}_Mobile`]],
//             ]
//           })),
//           {
//             title: L('व्यवसायाची माहिती', 'Business Info'),
//             items: [
//               [L('फर्म नाव', 'Firm Name'), data.bizFirmName],
//               [L('व्यवसायाचे स्वरूप', 'Business Type'), data.bizType],
//               [L('निव्वळ वार्षिक उत्पन्न', 'Net Annual Income'), data.bizNetIncome],
//             ]
//           },
//           {
//             title: L('तारण मिळकत', 'Collateral'),
//             items: [
//               [L('मिळकतीचे स्वरूप', 'Property Type'), data.colPropType],
//               [L('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹'), data.colGovtVal],
//               [L('बाजारभाव ₹', 'Market Value ₹'), data.colMarketVal],
//             ]
//           },
//         ].map(sec => (
//           <div key={sec.title} className="review-section">
//             <h3>{sec.title}</h3>
//             <div className="review-grid">
//               {sec.items.map(([l, v]) => (
//                 <div key={l} className="review-item">
//                   <div className="rv-label">{l}</div>
//                   <div className="rv-val">{v || '—'}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//       <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center' }}>
//         <button className="bl-btn bl-btn-secondary" onClick={handleSubmit}>{L('सबमिट', 'Submit')}</button>
//         <button className="bl-btn bl-btn-primary" onClick={() => setShowPreview(true)}>{L('प्रिंट प्रीव्ह्यू', 'Print Preview')}</button>
//       </div>
//     </div>,
//   ];

//   // ── Preview Mode ──
//   if (showPreview) {
//     return (
//       <div className="business-loan-wrapper preview-mode">
//         <div className="bl-preview-toolbar no-print">
//           <button className="bl-btn bl-btn-secondary" onClick={() => setShowPreview(false)}>← {L('फॉर्मकडे परत', 'Back to Form')}</button>
//           <div className="bl-preview-title">{L('व्यवसाय कर्ज - प्रिंट प्रीव्ह्यू', 'Business Loan - Print Preview')}</div>
//           <button className="bl-btn bl-btn-primary" onClick={() => window.print()}>{L('प्रिंट करा', 'Print')}</button>
//         </div>
//         <div className="bl-preview-content">
//           <div className="bl-print-area-wrapper">
//             <BusinessLoanPrint data={data} clientInfo={{}} lang={lang} />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── Form Mode ──
//   return (
//     <div className="business-loan-wrapper no-print">
//       {/* Progress Bar */}
//       <div className="bl-progress-bar">
//         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//           <div className="bl-progress-pill">{step + 1} / {stepsList.length}</div>
//           <div className="bl-progress-label">{stepsList[step]}</div>
//         </div>
//         <div className="bl-lang-switcher">
//           <button
//             className={`bl-lang-btn ${lang === 'en' ? 'active' : ''}`}
//             onClick={() => toggleLang('en')}
//           >
//             EN
//           </button>
//           <button
//             className={`bl-lang-btn ${lang === 'mr' ? 'active' : ''}`}
//             onClick={() => toggleLang('mr')}
//           >
//             मराठी
//           </button>
//         </div>
//       </div>

//       <div className="form-container">
//         <div className="form-card">
//           <div className="form-body">{stepContent[step]}</div>
//           <div className="nav-bar">
//             <button className={`bl-btn bl-btn-secondary ${step === 0 ? 'bl-btn-disabled' : ''}`} onClick={prev} disabled={step === 0}>
//               {L('मागे', 'Back')}
//             </button>
//             <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
//               {L('पान', 'Page')} {step + 1} / {stepsList.length}
//             </div>
//             {step < stepsList.length - 1 ? (
//               <button className="bl-btn bl-btn-primary" onClick={next}>{L('जतन करा व पुढे', 'Save & Next')}</button>
//             ) : (
//               <div style={{ width: 100 }} />
//             )}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useRef, useEffect } from "react";
import './Businessloanform.css';
import BusinessLoanPrint from "./BusinessLoanPrint";
import {
  saveStep1, updateStep1,
  saveStep2, saveStep3, saveStep4,
  saveExtraGuarantor,
  saveStep5, saveStep6, saveStep7,
  submitApplication,
} from '../../services/Businessloanapi';

// ─── Number to Words ───────────────────────────────────────────────────────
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

// ─── Initial State ─────────────────────────────────────────────────────────
const initState = {
  dinank: '', saCra: '', karjKhate: '', shakha: '',
  arjdarNaav: '', arjdarVay: '',
  karjRakkam: '', akshari: '',
  paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
  karan: '',
  vaivahik: 'विवाहित', avalambun: '',
  jameen1Naav: '', jameen1Vay: '',
  jameen2Naav: '', jameen2Vay: '',
  extraGuarantors: [],

  bPhoto: null, bNaav: '', bVay: '', bSabasadNo: '', bShares: '', bSharesRakkam: '',
  bVadilNaav: '', bVadilVay: '', bAaiNaav: '', bAaiVay: '',
  bPatta: '', bPinKod: '', bDurdhvani: '', bMobile: '', bEmail: '',
  bJageSwaarup: [], bKalavadhi_m: '', bKalavadhi_v: '', bVaivahik: 'विवाहित', bAvalambun: '',
  bCompany: '', bCompanyPatta: '', bCompanyPin: '', bCompanyTel: '', bCompanyMobile: '', bCompanyEmail: '',
  bVibhag: '', bHudda: '', bEmpCode: '', bKarj_m: '', bKarj_v: '', bSeva: '',
  bMonthlyVetan: '', bKapat: '', bNiwal: '',
  bVaarshik: '', bKharcha: '', bNiwalVaarshik: '',
  bKutumb: '', bKutumbType: 'मासिक',
  bShetiNaav: '', bShetiNaate: '',
  bGaavMukkam: '', bGaavPost: '', bGaavTaluka: '', bGaavJilha: '', bGaavRajya: '', bGaavPin: '', bGaavDurdhvani: '', bGaavMobile: '',
  bPurvKarjPrakar: '', bPurvKhate: '', bPurvRakkam: '', bPurvDin1: '', bPurvDin2: '',
  bJam94aKarjdarNaav: '', bJam94aPrakar: '', bJam94aKhate: '', bJam94aRakkam: '', bJam94aDin1: '', bJam94aDin2: '',
  bJam94bKarjdarNaav: '', bJam94bPrakar: '', bJam94bKhate: '', bJam94bRakkam: '', bJam94bDin1: '', bJam94bDin2: '',
  bKutumb95Naav: '', bKutumb95Prakar: '', bKutumb95Khate: '', bKutumb95Rakkam: '', bKutumb95Din1: '', bKutumb95Din2: '',
  bBank96Naav: '', bBank96Shakha: '', bBank96Prakar: '', bBank96Khate: '', bBank96Rakkam: '', bBank96Din1: '', bBank96Din2: '',
  bDinank: '', bThikan: '',

  g1Photo: null, g1Naav: '', g1Vay: '', g1SabasadNo: '', g1Shares: '', g1SharesRakkam: '',
  g1VadilNaav: '', g1VadilVay: '', g1AaiNaav: '', g1AaiVay: '',
  g1Patta: '', g1PinKod: '', g1Durdhvani: '', g1Mobile: '', g1Email: '',
  g1JageSwaarup: [], g1Kalavadhi_m: '', g1Kalavadhi_v: '', g1Vaivahik: 'विवाहित', g1Avalambun: '',
  g1Company: '', g1CompanyPatta: '', g1CompanyPin: '', g1CompanyTel: '', g1CompanyMobile: '', g1CompanyEmail: '',
  g1Vibhag: '', g1Hudda: '', g1EmpCode: '', g1Karj_m: '', g1Karj_v: '', g1Seva: '',
  g1MonthlyVetan: '', g1Kapat: '', g1Niwal: '',
  g1Vaarshik: '', g1Kharcha: '', g1NiwalVaarshik: '',
  g1Kutumb: '', g1KutumbType: 'मासिक',
  g1ShetiNaav: '', g1ShetiNaate: '',
  g1GaavMukkam: '', g1GaavPost: '', g1GaavTaluka: '', g1GaavJilha: '', g1GaavRajya: '', g1GaavPin: '', g1GaavDurdhvani: '', g1GaavMobile: '',
  g1PurvKarjPrakar: '', g1PurvKhate: '', g1PurvRakkam: '', g1PurvDin1: '', g1PurvDin2: '',
  g1Jam94aKarjdarNaav: '', g1Jam94aPrakar: '', g1Jam94aKhate: '', g1Jam94aRakkam: '', g1Jam94aDin1: '', g1Jam94aDin2: '',
  g1Jam94bKarjdarNaav: '', g1Jam94bPrakar: '', g1Jam94bKhate: '', g1Jam94bRakkam: '', g1Jam94bDin1: '', g1Jam94bDin2: '',
  g1Kutumb95Naav: '', g1Kutumb95Prakar: '', g1Kutumb95Khate: '', g1Kutumb95Rakkam: '', g1Kutumb95Din1: '', g1Kutumb95Din2: '',
  g1Bank96Naav: '', g1Bank96Shakha: '', g1Bank96Prakar: '', g1Bank96Khate: '', g1Bank96Rakkam: '', g1Bank96Din1: '', g1Bank96Din2: '',
  g1Dinank: '', g1Thikan: '',

  g2Photo: null, g2Naav: '', g2Vay: '', g2SabasadNo: '', g2Shares: '', g2SharesRakkam: '',
  g2VadilNaav: '', g2VadilVay: '', g2AaiNaav: '', g2AaiVay: '',
  g2Patta: '', g2PinKod: '', g2Durdhvani: '', g2Mobile: '', g2Email: '',
  g2JageSwaarup: [], g2Kalavadhi_m: '', g2Kalavadhi_v: '', g2Vaivahik: 'विवाहित', g2Avalambun: '',
  g2Company: '', g2CompanyPatta: '', g2CompanyPin: '', g2CompanyTel: '', g2CompanyMobile: '', g2CompanyEmail: '',
  g2Vibhag: '', g2Hudda: '', g2EmpCode: '', g2Karj_m: '', g2Karj_v: '', g2Seva: '',
  g2MonthlyVetan: '', g2Kapat: '', g2Niwal: '',
  g2Vaarshik: '', g2Kharcha: '', g2NiwalVaarshik: '',
  g2Kutumb: '', g2KutumbType: 'मासिक',
  g2ShetiNaav: '', g2ShetiNaate: '',
  g2GaavMukkam: '', g2GaavPost: '', g2GaavTaluka: '', g2GaavJilha: '', g2GaavRajya: '', g2GaavPin: '', g2GaavDurdhvani: '', g2GaavMobile: '',
  g2PurvKarjPrakar: '', g2PurvKhate: '', g2PurvRakkam: '', g2PurvDin1: '', g2PurvDin2: '',
  g2Jam94aKarjdarNaav: '', g2Jam94aPrakar: '', g2Jam94aKhate: '', g2Jam94aRakkam: '', g2Jam94aDin1: '', g2Jam94aDin2: '',
  g2Jam94bKarjdarNaav: '', g2Jam94bPrakar: '', g2Jam94bKhate: '', g2Jam94bRakkam: '', g2Jam94bDin1: '', g2Jam94bDin2: '',
  g2Kutumb95Naav: '', g2Kutumb95Prakar: '', g2Kutumb95Khate: '', g2Kutumb95Rakkam: '', g2Kutumb95Din1: '', g2Kutumb95Din2: '',
  g2Bank96Naav: '', g2Bank96Shakha: '', g2Bank96Prakar: '', g2Bank96Khate: '', g2Bank96Rakkam: '', g2Bank96Din1: '', g2Bank96Din2: '',
  g2Dinank: '', g2Thikan: '',

  bizNature: '', bizType: '', bizJagaType: '', bizArea: '',
  bizFirmName: '', bizAddress: '', bizAddress2: '', bizPin: '', bizTel: '', bizEmail: '',
  bizPan: '', bizGumasta: '', bizSalesTax: '', bizVat: '', bizServiceTax: '', bizOtherLicense: '',
  bizLicenseYes: null, bizResidentYes: null,
  bizSince: '', bizExperience: '',
  bizAnnualIncome: '', bizAnnualExpense: '', bizNetIncome: '',
  bizCust1Naav: '', bizCust1Patta: '',
  bizCust2Naav: '', bizCust2Patta: '',
  bizSupp1Naav: '', bizSupp1Patta: '',
  bizSupp2Naav: '', bizSupp2Patta: '',
  bizExtra1: '', bizExtra2: '', bizExtra3: '', bizExtra4: '',

  insCompany: '', insAddress: '', insPolicy: '',
  insDurFrom_d: '', insDurTo_d: '',
  insAmount: '', insPremium: '', insPremiumType: '',
  insLoanYes: null, insLoanBank: '', insLoanAddress: '', insLoanAmount: '',
  insLoanDate_d: '', insLoanBalance: '',
  itPan: '', itSince: '',
  itYear1From: '', itYear1To: '', itAmount1: '', itDate1: '',
  itYear2From: '', itYear2To: '', itAmount2: '', itDate2: '',
  itYear3From: '', itYear3To: '', itAmount3: '', itDate3: '',
  ptNo: '', ptSince: '',
  ptYear1From: '', ptYear1To: '', ptAmount1: '', ptDate1: '',
  ptYear2From: '', ptYear2To: '', ptAmount2: '', ptDate2: '',
  ptYear3From: '', ptYear3To: '', ptAmount3: '', ptDate3: '',

  colPropType: '', colPropTypeOther: '',
  colAddress: '', colAddress2: '', colPin: '', colTel: '', colMobile: '',
  colGalaArea: '', colBuildYear: '', colCitySurvey: '', colPlot: '', colWard: '',
  colCompletionCert: '', colOCDate: '', colConveyanceDate: '', colHousingReg: '', colMemberNo: '',
  colLandArea: '', colNADate: '', colLandCitySurvey: '', colLandPlot: '', colLandWard: '',
  colGutNo: '', colHissaNo: '', colEast: '', colWest: '', colSouth: '', colNorth: '',
  colGovtVal: '', colMarketVal: '',
  colInsCompany: '', colInsAddress: '', colInsAddress2: '', colInsPolicy: '',
  colInsDurFrom_d: '', colInsDurTo_d: '',
  colInsAmount: '', colInsPremium: '',
};

// ─── Helper to build per-extra-guarantor initial fields ────────────────────
function buildExtraGuarantorFields(id) {
  const prefix = `eg_${id}_`;
  return {
    [`${prefix}Photo`]: null,
    [`${prefix}Naav`]: '', [`${prefix}Vay`]: '', [`${prefix}SabasadNo`]: '',
    [`${prefix}Shares`]: '', [`${prefix}SharesRakkam`]: '',
    [`${prefix}VadilNaav`]: '', [`${prefix}VadilVay`]: '',
    [`${prefix}AaiNaav`]: '', [`${prefix}AaiVay`]: '',
    [`${prefix}Patta`]: '', [`${prefix}PinKod`]: '', [`${prefix}Durdhvani`]: '',
    [`${prefix}Mobile`]: '', [`${prefix}Email`]: '',
    [`${prefix}JageSwaarup`]: [], [`${prefix}Kalavadhi_m`]: '', [`${prefix}Kalavadhi_v`]: '',
    [`${prefix}Vaivahik`]: 'विवाहित', [`${prefix}Avalambun`]: '',
    [`${prefix}Company`]: '', [`${prefix}CompanyPatta`]: '', [`${prefix}CompanyPin`]: '',
    [`${prefix}CompanyTel`]: '', [`${prefix}CompanyMobile`]: '', [`${prefix}CompanyEmail`]: '',
    [`${prefix}Vibhag`]: '', [`${prefix}Hudda`]: '', [`${prefix}EmpCode`]: '',
    [`${prefix}Karj_m`]: '', [`${prefix}Karj_v`]: '', [`${prefix}Seva`]: '',
    [`${prefix}MonthlyVetan`]: '', [`${prefix}Kapat`]: '', [`${prefix}Niwal`]: '',
    [`${prefix}Vaarshik`]: '', [`${prefix}Kharcha`]: '', [`${prefix}NiwalVaarshik`]: '',
    [`${prefix}Kutumb`]: '', [`${prefix}KutumbType`]: 'मासिक',
    [`${prefix}ShetiNaav`]: '', [`${prefix}ShetiNaate`]: '',
    [`${prefix}GaavMukkam`]: '', [`${prefix}GaavPost`]: '', [`${prefix}GaavTaluka`]: '',
    [`${prefix}GaavJilha`]: '', [`${prefix}GaavRajya`]: '', [`${prefix}GaavPin`]: '',
    [`${prefix}GaavDurdhvani`]: '', [`${prefix}GaavMobile`]: '',
    [`${prefix}PurvKarjPrakar`]: '', [`${prefix}PurvKhate`]: '', [`${prefix}PurvRakkam`]: '',
    [`${prefix}PurvDin1`]: '', [`${prefix}PurvDin2`]: '',
    [`${prefix}Jam94aKarjdarNaav`]: '', [`${prefix}Jam94aPrakar`]: '', [`${prefix}Jam94aKhate`]: '',
    [`${prefix}Jam94aRakkam`]: '', [`${prefix}Jam94aDin1`]: '', [`${prefix}Jam94aDin2`]: '',
    [`${prefix}Jam94bKarjdarNaav`]: '', [`${prefix}Jam94bPrakar`]: '', [`${prefix}Jam94bKhate`]: '',
    [`${prefix}Jam94bRakkam`]: '', [`${prefix}Jam94bDin1`]: '', [`${prefix}Jam94bDin2`]: '',
    [`${prefix}Kutumb95Naav`]: '', [`${prefix}Kutumb95Prakar`]: '', [`${prefix}Kutumb95Khate`]: '',
    [`${prefix}Kutumb95Rakkam`]: '', [`${prefix}Kutumb95Din1`]: '', [`${prefix}Kutumb95Din2`]: '',
    [`${prefix}Bank96Naav`]: '', [`${prefix}Bank96Shakha`]: '', [`${prefix}Bank96Prakar`]: '',
    [`${prefix}Bank96Khate`]: '', [`${prefix}Bank96Rakkam`]: '', [`${prefix}Bank96Din1`]: '',
    [`${prefix}Bank96Din2`]: '', [`${prefix}Dinank`]: '', [`${prefix}Thikan`]: '',
  };
}

// ─── Helper Components ─────────────────────────────────────────────────────
function TI({ label, name, data, setData, type = 'text', className = '', required = false, ...rest }) {
  return (
    <div className={`field ${className}`}>
      <label>{label} {required && <span style={{ color: '#ef4444' }}>*</span>}</label>
      <input
        type={type}
        value={data[name] || ''}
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
      <textarea rows={rows} value={data[name] || ''} onChange={e => setData(p => ({ ...p, [name]: e.target.value }))} />
    </div>
  );
}

function Radio({ label, name, options, data, setData }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="radio-group">
        {options.map(o => (
          <label key={String(o.val)} className="radio-item">
            <input type="radio" name={name} value={String(o.val)} checked={data[name] === o.val} onChange={() => setData(p => ({ ...p, [name]: o.val }))} />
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

function PhotoUpload({ label, name, data, setData }) {
  const ref = useRef();
  const handleFile = e => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => setData(p => ({ ...p, [name]: ev.target.result }));
    reader.readAsDataURL(f);
  };
  return (
    <div className="field" style={{ alignItems: 'flex-start', justifyContent: 'flex-start' }}>
      <label>{label}</label>
      <div className="photo-upload" onClick={() => ref.current.click()}>
        {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span>photo<span></span></>}
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
    </div>
  );
}


// ─── Person Block ──────────────────────────────────────────────────────────
function PersonBlock({ prefix, data, setData, title, lang, nameSource }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={prefix + name} data={data} setData={setData} type={type} {...extra} />;

  const jageOpts = [
    { val: 'स्वःमालकीचे', label: L('स्वःमालकीचे', 'Self-owned') },
    { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
    { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
    { val: 'कंपनी क्वार्टर्स', label: L('कंपनी क्वार्टर्स', 'Company Qtrs') },
    { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
  ];
  const maritalOpts = [
    { val: 'विवाहित', label: L('विवाहित', 'Married') },
    { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') },
  ];
  const incomeOpts = [
    { val: 'मासिक', label: L('मासिक', 'Monthly') },
    { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
  ];

  return (
    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {title} — {L('वैयक्तिक माहिती', 'Personal Information')}</div>
        <div style={{ display: 'flex', gap: 24, padding: '0 10px' }}>
          <PhotoUpload label={L('', '')} name={prefix + 'Photo'} data={data} setData={setData} />
          <div style={{ flex: 1 }}>
            <div className="field-grid cols-3" style={{ padding: 0 }}>
              {/* {ti('संपूर्ण नाव', 'Full Name', 'Naav', 'text', { required: true })} */}
              <div className="field">
                <label>{L('संपूर्ण नाव', 'Full Name')} <span style={{ color: '#ef4444' }}>*</span></label>
                <input
                  type="text"
                  value={data[prefix + 'Naav'] || (nameSource ? data[nameSource] || '' : '')}
                  onChange={e => setData(p => ({
                    ...p,
                    [prefix + 'Naav']: e.target.value,
                    ...(nameSource ? { [nameSource]: e.target.value } : {}),
                  }))}
                />
              </div>
              {ti('वय', 'Age', 'Vay', 'number')}
              {ti('सभासद क्रमांक', 'Member No.', 'SabasadNo')}
              {ti('भाग (शेअर्स) संख्या', 'Shares Count', 'Shares', 'number')}
              {ti('शेअर्स रक्कम ₹', 'Shares Amount ₹', 'SharesRakkam', 'number')}
            </div>
          </div>
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('वडील/पतीचे नाव', "Father/Husband's Name", 'VadilNaav')}
          {ti('वय', 'Age', 'VadilVay', 'number')}
          <div />
          {ti('आईचे नाव', "Mother's Name", 'AaiNaav')}
          {ti('वय', 'Age', 'AaiVay', 'number')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('राहण्याचा पत्ता', 'Residential Address')} name={prefix + 'Patta'} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पिन कोड', 'Pin Code', 'PinKod')}
          {ti('दूरध्वनी', 'Telephone', 'Durdhvani')}
          {ti('मोबाईल', 'Mobile', 'Mobile')}
          {ti('ई मेल', 'Email', 'Email')}
          {ti('अवलंबून व्यक्ती', 'Dependents', 'Avalambun', 'number')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <CheckGroup
            label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')}
            name={prefix + 'JageSwaarup'}
            options={jageOpts}
            data={data} setData={setData}
          />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti(' सध्याच्या जागेत राहत असल्याचा कालावधी -कालावधी (महिने)', 'Duration (Months)', 'Kalavadhi_m', 'number')}
          {ti(' सध्याच्या जागेत राहत असल्याचा कालावधी -कालावधी (वर्षे)', 'Duration (Years)', 'Kalavadhi_v', 'number')}
          <Radio label={L('वैवाहिक स्थिती', 'Marital Status')} name={prefix + 'Vaivahik'} options={maritalOpts} data={data} setData={setData} />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('नोकरी/व्यवसायाचा तपशील', 'Job/Business Details')}</div>
        <div className="field-grid cols-3">
          {ti('कंपनीचे नाव', 'Company Name', 'Company')}
          {ti('विभाग', 'Department', 'Vibhag')}
          {ti('हुद्दा', 'Designation', 'Hudda')}
          {ti('कर्मचारी कोड', 'Employee Code', 'EmpCode')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('कंपनीचा पत्ता', 'Company Address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पिन कोड', 'Pin Code', 'CompanyPin')}
          {ti('दूरध्वनी', 'Telephone', 'CompanyTel')}
          {ti('मोबाईल', 'Mobile', 'CompanyMobile')}
          {ti('ई मेल/वेबसाईट', 'Email/Website', 'CompanyEmail')}
          {ti('सेवानिवृत्ती दिनांक', 'Retirement Date', 'Seva', 'date')}
          <div />
          {ti('नोकरी / व्यवसायाचा कालावधी - कालावधी (महिने)', 'Duration (Months)', 'Karj_m', 'number')}
          {ti(' नोकरी / व्यवसायाचा कालावधी - कालावधी (वर्षे)', 'Duration (Years)', 'Karj_v', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('उत्पन्नाचा तपशील', 'Income Details')}</div>
        <div className="field-grid cols-3">
          {ti(' अ) एकूण मासिक वेतन ₹', 'Monthly Salary ₹', 'MonthlyVetan', 'number')}
          {ti('एकूण कपात ₹', 'Deductions ₹', 'Kapat', 'number')}
          {ti('निव्वळ वेतन ₹', 'Net Salary ₹', 'Niwal', 'number')}
          {ti(' ब) वार्षिक उत्पन्न ₹', 'Annual Income ₹', 'Vaarshik', 'number')}
          {ti('एकूण खर्च ₹', 'Total Expenses ₹', 'Kharcha', 'number')}
          {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'NiwalVaarshik', 'number')}
          {ti(' क) कुटुंब निव्वळ उत्पन्न ₹', 'Family Net Income ₹', 'Kutumb', 'number')}
          <Radio label={L('उत्पन्न कालावधी', 'Income Period')} name={prefix + 'KutumbType'} options={incomeOpts} data={data} setData={setData} />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('घर/शेती व गावचा पत्ता', 'Property & Village Address')}</div>
        <div className="field-grid cols-3">
          {ti('घर/शेती मालकाचे नाव', 'Property Owner Name', 'ShetiNaav')}
          {ti('नाते', 'Relation', 'ShetiNaate')}
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('मुक्काम', 'Village/Mukkam', 'GaavMukkam')}
          {ti('पोस्ट', 'Post', 'GaavPost')}
          {ti('तालुका', 'Taluka', 'GaavTaluka')}
          {ti('जिल्हा', 'District', 'GaavJilha')}
          {ti('राज्य', 'State', 'GaavRajya')}
          {ti('पिन कोड', 'Pin Code', 'GaavPin')}
          {ti('दूरध्वनी', 'Telephone', 'GaavDurdhvani')}
          {ti('मोबाईल', 'Mobile', 'GaavMobile')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('मागील कर्जाचा तपशील ', 'Previous Loan Details ')}</div>
        <div className="sub-card">
          <div className="sub-card-title"> {L('संस्थेकडून पूर्वी कर्ज', 'Previous Loan from Institution')}</div>
          <div className="field-grid cols-3" style={{ padding: 0 }}>
            {ti('कर्ज प्रकार', 'Loan Type', 'PurvKarjPrakar')}
            {ti('खाते क्र.', 'A/C No.', 'PurvKhate')}
            {ti('रक्कम ₹', 'Amount ₹', 'PurvRakkam', 'number')}
            {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'PurvDin1', 'date')}
            {ti('कर्ज परतफेडीचा दिनांक', 'Repayment Date', 'PurvDin2', 'date')}
          </div>
        </div>

        <div className="sub-card">
          <div className="sub-card-title"> {L('जामिनदार असल्यास तपशील', 'As Guarantor Details')}</div>
          {[
            { key: 'Jam94a', mr: 'अ', en: 'A' },
            { key: 'Jam94b', mr: 'ब', en: 'B' },
          ].map(item => (
            <div key={item.key} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0e1a40', marginBottom: 6 }}>
                {lang === 'mr' ? item.mr : item.en})
              </div>
              <div className="field-grid cols-3" style={{ padding: 0 }}>
                {ti('कर्जदाराचे नाव', "Borrower's Name", item.key + 'KarjdarNaav')}
                {ti('कर्ज प्रकार', 'Loan Type', item.key + 'Prakar')}
                {ti('खाते क्र.', 'A/C No.', item.key + 'Khate')}
                {ti('रक्कम ₹', 'Amount ₹', item.key + 'Rakkam', 'number')}
                {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', item.key + 'Din1', 'date')}
                {ti('कर्ज परत फेडीचा दिनांक', 'Repayment Date', item.key + 'Din2', 'date')}
              </div>
            </div>
          ))}
        </div>

        <div className="sub-card">
          <div className="sub-card-title"> {L('कुटुंब सदस्यांनी घेतलेले कर्ज', 'Family Member Loans')}</div>
          <div className="field-grid cols-3" style={{ padding: 0 }}>
            {ti('नाव', 'Name', 'Kutumb95Naav')}
            {ti('कर्ज प्रकार', 'Loan Type', 'Kutumb95Prakar')}
            {ti('खाते क्र.', 'A/C No.', 'Kutumb95Khate')}
            {ti('रक्कम ₹', 'Amount ₹', 'Kutumb95Rakkam', 'number')}
            {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Kutumb95Din1', 'date')}
            {ti('कर्ज परत फेडीचा दिनांक', 'Repayment Date', 'Kutumb95Din2', 'date')}
          </div>
        </div>

        <div className="sub-card">
          <div className="sub-card-title"> {L('इतर बँक/संस्थेकडून कर्ज', 'Loans from Other Banks/Institutions')}</div>
          <div className="field-grid cols-3" style={{ padding: 0 }}>
            {ti('बँक/संस्थेचे नाव', 'Bank/Institution Name', 'Bank96Naav')}
            {ti('शाखा', 'Branch', 'Bank96Shakha')}
            {ti('कर्ज प्रकार', 'Loan Type', 'Bank96Prakar')}
            {ti('खाते क्र.', 'A/C No.', 'Bank96Khate')}
            {ti('रक्कम ₹', 'Amount ₹', 'Bank96Rakkam', 'number')}
            {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Bank96Din1', 'date')}
            {ti('कर्ज परत फेडीचा दिनांक', 'Repayment Date', 'Bank96Din2', 'date')}
          </div>
        </div>

        <div className="section">
          <div className="section-title"><span>■</span> {L('स्वाक्षरी', 'Signature')}</div>
          <div className="field-grid cols-3">
            {ti('ठिकाण', 'Place', 'Thikan')}
            {ti('दिनांक', 'Date', 'Dinank', 'date')}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Business Details Block ────────────────────────────────────────────────
function BusinessDetailsBlock({ data, setData, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

  const bizTypeOpts = [
    { val: 'पब्लिक लि.', label: L('पब्लिक लि.', 'Public Ltd.') },
    { val: 'प्रा. लि.', label: L('प्रा. लि.', 'Pvt. Ltd.') },
    { val: 'भागीदारी', label: L('भागीदारी', 'Partnership') },
    { val: 'खाजगी', label: L('खाजगी', 'Proprietary') },
    { val: 'व्यापारी ', label: L('व्यापारी ', 'Trade') },
    { val: 'शेती', label: L('शेती', 'Agriculture') },
    { val: 'इतर', label: L('इतर', 'Other') },
  ];

  const bizJagaOpts = [
    { val: 'स्व:मालकीची', label: L('स्व:मालकीची', 'Self-owned') },
    { val: 'वडिलोपार्जित', label: L('वडिलोपार्जित', 'Ancestral') },
    { val: 'पागडीची', label: L('पागडीची', 'Pagadi') },
    { val: 'भाडेतत्त्वावर', label: L('भाडेतत्त्वावर', 'Rented') },
    { val: 'लिजवर', label: L('लिजवर', 'Lease') },
  ];

  return (
    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {L('अर्जदाराच्या व्यवसायाची माहिती', "Applicant's Business Information")}</div>
        <div className="field-grid cols-1">
          <TA label={L('व्यवसायाचे कामकाजाचे स्वरूप', 'Nature of Business Work')} name="bizNature" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('व्यवसायाचे स्वरूप', 'Business Type')} name="bizType" options={bizTypeOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('व्यवसायाच्या जागेचे स्वरूप (अ)', 'Business Premises Type (a)')} name="bizJagaType" options={bizJagaOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'bizArea', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('कंपनी/फर्म माहिती', 'Company/Firm Information')}</div>
        <div className="field-grid cols-3">
          {ti('कंपनी/फर्मचे नाव', 'Company/Firm Name', 'bizFirmName')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="bizAddress" data={data} setData={setData} />
          <TA label="" name="bizAddress2" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पिन कोड', 'Pin Code', 'bizPin')}
          {ti('दूरध्वनी/मोबाईल', 'Tel/Mobile', 'bizTel')}
          {ti('ई मेल आयडी', 'Email ID', 'bizEmail')}
          {ti('पॅन कार्ड क्र.', 'PAN Card No.', 'bizPan')}
          {ti('गुमास्ता लायसन्स क्र.', 'Gumasta License No.', 'bizGumasta')}
          {ti('विक्रीकर क्र.', 'Sales Tax No.', 'bizSalesTax')}
          {ti('व्हॅट (VAT) क्र.', 'VAT No.', 'bizVat')}
          {ti('सर्व्हिस टॅक्स क्र.', 'Service Tax No.', 'bizServiceTax')}
          {ti('इतर लायसन्स', 'Other Licenses', 'bizOtherLicense')}
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          <Radio
            label={L('सर्व लायसन्स आहेत काय?', 'All Licenses Available?')}
            name="bizLicenseYes"
            options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
            data={data} setData={setData}
          />
          <Radio
            label={L('लघुउद्योग/वाहन विभागाचे रहिवासी?', 'Small Industry/Transport Resident?')}
            name="bizResidentYes"
            options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
            data={data} setData={setData}
          />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('व्यवसाय केव्हापासून?', 'Business Running Since', 'bizSince')}
          {ti('व्यवसायाचा अनुभव', 'Business Experience', 'bizExperience')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('वार्षिक उत्पन्न तपशील', 'Annual Income Details')}</div>
        <div className="field-grid cols-3">
          {ti('एकूण वार्षिक उत्पन्न ₹', 'Total Annual Income ₹', 'bizAnnualIncome', 'number')}
          {ti('एकूण वार्षिक खर्च(सर्व करांसहित) ₹', 'Total Annual Expenses ₹', 'bizAnnualExpense', 'number')}
          {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'bizNetIncome', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('नियमित ग्राहक व पुरवठादार', 'Regular Customers & Suppliers')}</div>
        {[1, 2].map(i => (
          <div className="sub-card" key={`cust${i}`}>
            <div className="sub-card-title">{L(`ग्राहक ${i}`, `Customer ${i}`)}</div>
            <div className="field-grid cols-1" style={{ padding: 0 }}>
              {ti('नाव', 'Name', `bizCust${i}Naav`)}
              <TA label={L('पत्ता', 'Address')} name={`bizCust${i}Patta`} data={data} setData={setData} />
            </div>
          </div>
        ))}
        {[1, 2].map(i => (
          <div className="sub-card" key={`supp${i}`}>
            <div className="sub-card-title">{L(`पुरवठादार ${i}`, `Supplier ${i}`)}</div>
            <div className="field-grid cols-1" style={{ padding: 0 }}>
              {ti('नाव', 'Name', `bizSupp${i}Naav`)}
              <TA label={L('पत्ता', 'Address')} name={`bizSupp${i}Patta`} data={data} setData={setData} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Insurance & Tax Block ─────────────────────────────────────────────────
function InsuranceTaxBlock({ data, setData, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

  const yearRows = (prefix, labelKey) => (
    <div className="sub-card">
      <div className="sub-card-title">{labelKey}</div>
      {[1, 2, 3].map(i => (
        <div className="field-grid cols-3" style={{ padding: 0, marginBottom: 8 }} key={i}>
          {ti('सन (From)', 'Year From', `${prefix}Year${i}From`)}
          {ti('ते (To)', 'Year To', `${prefix}Year${i}To`)}
          {ti('रक्कम ₹', 'Amount ₹', `${prefix}Amount${i}`, 'number')}
          {ti('दिनांक', 'Filing Date', `${prefix}Date${i}`, 'date')}
        </div>
      ))}
    </div>
  );

  return (
    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {L('जीवन विमा तपशील', 'Life Insurance Details')}</div>
        <div className="field-grid cols-3">
          {ti('विमा कंपनीचे नाव', 'Insurance Company', 'insCompany')}
          {ti('संपूर्ण पत्ता', 'Full Address', 'insAddress')}
          {ti('पॉलिसी नंबर', 'Policy No.', 'insPolicy')}
          {ti('विमा कालावधी (From)', 'Policy From', 'insDurFrom_d', 'date')}
          {ti('विमा कालावधी (To)', 'Policy To', 'insDurTo_d', 'date')}
          {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'insAmount', 'number')}
          {ti('हप्ता रक्कम ₹', 'Premium ₹', 'insPremium', 'number')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio
            label={L('हप्ता भरण्याचा प्रकार', 'Premium Payment Type')}
            name="insPremiumType"
            options={[
              { val: 'मासिक', label: L('मासिक', 'Monthly') },
              { val: 'त्रैमासिक', label: L('त्रैमासिक', 'Quarterly') },
              { val: 'अर्ध वार्षिक', label: L('अर्ध वार्षिक', 'Half-yearly') },
              { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
            ]}
            data={data} setData={setData}
          />
        </div>
      </div>

      {/* <div className="section">
        <div className="section-title"><span>■</span> {L('पॉलिसी तारणावर कर्ज', 'Loan Against Insurance Policy')}</div>
        <div className="field-grid cols-1">
          <Radio
            label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
            name="insLoanYes"
            options={[{ val: true, label: L('होय', 'Yes') }, { val: false, label: L('नाही', 'No') }]}
            data={data} setData={setData}
          />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'insLoanBank')}
          {ti('संपूर्ण पत्ता', 'Full Address', 'insLoanAddress')}
          {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'insLoanAmount', 'number')}
          {ti('कर्ज दिनांक', 'Loan Date', 'insLoanDate_d', 'date')}
          {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'insLoanBalance', 'number')}
        </div>
      </div> */}
      <div className="section">
        <div className="section-title">
          <span>■</span> {L('पॉलिसी तारणावर कर्ज', 'Loan Against Insurance Policy')}
        </div>

        <div className="field-grid cols-1">
          <Radio
            label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
            name="insLoanYes"
            options={[
              { val: true, label: L('होय', 'Yes') },
              { val: false, label: L('नाही', 'No') }
            ]}
            data={data}
            setData={setData}
          />
        </div>

        {data.insLoanYes === true && (
          <div className="field-grid cols-3" style={{ marginTop: 12 }}>
            {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'insLoanBank')}
            {ti('संपूर्ण पत्ता', 'Full Address', 'insLoanAddress')}
            {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'insLoanAmount', 'number')}
            {ti('कर्ज दिनांक', 'Loan Date', 'insLoanDate_d', 'date')}
            {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'insLoanBalance', 'number')}
          </div>
        )}
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('आयकर (Income Tax) तपशील', 'Income Tax Details')}</div>
        <div className="field-grid cols-3">
          {ti('पॅन कार्ड नंबर', 'PAN Card No.', 'itPan')}
          {ti('आयकर भरणा केव्हापासून? (सन)', 'IT Filing Since (Year)', 'itSince')}
        </div>
        <div style={{ marginTop: 12 }}>
          {yearRows('it', L('आयकर वर्षनिहाय तपशील', 'Income Tax Year-wise Details'))}
        </div>
      </div>


      <div className="section">
        <div className="section-title"><span>■</span> {L('व्यवसाय कर (Professional Tax) तपशील', 'Professional Tax Details')}</div>
        <div className="field-grid cols-3">
          {ti('प्रोफेशनल टॅक्स नंबर', 'Professional Tax No.', 'ptNo')}
          {ti('PT भरणा केव्हापासून? (सन)', 'PT Filing Since (Year)', 'ptSince')}
        </div>
        <div style={{ marginTop: 12 }}>
          {yearRows('pt', L('व्यवसाय कर वर्षनिहाय तपशील', 'PT Year-wise Details'))}
        </div>
      </div>


      <div className="section">
        <div className="section-title"><span>■</span> {L('व्यवसाया विषयी अतिरिक्त माहिती', 'Additional Business Information')}</div>
        <div className="field-grid cols-1">
          {[1, 2, 3, 4].map(i => (
            <TI key={i} label={`${i}.`} name={`bizExtra${i}`} data={data} setData={setData} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Collateral Block ──────────────────────────────────────────────────────
function CollateralBlock({ data, setData, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

  const propTypeOpts = [
    { val: 'गाळा', label: L('गाळा', 'Shop/Gala') },
    { val: 'फ्लॅट', label: L('फ्लॅट', 'Flat') },
    { val: 'अकृषक शेत जमीन', label: L('अकृषक शेत जमीन', 'Non-agri Land') },
    { val: 'शेत जमीन', label: L('शेत जमीन', 'Agri Land') },
    { val: 'इतर', label: L('इतर', 'Other') },
  ];






  return (

    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {L('तारण मिळकतीचा तपशील', 'Collateral Property Details')}</div>
        {/* <div className="field-grid cols-1">
          <Radio label={L('मिळकतीचे स्वरूप', 'Property Type')} name="colPropType" options={propTypeOpts} data={data} setData={setData} />
        
        </div> */}
        <div className="field-grid cols-1">
          <Radio
            label={L('मिळकतीचे स्वरूप', 'Property Type')}
            name="colPropType"
            options={propTypeOpts}
            data={data}
            setData={setData}
          />

          {data.colPropType === 'इतर' &&
            ti('इतर तपशील', 'Other Details', 'colPropTypeOther')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('मिळकतीचा संपूर्ण पत्ता', 'Full Address of Property')} name="colAddress" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पिन कोड', 'Pin Code', 'colPin')}
          {ti('दूरध्वनी क्र.', 'Telephone No.', 'colTel')}
          {ti('मोबाईल क्र.', 'Mobile No.', 'colMobile')}
        </div>

      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('गाळा/फ्लॅट तपशील', 'Shop/Flat Details')}</div>
        <div className="field-grid cols-3">
          {ti('क्षेत्रफळ (चौ. फुट/मिटर)', 'Area (Sq.Ft/Mtr)', 'colGalaArea')}
          {ti('इमारत बांधकाम वर्ष', 'Construction Year', 'colBuildYear')}
          {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colCitySurvey')}
          {ti('प्लॉट नंबर', 'Plot No.', 'colPlot')}
          {ti('वॉर्ड नंबर', 'Ward No.', 'colWard')}
          {ti('बांधकाम पूर्णत्वाचा दाखला दि.', 'Completion Certificate Date', 'colCompletionCert', 'date')}
          {ti('ओ. सी. दिनांक', 'OC Date', 'colOCDate', 'date')}
          {ti('कनव्हेन्स डिड दिनांक', 'Conveyance Deed Date', 'colConveyanceDate', 'date')}
          {ti('हौसिंग सोसा. रजि. नं.', 'Housing Soc. Reg. No.', 'colHousingReg')}
          {ti('सभासद नंबर', 'Member No.', 'colMemberNo')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('अकृषक/शेत जमीन तपशील', 'Non-agri/Agri Land Details')}</div>
        <div className="field-grid cols-3">
          {ti('क्षेत्र (हेक्टर-आर)', 'Area (Hectare-Are)', 'colLandArea')}
          {ti('एन. ए. ऑर्डर दिनांक', 'NA Order Date', 'colNADate', 'date')}
          {ti('सिटी सर्व्हे नंबर', 'City Survey No.', 'colLandCitySurvey')}
          {ti('प्लॉट नंबर', 'Plot No.', 'colLandPlot')}
          {ti('वॉर्ड नंबर', 'Ward No.', 'colLandWard')}
          {ti('गट नंबर', 'Gut No.', 'colGutNo')}
          {ti('हिस्सा नंबर', 'Hissa No.', 'colHissaNo')}
          {ti('पूर्वेस (East Boundary)', 'East Boundary', 'colEast')}
          {ti('पश्चिमेस (West Boundary)', 'West Boundary', 'colWest')}
          {ti('दक्षिणेस (South Boundary)', 'South Boundary', 'colSouth')}
          {ti('उत्तरेस (North Boundary)', 'North Boundary', 'colNorth')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('मिळकतीची किंमत', 'Property Valuation')}</div>
        <div className="field-grid cols-3">
          {ti('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹', 'colGovtVal', 'number')}
          {ti('बाजारभाव ₹', 'Market Value ₹', 'colMarketVal', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('तारण मिळकतीचा विमा', 'Collateral Property Insurance')}</div>
        <div className="field-grid cols-3">
          {ti('विमा कंपनीचे नाव', 'Insurance Company', 'colInsCompany')}
          {ti('संपूर्ण पत्ता', 'Full Address', 'colInsAddress')}
          {ti('पॉलिसी नंबर', 'Policy No.', 'colInsPolicy')}
          {ti('विमा कालावधी (From)', 'Policy From', 'colInsDurFrom_d', 'date')}
          {ti('विमा कालावधी (To)', 'Policy To', 'colInsDurTo_d', 'date')}
          {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'colInsAmount', 'number')}
          {ti('हप्ता रक्कम ₹', 'Premium ₹', 'colInsPremium', 'number')}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function BusinessLoanForm() {
  const [lang, setLang] = useState('mr');
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initState);
  const [showPreview, setShowPreview] = useState(false);
  const [applicationId, setApplicationId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const L = (mr, en) => lang === 'mr' ? mr : en;

  const extraGuarantors = data.extraGuarantors || [];

  // ── Build dynamic steps list ──
  const stepsList = [
    L('मूलभूत माहिती', 'Basic Information'),
    L('कर्जदाराची माहिती', "Borrower's Information"),
    L('जामिनदार क्र. १', 'Guarantor No. 1'),
    L('जामिनदार क्र. २', 'Guarantor No. 2'),
    ...extraGuarantors.map((g, i) => L(`जामिनदार क्र. ${i + 3}`, `Guarantor No. ${i + 3}`)),
    L('व्यवसायाची माहिती', 'Business Information'),
    L('विमा व करविषयक माहिती', 'Insurance & Tax Information'),
    L('तारण मिळकत', 'Collateral Property'),
    L('सारांश व सबमिट', 'Review & Submit'),
  ];

  // Persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bl_form_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        setData(p => ({ ...p, ...parsed }));
      }
    } catch (e) { console.error("Error loading draft", e); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('bl_form_draft', JSON.stringify(data));
    }, 1000);
    return () => clearTimeout(timer);
  }, [data]);

  const toggleLang = (l) => {
    setLang(l);
    if (data.karjRakkam) {
      const fn = l === 'mr' ? numberToWordsMr : numberToWordsEn;
      setData(p => ({ ...p, akshari: fn(p.karjRakkam) }));
    }
  };

  const handleRakkam = e => {
    const v = e.target.value;
    const fn = lang === 'mr' ? numberToWordsMr : numberToWordsEn;
    setData(p => ({ ...p, karjRakkam: v, akshari: fn(v) }));
  };

  // ── Maps step index → which API to call ──
  const saveCurrentStep = async (currentStep) => {
    const numExtra = (data.extraGuarantors || []).length;

    if (currentStep === 0) {
      if (applicationId) {
        await updateStep1(applicationId, data);
      } else {
        const result = await saveStep1(data);
        setApplicationId(result.id);
      }
    } else if (currentStep === 1) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      await saveStep2(applicationId, data);
    } else if (currentStep === 2) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      await saveStep3(applicationId, data);
    } else if (currentStep === 3) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      await saveStep4(applicationId, data);
    } else if (currentStep >= 4 && currentStep < 4 + numExtra) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      const egIdx = currentStep - 4;
      const g = (data.extraGuarantors || [])[egIdx];
      if (g) await saveExtraGuarantor(applicationId, data, g, egIdx);
    } else if (currentStep === 4 + numExtra) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      await saveStep5(applicationId, data);
    } else if (currentStep === 5 + numExtra) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      await saveStep6(applicationId, data);
    } else if (currentStep === 6 + numExtra) {
      if (!applicationId) throw new Error('Application not created yet. Please go back to Step 1.');
      await saveStep7(applicationId, data);
    }
    // Review step (last) — no save, handled by handleSubmit
  };

  // ── FIX: was calling undefined `next`, now correctly calls handleNext ──
  const handleNext = async () => {
    setIsSaving(true);
    setSaveError(null);
    try {
      await saveCurrentStep(step);
      setStep(s => Math.min(s + 1, stepsList.length - 1));
      window.scrollTo(0, 0);
    } catch (err) {
      console.error('Save error:', err);
      setSaveError(err?.response?.data?.message || err?.message || 'Error saving. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const prev = () => { setStep(s => Math.max(s - 1, 0)); window.scrollTo(0, 0); };

  const addGuarantor = () => {
    const id = Date.now();
    const newFields = buildExtraGuarantorFields(id);
    setData(p => ({
      ...p,
      extraGuarantors: [...(p.extraGuarantors || []), { id }],
      ...newFields,
    }));
  };

  const removeGuarantor = (id) => {
    // Calculate which step this guarantor is at
    const egIdx = data.extraGuarantors.findIndex(g => g.id === id);
    const guarantorStep = 4 + egIdx; // step index of the removed guarantor

    setData(p => {
      const updated = { ...p, extraGuarantors: p.extraGuarantors.filter(g => g.id !== id) };
      // Clean up fields for removed guarantor
      const prefix = `eg_${id}_`;
      Object.keys(updated).forEach(k => { if (k.startsWith(prefix)) delete updated[k]; });
      return updated;
    });

    // If current step is at or after the removed guarantor's step, go back one
    setStep(s => {
      if (s >= guarantorStep) return Math.max(s - 1, 0);
      return s;
    });
  };

  const handleSubmit = async () => {
    if (!applicationId) {
      alert(L('कृपया आधी फॉर्म सेव करा.', 'Please save the form first.'));
      return;
    }
    setIsSaving(true);
    setSaveError(null);
    try {
      await submitApplication(applicationId);
      localStorage.removeItem('bl_form_draft');
      setStep(0);
      setData(initState);
      setApplicationId(null);
      alert(L('व्यवसाय कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Business loan application submitted successfully!'));
    } catch (err) {
      setSaveError(err?.response?.data?.message || 'Submit failed. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const totalGuarantors = 2 + extraGuarantors.length;

  // ── Dynamic step content ──
  const extraGuarantorSteps = extraGuarantors.map((g, idx) => (
    <PersonBlock
      key={`eg_${g.id}`}
      prefix={`eg_${g.id}_`}
      data={data}
      setData={setData}
      title={L(`जामिनदार क्रमांक ${idx + 3} ची माहिती`, `Guarantor No. ${idx + 3} Information`)}
      lang={lang}
    />
  ));

  const stepContent = [
    // ── STEP 1: Basic Info ──
    <div key={0}>
      <div className="section">
        <div className="section-title"><span>■</span> {L('मूलभूत माहिती', 'Basic Information')}</div>
        <div className="field-grid cols-3">
          <TI label={L('दिनांक', 'Date')} name="dinank" data={data} setData={setData} type="date" />
          <TI label={L('सभासद क्र.', 'Member No.')} name="saCra" data={data} setData={setData} />
          <TI label={L('कर्ज खाते क्र.', 'Loan A/C No.')} name="karjKhate" data={data} setData={setData} />
          <TI label={L('शाखा', 'Branch')} name="shakha" data={data} setData={setData} />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('कर्जाचा तपशील', 'Loan Details')}</div>
        <div className="field-grid cols-3">
          <TI label={L('अर्जदाराचे नाव', "Applicant's Name")} name="arjdarNaav" data={data} setData={setData} required />
          <TI label={L('वय', 'Age')} name="arjdarVay" data={data} setData={setData} type="number" />
          <div />
          <div className="field">
            <label>{L('कर्ज रक्कम ₹', 'Loan Amount ₹')} <span style={{ color: '#ef4444' }}>*</span></label>
            <input type="number" value={data.karjRakkam || ''} onChange={handleRakkam} />
          </div>
          <div className="field" style={{ gridColumn: 'span 2' }}>
            <label>{L('अक्षरी', 'In Words')}</label>
            <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
          </div>
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          <TI label={L('परतफेड कालावधी (महिने)', 'Repayment Period (Months)')} name="paratfedKalavadhi" data={data} setData={setData} type="number" />
          <TI label={L('पहिला हप्ता (महिन्यांनंतर)', 'First Installment (after months)')} name="pahilaHapta" data={data} setData={setData} type="number" />
          <TI label={L('हप्ता तारीख(प्रत्येक महिन्याची)', 'Installment Date(per month)')} name="tarikh" data={data} setData={setData} type="number" />
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('कर्ज उद्देश/कारण', 'Loan Purpose/Reason')} name="karan" data={data} setData={setData} rows={2} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          <Radio
            label={L('वैवाहिक स्थिती', 'Marital Status')}
            name="vaivahik"
            options={[{ val: 'विवाहित', label: L('विवाहित', 'Married') }, { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') }]}
            data={data} setData={setData}
          />
          <TI label={L('अवलंबून व्यक्ती', 'Dependents')} name="avalambun" data={data} setData={setData} type="number" />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('जामिनदारांची माहिती', 'Guarantors Information')}</div>
        <div className="field-grid cols-1">
          {/* Fixed Guarantor 1 */}
          <div className="sub-card">
            <div className="sub-card-title">१) {L('जामिनदार', 'Guarantor')}</div>
            <div className="field-grid cols-3" style={{ padding: 0 }}>
              <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen1Naav" data={data} setData={setData} />
              <TI label={L('वय', 'Age')} name="jameen1Vay" data={data} setData={setData} type="number" />
            </div>
          </div>

          {/* Fixed Guarantor 2 */}
          <div className="sub-card">
            <div className="sub-card-title">२) {L('जामिनदार', 'Guarantor')}</div>
            <div className="field-grid cols-3" style={{ padding: 0 }}>
              <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name="jameen2Naav" data={data} setData={setData} />
              <TI label={L('वय', 'Age')} name="jameen2Vay" data={data} setData={setData} type="number" />
            </div>
          </div>

          {/* Dynamic Extra Guarantors (summary name/age on page 1) */}
          {extraGuarantors.map((g, idx) => (
            <div className="sub-card" key={g.id}>
              <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{idx + 3}) {L('जामिनदार', 'Guarantor')}</span>
                <button className="bl-delete-guarantor-btn" onClick={() => removeGuarantor(g.id)} title="Remove">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div className="field-grid cols-3" style={{ padding: 0 }}>
                {/* Name/Age summary fields on step 1 mirror the prefix fields */}
                <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={`eg_${g.id}_Naav`} data={data} setData={setData} />
                <TI label={L('वय', 'Age')} name={`eg_${g.id}_Vay`} data={data} setData={setData} type="number" />
              </div>
            </div>
          ))}

          <button className="bl-add-guarantor-link" onClick={addGuarantor}>
            <span style={{ fontSize: 18 }}>+</span> {L('जामिनदार जोडा', 'Add Guarantor')}
          </button>

          {/* {totalGuarantors > 0 && (
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 8, padding: '6px 12px', background: '#f0f4ff', borderRadius: 4 }}>
               {L(` ${totalGuarantors} `, ` ${totalGuarantors} `)}
            </div>
          )} */}
        </div>
      </div>
    </div>,

    // ── STEP 2: Borrower ──
    <PersonBlock key={1} prefix="b" data={data} setData={setData} title={L('कर्जदाराची माहिती', "Borrower's Information")} lang={lang} />,

    // ── STEP 3: Guarantor 1 ──
    <PersonBlock key={2} prefix="g1" data={data} setData={setData} title={L('जामिनदार क्रमांक १` ची माहिती', 'Guarantor No. 1 Information')} lang={lang} nameSource="jameen1Naav" />,

    // ── STEP 4: Guarantor 2 ──
    <PersonBlock key={3} prefix="g2" data={data} setData={setData} title={L('जामिनदार क्रमांक २ ची माहिती', 'Guarantor No. 2 Information')} lang={lang} nameSource="jameen2Naav" />,

    // ── Dynamic Extra Guarantor Steps ──
    ...extraGuarantorSteps,

    // ── Business Details ──
    <BusinessDetailsBlock key="biz" data={data} setData={setData} lang={lang} />,

    // ── Insurance & Tax ──
    <InsuranceTaxBlock key="ins" data={data} setData={setData} lang={lang} />,

    // ── Collateral ──
    <CollateralBlock key="col" data={data} setData={setData} lang={lang} />,

    // ── Review ──
    <div key="review">
      <div className="section">
        <div className="section-title"><span>■</span> {L('सारांश', 'Review Summary')}</div>
        {[
          {
            title: L('मूलभूत माहिती', 'Basic Info'),
            items: [
              [L('अर्जदाराचे नाव', "Applicant's Name"), data.arjdarNaav],
              [L('कर्ज रक्कम ₹', 'Loan Amount ₹'), data.karjRakkam],
              [L('कर्ज उद्देश', 'Loan Purpose'), data.karan],
              [L('परतफेड कालावधी', 'Repayment Period'), data.paratfedKalavadhi ? `${data.paratfedKalavadhi} ${L('महिने', 'months')}` : ''],
            ]
          },
          {
            title: L('कर्जदाराची माहिती', "Borrower's Info"),
            items: [
              [L('नाव', 'Name'), data.bNaav],
              [L('मोबाईल', 'Mobile'), data.bMobile],
              [L('मासिक वेतन', 'Monthly Salary'), data.bMonthlyVetan],
            ]
          },
          {
            title: L('जामिनदार क्र. १', 'Guarantor No. 1'),
            items: [
              [L('नाव', 'Name'), data.g1Naav],
              [L('मोबाईल', 'Mobile'), data.g1Mobile],
            ]
          },
          {
            title: L('जामिनदार क्र. २', 'Guarantor No. 2'),
            items: [
              [L('नाव', 'Name'), data.g2Naav],
              [L('मोबाईल', 'Mobile'), data.g2Mobile],
            ]
          },
          ...extraGuarantors.map((g, i) => ({
            title: L(`जामिनदार क्र. ${i + 3}`, `Guarantor No. ${i + 3}`),
            items: [
              [L('नाव', 'Name'), data[`eg_${g.id}_Naav`]],
              [L('मोबाईल', 'Mobile'), data[`eg_${g.id}_Mobile`]],
            ]
          })),
          {
            title: L('व्यवसायाची माहिती', 'Business Info'),
            items: [
              [L('फर्म नाव', 'Firm Name'), data.bizFirmName],
              [L('व्यवसायाचे स्वरूप', 'Business Type'), data.bizType],
              [L('निव्वळ वार्षिक उत्पन्न', 'Net Annual Income'), data.bizNetIncome],
            ]
          },
          {
            title: L('तारण मिळकत', 'Collateral'),
            items: [
              [L('मिळकतीचे स्वरूप', 'Property Type'), data.colPropType],
              [L('शासकीय मुल्यांकन ₹', 'Govt. Valuation ₹'), data.colGovtVal],
              [L('बाजारभाव ₹', 'Market Value ₹'), data.colMarketVal],
            ]
          },
        ].map(sec => (
          <div key={sec.title} className="review-section">
            <h3>{sec.title}</h3>
            <div className="review-grid">
              {sec.items.map(([l, v]) => (
                <div key={l} className="review-item">
                  <div className="rv-label">{l}</div>
                  <div className="rv-val">{v || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center' }}>
        <button className="bl-btn bl-btn-secondary" onClick={handleSubmit} disabled={isSaving}>
          {isSaving ? L('सबमिट होत आहे...', 'Submitting...') : L('सबमिट', 'Submit')}
        </button>
        <button className="bl-btn bl-btn-primary" onClick={() => setShowPreview(true)}>
          {L('प्रिंट प्रीव्ह्यू', 'Print Preview')}
        </button>
      </div>
    </div>,
  ];

  // ── Preview Mode ──
  if (showPreview) {
    return (
      <div className="business-loan-wrapper preview-mode">
        <div className="bl-preview-toolbar no-print">
          <button className="bl-btn bl-btn-secondary" onClick={() => setShowPreview(false)}>← {L('फॉर्मकडे परत', 'Back to Form')}</button>
          <div className="bl-preview-title">{L('व्यवसाय कर्ज - प्रिंट प्रीव्ह्यू', 'Business Loan - Print Preview')}</div>
          <button className="bl-btn bl-btn-primary" onClick={() => window.print()}>{L('प्रिंट करा', 'Print')}</button>
        </div>
        <div className="bl-preview-content">
          <div className="bl-print-area-wrapper">
            <BusinessLoanPrint data={data} clientInfo={{}} lang={lang} />
          </div>
        </div>
      </div>
    );
  }

  // ── Form Mode ──
  return (
    <div className="business-loan-wrapper no-print">
      {/* Progress Bar */}
      <div className="bl-progress-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="bl-progress-pill">{step + 1} / {stepsList.length}</div>
          <div className="bl-progress-label">{stepsList[step]}</div>
        </div>
        <div className="bl-lang-switcher">
          <button className={`bl-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => toggleLang('en')}>EN</button>
          <button className={`bl-lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => toggleLang('mr')}>मराठी</button>
        </div>
      </div>

      {/* Error Banner */}
      {saveError && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626', padding: '10px 16px', margin: '8px 16px', borderRadius: 6, fontSize: 13 }}>
          ⚠️ {saveError}
          <button onClick={() => setSaveError(null)} style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>✕</button>
        </div>
      )}

      <div className="form-container">
        <div className="form-card">
          <div className="form-body">{stepContent[step]}</div>
          <div className="nav-bar">
            <button
              className={`bl-btn bl-btn-secondary ${step === 0 ? 'bl-btn-disabled' : ''}`}
              onClick={prev}
              disabled={step === 0 || isSaving}
            >
              {L('मागे', 'Back')}
            </button>
            <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
              {L('पान', 'Page')} {step + 1} / {stepsList.length}
            </div>
            {step < stepsList.length - 1 ? (
              <button
                className="bl-btn bl-btn-primary"
                onClick={handleNext}
                disabled={isSaving}
              >
                {isSaving ? L('जतन होत आहे...', 'Saving...') : L('जतन करा व पुढे', 'Save & Next')}
              </button>
            ) : (
              <div style={{ width: 100 }} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}