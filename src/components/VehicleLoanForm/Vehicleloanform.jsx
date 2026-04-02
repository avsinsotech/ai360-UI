
// import React, { useState, useRef, useEffect } from "react";
// import './Vehicleloanform.css';
// import VehicleLoanPrint from "./Vehicleloanprint";
// import { saveDraft, updateDraft, submitApplication, submitDraft } from "../../services/Vehicleloanapi";

// // ─── Number to Words (Marathi) ─────────────────────────────────────────────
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

// // ─── Build extra guarantor state fields ───────────────────────────────────
// function buildExtraGuarantorFields(id) {
//   const prefix = `exG_${id}`;
//   return {
//     [`${prefix}Photo`]: null,
//     [`${prefix}Naav`]: '', [`${prefix}Vay`]: '', [`${prefix}SabasadNo`]: '',
//     [`${prefix}Shares`]: '', [`${prefix}SharesRakkam`]: '',
//     [`${prefix}VadilNaav`]: '', [`${prefix}VadilVay`]: '',
//     [`${prefix}AaiNaav`]: '', [`${prefix}AaiVay`]: '',
//     [`${prefix}Patta`]: '', [`${prefix}PinKod`]: '',
//     [`${prefix}Durdhvani`]: '', [`${prefix}Mobile`]: '', [`${prefix}Email`]: '',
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
//     [`${prefix}Bank96Din2`]: '',
//     [`${prefix}Dinank`]: '', [`${prefix}Thikan`]: '',
//   };
// }

// // ─── Initial State ─────────────────────────────────────────────────────────
// const initState = {
//   // Step 1 — Basic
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

//   // Step 2 — Borrower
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

//   // Step 3 — Guarantor 1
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

//   // Step 4 — Guarantor 2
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

//   // Step 5 — New Vehicle Details
//   newVahanaVapar: '', newCompanyNaav: '', newVahanaPrakar: '', newNirmitVarsh: '', newModel: '',
//   newFuelType: '', newDealerNaav: '', newDealerPatta: '', newDealerMobile: '', newDealerTel: '', newDealerEmail: '',
//   newKimat: '', newBooking: '', newShillak: '',
//   newDepositYes: null, newDepositAmt: '',
//   newParkingThikan: '', newPermitNo: '', newPermitRenew: '',
//   newOtherVehicleYes: null, newOtherVehicleNo: '', newOtherVehicleType: '', newOtherVehicleModel: '', newOtherVehicleYear: '',

//   // Step 5 — Old Vehicle Details
//   oldVahanaVapar: '', oldDealerNaav: '', oldDealerPatta: '', oldDealerMobile: '', oldDealerTel: '', oldDealerEmail: '',
//   oldCompanyNaav: '', oldVehicleNo: '', oldRTO: '', oldVahanaPrakar: '', oldNirmitVarsh: '',
//   oldEngineNo: '', oldChassisNo: '', oldModel: '', oldFuelType: '',
//   oldFitnessNo: '', oldFitnessRenew: '', oldParkingThikan: '',
//   oldPermitNo: '', oldPermitArea: '', oldPermitRenewDate: '', oldPermitFrom: '', oldPermitTo: '',
//   oldRoadTax: '', oldRoadTaxPeriod: '',
//   oldOtherVehicleYes: null, oldOtherVehicleNo: '', oldOtherVehicleType: '', oldOtherVehicleModel: '', oldOtherVehicleYear: '',

//   // Step 6 — Insurance & Valuation
//   insCompanyNaav: '', insAddress: '', insPolicy: '',
//   insDurFrom: '', insDurTo: '',
//   insAmount: '', insPremium: '',
//   oldKimat: '', oldAdvance: '', oldShillak: '', oldValuationPrice: '',
//   oldDepositYes: null, oldDepositAmt: '',
//   lifeInsCompany: '', lifeInsAddress: '', lifeInsPolicy: '',
//   lifeInsDurFrom: '', lifeInsDurTo: '',
//   lifeInsAmount: '', lifeInsPremium: '', lifeInsPremiumType: '',
//   lifeInsLoanYes: null, lifeInsLoanBank: '', lifeInsLoanAmount: '', lifeInsLoanDate: '', lifeInsLoanBalance: '',
// };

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
//           <CheckGroup label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')} name={prefix + 'JageSwaarup'} options={jageOpts} data={data} setData={setData} />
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

// // ─── New Vehicle Details Block ─────────────────────────────────────────────
// function NewVehicleBlock({ data, setData, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

//   const fuelOpts = [
//     { val: 'डिझेल', label: L('डिझेल', 'Diesel') },
//     { val: 'पेट्रोल', label: L('पेट्रोल', 'Petrol') },
//     { val: 'सीएनजी', label: L('सी. एन. जी.', 'CNG') },
//     { val: 'इलेक्ट्रिक', label: L('इलेक्ट्रिक', 'Electric') },
//   ];
//   const vaparOpts = [
//     { val: 'वैयक्तिक', label: L('वैयक्तिक', 'Personal') },
//     { val: 'व्यावसायिक', label: L('व्यावसायिक', 'Commercial') },
//   ];
//   const yesNoOpts = [
//     { val: true, label: L('होय', 'Yes') },
//     { val: false, label: L('नाही', 'No') },
//   ];

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('अ) नवीन वाहन खरेदी', 'A) New Vehicle Purchase Details')}</div>
//         <div className="field-grid cols-3">
//           <Radio label={L('वाहनाचा वापर', 'Vehicle Usage')} name="newVahanaVapar" options={vaparOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('उत्पादक कंपनीचे नाव', 'Manufacturer Company', 'newCompanyNaav')}
//           {ti('वाहनाचा प्रकार', 'Vehicle Type', 'newVahanaPrakar')}
//           {ti('निर्मिती वर्ष', 'Manufacturing Year', 'newNirmitVarsh')}
//           {ti('मॉडेल नं.', 'Model No.', 'newModel')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('इंधन प्रकार', 'Fuel Type')} name="newFuelType" options={fuelOpts} data={data} setData={setData} />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('डीलर/एजन्सी माहिती', 'Dealer/Agency Information')}</div>
//         <div className="field-grid cols-3">
//           {ti('डीलर/एजन्सीचे नाव', 'Dealer/Agency Name', 'newDealerNaav')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="newDealerPatta" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('मोबाईल क्र.', 'Mobile No.', 'newDealerMobile')}
//           {ti('दूरध्वनी', 'Telephone', 'newDealerTel')}
//           {ti('ई मेल आयडी', 'Email ID', 'newDealerEmail')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('वाहन किंमत तपशील', 'Vehicle Price Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('वाहनाची खरेदी किंमत ₹', 'Vehicle Purchase Price ₹', 'newKimat', 'number')}
//           {ti('बुकिंगसाठी भरणा केलेली रक्कम ₹', 'Booking Amount ₹', 'newBooking', 'number')}
//           {ti('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹', 'newShillak', 'number')}
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           <Radio label={L('वाहनाच्या किंमतीच्या २५% रक्कम संस्थेमध्ये जमा केली आहे काय?', '25% of vehicle price deposited?')}
//             name="newDepositYes" options={yesNoOpts} data={data} setData={setData} />
//           {ti('जमा रक्कम ₹', 'Deposited Amount ₹', 'newDepositAmt', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('परमिट व पार्किंग तपशील', 'Permit & Parking Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('वाहन उभे करण्याचे ठिकाण', 'Vehicle Parking Place', 'newParkingThikan')}
//           {ti('परमिट नं.', 'Permit No.', 'newPermitNo')}
//           {ti('नुतनीकरण दिनांक', 'Permit Renewal Date', 'newPermitRenew', 'date')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('इतर वाहन माहिती', 'Other Vehicle Information')}</div>
//         <div className="field-grid cols-1">
//           <Radio label={L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}
//             name="newOtherVehicleYes" options={yesNoOpts} data={data} setData={setData} />
//         </div>
//         {data.newOtherVehicleYes === true && (
//           <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//             {ti('वाहन क्र.', 'Vehicle No.', 'newOtherVehicleNo')}
//             {ti('वाहनाचा प्रकार', 'Vehicle Type', 'newOtherVehicleType')}
//             {ti('मॉडेल', 'Model', 'newOtherVehicleModel')}
//             {ti('निर्मिती वर्ष', 'Mfg. Year', 'newOtherVehicleYear')}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Old Vehicle Details Block ─────────────────────────────────────────────
// function OldVehicleBlock({ data, setData, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

//   const fuelOpts = [
//     { val: 'डिझेल', label: L('डिझेल', 'Diesel') },
//     { val: 'पेट्रोल', label: L('पेट्रोल', 'Petrol') },
//     { val: 'सीएनजी', label: L('सी. एन. जी.', 'CNG') },
//   ];
//   const vaparOpts = [
//     { val: 'वैयक्तिक', label: L('वैयक्तिक', 'Personal') },
//     { val: 'व्यावसायिक', label: L('व्यावसायिक', 'Commercial') },
//   ];
//   const permitAreaOpts = [
//     { val: 'स्थानिक', label: L('स्थानिक', 'Local') },
//     { val: 'राज्यस्तरीय', label: L('राज्यस्तरीय', 'State') },
//     { val: 'नॅशनल', label: L('नॅशनल', 'National') },
//   ];
//   const yesNoOpts = [
//     { val: true, label: L('होय', 'Yes') },
//     { val: false, label: L('नाही', 'No') },
//   ];

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('ब) जुने वाहन तारण देऊन किंवा खरेदी करावयाचे असल्यास', 'B) Old Vehicle (Pledge/Purchase) Details')}</div>
//         <div className="field-grid cols-3">
//           <Radio label={L('वाहनाचा वापर', 'Vehicle Usage')} name="oldVahanaVapar" options={vaparOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('विक्रेता/डीलर/व्यक्तीचे नाव', 'Seller/Dealer/Person Name', 'oldDealerNaav')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="oldDealerPatta" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('मोबाईल क्र.', 'Mobile No.', 'oldDealerMobile')}
//           {ti('दूरध्वनी', 'Telephone', 'oldDealerTel')}
//           {ti('ई मेल आयडी', 'Email ID', 'oldDealerEmail')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('वाहनाचा तपशील', 'Vehicle Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('उत्पादक कंपनीचे नाव', 'Manufacturer Name', 'oldCompanyNaav')}
//           {ti('वाहन क्र.', 'Vehicle No.', 'oldVehicleNo')}
//           {ti('आर. टि. ओ. कार्यालय', 'RTO Office', 'oldRTO')}
//           {ti('वाहनाचा प्रकार', 'Vehicle Type', 'oldVahanaPrakar')}
//           {ti('निर्मिती वर्ष', 'Manufacturing Year', 'oldNirmitVarsh')}
//           {ti('मॉडेल नं.', 'Model No.', 'oldModel')}
//           {ti('इंजिन नं.', 'Engine No.', 'oldEngineNo')}
//           {ti('चेसीज नं.', 'Chassis No.', 'oldChassisNo')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('इंधन प्रकार', 'Fuel Type')} name="oldFuelType" options={fuelOpts} data={data} setData={setData} />
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('फिटनेस, परमिट व पार्किंग', 'Fitness, Permit & Parking')}</div>
//         <div className="field-grid cols-3">
//           {ti('फिटनेस नंबर', 'Fitness No.', 'oldFitnessNo')}
//           {ti('फिटनेस नुतनीकरण दिनांक', 'Fitness Renewal Date', 'oldFitnessRenew', 'date')}
//           {ti('वाहन उभे करण्याचे ठिकाण', 'Parking Place', 'oldParkingThikan')}
//           {ti('परमिट नंबर', 'Permit No.', 'oldPermitNo')}
//           {ti('परमिट नुतनीकरण दिनांक', 'Permit Renewal Date', 'oldPermitRenewDate', 'date')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('परमिट कार्यक्षेत्र', 'Permit Area')} name="oldPermitArea" options={permitAreaOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('परमिट कालावधी (पासून)', 'Permit Period (From)', 'oldPermitFrom', 'date')}
//           {ti('परमिट कालावधी (पर्यंत)', 'Permit Period (To)', 'oldPermitTo', 'date')}
//           {ti('रोड टॅक्स ₹', 'Road Tax ₹', 'oldRoadTax', 'number')}
//           {ti('रोड टॅक्स कालावधी', 'Road Tax Period', 'oldRoadTaxPeriod')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('इतर वाहन माहिती', 'Other Vehicle Information')}</div>
//         <div className="field-grid cols-1">
//           <Radio label={L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}
//             name="oldOtherVehicleYes" options={yesNoOpts} data={data} setData={setData} />
//         </div>
//         {data.oldOtherVehicleYes === true && (
//           <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//             {ti('वाहन क्र.', 'Vehicle No.', 'oldOtherVehicleNo')}
//             {ti('वाहनाचा प्रकार', 'Vehicle Type', 'oldOtherVehicleType')}
//             {ti('मॉडेल', 'Model', 'oldOtherVehicleModel')}
//             {ti('निर्मिती वर्ष', 'Mfg. Year', 'oldOtherVehicleYear')}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Insurance & Valuation Block ───────────────────────────────────────────
// function InsuranceValuationBlock({ data, setData, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const ti = (mr, en, name, type = 'text', extra = {}) =>
//     <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

//   const premiumTypeOpts = [
//     { val: 'मासिक', label: L('मासिक', 'Monthly') },
//     { val: 'त्रैमासिक', label: L('त्रैमासिक', 'Quarterly') },
//     { val: 'अर्ध वार्षिक', label: L('अर्ध वार्षिक', 'Half-yearly') },
//     { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
//   ];
//   const yesNoOpts = [
//     { val: true, label: L('होय', 'Yes') },
//     { val: false, label: L('नाही', 'No') },
//   ];

//   return (
//     <div className="form-step-content">
//       <div className="section">
//         <div className="section-title"><span>■</span> {L('वाहन विमा तपशील', 'Vehicle Insurance Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('विमा कंपनीचे नाव', 'Insurance Company Name', 'insCompanyNaav')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="insAddress" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('पॉलिसी नं.', 'Policy No.', 'insPolicy')}
//           {ti('विमा कालावधी (पासून)', 'Insurance From', 'insDurFrom', 'date')}
//           {ti('विमा कालावधी (पर्यंत)', 'Insurance To', 'insDurTo', 'date')}
//           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'insAmount', 'number')}
//           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'insPremium', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('वाहन मूल्यांकन तपशील', 'Vehicle Valuation Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('वाहन खरेदी किंमत ₹', 'Vehicle Purchase Price ₹', 'oldKimat', 'number')}
//           {ti('अगाऊ (ॲडव्हान्स) दिलेली रक्कम ₹', 'Advance Amount ₹', 'oldAdvance', 'number')}
//           {ti('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹', 'oldShillak', 'number')}
//           {ti('व्हॅल्युएशन रिपोर्टनुसार किंमत ₹', 'Valuation Report Price ₹', 'oldValuationPrice', 'number')}
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           <Radio label={L('वाहनाच्या किंमतीच्या ५०% रक्कम संस्थेमध्ये जमा केली आहे काय?', '50% of vehicle price deposited?')}
//             name="oldDepositYes" options={yesNoOpts} data={data} setData={setData} />
//           {ti('जमा रक्कम ₹', 'Deposited Amount ₹', 'oldDepositAmt', 'number')}
//         </div>
//       </div>

//       <div className="section">
//         <div className="section-title"><span>■</span> {L('जीवन विमा (Life Insurance) तपशील', 'Life Insurance Details')}</div>
//         <div className="field-grid cols-3">
//           {ti('विमा कंपनीचे नाव', 'Life Insurance Company', 'lifeInsCompany')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="lifeInsAddress" data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//           {ti('पॉलिसी नंबर', 'Policy No.', 'lifeInsPolicy')}
//           {ti('विमा कालावधी (पासून)', 'Policy From', 'lifeInsDurFrom', 'date')}
//           {ti('विमा कालावधी (पर्यंत)', 'Policy To', 'lifeInsDurTo', 'date')}
//           {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'lifeInsAmount', 'number')}
//           {ti('हप्ता रक्कम ₹', 'Premium ₹', 'lifeInsPremium', 'number')}
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('हप्ता भरण्याचा प्रकार', 'Premium Payment Type')}
//             name="lifeInsPremiumType" options={premiumTypeOpts} data={data} setData={setData} />
//         </div>
//         <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//           <Radio label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
//             name="lifeInsLoanYes" options={yesNoOpts} data={data} setData={setData} />
//         </div>
//         {data.lifeInsLoanYes === true && (
//           <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//             {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'lifeInsLoanBank')}
//             {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'lifeInsLoanAmount', 'number')}
//             {ti('कर्ज दिनांक', 'Loan Date', 'lifeInsLoanDate', 'date')}
//             {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'lifeInsLoanBalance', 'number')}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Marathi number helper ─────────────────────────────────────────────────
// const marathiNums = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०', '११', '१२'];
// function toMarathi(n) {
//   if (n <= 12) return marathiNums[n];
//   return String(n);
// }

// // ─── Main Component ────────────────────────────────────────────────────────
// export default function VehicleLoanForm() {
//   const [lang, setLang] = useState('mr');
//   const [step, setStep] = useState(0);
//   const [data, setData] = useState(initState);
//   const [showPreview, setShowPreview] = useState(false);

//   const L = (mr, en) => lang === 'mr' ? mr : en;

//   // ── Build dynamic steps list ──
//   // Fixed steps: Basic(0), Borrower(1), G1(2), G2(3), ...extraGs..., NewVehicle, OldVehicle, Insurance, Review
//   const extraGs = data.extraGuarantors || [];
//   const FIXED_BEFORE = 4; // Basic, Borrower, G1, G2
//   const extraGSteps = extraGs.map((g, idx) => ({
//     label: L(`जामिनदार क्र. ${idx + 3}`, `Guarantor No. ${idx + 3}`),
//     type: 'extraGuarantor',
//     id: g.id,
//     idx,
//   }));
//   const stepsList = [
//     L('मूलभूत माहिती', 'Basic Information'),
//     L('कर्जदाराची माहिती', "Borrower's Information"),
//     L('जामिनदार क्र. १', 'Guarantor No. 1'),
//     L('जामिनदार क्र. २', 'Guarantor No. 2'),
//     ...extraGSteps.map(s => s.label),
//     L('नवीन वाहन तपशील', 'New Vehicle Details'),
//     L('जुने वाहन तपशील', 'Old Vehicle Details'),
//     L('विमा व मूल्यांकन', 'Insurance & Valuation'),
//     L('सारांश व सबमिट', 'Review & Submit'),
//   ];

//   const totalSteps = stepsList.length;
//   const REVIEW_STEP = totalSteps - 1;
//   const NEW_VEHICLE_STEP = FIXED_BEFORE + extraGs.length;
//   const OLD_VEHICLE_STEP = NEW_VEHICLE_STEP + 1;
//   const INSURANCE_STEP = NEW_VEHICLE_STEP + 2;

//   // LocalStorage persistence
//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem('vl_form_draft');
//       if (saved) setData(p => ({ ...p, ...JSON.parse(saved) }));
//     } catch (e) { console.error(e); }
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       localStorage.setItem('vl_form_draft', JSON.stringify(data));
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

//   const next = () => {
//     setStep(s => Math.min(s + 1, totalSteps - 1));
//     window.scrollTo(0, 0);
//   };
//   const prev = () => {
//     setStep(s => Math.max(s - 1, 0));
//     window.scrollTo(0, 0);
//   };

//   const addGuarantor = () => {
//     const id = Date.now();
//     const extraFields = buildExtraGuarantorFields(id);
//     setData(p => ({
//       ...p,
//       ...extraFields,
//       extraGuarantors: [...(p.extraGuarantors || []), { id }]
//     }));
//   };

//   const removeGuarantor = (id) => {
//     // If we're on or past the step being removed, move back
//     const removedIdx = (data.extraGuarantors || []).findIndex(g => g.id === id);
//     const removedStep = FIXED_BEFORE + removedIdx;
//     if (step > removedStep) {
//       setStep(s => s - 1);
//     } else if (step === removedStep) {
//       setStep(s => Math.max(s - 1, 0));
//     }
//     setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.filter(g => g.id !== id) }));
//   };

//   const handleSubmit = () => {
//     localStorage.removeItem('vl_form_draft');
//     setStep(0);
//     setData(initState);
//     alert(L('वाहन कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Vehicle loan application submitted successfully!'));
//   };

//   const totalGuarantors = 2 + extraGs.length;

//   // ── Build step content dynamically ──
//   const getStepContent = (s) => {
//     if (s === 0) {
//       // Basic Info
//       return (
//         <div key={0}>
//           <div className="section">
//             <div className="section-title"><span>■</span> {L('मूलभूत माहिती', 'Basic Information')}</div>
//             <div className="field-grid cols-3">
//               <TI label={L('दिनांक', 'Date')} name="dinank" data={data} setData={setData} type="date" />
//               <TI label={L('सभासद क्र.', 'Member No.')} name="saCra" data={data} setData={setData} />
//               <TI label={L('कर्ज खाते क्र.', 'Loan A/C No.')} name="karjKhate" data={data} setData={setData} />
//               <TI label={L('शाखा', 'Branch')} name="shakha" data={data} setData={setData} />
//             </div>
//           </div>

//           <div className="section">
//             <div className="section-title"><span>■</span> {L('कर्जाचा तपशील', 'Loan Details')}</div>
//             <div className="field-grid cols-3">
//               <TI label={L('अर्जदाराचे नाव', "Applicant's Name")} name="arjdarNaav" data={data} setData={setData} required />
//               <TI label={L('वय', 'Age')} name="arjdarVay" data={data} setData={setData} type="number" />
//               <div />
//               <div className="field">
//                 <label>{L('कर्ज रक्कम ₹', 'Loan Amount ₹')} <span style={{ color: '#ef4444' }}>*</span></label>
//                 <input type="number" value={data.karjRakkam || ''} onChange={handleRakkam} />
//               </div>
//               <div className="field" style={{ gridColumn: 'span 2' }}>
//                 <label>{L('अक्षरी', 'In Words')}</label>
//                 <input type="text" value={data.akshari} readOnly style={{ background: '#f8f9fa' }} />
//               </div>
//             </div>
//             <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//               <TI label={L('परतफेड कालावधी (महिने)', 'Repayment Period (Months)')} name="paratfedKalavadhi" data={data} setData={setData} type="number" />
//               <TI label={L('पहिला हप्ता (महिन्यांनंतर)', 'First Installment (after months)')} name="pahilaHapta" data={data} setData={setData} type="number" />
//               <TI label={L('हप्ता तारीख', 'Installment Date')} name="tarikh" data={data} setData={setData} type="number" />
//             </div>
//             <div className="field-grid cols-1" style={{ marginTop: 12 }}>
//               <TA label={L('कर्ज उद्देश/कारण', 'Loan Purpose/Reason')} name="karan" data={data} setData={setData} rows={2} />
//             </div>
//             <div className="field-grid cols-3" style={{ marginTop: 12 }}>
//               <Radio
//                 label={L('वैवाहिक स्थिती', 'Marital Status')}
//                 name="vaivahik"
//                 options={[{ val: 'विवाहित', label: L('विवाहित', 'Married') }, { val: 'अविवाहित', label: L('अविवाहित', 'Unmarried') }]}
//                 data={data} setData={setData}
//               />
//               <TI label={L('अवलंबून व्यक्ती', 'Dependents')} name="avalambun" data={data} setData={setData} type="number" />
//             </div>
//           </div>

//           <div className="section">
//             <div className="section-title"><span>■</span> {L('जामिनदारांची माहिती', 'Guarantors Information')}</div>
//             <div className="field-grid cols-1">
//               {/* Fixed 3 guarantors */}
//               {[
//                 { n: '१', num: 1, nameKey: 'jameen1Naav', vayKey: 'jameen1Vay' },
//                 { n: '२', num: 2, nameKey: 'jameen2Naav', vayKey: 'jameen2Vay' },
//                 { n: '३', num: 3, nameKey: 'jameen3Naav', vayKey: 'jameen3Vay' },
//               ].map(item => (
//                 <div className="sub-card" key={item.n}>
//                   <div className="sub-card-title">{item.n}) {L('जामिनदार', 'Guarantor')}</div>
//                   <div className="field-grid cols-3" style={{ padding: 0 }}>
//                     <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={item.nameKey} data={data} setData={setData} />
//                     <TI label={L('वय', 'Age')} name={item.vayKey} data={data} setData={setData} type="number" />
//                   </div>
//                 </div>
//               ))}

//               {/* Extra guarantors */}
//               {extraGs.map((g, idx) => {
//                 const num = idx + 4;
//                 const nMr = toMarathi(num);
//                 return (
//                   <div className="sub-card" key={g.id}>
//                     <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                       <span>{nMr}) {L('जामिनदार', 'Guarantor')}</span>
//                       <button className="bl-delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
//                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                           <polyline points="3 6 5 6 21 6"></polyline>
//                           <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
//                         </svg>
//                       </button>
//                     </div>
//                     <div className="field-grid cols-3" style={{ padding: 0 }}>
//                       <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={`exG_${g.id}Naav`} data={data} setData={setData} />
//                       <TI label={L('वय', 'Age')} name={`exG_${g.id}Vay`} data={data} setData={setData} type="number" />
//                     </div>
//                     <div style={{ fontSize: 11, color: '#2563eb', marginTop: 6, fontWeight: 600 }}>
//                       ℹ️ {L(`हा जामिनदार फॉर्म पान ${FIXED_BEFORE + idx + 1} वर उपलब्ध आहे`, `Full form for this guarantor is on Step ${FIXED_BEFORE + idx + 1}`)}
//                     </div>
//                   </div>
//                 );
//               })}

//               <button className="bl-add-guarantor-link" onClick={addGuarantor}>
//                 <span style={{ fontSize: 18 }}>+</span> {L('जामिनदार जोडा', 'Add Guarantor')}
//               </button>

//               {totalGuarantors > 0 && (
//                 <div style={{ fontSize: 11, color: '#64748b', marginTop: 8, padding: '6px 12px', background: '#f0f4ff', borderRadius: 4 }}>
//                   ℹ️ {L(`एकूण ${totalGuarantors} जामिनदारांचे स्वतंत्र फॉर्म (पान) प्रिंटमध्ये समाविष्ट होतील.`, `Total ${totalGuarantors} guarantor detail pages will be included in the print.`)}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (s === 1) {
//       return <PersonBlock key="borrower" prefix="b" data={data} setData={setData} title={L('कर्जदाराची माहिती', "Borrower's Information")} lang={lang} />;
//     }

//     if (s === 2) {
//       return <PersonBlock key="g1" prefix="g1" data={data} setData={setData} title={L('जामिनदार क्रमांक १ ची माहिती', 'Guarantor No. 1 Information')} lang={lang} />;
//     }

//     if (s === 3) {
//       return <PersonBlock key="g2" prefix="g2" data={data} setData={setData} title={L('जामिनदार क्रमांक २ ची माहिती', 'Guarantor No. 2 Information')} lang={lang} />;
//     }

//     // Extra guarantor steps
//     if (s >= FIXED_BEFORE && s < FIXED_BEFORE + extraGs.length) {
//       const extraIdx = s - FIXED_BEFORE;
//       const g = extraGs[extraIdx];
//       const num = extraIdx + 3;
//       const prefix = `exG_${g.id}`;
//       const titleMr = `जामिनदार क्रमांक ${toMarathi(num)} ची माहिती`;
//       const titleEn = `Guarantor No. ${num} Information`;
//       return (
//         <PersonBlock
//           key={`extra-${g.id}`}
//           prefix={prefix}
//           data={data}
//           setData={setData}
//           title={L(titleMr, titleEn)}
//           lang={lang}
//         />
//       );
//     }

//     if (s === NEW_VEHICLE_STEP) {
//       return <NewVehicleBlock key="newvehicle" data={data} setData={setData} lang={lang} />;
//     }

//     if (s === OLD_VEHICLE_STEP) {
//       return <OldVehicleBlock key="oldvehicle" data={data} setData={setData} lang={lang} />;
//     }

//     if (s === INSURANCE_STEP) {
//       return <InsuranceValuationBlock key="insurance" data={data} setData={setData} lang={lang} />;
//     }

//     // Review step
//     if (s === REVIEW_STEP) {
//       const guarantorSummary = [
//         { title: L('जामिनदार क्र. १', 'Guarantor No. 1'), items: [[L('नाव', 'Name'), data.g1Naav], [L('मोबाईल', 'Mobile'), data.g1Mobile]] },
//         { title: L('जामिनदार क्र. २', 'Guarantor No. 2'), items: [[L('नाव', 'Name'), data.g2Naav], [L('मोबाईल', 'Mobile'), data.g2Mobile]] },
//         ...extraGs.map((g, idx) => ({
//           title: L(`जामिनदार क्र. ${idx + 3}`, `Guarantor No. ${idx + 3}`),
//           items: [
//             [L('नाव', 'Name'), data[`exG_${g.id}Naav`]],
//             [L('मोबाईल', 'Mobile'), data[`exG_${g.id}Mobile`]],
//           ]
//         })),
//       ];

//       return (
//         <div key="review">
//           <div className="section">
//             <div className="section-title"><span>■</span> {L('सारांश', 'Review Summary')}</div>
//             {[
//               {
//                 title: L('मूलभूत माहिती', 'Basic Info'),
//                 items: [
//                   [L('अर्जदाराचे नाव', "Applicant's Name"), data.arjdarNaav],
//                   [L('कर्ज रक्कम ₹', 'Loan Amount ₹'), data.karjRakkam],
//                   [L('कर्ज उद्देश', 'Loan Purpose'), data.karan],
//                   [L('परतफेड कालावधी', 'Repayment Period'), data.paratfedKalavadhi ? `${data.paratfedKalavadhi} ${L('महिने', 'months')}` : ''],
//                 ]
//               },
//               {
//                 title: L('कर्जदाराची माहिती', "Borrower's Info"),
//                 items: [
//                   [L('नाव', 'Name'), data.bNaav],
//                   [L('मोबाईल', 'Mobile'), data.bMobile],
//                   [L('मासिक वेतन', 'Monthly Salary'), data.bMonthlyVetan],
//                 ]
//               },
//               ...guarantorSummary,
//               {
//                 title: L('नवीन वाहन', 'New Vehicle'),
//                 items: [
//                   [L('उत्पादक कंपनी', 'Manufacturer'), data.newCompanyNaav],
//                   [L('वाहनाचा प्रकार', 'Vehicle Type'), data.newVahanaPrakar],
//                   [L('मॉडेल', 'Model'), data.newModel],
//                   [L('इंधन प्रकार', 'Fuel Type'), data.newFuelType],
//                   [L('खरेदी किंमत ₹', 'Purchase Price ₹'), data.newKimat],
//                 ]
//               },
//               {
//                 title: L('जुने वाहन', 'Old Vehicle'),
//                 items: [
//                   [L('वाहन क्र.', 'Vehicle No.'), data.oldVehicleNo],
//                   [L('उत्पादक कंपनी', 'Manufacturer'), data.oldCompanyNaav],
//                   [L('वाहनाचा प्रकार', 'Vehicle Type'), data.oldVahanaPrakar],
//                   [L('इंजिन नं.', 'Engine No.'), data.oldEngineNo],
//                 ]
//               },
//             ].map(sec => (
//               <div key={sec.title} className="review-section">
//                 <h3>{sec.title}</h3>
//                 <div className="review-grid">
//                   {sec.items.map(([l, v]) => (
//                     <div key={l} className="review-item">
//                       <div className="rv-label">{l}</div>
//                       <div className="rv-val">{v || '—'}</div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center' }}>
//             <button className="bl-btn bl-btn-secondary" onClick={handleSubmit}>{L('सबमिट', 'Submit')}</button>
//             <button className="bl-btn bl-btn-primary" onClick={() => setShowPreview(true)}>{L('प्रिंट प्रीव्ह्यू', 'Print Preview')}</button>
//           </div>
//         </div>
//       );
//     }

//     return null;
//   };

//   // ── Preview Mode ──
//   if (showPreview) {
//     return (
//       <div className="vehicle-loan-wrapper preview-mode">
//         <div className="vl-preview-toolbar no-print" style={{ background: '#0e1a40', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 60 }}>
//           <button className="bl-btn bl-btn-secondary" onClick={() => setShowPreview(false)}>← {L('फॉर्मकडे परत', 'Back to Form')}</button>
//           <div className="vl-preview-title">{L('वाहन कर्ज - प्रिंट प्रीव्ह्यू', 'Vehicle Loan - Print Preview')}</div>
//           <button className="bl-btn bl-btn-primary" onClick={() => window.print()}>{L('प्रिंट करा', 'Print')}</button>
//         </div>
//         <div className="vl-preview-content">
//           <div className="vl-print-area-wrapper">
//             <VehicleLoanPrint data={data} clientInfo={{}} lang={lang} />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── Form Mode ──
//   return (
//     <div className="vehicle-loan-wrapper no-print">
//       {/* Progress Bar */}
//       <div className="bl-progress-bar">
//         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//           <div className="bl-progress-pill">{step + 1} / {totalSteps}</div>
//           <div className="bl-progress-label">{stepsList[step]}</div>
//         </div>
//         <div className="bl-lang-switcher">
//           <button className={`bl-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => toggleLang('en')}>EN</button>
//           <button className={`bl-lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => toggleLang('mr')}>मराठी</button>
//         </div>
//       </div>

//       <div className="form-container">
//         <div className="form-card">
//           <div className="form-body">{getStepContent(step)}</div>
//           <div className="nav-bar">
//             <button className={`bl-btn bl-btn-secondary ${step === 0 ? 'bl-btn-disabled' : ''}`} onClick={prev} disabled={step === 0}>
//               {L('मागे', 'Back')}
//             </button>
//             <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
//               {L('पान', 'Page')} {step + 1} / {totalSteps}
//             </div>
//             {step < totalSteps - 1 ? (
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
import './Vehicleloanform.css';
import VehicleLoanPrint from "./Vehicleloanprint";
import { saveDraft, updateDraft, submitApplication, submitDraft } from "../../services/Vehicleloanapi";

// ─── Number to Words (Marathi) ─────────────────────────────────────────────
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

// ─── Build extra guarantor state fields ───────────────────────────────────
function buildExtraGuarantorFields(id) {
  const prefix = `exG_${id}`;
  return {
    [`${prefix}Photo`]: null,
    [`${prefix}Naav`]: '', [`${prefix}Vay`]: '', [`${prefix}SabasadNo`]: '',
    [`${prefix}Shares`]: '', [`${prefix}SharesRakkam`]: '',
    [`${prefix}VadilNaav`]: '', [`${prefix}VadilVay`]: '',
    [`${prefix}AaiNaav`]: '', [`${prefix}AaiVay`]: '',
    [`${prefix}Patta`]: '', [`${prefix}PinKod`]: '',
    [`${prefix}Durdhvani`]: '', [`${prefix}Mobile`]: '', [`${prefix}Email`]: '',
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
    [`${prefix}Bank96Din2`]: '',
    [`${prefix}Dinank`]: '', [`${prefix}Thikan`]: '',
  };
}

// ─── Initial State ─────────────────────────────────────────────────────────
const initState = {
  // Step 1 — Basic
  dinank: '', saCra: '', karjKhate: '', shakha: '',
  arjdarNaav: '', arjdarVay: '',
  karjRakkam: '', akshari: '',
  paratfedKalavadhi: '', pahilaHapta: '', tarikh: '',
  karan: '',
  vaivahik: 'विवाहित', avalambun: '',
  jameen1Naav: '', jameen1Vay: '',
  jameen2Naav: '', jameen2Vay: '',
  jameen3Naav: '', jameen3Vay: '',
  extraGuarantors: [],
  thikan: '',

  // Step 2 — Borrower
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

  // Step 3 — Guarantor 1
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

  // Step 4 — Guarantor 2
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

  // Step 5 — New Vehicle Details
  newVahanaVapar: '', newCompanyNaav: '', newVahanaPrakar: '', newNirmitVarsh: '', newModel: '',
  newFuelType: '', newDealerNaav: '', newDealerPatta: '', newDealerMobile: '', newDealerTel: '', newDealerEmail: '',
  newKimat: '', newBooking: '', newShillak: '',
  newDepositYes: null, newDepositAmt: '',
  newParkingThikan: '', newPermitNo: '', newPermitRenew: '',
  newOtherVehicleYes: null, newOtherVehicleNo: '', newOtherVehicleType: '', newOtherVehicleModel: '', newOtherVehicleYear: '',

  // Step 5 — Old Vehicle Details
  oldVahanaVapar: '', oldDealerNaav: '', oldDealerPatta: '', oldDealerMobile: '', oldDealerTel: '', oldDealerEmail: '',
  oldCompanyNaav: '', oldVehicleNo: '', oldRTO: '', oldVahanaPrakar: '', oldNirmitVarsh: '',
  oldEngineNo: '', oldChassisNo: '', oldModel: '', oldFuelType: '',
  oldFitnessNo: '', oldFitnessRenew: '', oldParkingThikan: '',
  oldPermitNo: '', oldPermitArea: '', oldPermitRenewDate: '', oldPermitFrom: '', oldPermitTo: '',
  oldRoadTax: '', oldRoadTaxPeriod: '',
  oldOtherVehicleYes: null, oldOtherVehicleNo: '', oldOtherVehicleType: '', oldOtherVehicleModel: '', oldOtherVehicleYear: '',

  // Step 6 — Insurance & Valuation
  insCompanyNaav: '', insAddress: '', insPolicy: '',
  insDurFrom: '', insDurTo: '',
  insAmount: '', insPremium: '',
  oldKimat: '', oldAdvance: '', oldShillak: '', oldValuationPrice: '',
  oldDepositYes: null, oldDepositAmt: '',
  lifeInsCompany: '', lifeInsAddress: '', lifeInsPolicy: '',
  lifeInsDurFrom: '', lifeInsDurTo: '',
  lifeInsAmount: '', lifeInsPremium: '', lifeInsPremiumType: '',
  lifeInsLoanYes: null, lifeInsLoanBank: '', lifeInsLoanAmount: '', lifeInsLoanDate: '', lifeInsLoanBalance: '',
};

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
    <div className="field" style={{ alignItems: 'flex-start' }}>
      <label>{label}</label>
      <div className="photo-upload" onClick={() => ref.current.click()}>
        {data[name] ? <img src={data[name]} alt="photo" /> : <><span style={{ fontSize: 24 }}>📷</span><span>फोटो / Photo</span></>}
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
    </div>
  );
}

// ─── Person Block ──────────────────────────────────────────────────────────
function PersonBlock({ prefix, data, setData, title, lang }) {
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
          <PhotoUpload label={L('फोटो', 'Photo')} name={prefix + 'Photo'} data={data} setData={setData} />
          <div style={{ flex: 1 }}>
            <div className="field-grid cols-3" style={{ padding: 0 }}>
              {ti('संपूर्ण नाव', 'Full Name', 'Naav', 'text', { required: true })}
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
          {ti('मोबाईल', 'Mobile', 'Mobile', 'text', { required: prefix === 'b' })}
          {ti('ई मेल', 'Email', 'Email')}
          {ti('अवलंबून व्यक्ती', 'Dependents', 'Avalambun', 'number')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <CheckGroup label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')} name={prefix + 'JageSwaarup'} options={jageOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('कालावधी (महिने)', 'Duration (Months)', 'Kalavadhi_m', 'number')}
          {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Kalavadhi_v', 'number')}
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
          {ti('कालावधी (महिने)', 'Duration (Months)', 'Karj_m', 'number')}
          {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Karj_v', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('उत्पन्नाचा तपशील', 'Income Details')}</div>
        <div className="field-grid cols-3">
          {ti('एकूण मासिक वेतन ₹', 'Monthly Salary ₹', 'MonthlyVetan', 'number')}
          {ti('एकूण कपात ₹', 'Deductions ₹', 'Kapat', 'number')}
          {ti('निव्वळ वेतन ₹', 'Net Salary ₹', 'Niwal', 'number')}
          {ti('वार्षिक उत्पन्न ₹', 'Annual Income ₹', 'Vaarshik', 'number')}
          {ti('एकूण खर्च ₹', 'Total Expenses ₹', 'Kharcha', 'number')}
          {ti('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual Income ₹', 'NiwalVaarshik', 'number')}
          {ti('कुटुंब निव्वळ उत्पन्न ₹', 'Family Net Income ₹', 'Kutumb', 'number')}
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
        <div className="section-title"><span>■</span> {L('मागील कर्जाचा तपशील (९३ - ९६)', 'Previous Loan Details (93-96)')}</div>
        <div className="sub-card">
          <div className="sub-card-title">९३. {L('संस्थेकडून पूर्वी कर्ज', 'Previous Loan from Institution')}</div>
          <div className="field-grid cols-3" style={{ padding: 0 }}>
            {ti('कर्ज प्रकार', 'Loan Type', 'PurvKarjPrakar')}
            {ti('खाते क्र.', 'A/C No.', 'PurvKhate')}
            {ti('रक्कम ₹', 'Amount ₹', 'PurvRakkam', 'number')}
            {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'PurvDin1', 'date')}
            {ti('कर्ज परतफेडीचा दिनांक', 'Repayment Date', 'PurvDin2', 'date')}
          </div>
        </div>

        <div className="sub-card">
          <div className="sub-card-title">९४. {L('जामिनदार असल्यास तपशील', 'As Guarantor Details')}</div>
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
                {ti('परतफेडीचा दिनांक', 'Repayment Date', item.key + 'Din2', 'date')}
              </div>
            </div>
          ))}
        </div>

        <div className="sub-card">
          <div className="sub-card-title">९५. {L('कुटुंब सदस्यांनी घेतलेले कर्ज', 'Family Member Loans')}</div>
          <div className="field-grid cols-3" style={{ padding: 0 }}>
            {ti('नाव', 'Name', 'Kutumb95Naav')}
            {ti('कर्ज प्रकार', 'Loan Type', 'Kutumb95Prakar')}
            {ti('खाते क्र.', 'A/C No.', 'Kutumb95Khate')}
            {ti('रक्कम ₹', 'Amount ₹', 'Kutumb95Rakkam', 'number')}
            {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Kutumb95Din1', 'date')}
            {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Kutumb95Din2', 'date')}
          </div>
        </div>

        <div className="sub-card">
          <div className="sub-card-title">९६. {L('इतर बँक/संस्थेकडून कर्ज', 'Loans from Other Banks/Institutions')}</div>
          <div className="field-grid cols-3" style={{ padding: 0 }}>
            {ti('बँक/संस्थेचे नाव', 'Bank/Institution Name', 'Bank96Naav')}
            {ti('शाखा', 'Branch', 'Bank96Shakha')}
            {ti('कर्ज प्रकार', 'Loan Type', 'Bank96Prakar')}
            {ti('खाते क्र.', 'A/C No.', 'Bank96Khate')}
            {ti('रक्कम ₹', 'Amount ₹', 'Bank96Rakkam', 'number')}
            {ti('कर्ज घेतल्याचा दिनांक', 'Loan Date', 'Bank96Din1', 'date')}
            {ti('परतफेडीचा दिनांक', 'Repayment Date', 'Bank96Din2', 'date')}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── New Vehicle Details Block ─────────────────────────────────────────────
function NewVehicleBlock({ data, setData, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

  const fuelOpts = [
    { val: 'डिझेल', label: L('डिझेल', 'Diesel') },
    { val: 'पेट्रोल', label: L('पेट्रोल', 'Petrol') },
    { val: 'सीएनजी', label: L('सी. एन. जी.', 'CNG') },
    { val: 'इलेक्ट्रिक', label: L('इलेक्ट्रिक', 'Electric') },
  ];
  const vaparOpts = [
    { val: 'वैयक्तिक', label: L('वैयक्तिक', 'Personal') },
    { val: 'व्यावसायिक', label: L('व्यावसायिक', 'Commercial') },
  ];
  const yesNoOpts = [
    { val: true, label: L('होय', 'Yes') },
    { val: false, label: L('नाही', 'No') },
  ];

  return (
    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {L('अ) नवीन वाहन खरेदी', 'A) New Vehicle Purchase Details')}</div>
        <div className="field-grid cols-3">
          <Radio label={L('वाहनाचा वापर', 'Vehicle Usage')} name="newVahanaVapar" options={vaparOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('उत्पादक कंपनीचे नाव', 'Manufacturer Company', 'newCompanyNaav')}
          {ti('वाहनाचा प्रकार', 'Vehicle Type', 'newVahanaPrakar')}
          {ti('निर्मिती वर्ष', 'Manufacturing Year', 'newNirmitVarsh')}
          {ti('मॉडेल नं.', 'Model No.', 'newModel')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('इंधन प्रकार', 'Fuel Type')} name="newFuelType" options={fuelOpts} data={data} setData={setData} />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('डीलर/एजन्सी माहिती', 'Dealer/Agency Information')}</div>
        <div className="field-grid cols-3">
          {ti('डीलर/एजन्सीचे नाव', 'Dealer/Agency Name', 'newDealerNaav')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="newDealerPatta" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('मोबाईल क्र.', 'Mobile No.', 'newDealerMobile')}
          {ti('दूरध्वनी', 'Telephone', 'newDealerTel')}
          {ti('ई मेल आयडी', 'Email ID', 'newDealerEmail')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('वाहन किंमत तपशील', 'Vehicle Price Details')}</div>
        <div className="field-grid cols-3">
          {ti('वाहनाची खरेदी किंमत ₹', 'Vehicle Purchase Price ₹', 'newKimat', 'number')}
          {ti('बुकिंगसाठी भरणा केलेली रक्कम ₹', 'Booking Amount ₹', 'newBooking', 'number')}
          {ti('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹', 'newShillak', 'number')}
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          <Radio label={L('वाहनाच्या किंमतीच्या २५% रक्कम संस्थेमध्ये जमा केली आहे काय?', '25% of vehicle price deposited?')}
            name="newDepositYes" options={yesNoOpts} data={data} setData={setData} />
          {ti('जमा रक्कम ₹', 'Deposited Amount ₹', 'newDepositAmt', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('परमिट व पार्किंग तपशील', 'Permit & Parking Details')}</div>
        <div className="field-grid cols-3">
          {ti('वाहन उभे करण्याचे ठिकाण', 'Vehicle Parking Place', 'newParkingThikan')}
          {ti('परमिट नं.', 'Permit No.', 'newPermitNo')}
          {ti('नुतनीकरण दिनांक', 'Permit Renewal Date', 'newPermitRenew', 'date')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('इतर वाहन माहिती', 'Other Vehicle Information')}</div>
        <div className="field-grid cols-1">
          <Radio label={L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}
            name="newOtherVehicleYes" options={yesNoOpts} data={data} setData={setData} />
        </div>
        {data.newOtherVehicleYes === true && (
          <div className="field-grid cols-3" style={{ marginTop: 12 }}>
            {ti('वाहन क्र.', 'Vehicle No.', 'newOtherVehicleNo')}
            {ti('वाहनाचा प्रकार', 'Vehicle Type', 'newOtherVehicleType')}
            {ti('मॉडेल', 'Model', 'newOtherVehicleModel')}
            {ti('निर्मिती वर्ष', 'Mfg. Year', 'newOtherVehicleYear')}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Old Vehicle Details Block ─────────────────────────────────────────────
function OldVehicleBlock({ data, setData, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

  const fuelOpts = [
    { val: 'डिझेल', label: L('डिझेल', 'Diesel') },
    { val: 'पेट्रोल', label: L('पेट्रोल', 'Petrol') },
    { val: 'सीएनजी', label: L('सी. एन. जी.', 'CNG') },
  ];
  const vaparOpts = [
    { val: 'वैयक्तिक', label: L('वैयक्तिक', 'Personal') },
    { val: 'व्यावसायिक', label: L('व्यावसायिक', 'Commercial') },
  ];
  const permitAreaOpts = [
    { val: 'स्थानिक', label: L('स्थानिक', 'Local') },
    { val: 'राज्यस्तरीय', label: L('राज्यस्तरीय', 'State') },
    { val: 'नॅशनल', label: L('नॅशनल', 'National') },
  ];
  const yesNoOpts = [
    { val: true, label: L('होय', 'Yes') },
    { val: false, label: L('नाही', 'No') },
  ];

  return (
    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {L('ब) जुने वाहन तारण देऊन किंवा खरेदी करावयाचे असल्यास', 'B) Old Vehicle (Pledge/Purchase) Details')}</div>
        <div className="field-grid cols-3">
          <Radio label={L('वाहनाचा वापर', 'Vehicle Usage')} name="oldVahanaVapar" options={vaparOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('विक्रेता/डीलर/व्यक्तीचे नाव', 'Seller/Dealer/Person Name', 'oldDealerNaav')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="oldDealerPatta" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('मोबाईल क्र.', 'Mobile No.', 'oldDealerMobile')}
          {ti('दूरध्वनी', 'Telephone', 'oldDealerTel')}
          {ti('ई मेल आयडी', 'Email ID', 'oldDealerEmail')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('वाहनाचा तपशील', 'Vehicle Details')}</div>
        <div className="field-grid cols-3">
          {ti('उत्पादक कंपनीचे नाव', 'Manufacturer Name', 'oldCompanyNaav')}
          {ti('वाहन क्र.', 'Vehicle No.', 'oldVehicleNo')}
          {ti('आर. टि. ओ. कार्यालय', 'RTO Office', 'oldRTO')}
          {ti('वाहनाचा प्रकार', 'Vehicle Type', 'oldVahanaPrakar')}
          {ti('निर्मिती वर्ष', 'Manufacturing Year', 'oldNirmitVarsh')}
          {ti('मॉडेल नं.', 'Model No.', 'oldModel')}
          {ti('इंजिन नं.', 'Engine No.', 'oldEngineNo')}
          {ti('चेसीज नं.', 'Chassis No.', 'oldChassisNo')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('इंधन प्रकार', 'Fuel Type')} name="oldFuelType" options={fuelOpts} data={data} setData={setData} />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('फिटनेस, परमिट व पार्किंग', 'Fitness, Permit & Parking')}</div>
        <div className="field-grid cols-3">
          {ti('फिटनेस नंबर', 'Fitness No.', 'oldFitnessNo')}
          {ti('फिटनेस नुतनीकरण दिनांक', 'Fitness Renewal Date', 'oldFitnessRenew', 'date')}
          {ti('वाहन उभे करण्याचे ठिकाण', 'Parking Place', 'oldParkingThikan')}
          {ti('परमिट नंबर', 'Permit No.', 'oldPermitNo')}
          {ti('परमिट नुतनीकरण दिनांक', 'Permit Renewal Date', 'oldPermitRenewDate', 'date')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('परमिट कार्यक्षेत्र', 'Permit Area')} name="oldPermitArea" options={permitAreaOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('परमिट कालावधी (पासून)', 'Permit Period (From)', 'oldPermitFrom', 'date')}
          {ti('परमिट कालावधी (पर्यंत)', 'Permit Period (To)', 'oldPermitTo', 'date')}
          {ti('रोड टॅक्स ₹', 'Road Tax ₹', 'oldRoadTax', 'number')}
          {ti('रोड टॅक्स कालावधी', 'Road Tax Period', 'oldRoadTaxPeriod')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('इतर वाहन माहिती', 'Other Vehicle Information')}</div>
        <div className="field-grid cols-1">
          <Radio label={L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}
            name="oldOtherVehicleYes" options={yesNoOpts} data={data} setData={setData} />
        </div>
        {data.oldOtherVehicleYes === true && (
          <div className="field-grid cols-3" style={{ marginTop: 12 }}>
            {ti('वाहन क्र.', 'Vehicle No.', 'oldOtherVehicleNo')}
            {ti('वाहनाचा प्रकार', 'Vehicle Type', 'oldOtherVehicleType')}
            {ti('मॉडेल', 'Model', 'oldOtherVehicleModel')}
            {ti('निर्मिती वर्ष', 'Mfg. Year', 'oldOtherVehicleYear')}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Insurance & Valuation Block ───────────────────────────────────────────
function InsuranceValuationBlock({ data, setData, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI label={L(mr, en)} name={name} data={data} setData={setData} type={type} {...extra} />;

  const premiumTypeOpts = [
    { val: 'मासिक', label: L('मासिक', 'Monthly') },
    { val: 'त्रैमासिक', label: L('त्रैमासिक', 'Quarterly') },
    { val: 'अर्ध वार्षिक', label: L('अर्ध वार्षिक', 'Half-yearly') },
    { val: 'वार्षिक', label: L('वार्षिक', 'Yearly') },
  ];
  const yesNoOpts = [
    { val: true, label: L('होय', 'Yes') },
    { val: false, label: L('नाही', 'No') },
  ];

  return (
    <div className="form-step-content">
      <div className="section">
        <div className="section-title"><span>■</span> {L('वाहन विमा तपशील', 'Vehicle Insurance Details')}</div>
        <div className="field-grid cols-3">
          {ti('विमा कंपनीचे नाव', 'Insurance Company Name', 'insCompanyNaav')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="insAddress" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पॉलिसी नं.', 'Policy No.', 'insPolicy')}
          {ti('विमा कालावधी (पासून)', 'Insurance From', 'insDurFrom', 'date')}
          {ti('विमा कालावधी (पर्यंत)', 'Insurance To', 'insDurTo', 'date')}
          {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'insAmount', 'number')}
          {ti('हप्ता रक्कम ₹', 'Premium ₹', 'insPremium', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('वाहन मूल्यांकन तपशील', 'Vehicle Valuation Details')}</div>
        <div className="field-grid cols-3">
          {ti('वाहन खरेदी किंमत ₹', 'Vehicle Purchase Price ₹', 'oldKimat', 'number')}
          {ti('अगाऊ (ॲडव्हान्स) दिलेली रक्कम ₹', 'Advance Amount ₹', 'oldAdvance', 'number')}
          {ti('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹', 'oldShillak', 'number')}
          {ti('व्हॅल्युएशन रिपोर्टनुसार किंमत ₹', 'Valuation Report Price ₹', 'oldValuationPrice', 'number')}
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          <Radio label={L('वाहनाच्या किंमतीच्या ५०% रक्कम संस्थेमध्ये जमा केली आहे काय?', '50% of vehicle price deposited?')}
            name="oldDepositYes" options={yesNoOpts} data={data} setData={setData} />
          {ti('जमा रक्कम ₹', 'Deposited Amount ₹', 'oldDepositAmt', 'number')}
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('जीवन विमा (Life Insurance) तपशील', 'Life Insurance Details')}</div>
        <div className="field-grid cols-3">
          {ti('विमा कंपनीचे नाव', 'Life Insurance Company', 'lifeInsCompany')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('संपूर्ण पत्ता', 'Full Address')} name="lifeInsAddress" data={data} setData={setData} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पॉलिसी नंबर', 'Policy No.', 'lifeInsPolicy')}
          {ti('विमा कालावधी (पासून)', 'Policy From', 'lifeInsDurFrom', 'date')}
          {ti('विमा कालावधी (पर्यंत)', 'Policy To', 'lifeInsDurTo', 'date')}
          {ti('विमा रक्कम ₹', 'Sum Assured ₹', 'lifeInsAmount', 'number')}
          {ti('हप्ता रक्कम ₹', 'Premium ₹', 'lifeInsPremium', 'number')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('हप्ता भरण्याचा प्रकार', 'Premium Payment Type')}
            name="lifeInsPremiumType" options={premiumTypeOpts} data={data} setData={setData} />
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <Radio label={L('पॉलिसी तारणावर कर्ज आहे काय?', 'Loan against policy?')}
            name="lifeInsLoanYes" options={yesNoOpts} data={data} setData={setData} />
        </div>
        {data.lifeInsLoanYes === true && (
          <div className="field-grid cols-3" style={{ marginTop: 12 }}>
            {ti('बँक/संस्था नाव', 'Bank/Institution Name', 'lifeInsLoanBank')}
            {ti('कर्ज रक्कम ₹', 'Loan Amount ₹', 'lifeInsLoanAmount', 'number')}
            {ti('कर्ज दिनांक', 'Loan Date', 'lifeInsLoanDate', 'date')}
            {ti('शिल्लक कर्ज ₹', 'Outstanding Balance ₹', 'lifeInsLoanBalance', 'number')}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Marathi number helper ─────────────────────────────────────────────────
const marathiNums = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०', '११', '१२'];
function toMarathi(n) {
  if (n <= 12) return marathiNums[n];
  return String(n);
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function VehicleLoanForm() {
  const [lang, setLang] = useState('mr');
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initState);
  const [showPreview, setShowPreview] = useState(false);

  // ── API connection state (NEW) ──────────────────────────────────────────
  const [draftId, setDraftId] = useState(null);       // tracks saved draft DB id
  const [apiLoading, setApiLoading] = useState(false); // disable buttons while calling API
  const [apiError, setApiError] = useState('');        // show error message to user
  const [apiSuccess, setApiSuccess] = useState('');    // show success message to user

  const L = (mr, en) => lang === 'mr' ? mr : en;

  // ── Build dynamic steps list ──
  const extraGs = data.extraGuarantors || [];
  const FIXED_BEFORE = 4;
  const extraGSteps = extraGs.map((g, idx) => ({
    label: L(`जामिनदार क्र. ${idx + 3}`, `Guarantor No. ${idx + 3}`),
    type: 'extraGuarantor',
    id: g.id,
    idx,
  }));
  const stepsList = [
    L('मूलभूत माहिती', 'Basic Information'),
    L('कर्जदाराची माहिती', "Borrower's Information"),
    L('जामिनदार क्र. १', 'Guarantor No. 1'),
    L('जामिनदार क्र. २', 'Guarantor No. 2'),
    ...extraGSteps.map(s => s.label),
    L('नवीन वाहन तपशील', 'New Vehicle Details'),
    L('जुने वाहन तपशील', 'Old Vehicle Details'),
    L('विमा व मूल्यांकन', 'Insurance & Valuation'),
    L('सारांश व सबमिट', 'Review & Submit'),
  ];

  const totalSteps = stepsList.length;
  const REVIEW_STEP = totalSteps - 1;
  const NEW_VEHICLE_STEP = FIXED_BEFORE + extraGs.length;
  const OLD_VEHICLE_STEP = NEW_VEHICLE_STEP + 1;
  const INSURANCE_STEP = NEW_VEHICLE_STEP + 2;

  // LocalStorage persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem('vl_form_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        setData(p => ({ ...p, ...parsed.formData }));
        if (parsed.draftId) setDraftId(parsed.draftId);
      }
    } catch (e) { console.error(e); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('vl_form_draft', JSON.stringify({ formData: data, draftId }));
    }, 1000);
    return () => clearTimeout(timer);
  }, [data, draftId]);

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

  const next = () => {
    setStep(s => Math.min(s + 1, totalSteps - 1));
    window.scrollTo(0, 0);
  };
  const prev = () => {
    setStep(s => Math.max(s - 1, 0));
    window.scrollTo(0, 0);
  };

  const addGuarantor = () => {
    const id = Date.now();
    const extraFields = buildExtraGuarantorFields(id);
    setData(p => ({
      ...p,
      ...extraFields,
      extraGuarantors: [...(p.extraGuarantors || []), { id }]
    }));
  };

  const removeGuarantor = (id) => {
    const removedIdx = (data.extraGuarantors || []).findIndex(g => g.id === id);
    const removedStep = FIXED_BEFORE + removedIdx;
    if (step > removedStep) {
      setStep(s => s - 1);
    } else if (step === removedStep) {
      setStep(s => Math.max(s - 1, 0));
    }
    setData(p => ({ ...p, extraGuarantors: p.extraGuarantors.filter(g => g.id !== id) }));
  };

  // ── Save Draft handler (NEW) ────────────────────────────────────────────
  const handleSaveDraft = async () => {
    setApiLoading(true);
    setApiError('');
    setApiSuccess('');
    try {
      let result;
      if (draftId) {
        result = await updateDraft(draftId, data);
      } else {
        result = await saveDraft(data);
        if (result.success && result.id) {
          setDraftId(result.id);
        }
      }
      setApiSuccess(L('मसुदा जतन झाला!', 'Draft saved successfully!'));
    } catch (err) {
      console.error('Save draft error:', err);
      setApiError(
        err?.response?.data?.message ||
        L('मसुदा जतन करताना त्रुटी आली.', 'Error saving draft. Please try again.')
      );
    } finally {
      setApiLoading(false);
      setTimeout(() => setApiSuccess(''), 3000);
    }
  };

  // ── Final Submit handler (NEW) ──────────────────────────────────────────
  const handleSubmit = async () => {
    setApiLoading(true);
    setApiError('');
    setApiSuccess('');
    try {
      let result;
      if (draftId) {
        result = await submitDraft(draftId, data);
      } else {
        result = await submitApplication(data);
      }
      if (result.success) {
        localStorage.removeItem('vl_form_draft');
        setApiSuccess(
          L('वाहन कर्ज अर्ज यशस्वीरीत्या सबमिट झाला!', 'Vehicle loan application submitted successfully!')
        );
        setTimeout(() => {
          setStep(0);
          setData(initState);
          setDraftId(null);
          setApiSuccess('');
        }, 2000);
      }
    } catch (err) {
      console.error('Submit error:', err);
      setApiError(
        err?.response?.data?.message ||
        L('अर्ज सबमिट करताना त्रुटी आली.', 'Error submitting application. Please try again.')
      );
    } finally {
      setApiLoading(false);
    }
  };

  const totalGuarantors = 2 + extraGs.length;

  // ── Build step content dynamically ──
  const getStepContent = (s) => {
    if (s === 0) {
      return (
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
              <TI label={L('हप्ता तारीख', 'Installment Date')} name="tarikh" data={data} setData={setData} type="number" />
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
              {[
                { n: '१', num: 1, nameKey: 'jameen1Naav', vayKey: 'jameen1Vay' },
                { n: '२', num: 2, nameKey: 'jameen2Naav', vayKey: 'jameen2Vay' },
                { n: '३', num: 3, nameKey: 'jameen3Naav', vayKey: 'jameen3Vay' },
              ].map(item => (
                <div className="sub-card" key={item.n}>
                  <div className="sub-card-title">{item.n}) {L('जामिनदार', 'Guarantor')}</div>
                  <div className="field-grid cols-3" style={{ padding: 0 }}>
                    <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={item.nameKey} data={data} setData={setData} />
                    <TI label={L('वय', 'Age')} name={item.vayKey} data={data} setData={setData} type="number" />
                  </div>
                </div>
              ))}

              {extraGs.map((g, idx) => {
                const num = idx + 4;
                const nMr = toMarathi(num);
                return (
                  <div className="sub-card" key={g.id}>
                    <div className="sub-card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>{nMr}) {L('जामिनदार', 'Guarantor')}</span>
                      <button className="bl-delete-guarantor-btn" onClick={() => removeGuarantor(g.id)}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                    <div className="field-grid cols-3" style={{ padding: 0 }}>
                      <TI label={L('जामिनदाराचे नाव', "Guarantor's Name")} name={`exG_${g.id}Naav`} data={data} setData={setData} />
                      <TI label={L('वय', 'Age')} name={`exG_${g.id}Vay`} data={data} setData={setData} type="number" />
                    </div>
                    <div style={{ fontSize: 11, color: '#2563eb', marginTop: 6, fontWeight: 600 }}>
                      ℹ️ {L(`हा जामिनदार फॉर्म पान ${FIXED_BEFORE + idx + 1} वर उपलब्ध आहे`, `Full form for this guarantor is on Step ${FIXED_BEFORE + idx + 1}`)}
                    </div>
                  </div>
                );
              })}

              <button className="bl-add-guarantor-link" onClick={addGuarantor}>
                <span style={{ fontSize: 18 }}>+</span> {L('जामिनदार जोडा', 'Add Guarantor')}
              </button>

              {totalGuarantors > 0 && (
                <div style={{ fontSize: 11, color: '#64748b', marginTop: 8, padding: '6px 12px', background: '#f0f4ff', borderRadius: 4 }}>
                  ℹ️ {L(`एकूण ${totalGuarantors} जामिनदारांचे स्वतंत्र फॉर्म (पान) प्रिंटमध्ये समाविष्ट होतील.`, `Total ${totalGuarantors} guarantor detail pages will be included in the print.`)}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (s === 1) {
      return <PersonBlock key="borrower" prefix="b" data={data} setData={setData} title={L('कर्जदाराची माहिती', "Borrower's Information")} lang={lang} />;
    }

    if (s === 2) {
      return <PersonBlock key="g1" prefix="g1" data={data} setData={setData} title={L('जामिनदार क्रमांक १ ची माहिती', 'Guarantor No. 1 Information')} lang={lang} />;
    }

    if (s === 3) {
      return <PersonBlock key="g2" prefix="g2" data={data} setData={setData} title={L('जामिनदार क्रमांक २ ची माहिती', 'Guarantor No. 2 Information')} lang={lang} />;
    }

    if (s >= FIXED_BEFORE && s < FIXED_BEFORE + extraGs.length) {
      const extraIdx = s - FIXED_BEFORE;
      const g = extraGs[extraIdx];
      const num = extraIdx + 3;
      const prefix = `exG_${g.id}`;
      const titleMr = `जामिनदार क्रमांक ${toMarathi(num)} ची माहिती`;
      const titleEn = `Guarantor No. ${num} Information`;
      return (
        <PersonBlock
          key={`extra-${g.id}`}
          prefix={prefix}
          data={data}
          setData={setData}
          title={L(titleMr, titleEn)}
          lang={lang}
        />
      );
    }

    if (s === NEW_VEHICLE_STEP) {
      return <NewVehicleBlock key="newvehicle" data={data} setData={setData} lang={lang} />;
    }

    if (s === OLD_VEHICLE_STEP) {
      return <OldVehicleBlock key="oldvehicle" data={data} setData={setData} lang={lang} />;
    }

    if (s === INSURANCE_STEP) {
      return <InsuranceValuationBlock key="insurance" data={data} setData={setData} lang={lang} />;
    }

    // Review step
    if (s === REVIEW_STEP) {
      const guarantorSummary = [
        { title: L('जामिनदार क्र. १', 'Guarantor No. 1'), items: [[L('नाव', 'Name'), data.g1Naav], [L('मोबाईल', 'Mobile'), data.g1Mobile]] },
        { title: L('जामिनदार क्र. २', 'Guarantor No. 2'), items: [[L('नाव', 'Name'), data.g2Naav], [L('मोबाईल', 'Mobile'), data.g2Mobile]] },
        ...extraGs.map((g, idx) => ({
          title: L(`जामिनदार क्र. ${idx + 3}`, `Guarantor No. ${idx + 3}`),
          items: [
            [L('नाव', 'Name'), data[`exG_${g.id}Naav`]],
            [L('मोबाईल', 'Mobile'), data[`exG_${g.id}Mobile`]],
          ]
        })),
      ];

      return (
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
              ...guarantorSummary,
              {
                title: L('नवीन वाहन', 'New Vehicle'),
                items: [
                  [L('उत्पादक कंपनी', 'Manufacturer'), data.newCompanyNaav],
                  [L('वाहनाचा प्रकार', 'Vehicle Type'), data.newVahanaPrakar],
                  [L('मॉडेल', 'Model'), data.newModel],
                  [L('इंधन प्रकार', 'Fuel Type'), data.newFuelType],
                  [L('खरेदी किंमत ₹', 'Purchase Price ₹'), data.newKimat],
                ]
              },
              {
                title: L('जुने वाहन', 'Old Vehicle'),
                items: [
                  [L('वाहन क्र.', 'Vehicle No.'), data.oldVehicleNo],
                  [L('उत्पादक कंपनी', 'Manufacturer'), data.oldCompanyNaav],
                  [L('वाहनाचा प्रकार', 'Vehicle Type'), data.oldVahanaPrakar],
                  [L('इंजिन नं.', 'Engine No.'), data.oldEngineNo],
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

          {/* API feedback messages (NEW) */}
          {apiError && (
            <div style={{ margin: '16px 0', padding: '12px 16px', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 6, color: '#dc2626', fontSize: 13 }}>
              ⚠️ {apiError}
            </div>
          )}
          {apiSuccess && (
            <div style={{ margin: '16px 0', padding: '12px 16px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 6, color: '#16a34a', fontSize: 13 }}>
              ✓ {apiSuccess}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {/* Save Draft button (NEW) */}
            <button
              className="bl-btn bl-btn-secondary"
              onClick={handleSaveDraft}
              disabled={apiLoading}
            >
              {apiLoading ? L('प्रतीक्षा करा...', 'Please wait...') : (draftId ? L('मसुदा अपडेट करा', 'Update Draft') : L('मसुदा जतन करा', 'Save Draft'))}
            </button>

            {/* Final Submit button (wired to API) */}
            <button
              className="bl-btn bl-btn-secondary"
              onClick={handleSubmit}
              disabled={apiLoading}
            >
              {apiLoading ? L('सबमिट होत आहे...', 'Submitting...') : L('सबमिट', 'Submit')}
            </button>

            <button className="bl-btn bl-btn-primary" onClick={() => setShowPreview(true)}>
              {L('प्रिंट प्रीव्ह्यू', 'Print Preview')}
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  // ── Preview Mode ──
  if (showPreview) {
    return (
      <div className="vehicle-loan-wrapper preview-mode">
        <div className="vl-preview-toolbar no-print" style={{ background: '#0e1a40', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 60 }}>
          <button className="bl-btn bl-btn-secondary" onClick={() => setShowPreview(false)}>← {L('फॉर्मकडे परत', 'Back to Form')}</button>
          <div className="vl-preview-title">{L('वाहन कर्ज - प्रिंट प्रीव्ह्यू', 'Vehicle Loan - Print Preview')}</div>
          <button className="bl-btn bl-btn-primary" onClick={() => window.print()}>{L('प्रिंट करा', 'Print')}</button>
        </div>
        <div className="vl-preview-content">
          <div className="vl-print-area-wrapper">
            <VehicleLoanPrint data={data} clientInfo={{}} lang={lang} />
          </div>
        </div>
      </div>
    );
  }

  // ── Form Mode ──
  return (
    <div className="vehicle-loan-wrapper no-print">
      {/* Progress Bar */}
      <div className="bl-progress-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="bl-progress-pill">{step + 1} / {totalSteps}</div>
          <div className="bl-progress-label">{stepsList[step]}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Draft indicator (NEW) */}
          {draftId && (
            <span style={{ fontSize: 11, color: '#64748b', background: '#f1f5f9', padding: '2px 8px', borderRadius: 4 }}>
              {L('मसुदा', 'Draft')} #{draftId}
            </span>
          )}
          <div className="bl-lang-switcher">
            <button className={`bl-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => toggleLang('en')}>EN</button>
            <button className={`bl-lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => toggleLang('mr')}>मराठी</button>
          </div>
        </div>
      </div>

      {/* Global API feedback (visible on all steps except review) (NEW) */}
      {apiError && step !== REVIEW_STEP && (
        <div style={{ margin: '0 16px 8px', padding: '10px 16px', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 6, color: '#dc2626', fontSize: 13 }}>
          ⚠️ {apiError}
        </div>
      )}
      {apiSuccess && step !== REVIEW_STEP && (
        <div style={{ margin: '0 16px 8px', padding: '10px 16px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 6, color: '#16a34a', fontSize: 13 }}>
          ✓ {apiSuccess}
        </div>
      )}

      <div className="form-container">
        <div className="form-card">
          <div className="form-body">{getStepContent(step)}</div>
          <div className="nav-bar">
            <button className={`bl-btn bl-btn-secondary ${step === 0 ? 'bl-btn-disabled' : ''}`} onClick={prev} disabled={step === 0}>
              {L('मागे', 'Back')}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
                {L('पान', 'Page')} {step + 1} / {totalSteps}
              </span>
              {/* Save Draft button on every step except review (NEW) */}
              {step < totalSteps - 1 && (
                <button
                  className="bl-btn bl-btn-secondary"
                  style={{ fontSize: 12, padding: '6px 14px' }}
                  onClick={handleSaveDraft}
                  disabled={apiLoading}
                >
                  {apiLoading ? '...' : (draftId ? L('अपडेट करा', 'Update') : L('मसुदा जतन', 'Save Draft'))}
                </button>
              )}
            </div>
            {step < totalSteps - 1 ? (
              <button className="bl-btn bl-btn-primary" onClick={next}>{L('जतन करा व पुढे', 'Save & Next')}</button>
            ) : (
              <div style={{ width: 100 }} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}