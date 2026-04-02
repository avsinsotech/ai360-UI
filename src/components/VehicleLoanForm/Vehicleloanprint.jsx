// import { useRef } from "react";

// /* ─── Global styles ─────────────────────────────────────────────────────── */
// const GLOBAL_CSS = `
//   @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&display=swap');
//   * { margin: 0; padding: 0; box-sizing: border-box; }
//   :root { --primary: #8B2500; --accent: #c0392b; --border: #333; --light-border: #999; }
//   body { font-family: 'Noto Sans Devanagari', serif; font-size: 11px; background: #ffffff !important; color: #111; line-height: 1.3; }

//   .vl-page {
//     width: 210mm;
//     height: 296.5mm !important;
//     background: #fff; margin: 0 auto; padding: 5mm 8mm;
//     border: 3px solid var(--primary); position: relative;
//     box-shadow: none;
//     page-break-before: always;
//     overflow: hidden;
//     box-sizing: border-box !important;
//   }
//   .vl-page:first-child { page-break-before: avoid !important; }
//   .vl-page:last-child { page-break-after: avoid !important; }
//   @page { size: A4; margin: 0; }

//   .vl-section-pink {
//     background: #f5c6bb; color: #111; padding: 4px 8px;
//     font-size: 11px; font-weight: 700; margin: 8px 0 5px;
//     border-left: 4px solid var(--primary);
//   }
//   .vl-field-row { display: flex; align-items: baseline; margin-bottom: 5px; flex-wrap: wrap; gap: 4px; }
//   .vl-field-label { white-space: nowrap; font-size: 10.5px; }
//   .vl-fl {
//     flex: 1; border: none; border-bottom: 1px solid #333; min-width: 60px;
//     height: 18px; background: transparent; font-family: inherit; font-size: 10.5px; padding: 0 2px;
//     display: inline-block;
//   }
//   .vl-il { display: inline-block; border-bottom: 1px solid #333; min-width: 80px; height: 16px; vertical-align: bottom; }
//   .vl-il-sm { min-width: 40px; }
//   .vl-il-lg { min-width: 160px; }
//   .vl-il-xl { min-width: 220px; }
//   .vl-char-box { display: inline-flex; gap: 2px; margin-left: 4px; }
//   .vl-char-box span { width: 22px; height: 20px; border: 1px solid #333; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; }
//   hr.vl-divider { border: none; border-top: 2px solid var(--primary); margin: 8px 0; }
//   hr.vl-thin { border: none; border-top: 1px solid #999; margin: 5px 0; }
//   .vl-photo-box { width: 80px; height: 100px; border: 1px solid #333; display: flex; align-items: center; justify-content: center; font-size: 9px; color: #666; text-align: center; flex-shrink: 0; }
//   .vl-page-num { text-align: center; font-size: 10px; margin-top: 8px; color: #444; }
//   .vl-num-item { display: flex; gap: 6px; margin-bottom: 4px; font-size: 10.5px; align-items: flex-start; }
//   .vl-num-label { min-width: 24px; font-weight: 600; flex-shrink: 0; }
//   table.vl-data-table { width: 100%; border-collapse: collapse; font-size: 10px; margin-top: 4px; }
//   table.vl-data-table th { background: #f0d0c8; border: 1px solid #999; padding: 3px 5px; text-align: center; font-weight: 600; }
//   table.vl-data-table td { border: 1px solid #999; padding: 3px 5px; height: 20px; }
//   .vl-logo-circle { width: 52px; height: 52px; border: 3px solid #8B2500; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: #fff; }
//   .vl-avs-logo { font-size: 7px; font-weight: 900; color: #8B2500; text-align: center; line-height: 1.2; }

//   @media print {
//     html, body { margin: 0 !important; padding: 0 !important; height: auto !important; }
//     .vl-page {
//       margin: 0 auto !important;
//       box-shadow: none !important;
//       height: 296.5mm !important;
//       page-break-before: always !important;
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//       box-sizing: border-box !important;
//     }
//     .vl-page:first-child { page-break-before: avoid !important; }
//     .vl-page:last-child { page-break-after: avoid !important; }
//     .no-print { display: none !important; }
//   }
//   .vl-print-area-wrapper { background: #fff !important; min-height: 0 !important; }
//   #vl-print-area { background: #fff !important; min-height: 0 !important; }
// `;

// /* ─── Helpers ────────────────────────────────────────────────────────────── */
// const IL = ({ value = "", cls = "" }) => <span className={`vl-il ${cls}`}>{value}</span>;
// const FL = ({ value = "", style }) => (
//   <span className="vl-fl" style={{ ...style, display: "inline-block", borderBottom: "1px solid #333", minHeight: "18px", padding: "0 4px" }}>{value}</span>
// );
// const CharBox = ({ value = "", n = 8 }) => {
//   const chars = String(value || "").padEnd(n, " ").split("").slice(0, n);
//   return (
//     <span className="vl-char-box">
//       {chars.map((ch, i) => <span key={i}>{ch}</span>)}
//     </span>
//   );
// };
// const CB = ({ checked }) => <input type="checkbox" checked={!!checked} readOnly style={{ transform: "scale(1.1)", margin: "0 4px" }} />;
// const Divider = ({ type = "divider" }) => <hr className={`vl-${type}`} />;
// const SectionPink = ({ children, style }) => <div className="vl-section-pink" style={style}>{children}</div>;
// const PageNum = ({ n }) => <div className="vl-page-num">{n}</div>;
// const FR = ({ children, style }) => <div className="vl-field-row" style={style}>{children}</div>;

// /* AVS AI360 Logo */
// const AVSLogo = () => (
//   <div className="vl-logo-circle">
//     <div className="vl-avs-logo">
//       <div style={{ fontSize: 9, fontWeight: 900, letterSpacing: -0.5 }}>AVS</div>
//       <div style={{ fontSize: 6.5 }}>AI360</div>
//     </div>
//   </div>
// );

// /* ══════════════════════════════════════════════════════════════════════════
//    PAGE 1 — Vehicle Loan Application (Main Page)
// ══════════════════════════════════════════════════════════════════════════ */
// function Page1({ data = {}, clientInfo = {}, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   return (
//     <div className="vl-page">
//       <div style={{ fontSize: 9, color: "#555", marginBottom: 4 }}>
//         {L('मा. अध्यक्ष/संचालक मंडळ,', 'To, The Hon. Chairman/Board of Directors,')}
//       </div>

//       <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 6 }}>
//         <AVSLogo />
//         <div style={{ flex: 1, textAlign: "center" }}>
//           <div style={{ height: 10 }} />
//           <h1 style={{ fontSize: 18, fontWeight: 700, color: "#8B2500", letterSpacing: ".5px", margin: "2px 0" }}>
//             AVS AI360
//           </h1>
//           <h2 style={{ fontSize: 14, fontWeight: 700, color: "#111", margin: "2px 0" }}>
//             {L('वाहन तारण कर्ज मागणी अर्ज', 'Vehicle Loan Application Form')}
//           </h2>
//           <div style={{ fontSize: 9, color: "#444" }}>
//             {L('(टीप: पान नंबर १ वर नमूद केलेल्या सूचनाचे वाचन करून कर्ज अर्ज भरावा.)', '(Note: Please read instructions on Page 1 before filling the form.)')}
//           </div>
//         </div>
//         <div style={{ fontSize: 16, fontStyle: "italic", color: "#8B2500", fontWeight: 700, alignSelf: "flex-start" }}>Vehicle</div>
//       </div>

//       <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, fontSize: 10, marginBottom: 6 }}>
//         <span>{L('दिनांक', 'Date')}: <IL value={data.dinank} cls="vl-il-sm" /></span>
//         <span>{L('शाखा', 'Branch')}: <IL value={data.shakha} style={{ minWidth: 120 }} /></span>
//       </div>

//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
//         <div>
//           <div style={{ fontSize: 20, fontWeight: 700, color: "#8B2500", fontStyle: "italic" }}>{clientInfo?.name || 'AVS AI360'}</div>
//           <div style={{ fontSize: 11, fontWeight: 600, color: "#111" }}>
//             {L('को-ऑपरेटिव्ह क्रेडिट सोसायटी लि.', 'Co-operative Credit Society Ltd.')}
//           </div>
//           <div style={{ fontSize: 8.5, color: "#555" }}>{clientInfo?.address || ''}</div>
//         </div>
//         <div style={{ fontSize: 10, textAlign: "right", display: "grid", gridTemplateColumns: "auto auto", alignItems: "center", columnGap: 8 }}>
//           <div style={{ textAlign: "right" }}>{L('स. क्र./लाम स. क्र.', 'Member No.')}:</div>
//           <div><CharBox value={data.saCra} /></div>
//           <div style={{ textAlign: "right", marginTop: 4 }}>{L('कर्ज खाते क्र.', 'Loan A/C No.')}:</div>
//           <div style={{ marginTop: 4 }}><CharBox value={data.karjKhate} /></div>
//         </div>
//       </div>

//       <Divider />

//       <FR>
//         <span className="vl-field-label">{L('अर्जदार श्री./श्रीमती', 'Applicant Mr./Mrs.')}</span>
//         <FL value={data.arjdarNaav} />
//         <span className="vl-field-label" style={{ marginLeft: 10 }}>{L('वय', 'Age')}</span>
//         <FL value={data.arjdarVay} style={{ maxWidth: 60 }} />
//         <span className="vl-field-label">{L('वर्ष', 'Yrs')}</span>
//       </FR>

//       <div style={{ fontSize: 10.5, lineHeight: 1.7, marginTop: 6 }}>
//         {L('यांजकडून अर्ज करण्यात येतो की, मला ₹', 'I/We hereby apply for a Vehicle Loan of ₹')} <IL value={data.karjRakkam} cls="vl-il-lg" />
//         {L(' (अक्षरी ₹ ', ' (Rupees ')} <IL value={data.akshari} cls="vl-il-xl" /> {L(' फक्त) वाहन तारण कर्ज पाहिजे आहे. सदर कर्जाची मी व्याजासह ', ' only). I will repay this vehicle loan along with interest within ')}
//         <IL value={data.paratfedKalavadhi} cls="vl-il-sm" />
//         {L(' महिन्यात संपूर्ण कर्ज मुद्दल व्याजासह परत फेड करीन. पहिला हप्ता ', ' months. The first installment will be paid after ')}
//         <IL value={data.pahilaHapta} cls="vl-il-sm" />
//         {L(' महिन्यांनंतर आणि बाकीचे हप्ते तद्नंतर प्रत्येक महिन्याच्या ', ' months and subsequent installments on the ')}
//         <IL value={data.tarikh} cls="vl-il-sm" />
//         {L(' तारखेस देत जाईन. माझ्या कर्ज घेण्याचा उद्देश (कारण)', 'th of every month. The purpose of my loan (Reason)')}
//       </div>
//       <FR>
//         <span className="vl-field-label">({L('कारण', 'Purpose')})</span><FL value={data.karan} />
//       </FR>

//       <div style={{ fontSize: 10.5, lineHeight: 1.25, marginTop: 4 }}>
//         {L('हा अर्ज माझी सर्व साध्या माहिती खालीलप्रमाणे देत आहे. मी विवाहित/अविवाहित आहे, माझ्या कुटुंबातील ', 'I hereby provide all my basic information as follows. I am married/unmarried, and ')}
//         <IL value={data.avalambun} cls="vl-il-sm" />
//         {L(' व्यक्ती अवलंबून आहेत. तसेच मी प्रतिज्ञेवर सांगतो की, दुसऱ्या कोणत्याही को-ऑपरेटिव्ह सोसायटीकडे माझ्यावर बँकेचे कर्ज नाही. माझ्या कर्जाची परतफेड मी संचालक मंडळ ठरवील त्याप्रमाणे व व्याजाच्या दराने तसेच सोसायटीकडे वेळोवेळी असणाऱ्या इतर आकारणीसह व खर्चास मुदतीत फेड करीन.',
//           ' family members are dependent on me. I also declare on oath that I do not have any other bank loan. I will repay my loan with interest and other charges as decided by the Board of Directors.')}
//       </div>

//       <div style={{ marginTop: 6 }}>
//         {[
//           { n: "१", name: data.jameen1Naav, age: data.jameen1Vay },
//           { n: "२", name: data.jameen2Naav, age: data.jameen2Vay },
//           { n: "३", name: data.jameen3Naav, age: data.jameen3Vay },
//           ...(data.extraGuarantors || []).map((g, i) => ({ n: String(i + 4), name: data[`exG_naav_${g.id}`], age: data[`exG_vay_${g.id}`] })),
//         ].map(item => (
//           <div key={item.n} className="vl-field-row" style={{ fontSize: 10.5 }}>
//             <span>{item.n}) {L('जामिनदाराचे नाव श्री./श्रीमती', 'Guarantor Name Mr./Mrs.')}</span>
//             <span style={{ flex: 1, borderBottom: "1px solid #333", display: "inline-block", height: 18 }}>{item.name}</span>
//             <span>— {L('वय', 'Age')}</span>
//             <IL value={item.age} cls="vl-il-sm" />
//             <span>{L('वर्ष', 'Yrs')}</span>
//           </div>
//         ))}
//       </div>

//       <div style={{ fontSize: 10.5, marginTop: 6 }}>
//         {L('संचालक मंडळाने माझ्या या कर्ज मागणी अर्जाचा विचार करावा ही नम्र विनंती.', 'I humbly request the Board of Directors to consider my loan application.')}
//       </div>

//       <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4, flexDirection: "column", alignItems: "flex-end" }}>
//         <div style={{ fontSize: 10 }}>{L('आपला/आपली विश्वासू,', 'Yours faithfully,')}</div>
//         <div style={{ fontSize: 10, marginTop: 4 }}>{L('सही', 'Signature')}</div>
//         <div style={{ borderTop: "1px solid #333", minWidth: 200, marginTop: 16, paddingTop: 2, textAlign: "center", fontSize: 10 }}>
//           {data.arjdarNaav}<br />{L('अर्जदार (कर्जदार)', 'Applicant (Borrower)')}
//         </div>
//       </div>

//       <Divider style={{ marginTop: 10 }} />

//       <div style={{ display: "flex", gap: 16, fontSize: 10, marginBottom: 4 }}>
//         <div style={{ flex: 1 }}>
//           <div>{L('संचालक मंडळाचा शेरा', 'Board Remarks')}</div>
//           {[1, 2, 3].map(i => <div key={i} style={{ borderBottom: "1px solid #333", marginTop: i === 1 ? 12 : 4, height: 18 }} />)}
//         </div>
//         <div style={{ flex: 1, textAlign: "right" }}>
//           <div>{L('शिफारस करणाऱ्या संचालक/स्थानिक समिती सदस्याची सही', 'Recommending Director/Local Committee Member Signature')}</div>
//           {[1, 2].map(i => <div key={i} style={{ borderBottom: "1px solid #333", marginTop: i === 1 ? 12 : 4, height: 18 }} />)}
//         </div>
//       </div>

//       <Divider type="thin" />

//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6, fontSize: 10, alignItems: "center", marginTop: 4 }}>
//         <div>{L('संचालक मंडळाची सभा दि.', 'Board Meeting Date')} <IL cls="vl-il-sm" /> / <IL cls="vl-il-sm" /> / 20</div>
//         <div>{L('सभा क्रमांक', 'Meeting No.')} <IL /></div>
//         <div>{L('ठराव क्रमांक', 'Resolution No.')} <IL /></div>
//         <div />
//       </div>

//       <div style={{ fontSize: 10, marginTop: 6 }}>
//         {L('नुसार ₹ ___________ (अक्षरी ₹ ___________________________________________) कर्ज मंजूर करण्यात येत आहे.',
//           'Loan of ₹ ___________ (Rupees ___________________________________________) is hereby approved.')}
//       </div>

//       <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
//         {[L('सरव्यवस्थापक', 'Manager'), L('उपाध्यक्ष', 'Vice Chairman'), L('अध्यक्ष', 'Chairman')].map(lbl => (
//           <div key={lbl} style={{ textAlign: "center", borderTop: "1px solid #333", minWidth: 110, fontSize: 10, paddingTop: 2 }}>{lbl}</div>
//         ))}
//       </div>

//       <PageNum n="१" />
//     </div>
//   );
// }

// /* ══════════════════════════════════════════════════════════════════════════
//    Reusable Person Page (Borrower / Guarantor)
// ══════════════════════════════════════════════════════════════════════════ */
// function PersonPage({ title, pageNum, data = {}, prefix = "b", showDeclaration = false, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const d = data;
//   const p = prefix;
//   return (
//     <div className="vl-page">
//       <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 4 }}>
//         <div className="vl-photo-box" style={{ width: 70, height: 88 }}>
//           {d[p + "Photo"] ? <img src={d[p + "Photo"]} alt="Photo" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (L('फोटो', 'Photo'))}
//         </div>
//         <div style={{ flex: 1 }}>
//           <SectionPink style={{ textAlign: "center", marginBottom: 4 }}>{title}</SectionPink>
//           <div style={{ fontSize: 10.5 }}>
//             <FR>
//               <span>१. {L('संपूर्ण नाव: श्री./श्रीमती', 'Full Name: Mr./Mrs.')}</span><FL value={d[p + "Naav"]} />
//               <span>{L('वय', 'Age')}</span><FL value={d[p + "Vay"]} style={{ maxWidth: 40 }} /><span>{L('वर्ष', 'Yrs')}</span>
//             </FR>
//             <FR>
//               <span>२. {L('सभासद क्रमांक:', 'Member No.:')}</span><FL value={d[p + "SabasadNo"]} style={{ maxWidth: 100 }} />
//               <span>{L('धारण केलेले भाग (शेअर्स) संख्या', 'Shares Count')}</span><FL value={d[p + "Shares"]} style={{ maxWidth: 80 }} />
//               <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "SharesRakkam"]} style={{ maxWidth: 70 }} />
//             </FR>
//           </div>
//         </div>
//       </div>

//       <div style={{ fontSize: 10.5 }}>
//         <FR><span>३. {L('वडील/पतीचे संपूर्ण नाव: श्री.', 'Father/Husband Full Name: Mr.')}</span><FL value={d[p + "VadilNaav"]} /><span>{L('वय', 'Age')}</span><FL value={d[p + "VadilVay"]} style={{ maxWidth: 40 }} /><span>{L('वर्ष', 'Yrs')}</span></FR>
//         <FR><span>४. {L('आईचे नाव: सौ./श्रीमती', 'Mother Name: Mrs.')}</span><FL value={d[p + "AaiNaav"]} /><span>{L('वय', 'Age')}</span><FL value={d[p + "AaiVay"]} style={{ maxWidth: 40 }} /><span>{L('वर्ष', 'Yrs')}</span></FR>
//         <FR><span>५. {L('राहण्याचा पत्ता:', 'Residential Address:')}</span><FL value={d[p + "Patta"]} /></FR>
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 5, marginTop: 3 }}>
//           <span>{L('पिन कोड', 'Pin Code')} <IL value={d[p + "PinKod"]} cls="vl-il-sm" /></span>
//           <span>{L('दूरध्वनी', 'Tel.')} <IL value={d[p + "Durdhvani"]} cls="vl-il-lg" /></span>
//           <span>{L('मोबाईल', 'Mobile')} <IL value={d[p + "Mobile"]} cls="vl-il-lg" /></span>
//           <span>{L('ई मेल:', 'Email:')} <IL value={d[p + "Email"]} cls="vl-il-lg" /></span>
//         </div>

//         <div style={{ marginBottom: 4 }}>
//           ६. {L('राहण्याच्या जागेचे स्वरूप:', 'Property Type:')}
//           {L('स्वःमालकीचे', 'Self-owned')} <CB checked={(d[p + "JageSwaarup"] || []).includes('स्वःमालकीचे')} />
//           {L('वडिलोपार्जित', 'Ancestral')} <CB checked={(d[p + "JageSwaarup"] || []).includes('वडिलोपार्जित')} />
//           {L('पागडीची', 'Pagadi')} <CB checked={(d[p + "JageSwaarup"] || []).includes('पागडीची')} />
//           {L('भाडेतत्त्वावर', 'Rented')} <CB checked={(d[p + "JageSwaarup"] || []).includes('भाडेतत्त्वावर')} />
//           {L('कंपनी क्वार्टर्स', 'Company Qtrs')} <CB checked={(d[p + "JageSwaarup"] || []).includes('कंपनी क्वार्टर्स')} />
//         </div>

//         <FR>
//           <span>७. {L('सध्याच्या जागेत राहत असल्याचा कालावधी:', 'Residence Duration:')}</span>
//           <FL value={d[p + "Kalavadhi_m"]} style={{ maxWidth: 50 }} /><span>{L('महिने', 'Months')}</span>
//           <FL value={d[p + "Kalavadhi_v"]} style={{ maxWidth: 50 }} /><span>{L('वर्ष', 'Years')}</span>
//         </FR>

//         <div style={{ marginBottom: 4 }}>
//           ८. {L('वैवाहिक स्थिती:', 'Marital Status:')} {L('विवाहित', 'Married')} <CB checked={d[p + "Vaivahik"] === "विवाहित"} /> {L('अविवाहित', 'Unmarried')} <CB checked={d[p + "Vaivahik"] === "अविवाहित"} />
//           {L('अवलंबून असलेल्या कुटुंबातील व्यक्तींची संख्या:', 'Dependents:')} <IL value={d[p + "Avalambun"]} cls="vl-il-sm" />
//         </div>

//         <div style={{ fontWeight: 600, marginBottom: 2 }}>९. {L('नोकरी/व्यवसायाचा तपशील:', 'Job/Business Details:')}</div>
//         <div style={{ marginLeft: 10 }}>
//           <FR><span>अ) {L('कंपनीचे नाव', 'Company Name')}</span><FL value={d[p + "Company"]} /></FR>
//           <FR><span>{L('पत्ता:', 'Address:')}</span><FL value={d[p + "CompanyPatta"]} /></FR>
//           <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
//             <span>{L('पिन कोड', 'Pin')} <IL value={d[p + "CompanyPin"]} cls="vl-il-sm" /></span>
//             <span>{L('दूरध्वनी', 'Tel')} <IL value={d[p + "CompanyTel"]} cls="vl-il-lg" /></span>
//             <span>{L('मोबाईल', 'Mobile')} <IL value={d[p + "CompanyMobile"]} cls="vl-il-lg" /></span>
//             <span>{L('ई मेल/वेबसाईट', 'Email/Website')} <IL value={d[p + "CompanyEmail"]} cls="vl-il-lg" /></span>
//           </div>
//           <FR>
//             <span>ब) {L('विभाग (डिपार्टमेंट)', 'Department')}</span><FL value={d[p + "Vibhag"]} />
//             <span>{L('हुद्दा', 'Designation')}</span><FL value={d[p + "Hudda"]} />
//             <span>{L('कर्मचारी सांकेतिक क्र.', 'Emp. Code')}</span><FL value={d[p + "EmpCode"]} style={{ maxWidth: 80 }} />
//           </FR>
//           <FR>
//             <span>क) {L('नोकरी/व्यवसायाचा कालावधी', 'Work Duration')}</span>
//             <FL value={d[p + "Karj_m"]} style={{ maxWidth: 50 }} /><span>{L('महिने', 'Months')}</span>
//             <FL value={d[p + "Karj_v"]} style={{ maxWidth: 50 }} /><span>{L('वर्ष', 'Years')}</span>
//             <span>ड) {L('सेवानिवृत्ती दिनांक:', 'Retirement Date:')}</span>
//             <IL value={d[p + "Seva"]} cls="vl-il-lg" />
//           </FR>
//         </div>

//         <div style={{ fontWeight: 600, marginTop: 2, marginBottom: 2 }}>१०. {L('उत्पन्नाचा तपशील:', 'Income Details:')}</div>
//         <div style={{ marginLeft: 10, fontSize: 10 }}>
//           <FR>
//             <span>अ) {L('नोकरदार असल्यास: एकूण मासिक वेतन ₹', 'If Salaried: Total Monthly Salary ₹')}</span><FL value={d[p + "MonthlyVetan"]} style={{ maxWidth: 80 }} />
//             <span>{L('एकूण कपात ₹', 'Deductions ₹')}</span><FL value={d[p + "Kapat"]} style={{ maxWidth: 70 }} />
//             <span>{L('निव्वळ वेतन ₹', 'Net Salary ₹')}</span><FL value={d[p + "Niwal"]} style={{ maxWidth: 70 }} />
//           </FR>
//           <FR>
//             <span>ब) {L('व्यावसायिक असल्यास: वार्षिक उत्पन्न ₹', 'If Business: Annual Income ₹')}</span><FL value={d[p + "Vaarshik"]} style={{ maxWidth: 80 }} />
//             <span>{L('सर्व खर्च (करासह) कपात ₹', 'Total Expenses ₹')}</span><FL value={d[p + "Kharcha"]} style={{ maxWidth: 70 }} />
//             <span>{L('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual ₹')}</span><FL value={d[p + "NiwalVaarshik"]} style={{ maxWidth: 70 }} />
//           </FR>
//           <FR>
//             <span>क) {L('संपूर्ण कुटुंबाचे एकूण निव्वळ उत्पन्न: ₹', 'Family Net Income: ₹')}</span><FL value={d[p + "Kutumb"]} style={{ maxWidth: 80 }} />
//             <span>{L('मासिक', 'Monthly')} <CB checked={d[p + "KutumbType"] === "मासिक"} /> {L('वार्षिक', 'Yearly')} <CB checked={d[p + "KutumbType"] === "वार्षिक"} /></span>
//           </FR>
//         </div>

//         <FR style={{ marginTop: 4 }}>
//           <span>११. {L('घर/शेती ज्यांच्या नावावर आहे त्यांचे नाव:', 'Property Owner Name:')}</span><FL value={d[p + "ShetiNaav"]} />
//           <span>{L('नाते', 'Relation')}</span><FL value={d[p + "ShetiNaate"]} style={{ maxWidth: 80 }} />
//         </FR>

//         <FR style={{ marginTop: 3 }}>
//           <span>१२. {L('गावचा पत्ता: मुक्काम', 'Village Address: Mukkam')}</span><FL value={d[p + "GaavMukkam"]} />
//           <span>{L('पोस्ट', 'Post')}</span><FL value={d[p + "GaavPost"]} />
//           <span>{L('तालुका', 'Taluka')}</span><FL value={d[p + "GaavTaluka"]} />
//           <span>{L('जिल्हा', 'District')}</span><FL value={d[p + "GaavJilha"]} />
//         </FR>
//         <div style={{ display: "flex", gap: 12, marginBottom: 4 }}>
//           <span>{L('पिन कोड', 'Pin')} <IL value={d[p + "GaavPin"]} cls="vl-il-sm" /></span>
//           <span>{L('दूरध्वनी', 'Tel')} <IL value={d[p + "GaavDurdhvani"]} cls="vl-il-lg" /></span>
//           <span>{L('मोबाईल', 'Mobile')} <IL value={d[p + "GaavMobile"]} cls="vl-il-lg" /></span>
//         </div>

//         <FR style={{ marginTop: 3 }}>
//           <span>९३. {L('संस्थेकडून या पूर्वी कर्ज:', 'Previous loan from institution:')} {L('कर्ज प्रकार', 'Loan Type')}</span><FL value={d[p + "PurvKarjPrakar"]} />
//           <span>{L('खाते क्र.', 'A/C No.')}</span><FL value={d[p + "PurvKhate"]} style={{ maxWidth: 80 }} />
//           <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "PurvRakkam"]} style={{ maxWidth: 70 }} />
//         </FR>
//         <div style={{ display: "flex", gap: 20, marginBottom: 4, marginLeft: 10 }}>
//           <span>{L('कर्ज घेतल्याचा दिनांक:', 'Loan Date:')} <IL value={d[p + "PurvDin1"]} cls="vl-il-sm" /></span>
//           <span>{L('कर्ज परत फेडीचा दिनांक:', 'Repayment Date:')} <IL value={d[p + "PurvDin2"]} cls="vl-il-sm" /></span>
//         </div>

//         <div style={{ fontWeight: 600, marginTop: 2, marginBottom: 2 }}>
//           ९४. {L('जामिनदार असल्यास तपशील:', 'As guarantor details:')}
//         </div>
//         <div style={{ marginLeft: 10 }}>
//           {[{ ltr: "a", mr: "अ" }, { ltr: "b", mr: "ब" }].map(item => (
//             <div key={item.ltr}>
//               <FR><span>{item.mr}) {L('कर्जदाराचे नाव:', 'Borrower Name:')}</span><FL value={d[p + "Jam94" + item.ltr + "KarjdarNaav"]} /></FR>
//               <FR>
//                 <span>{L('कर्ज प्रकार:', 'Loan Type:')}</span><FL value={d[p + "Jam94" + item.ltr + "Prakar"]} />
//                 <span>{L('खाते क्रमांक', 'A/C No.')}</span><FL value={d[p + "Jam94" + item.ltr + "Khate"]} />
//                 <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "Jam94" + item.ltr + "Rakkam"]} style={{ maxWidth: 70 }} />
//               </FR>
//               <div style={{ display: "flex", gap: 20, marginBottom: 5 }}>
//                 <span>{L('कर्ज घेतल्याचा दिनांक:', 'Loan Date:')} <IL value={d[p + "Jam94" + item.ltr + "Din1"]} cls="vl-il-sm" /></span>
//                 <span>{L('कर्ज परत फेडीचा दिनांक:', 'Repayment Date:')} <IL value={d[p + "Jam94" + item.ltr + "Din2"]} cls="vl-il-sm" /></span>
//               </div>
//             </div>
//           ))}
//         </div>

//         <FR style={{ marginTop: 3 }}>
//           <span>९५. {L('कुटुंब सदस्यांनी घेतलेल्या कर्जाचा तपशील: नाव', 'Family member loans: Name')}</span><FL value={d[p + "Kutumb95Naav"]} />
//         </FR>
//         <FR style={{ marginLeft: 10 }}>
//           <span>{L('कर्ज प्रकार:', 'Loan Type:')}</span><FL value={d[p + "Kutumb95Prakar"]} />
//           <span>{L('खाते क्रमांक', 'A/C No.')}</span><FL value={d[p + "Kutumb95Khate"]} />
//           <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "Kutumb95Rakkam"]} style={{ maxWidth: 70 }} />
//         </FR>

//         <FR style={{ marginTop: 3 }}>
//           <span>९६. {L('इतर बँक/संस्थेकडून कर्ज: संस्था/बँकेचे नाव:', 'Other bank loans: Bank Name:')}</span><FL value={d[p + "Bank96Naav"]} />
//           <span>{L('शाखा', 'Branch')}</span><FL value={d[p + "Bank96Shakha"]} style={{ maxWidth: 80 }} />
//         </FR>
//         <FR style={{ marginLeft: 10 }}>
//           <span>{L('कर्ज प्रकार:', 'Loan Type:')}</span><FL value={d[p + "Bank96Prakar"]} />
//           <span>{L('खाते क्रमांक', 'A/C No.')}</span><FL value={d[p + "Bank96Khate"]} />
//           <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "Bank96Rakkam"]} style={{ maxWidth: 70 }} />
//         </FR>
//       </div>

//       {showDeclaration && (
//         <div style={{ fontSize: 10, marginTop: 6, fontStyle: "italic" }}>
//           {L('वरील सर्व माहिती सत्य व योग्य असून मी जामिन राहण्यास स्व: खुशीने तयार आहे.',
//             'I declare that all the above information is true and correct and I voluntarily agree to stand as guarantor.')}
//         </div>
//       )}

//       <div style={{ textAlign: "right", fontSize: 10.5, marginTop: 4 }}>{L('सही', 'Signature')}</div>
//       <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, marginTop: 6, borderTop: "1px solid #333", paddingTop: 4 }}>
//         <span>{L('ठिकाण:', 'Place:')} <IL value={d[p + "Thikan"]} cls="vl-il-lg" /></span>
//         <span>{L('दिनांक', 'Date')} <IL value={d[p + "Dinank"]} cls="vl-il-sm" /></span>
//         <span style={{ minWidth: 160 }}>{L('श्री./श्रीमती', 'Mr./Mrs.')} <IL value={d[p + "Naav"]} /></span>
//       </div>
//       <PageNum n={pageNum} />
//     </div>
//   );
// }

// /* ══════════════════════════════════════════════════════════════════════════
//    PAGE 5 — New Vehicle Details (नवीन वाहन खरेदी)
// ══════════════════════════════════════════════════════════════════════════ */
// function Page5({ data = {}, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const d = data;
//   return (
//     <div className="vl-page">
//       <SectionPink style={{ textAlign: "center", marginBottom: 8 }}>
//         {L('अ) नवीन वाहन खरेदी करावयाचे असल्यास भरावयाची माहिती', 'A) Information for New Vehicle Purchase')}
//       </SectionPink>

//       <div style={{ fontSize: 10.5 }}>
//         <div style={{ marginBottom: 5 }}>
//           १. {L('वाहनाचा वापर:', 'Vehicle Usage:')}
//           {L('वैयक्तिक', 'Personal')} <CB checked={d.newVahanaVapar === 'वैयक्तिक'} />
//           {L('व्यावसायिक', 'Commercial')} <CB checked={d.newVahanaVapar === 'व्यावसायिक'} />
//         </div>

//         <FR><span>२. अ) {L('उत्पादक कंपनीचे नाव:', 'Manufacturer Company Name:')}</span><FL value={d.newCompanyNaav} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>ब) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.newVahanaPrakar} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>क) {L('निर्मिती वर्ष सन:', 'Manufacturing Year:')}</span><FL value={d.newNirmitVarsh} style={{ maxWidth: 80 }} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>ड) {L('मॉडेल नं.:', 'Model No.:')}</span><FL value={d.newModel} /></FR>

//         <div style={{ marginBottom: 5 }}>
//           {L('इ) इंधन प्रकार:', 'e) Fuel Type:')}
//           {L('डिझेल', 'Diesel')} <CB checked={d.newFuelType === 'डिझेल'} />
//           {L('पेट्रोल', 'Petrol')} <CB checked={d.newFuelType === 'पेट्रोल'} />
//           {L('सी. एन. जी.', 'CNG')} <CB checked={d.newFuelType === 'सीएनजी'} />
//           {L('इलेक्ट्रिक', 'Electric')} <CB checked={d.newFuelType === 'इलेक्ट्रिक'} />
//         </div>

//         <FR><span>३. {L('वाहन विकत देणाऱ्या एजन्सी/डिलर्सचे नाव:', 'Dealer/Agency Name:')}</span><FL value={d.newDealerNaav} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>{L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.newDealerPatta} /></FR>
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 5 }}>
//           <span>{L('मो. क्र.', 'Mobile')} <CharBox value={d.newDealerMobile} n={10} /></span>
//           <span>{L('दूर. क्र.', 'Tel')} <CharBox value={d.newDealerTel} n={10} /></span>
//           <span>{L('ई मेल आयडी:', 'Email ID:')} <IL value={d.newDealerEmail} cls="vl-il-lg" /></span>
//         </div>

//         <FR>
//           <span>४. अ) {L('वाहनाची खरेदी किंमत ₹', 'Vehicle Purchase Price ₹')}</span><FL value={d.newKimat} style={{ maxWidth: 100 }} />
//         </FR>
//         <FR>
//           <span style={{ marginLeft: 20 }}>ब) {L('बुकिंगसाठी भरणा केलेली रक्कम ₹', 'Booking Amount ₹')}</span><FL value={d.newBooking} style={{ maxWidth: 100 }} />
//         </FR>
//         <FR>
//           <span style={{ marginLeft: 20 }}>क) {L('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹')}</span><FL value={d.newShillak} style={{ maxWidth: 100 }} />
//         </FR>

//         <FR style={{ marginTop: 4 }}>
//           <span>५. {L('वाहनाच्या किंमतीच्या २५% रक्कम संस्थेमध्ये जमा केली आहे काय?', '25% of vehicle price deposited?')}</span>
//           {L('होय', 'Yes')} <CB checked={d.newDepositYes === true} />
//           {L('नाही', 'No')} <CB checked={d.newDepositYes === false} />
//           {L('असल्यास ₹', 'Amount ₹')} <IL value={d.newDepositAmt} cls="vl-il-lg" />
//         </FR>

//         <FR style={{ marginTop: 4 }}>
//           <span>६. {L('वाहन उभे करण्याचे ठिकाण:', 'Vehicle Parking Place:')}</span><FL value={d.newParkingThikan} />
//         </FR>
//         <FR>
//           <span style={{ marginLeft: 20 }}>अ) {L('परमिट नं.:', 'Permit No.:')}</span><FL value={d.newPermitNo} style={{ maxWidth: 100 }} />
//           <span>{L('नुतनीकरण दि.', 'Renewal Date')}</span><FL value={d.newPermitRenew} style={{ maxWidth: 100 }} />
//         </FR>

//         <FR style={{ marginTop: 4 }}>
//           <span>७. {L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}</span>
//           {L('होय', 'Yes')} <CB checked={d.newOtherVehicleYes === true} />
//           {L('नाही', 'No')} <CB checked={d.newOtherVehicleYes === false} />
//         </FR>
//         {d.newOtherVehicleYes && (
//           <div style={{ marginLeft: 20 }}>
//             <FR><span>अ) {L('वाहन क्र.:', 'Vehicle No.:')}</span><FL value={d.newOtherVehicleNo} style={{ maxWidth: 100 }} /></FR>
//             <FR><span>ब) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.newOtherVehicleType} style={{ maxWidth: 120 }} /></FR>
//             <FR><span>क) {L('मॉडेल:', 'Model:')}</span><FL value={d.newOtherVehicleModel} style={{ maxWidth: 100 }} /></FR>
//             <FR><span>ड) {L('निर्मिती वर्ष सन:', 'Mfg. Year:')}</span><FL value={d.newOtherVehicleYear} style={{ maxWidth: 80 }} /></FR>
//           </div>
//         )}
//       </div>

//       <SectionPink style={{ textAlign: "center", marginTop: 12, marginBottom: 8 }}>
//         {L('ब) जुने वाहन तारण देऊन किंवा खरेदी करावयाचे असल्यास भरावयाची माहिती', 'B) Information for Old Vehicle (Pledge/Purchase)')}
//       </SectionPink>

//       <div style={{ fontSize: 10.5 }}>
//         <div style={{ marginBottom: 5 }}>
//           १. {L('वाहनाचा वापर:', 'Vehicle Usage:')}
//           {L('वैयक्तिक', 'Personal')} <CB checked={d.oldVahanaVapar === 'वैयक्तिक'} />
//           {L('व्यावसायिक', 'Commercial')} <CB checked={d.oldVahanaVapar === 'व्यावसायिक'} />
//         </div>

//         <FR><span>२. {L('वाहन विकत देणाऱ्या एजन्सी/डिलर्स/व्यक्तीचे नाव:', 'Seller/Dealer/Person Name:')}</span><FL value={d.oldDealerNaav} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>{L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.oldDealerPatta} /></FR>
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 5 }}>
//           <span>{L('मो. क्र.', 'Mobile')} <CharBox value={d.oldDealerMobile} n={10} /></span>
//           <span>{L('दूर. क्र.', 'Tel')} <CharBox value={d.oldDealerTel} n={10} /></span>
//           <span>{L('ई मेल आयडी:', 'Email ID:')} <IL value={d.oldDealerEmail} cls="vl-il-lg" /></span>
//         </div>

//         <FR><span>३. {L('उत्पादक कंपनीचे नाव:', 'Manufacturer Name:')}</span><FL value={d.oldCompanyNaav} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>अ) {L('वाहन क्र.:', 'Vehicle No.:')}</span><FL value={d.oldVehicleNo} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>ब) {L('आर. टि. ओ. कार्यालय:', 'RTO Office:')}</span><FL value={d.oldRTO} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>क) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.oldVahanaPrakar} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>ड) {L('निर्मिती वर्ष सन:', 'Mfg. Year:')}</span><FL value={d.oldNirmitVarsh} style={{ maxWidth: 80 }} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>इ) {L('इंजिन नं.:', 'Engine No.:')}</span><FL value={d.oldEngineNo} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>ई) {L('चेसीज नं.:', 'Chassis No.:')}</span><FL value={d.oldChassisNo} /></FR>
//         <FR><span style={{ marginLeft: 20 }}>उ) {L('मॉडेल नं.:', 'Model No.:')}</span><FL value={d.oldModel} /></FR>

//         <div style={{ marginBottom: 5, marginTop: 4 }}>
//           ४. {L('इंधन प्रकार:', 'Fuel Type:')}
//           {L('डिझेल', 'Diesel')} <CB checked={d.oldFuelType === 'डिझेल'} />
//           {L('पेट्रोल', 'Petrol')} <CB checked={d.oldFuelType === 'पेट्रोल'} />
//           {L('सी. एन. जी.', 'CNG')} <CB checked={d.oldFuelType === 'सीएनजी'} />
//         </div>

//         <FR>
//           <span>५. {L('फिटनेस नंबर:', 'Fitness No.:')}</span><FL value={d.oldFitnessNo} style={{ maxWidth: 120 }} />
//           <span>{L('नुतनीकरण दिनांक', 'Renewal Date')}</span><FL value={d.oldFitnessRenew} style={{ maxWidth: 100 }} />
//         </FR>
//         <FR>
//           <span>{L('वाहन उभे करण्याचे ठिकाण:', 'Parking Place:')}</span><FL value={d.oldParkingThikan} />
//         </FR>

//         <div style={{ marginTop: 4 }}>
//           ७. {L('परमिट तपशील:', 'Permit Details:')}
//           <FR><span style={{ marginLeft: 20 }}>अ) {L('परमिट नंबर:', 'Permit No.:')}</span><FL value={d.oldPermitNo} style={{ maxWidth: 100 }} /></FR>
//           <div style={{ display: "flex", gap: 12, marginBottom: 4, marginLeft: 20 }}>
//             <span>ब) {L('परमिट कार्यक्षेत्र:', 'Permit Area:')} {L('स्थानिक', 'Local')} <CB checked={d.oldPermitArea === 'स्थानिक'} /> {L('राज्यस्तरीय', 'State')} <CB checked={d.oldPermitArea === 'राज्यस्तरीय'} /> {L('नॅशनल', 'National')} <CB checked={d.oldPermitArea === 'नॅशनल'} /></span>
//           </div>
//           <FR style={{ marginLeft: 20 }}>
//             <span>{L('परमिट नुतनीकरण दिनांक:', 'Permit Renewal Date:')}</span><FL value={d.oldPermitRenewDate} style={{ maxWidth: 100 }} />
//           </FR>
//           <FR style={{ marginLeft: 20 }}>
//             <span>{L('कालावधी दिनांक', 'Permit Period:')}</span><FL value={d.oldPermitFrom} style={{ maxWidth: 80 }} />
//             <span>{L('पासून', 'from')}</span><FL value={d.oldPermitTo} style={{ maxWidth: 80 }} /><span>{L('पर्यंत', 'to')}</span>
//           </FR>
//         </div>

//         <FR style={{ marginTop: 4 }}>
//           <span>८. {L('रोड टॅक्स ₹', 'Road Tax ₹')}</span><FL value={d.oldRoadTax} style={{ maxWidth: 80 }} />
//           <span>{L('कालावधी दिनांक', 'Valid Period:')}</span><FL value={d.oldRoadTaxPeriod} style={{ maxWidth: 100 }} />
//         </FR>
//       </div>

//       <PageNum n="५" />
//     </div>
//   );
// }

// /* ══════════════════════════════════════════════════════════════════════════
//    PAGE 6 — Old Vehicle Insurance + Valuation
// ══════════════════════════════════════════════════════════════════════════ */
// function Page6({ data = {}, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const d = data;
//   return (
//     <div className="vl-page">
//       <SectionPink style={{ textAlign: "center", marginBottom: 8 }}>
//         {L('वाहन विमा व मूल्यांकन तपशील', 'Vehicle Insurance & Valuation Details')}
//       </SectionPink>

//       <div style={{ fontSize: 10.5 }}>
//         <div style={{ fontWeight: 600, marginBottom: 4 }}>
//           {L('९. विमा तपशील:', 'Insurance Details:')}
//         </div>
//         <div style={{ marginLeft: 10 }}>
//           <FR><span>अ) {L('विमा कंपनीचे नाव:', 'Insurance Company Name:')}</span><FL value={d.insCompanyNaav} /></FR>
//           <FR><span>ब) {L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.insAddress} /></FR>
//           <FR><span>क) {L('पॉलिसी नं.:', 'Policy No.:')}</span><FL value={d.insPolicy} style={{ maxWidth: 120 }} /></FR>
//           <FR>
//             <span>ड) {L('विमा कालावधी:', 'Insurance Duration:')}</span>
//             <IL value={d.insDurFrom} cls="vl-il-sm" /><span>{L('पासून', 'from')}</span>
//             <IL value={d.insDurTo} cls="vl-il-sm" /><span>{L('पर्यंत', 'to')}</span>
//           </FR>
//           <FR>
//             <span>ड) {L('विमा रक्कम ₹', 'Sum Assured ₹')}</span><FL value={d.insAmount} style={{ maxWidth: 100 }} /><span>/-</span>
//             <span>{L('हप्ता रक्कम ₹', 'Premium ₹')}</span><FL value={d.insPremium} style={{ maxWidth: 100 }} /><span>/-</span>
//           </FR>
//         </div>

//         <div style={{ fontWeight: 600, marginTop: 8, marginBottom: 4 }}>
//           {L('१०. वाहन खरेदी किंमत व मूल्यांकन:', 'Vehicle Purchase Price & Valuation:')}
//         </div>
//         <div style={{ marginLeft: 10 }}>
//           <FR><span>अ) {L('वाहन खरेदी किंमत ₹', 'Purchase Price ₹')}</span><FL value={d.oldKimat} style={{ maxWidth: 100 }} /></FR>
//           <FR><span>ब) {L('अगाऊ (ॲडव्हान्स) दिलेली रक्कम ₹', 'Advance Amount ₹')}</span><FL value={d.oldAdvance} style={{ maxWidth: 100 }} /></FR>
//           <FR><span>क) {L('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹')}</span><FL value={d.oldShillak} style={{ maxWidth: 100 }} /></FR>
//           <FR><span>ड) {L('व्हॅल्युएशन रिपोर्टनुसार किंमत ₹', 'Valuation Report Price ₹')}</span><FL value={d.oldValuationPrice} style={{ maxWidth: 100 }} /></FR>
//         </div>

//         <FR style={{ marginTop: 8 }}>
//           <span>११. {L('वाहनाच्या किंमतीच्या ५०% रक्कम संस्थेमध्ये जमा केली आहे काय?', '50% of vehicle price deposited?')}</span>
//           {L('होय', 'Yes')} <CB checked={d.oldDepositYes === true} />
//           {L('नाही', 'No')} <CB checked={d.oldDepositYes === false} />
//           {L('असल्यास ₹', 'Amount ₹')} <IL value={d.oldDepositAmt} cls="vl-il-lg" />
//         </FR>

//         <FR style={{ marginTop: 8 }}>
//           <span>१२. {L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}</span>
//           {L('होय', 'Yes')} <CB checked={d.oldOtherVehicleYes === true} />
//           {L('नाही', 'No')} <CB checked={d.oldOtherVehicleYes === false} />
//         </FR>
//         {d.oldOtherVehicleYes && (
//           <div style={{ marginLeft: 20, marginTop: 4 }}>
//             <FR><span>अ) {L('वाहन क्र.:', 'Vehicle No.:')}</span><FL value={d.oldOtherVehicleNo} style={{ maxWidth: 100 }} /></FR>
//             <FR><span>ब) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.oldOtherVehicleType} style={{ maxWidth: 120 }} /></FR>
//             <FR><span>क) {L('मॉडेल:', 'Model:')}</span><FL value={d.oldOtherVehicleModel} style={{ maxWidth: 100 }} /></FR>
//             <FR><span>ड) {L('निर्मिती वर्ष सन:', 'Mfg. Year:')}</span><FL value={d.oldOtherVehicleYear} style={{ maxWidth: 80 }} /></FR>
//           </div>
//         )}

//         <SectionPink style={{ marginTop: 12 }}>
//           {L('अर्जदार व भागीदारांनी भरावयाची माहिती - जीवन विमा तपशील', 'Life Insurance Details (Applicant & Partners)')}
//         </SectionPink>

//         <div style={{ marginLeft: 10 }}>
//           <FR><span>अ) {L('विमा कंपनीचे नाव:', 'Life Insurance Company:')}</span><FL value={d.lifeInsCompany} /></FR>
//           <FR><span>ब) {L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.lifeInsAddress} /></FR>
//           <FR><span>क) {L('पॉलिसी नंबर', 'Policy No.')}</span><FL value={d.lifeInsPolicy} style={{ maxWidth: 120 }} /></FR>
//           <FR>
//             <span>ड) {L('विमा कालावधी', 'Policy Duration')}</span>
//             <IL value={d.lifeInsDurFrom} cls="vl-il-sm" /><span>{L('पासून', 'from')}</span>
//             <IL value={d.lifeInsDurTo} cls="vl-il-sm" /><span>{L('पर्यंत', 'to')}</span>
//           </FR>
//           <FR>
//             <span>इ) {L('विमा रक्कम ₹', 'Sum Assured ₹')}</span><FL value={d.lifeInsAmount} style={{ maxWidth: 100 }} /><span>/-</span>
//           </FR>
//           <FR>
//             <span>ई) {L('हप्ता रक्कम ₹', 'Premium ₹')}</span><FL value={d.lifeInsPremium} style={{ maxWidth: 100 }} /><span>/-</span>
//           </FR>
//           <div style={{ marginBottom: 5 }}>
//             उ) {L('हप्ता भरण्याचा प्रकार:', 'Premium Payment Type:')}
//             {[{ mr: 'मासिक', en: 'Monthly' }, { mr: 'त्रैमासिक', en: 'Quarterly' }, { mr: 'अर्ध वार्षिक', en: 'Half-yearly' }, { mr: 'वार्षिक', en: 'Yearly' }].map(o => (
//               <span key={o.mr}> {L(o.mr, o.en)} <CB checked={d.lifeInsPremiumType === o.mr} /></span>
//             ))}
//           </div>
//         </div>

//         <div style={{ fontWeight: 600, marginBottom: 4, marginTop: 6 }}>
//           {L('विम्याच्या पॉलिसी तारणावर कर्ज घेतलेले', 'Loan taken against life insurance policy')}
//           {L('आहे', 'Yes')} <CB checked={d.lifeInsLoanYes === true} /> {L('नाही', 'No')} <CB checked={d.lifeInsLoanYes === false} />
//         </div>
//         <div style={{ marginLeft: 10 }}>
//           <FR><span>अ) {L('बँक/संस्था/कंपनीचे नाव:', 'Bank/Institution Name:')}</span><FL value={d.lifeInsLoanBank} /></FR>
//           <FR>
//             <span>ब) {L('कर्ज रक्कम ₹', 'Loan Amount ₹')}</span><FL value={d.lifeInsLoanAmount} style={{ maxWidth: 100 }} />
//             <span>{L('कर्ज दिनांक', 'Loan Date')}</span><FL value={d.lifeInsLoanDate} style={{ maxWidth: 100 }} />
//           </FR>
//           <FR><span>क) {L('आज रोजी शिल्लक कर्ज रक्कम ₹', 'Outstanding Balance ₹')}</span><FL value={d.lifeInsLoanBalance} style={{ maxWidth: 100 }} /></FR>
//         </div>
//       </div>

//       <PageNum n="६" />
//     </div>
//   );
// }

// /* ══════════════════════════════════════════════════════════════════════════
//    PAGE 7 — Loan Terms & Conditions + Signatures
// ══════════════════════════════════════════════════════════════════════════ */
// function Page7({ data = {}, lang }) {
//   const L = (mr, en) => lang === 'mr' ? mr : en;
//   const d = data;

//   const rules_mr = [
//     "कर्ज वितरणाच्या दिनांकापासून व्याज आकारणी सुरु करण्यात येईल. शिल्लक मुद्दल रक्कमेवर (Reducing Balance Amount) दिवसांप्रमाणे (Per Day Interest) व्याज आकारणी करण्यात येईल.",
//     "कर्ज वितरणाच्या दिनांकापासून ३० दिवसांच्या आत पहिला कर्ज हप्ता (मुद्दल + व्याज) जमा करणे आवश्यक आहे. विलंब झाल्यास द.सा.द.शे. २% दंड व्याज आकारणी करण्यात येईल.",
//     "कर्जदाराचा कर्ज हप्ता कंपनीमधून वेतन कपातीद्वारे धनादेशाने जमा होत असल्यास असा वेतन कपातीचा धनादेश संस्थेस प्राप्त झाल्याशिवाय कर्ज हप्ता जमा झाला आहे असे समजले जाणार नाही.",
//     "वाहन कर्जाची परतफेड न झाल्यास संस्था वाहन जप्त करण्याचा अधिकार राखते. जप्त केलेले वाहन लिलावाद्वारे विकले जाऊ शकते.",
//     "कर्जदाराने वाहनाची नोंदणी, विमा, फिटनेस, परमिट यांचे नुतनीकरण नियमितपणे करणे बंधनकारक आहे.",
//     "वाहन संस्थेच्या परवानगीशिवाय विक्री, हस्तांतरण किंवा तारण देता येणार नाही.",
//     "कर्ज खाते थकीत झाल्यास कर्जदार, जामिनदार यांचे निवास, नोकरी/व्यवसायाचे ठिकाणी प्रत्यक्ष भेट, नोटीस देण्यात येईल.",
//     "प्रत्येक जामिनदार हा संपूर्ण कर्जास वैयक्तिक: जबाबदार असेल, हिस्सेदारीने नाही.",
//     "कर्जाची थकबाकी असल्यास कर्जदार व जामिनदार यांच्या संस्थेकडे जमा असणाऱ्या ठेवी परत केल्या जाणार नाहीत.",
//     "कर्ज मंजूरी नंतर निवास/नोकरी/व्यवसायाच्या पत्तामध्ये बदल झाल्यास तो कर्जदार व जामिनदार यांनी संस्थेस त्वरित कळविला पाहिजे.",
//     "वाहनावर संस्थेचे hypothecation नोंदणी प्रमाणपत्रावर नोंद करणे बंधनकारक आहे.",
//     "कर्ज वसूलीसाठी कर्जदार आणि जामिनदार यांचे विरुद्ध म. स. स. अ. नियम व इतर कायद्यानुसार दावा दाखल करण्याचा अधिकार संस्थेस आहे.",
//   ];

//   const rules_en = [
//     "Interest will be charged from the date of loan disbursement on reducing balance amount on per day basis.",
//     "The first installment (principal + interest) must be paid within 30 days of disbursement. Delay attracts 2% p.a. penal interest.",
//     "If loan installment is recovered through salary deduction by cheque, it will not be considered paid until the cheque is received by the society.",
//     "If vehicle loan is not repaid, the society reserves the right to seize the vehicle. Seized vehicle may be sold by auction.",
//     "Borrower must regularly renew vehicle registration, insurance, fitness certificate, and permit.",
//     "Vehicle cannot be sold, transferred, or pledged without society's permission.",
//     "If loan account becomes overdue, visits to residence and workplace will be made and notices issued.",
//     "Each guarantor is individually liable for the full loan amount, not proportionally.",
//     "If loan is overdue, deposits of borrower and guarantors with the society will not be returned.",
//     "Any change in residential/work address after loan approval must be immediately communicated to the society.",
//     "Hypothecation of the society must be noted on the vehicle registration certificate.",
//     "The society has the right to file a case against borrower and guarantors under applicable laws for loan recovery.",
//   ];

//   const rules = lang === 'mr' ? rules_mr : rules_en;

//   const sigRows = [
//     { label: L('अर्जदाराचे नाव', "Applicant's Name"), value: d.arjdarNaav },
//     { label: L('जामिनदार क्र.१ चे नाव', 'Guarantor 1 Name'), value: d.jameen1Naav },
//     { label: L('जामिनदार क्र.२ चे नाव', 'Guarantor 2 Name'), value: d.jameen2Naav },
//     { label: L('जामिनदार क्र.३ चे नाव', 'Guarantor 3 Name'), value: d.jameen3Naav },
//     ...(d.extraGuarantors || []).map((g, i) => ({
//       label: `${L('जामिनदार क्र.', 'Guarantor No. ')}${i + 4} ${L('चे नाव', 'Name')}`,
//       value: d[`exG_naav_${g.id}`]
//     })),
//   ];

//   return (
//     <div className="vl-page">
//       <SectionPink style={{ textAlign: "center" }}>
//         {L('कर्ज विषयक नियम', 'Vehicle Loan Terms & Conditions')}
//       </SectionPink>
//       <div style={{ fontSize: 10, lineHeight: 1.7 }}>
//         {rules.map((rule, i) => (
//           <div key={i} className="vl-num-item">
//             <span className="vl-num-label">{i + 1})</span>
//             <span>{rule}</span>
//           </div>
//         ))}
//       </div>

//       <div style={{ fontSize: 10.5, marginTop: 8 }}>
//         {L('आम्ही खालील सही करणाऱ्यांनी वरील वाहन कर्ज विषयक नियम वाचून व समजावून घेतलेले आहेत. उपरोक्त नमूद नियम आम्हाला मान्य असून, संस्थेचे प्रचलित असलेले व वेळोवेळी अमलात येणारे सर्व नियम आमच्यावर बंधनकारक असतील.',
//           'We the undersigned have read and understood the above vehicle loan terms. We agree to all existing and future rules of the society and sign willingly.')}
//       </div>

//       <div style={{ fontSize: 10.5, marginTop: 8 }}>
//         {sigRows.map(row => (
//           <div key={row.label} style={{ display: "flex", gap: 10, alignItems: "baseline", marginBottom: 8 }}>
//             <span style={{ minWidth: 160 }}>{row.label}</span>
//             <span>{L('श्री./श्रीमती:', 'Mr./Mrs.:')}</span>
//             <span style={{ flex: 1, borderBottom: "1px solid #333", height: 16, display: "inline-block" }}>{row.value}</span>
//             <span>{L('सही', 'Sign')}</span>
//             <span style={{ minWidth: 100, borderBottom: "1px solid #333", height: 16, display: "inline-block" }} />
//           </div>
//         ))}
//       </div>

//       <div style={{ fontSize: 10.5, marginTop: 8, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
//         <div>{L('ठिकाण:', 'Place:')} <IL value={d.thikan} cls="vl-il-lg" /></div>
//         <div>{L('दिनांक', 'Date')} <IL value={d.dinank} cls="vl-il-lg" /></div>
//       </div>

//       <hr className="vl-thin" style={{ marginTop: 12 }} />

//       <SectionPink style={{ marginTop: 8 }}>
//         {L('कार्यालयीन कामकाजासाठी', 'For Office Use Only')}
//       </SectionPink>

//       <div style={{ fontSize: 10.5, marginTop: 6 }}>
//         <FR><span>{L('श्री./श्रीमती', 'Mr./Mrs.')}</span><FL value={d.arjdarNaav} /></FR>
//         <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
//           <span>{L('सभासद क्र.', 'Member No.')} <IL value={d.saCra} /></span>
//           <span>{L('अर्ज क्र.', 'Application No.')} <IL value={d.saCra} /></span>
//         </div>
//         <FR style={{ marginTop: 4 }}>
//           <span>{L('यांचेकडून वाहन तारण कर्ज मागणी अर्ज मिळाला.', 'Vehicle loan application received from the above applicant.')}</span>
//         </FR>
//       </div>

//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 20 }}>
//         <div style={{ fontSize: 10.5 }}>{L('दिनांक', 'Date')} <IL cls="vl-il-sm" /> / <IL cls="vl-il-sm" /> /</div>
//         <div style={{ textAlign: "center" }}>
//           <div style={{ borderTop: "1px solid #333", minWidth: 160, paddingTop: 2, fontSize: 10.5 }}>
//             {L('शाखाधिकारी/संबंधित लिपिक', 'Branch Officer/Clerk')}
//           </div>
//         </div>
//       </div>
//       <PageNum n="७" />
//     </div>
//   );
// }

// /* ══════════════════════════════════════════════════════════════════════════
//    ROOT EXPORT
// ══════════════════════════════════════════════════════════════════════════ */
// export default function VehicleLoanPrint({ data = {}, clientInfo = {}, lang = 'mr' }) {
//   const printRef = useRef(null);

//   return (
//     <>
//       <style>{GLOBAL_CSS}</style>
//       <div ref={printRef} id="vl-print-area">
//         <Page1 data={data} clientInfo={clientInfo} lang={lang} />
//         <PersonPage
//           title={lang === 'mr' ? 'कर्जदाराची माहिती' : "Borrower's Information"}
//           pageNum="२" data={data} prefix="b" showDeclaration={false} lang={lang}
//         />
//         <PersonPage
//           title={lang === 'mr' ? 'जामिनदार क्रमांक १ ची माहिती' : 'Guarantor No. 1 Information'}
//           pageNum="३" data={data} prefix="g1" showDeclaration={true} lang={lang}
//         />
//         <PersonPage
//           title={lang === 'mr' ? 'जामिनदार क्रमांक २ ची माहिती' : 'Guarantor No. 2 Information'}
//           pageNum="४" data={data} prefix="g2" showDeclaration={true} lang={lang}
//         />
//         {(data.extraGuarantors || []).map((g, idx) => (
//           <PersonPage
//             key={g.id}
//             title={`${lang === 'mr' ? 'जामिनदार क्रमांक' : 'Guarantor No.'} ${idx + 3} ${lang === 'mr' ? 'ची माहिती' : 'Information'}`}
//             pageNum={String(idx + 5)} data={data} prefix={`exG_${g.id}`} showDeclaration={true} lang={lang}
//           />
//         ))}
//         <Page5 data={data} lang={lang} />
//         <Page6 data={data} lang={lang} />
//         <Page7 data={data} lang={lang} />
//       </div>
//     </>
//   );
// }
import { useRef } from "react";

/* ─── Global styles ─────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root { --primary: #8B2500; --accent: #c0392b; --border: #333; --light-border: #999; }
  body { font-family: 'Noto Sans Devanagari', serif; font-size: 11px; background: #ffffff !important; color: #111; line-height: 1.3; }

  .vl-page {
    width: 210mm;
    height: 296.5mm !important;
    background: #fff; margin: 0 auto; padding: 5mm 8mm;
    border: 3px solid var(--primary); position: relative;
    box-shadow: none;
    page-break-before: always;
    overflow: hidden;
    box-sizing: border-box !important;
  }
  .vl-page:first-child { page-break-before: avoid !important; }
  .vl-page:last-child { page-break-after: avoid !important; }
  @page { size: A4; margin: 0; }

  .vl-section-pink {
    background: #f5c6bb; color: #111; padding: 4px 8px;
    font-size: 11px; font-weight: 700; margin: 8px 0 5px;
    border-left: 4px solid var(--primary);
  }
  .vl-field-row { display: flex; align-items: baseline; margin-bottom: 5px; flex-wrap: wrap; gap: 4px; }
  .vl-field-label { white-space: nowrap; font-size: 10.5px; }
  .vl-fl {
    flex: 1; border: none; border-bottom: 1px solid #333; min-width: 60px;
    height: 18px; background: transparent; font-family: inherit; font-size: 10.5px; padding: 0 2px;
    display: inline-block;
  }
  .vl-il { display: inline-block; border-bottom: 1px solid #333; min-width: 80px; height: 16px; vertical-align: bottom; }
  .vl-il-sm { min-width: 40px; }
  .vl-il-lg { min-width: 160px; }
  .vl-il-xl { min-width: 220px; }
  .vl-char-box { display: inline-flex; gap: 2px; margin-left: 4px; }
  .vl-char-box span { width: 22px; height: 20px; border: 1px solid #333; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; }
  hr.vl-divider { border: none; border-top: 2px solid var(--primary); margin: 8px 0; }
  hr.vl-thin { border: none; border-top: 1px solid #999; margin: 5px 0; }
  .vl-photo-box { width: 80px; height: 100px; border: 1px solid #333; display: flex; align-items: center; justify-content: center; font-size: 9px; color: #666; text-align: center; flex-shrink: 0; }
  .vl-page-num { text-align: center; font-size: 10px; margin-top: 8px; color: #444; }
  .vl-num-item { display: flex; gap: 6px; margin-bottom: 4px; font-size: 10.5px; align-items: flex-start; }
  .vl-num-label { min-width: 24px; font-weight: 600; flex-shrink: 0; }
  table.vl-data-table { width: 100%; border-collapse: collapse; font-size: 10px; margin-top: 4px; }
  table.vl-data-table th { background: #f0d0c8; border: 1px solid #999; padding: 3px 5px; text-align: center; font-weight: 600; }
  table.vl-data-table td { border: 1px solid #999; padding: 3px 5px; height: 20px; }
  .vl-logo-circle { width: 52px; height: 52px; border: 3px solid #8B2500; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: #fff; }
  .vl-avs-logo { font-size: 7px; font-weight: 900; color: #8B2500; text-align: center; line-height: 1.2; }

  @media print {
    html, body { margin: 0 !important; padding: 0 !important; height: auto !important; }
    .vl-page {
      margin: 0 auto !important;
      box-shadow: none !important;
      height: 296.5mm !important;
      page-break-before: always !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      box-sizing: border-box !important;
    }
    .vl-page:first-child { page-break-before: avoid !important; }
    .vl-page:last-child { page-break-after: avoid !important; }
    .no-print { display: none !important; }
  }
  .vl-print-area-wrapper { background: #fff !important; min-height: 0 !important; }
  #vl-print-area { background: #fff !important; min-height: 0 !important; }
`;

/* ─── Helpers ────────────────────────────────────────────────────────────── */
const IL = ({ value = "", cls = "" }) => <span className={`vl-il ${cls}`}>{value}</span>;
const FL = ({ value = "", style }) => (
  <span className="vl-fl" style={{ ...style, display: "inline-block", borderBottom: "1px solid #333", minHeight: "18px", padding: "0 4px" }}>{value}</span>
);
const CharBox = ({ value = "", n = 8 }) => {
  const chars = String(value || "").padEnd(n, " ").split("").slice(0, n);
  return (
    <span className="vl-char-box">
      {chars.map((ch, i) => <span key={i}>{ch}</span>)}
    </span>
  );
};
const CB = ({ checked }) => <input type="checkbox" checked={!!checked} readOnly style={{ transform: "scale(1.1)", margin: "0 4px" }} />;
const Divider = ({ type = "divider" }) => <hr className={`vl-${type}`} />;
const SectionPink = ({ children, style }) => <div className="vl-section-pink" style={style}>{children}</div>;
const PageNum = ({ n }) => <div className="vl-page-num">{n}</div>;
const FR = ({ children, style }) => <div className="vl-field-row" style={style}>{children}</div>;

/* Marathi numerals */
const marathiNums = ['०','१','२','३','४','५','६','७','८','९','१०','११','१२','१३','१४','१५'];
function toMarathi(n) { return n < marathiNums.length ? marathiNums[n] : String(n); }

/* AVS AI360 Logo */
const AVSLogo = () => (
  <div className="vl-logo-circle">
    <div className="vl-avs-logo">
      <div style={{ fontSize: 9, fontWeight: 900, letterSpacing: -0.5 }}>AVS</div>
      <div style={{ fontSize: 6.5 }}>AI360</div>
    </div>
  </div>
);

/* ══════════════════════════════════════════════════════════════════════════
   PAGE 1 — Vehicle Loan Application (Main Page)
══════════════════════════════════════════════════════════════════════════ */
function Page1({ data = {}, clientInfo = {}, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;

  // Build all guarantors list: fixed 3 + extra
  const allGuarantors = [
    { name: data.jameen1Naav, age: data.jameen1Vay, num: 1 },
    { name: data.jameen2Naav, age: data.jameen2Vay, num: 2 },
    { name: data.jameen3Naav, age: data.jameen3Vay, num: 3 },
    ...(data.extraGuarantors || []).map((g, i) => ({
      name: data[`exG_${g.id}Naav`] || '',
      age: data[`exG_${g.id}Vay`] || '',
      num: i + 4,
    })),
  ];

  return (
    <div className="vl-page">
      <div style={{ fontSize: 9, color: "#555", marginBottom: 4 }}>
        {L('मा. अध्यक्ष/संचालक मंडळ,', 'To, The Hon. Chairman/Board of Directors,')}
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 6 }}>
        <AVSLogo />
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ height: 10 }} />
          <h1 style={{ fontSize: 18, fontWeight: 700, color: "#8B2500", letterSpacing: ".5px", margin: "2px 0" }}>
            AVS AI360
          </h1>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: "#111", margin: "2px 0" }}>
            {L('वाहन तारण कर्ज मागणी अर्ज', 'Vehicle Loan Application Form')}
          </h2>
          <div style={{ fontSize: 9, color: "#444" }}>
            {L('(टीप: पान नंबर १ वर नमूद केलेल्या सूचनाचे वाचन करून कर्ज अर्ज भरावा.)', '(Note: Please read instructions on Page 1 before filling the form.)')}
          </div>
        </div>
        <div style={{ fontSize: 16, fontStyle: "italic", color: "#8B2500", fontWeight: 700, alignSelf: "flex-start" }}>Vehicle</div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, fontSize: 10, marginBottom: 6 }}>
        <span>{L('दिनांक', 'Date')}: <IL value={data.dinank} cls="vl-il-sm" /></span>
        <span>{L('शाखा', 'Branch')}: <IL value={data.shakha} style={{ minWidth: 120 }} /></span>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#8B2500", fontStyle: "italic" }}>{clientInfo?.name || 'AVS AI360'}</div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#111" }}>
            {L('को-ऑपरेटिव्ह क्रेडिट सोसायटी लि.', 'Co-operative Credit Society Ltd.')}
          </div>
          <div style={{ fontSize: 8.5, color: "#555" }}>{clientInfo?.address || ''}</div>
        </div>
        <div style={{ fontSize: 10, textAlign: "right", display: "grid", gridTemplateColumns: "auto auto", alignItems: "center", columnGap: 8 }}>
          <div style={{ textAlign: "right" }}>{L('स. क्र./लाम स. क्र.', 'Member No.')}:</div>
          <div><CharBox value={data.saCra} /></div>
          <div style={{ textAlign: "right", marginTop: 4 }}>{L('कर्ज खाते क्र.', 'Loan A/C No.')}:</div>
          <div style={{ marginTop: 4 }}><CharBox value={data.karjKhate} /></div>
        </div>
      </div>

      <Divider />

      <FR>
        <span className="vl-field-label">{L('अर्जदार श्री./श्रीमती', 'Applicant Mr./Mrs.')}</span>
        <FL value={data.arjdarNaav} />
        <span className="vl-field-label" style={{ marginLeft: 10 }}>{L('वय', 'Age')}</span>
        <FL value={data.arjdarVay} style={{ maxWidth: 60 }} />
        <span className="vl-field-label">{L('वर्ष', 'Yrs')}</span>
      </FR>

      <div style={{ fontSize: 10.5, lineHeight: 1.7, marginTop: 6 }}>
        {L('यांजकडून अर्ज करण्यात येतो की, मला ₹', 'I/We hereby apply for a Vehicle Loan of ₹')} <IL value={data.karjRakkam} cls="vl-il-lg" />
        {L(' (अक्षरी ₹ ', ' (Rupees ')} <IL value={data.akshari} cls="vl-il-xl" /> {L(' फक्त) वाहन तारण कर्ज पाहिजे आहे. सदर कर्जाची मी व्याजासह ', ' only). I will repay this vehicle loan along with interest within ')}
        <IL value={data.paratfedKalavadhi} cls="vl-il-sm" />
        {L(' महिन्यात संपूर्ण कर्ज मुद्दल व्याजासह परत फेड करीन. पहिला हप्ता ', ' months. The first installment will be paid after ')}
        <IL value={data.pahilaHapta} cls="vl-il-sm" />
        {L(' महिन्यांनंतर आणि बाकीचे हप्ते तद्नंतर प्रत्येक महिन्याच्या ', ' months and subsequent installments on the ')}
        <IL value={data.tarikh} cls="vl-il-sm" />
        {L(' तारखेस देत जाईन. माझ्या कर्ज घेण्याचा उद्देश (कारण)', 'th of every month. The purpose of my loan (Reason)')}
      </div>
      <FR>
        <span className="vl-field-label">({L('कारण', 'Purpose')})</span><FL value={data.karan} />
      </FR>

      <div style={{ fontSize: 10.5, lineHeight: 1.25, marginTop: 4 }}>
        {L('हा अर्ज माझी सर्व साध्या माहिती खालीलप्रमाणे देत आहे. मी विवाहित/अविवाहित आहे, माझ्या कुटुंबातील ', 'I hereby provide all my basic information as follows. I am married/unmarried, and ')}
        <IL value={data.avalambun} cls="vl-il-sm" />
        {L(' व्यक्ती अवलंबून आहेत. तसेच मी प्रतिज्ञेवर सांगतो की, दुसऱ्या कोणत्याही को-ऑपरेटिव्ह सोसायटीकडे माझ्यावर बँकेचे कर्ज नाही. माझ्या कर्जाची परतफेड मी संचालक मंडळ ठरवील त्याप्रमाणे व व्याजाच्या दराने तसेच सोसायटीकडे वेळोवेळी असणाऱ्या इतर आकारणीसह व खर्चास मुदतीत फेड करीन.',
          ' family members are dependent on me. I also declare on oath that I do not have any other bank loan. I will repay my loan with interest and other charges as decided by the Board of Directors.')}
      </div>

      {/* All guarantors listed on page 1 */}
      <div style={{ marginTop: 6 }}>
        {allGuarantors.map(item => (
          <div key={item.num} className="vl-field-row" style={{ fontSize: 10.5 }}>
            <span>{toMarathi(item.num)}) {L('जामिनदाराचे नाव श्री./श्रीमती', 'Guarantor Name Mr./Mrs.')}</span>
            <span style={{ flex: 1, borderBottom: "1px solid #333", display: "inline-block", height: 18 }}>{item.name}</span>
            <span>— {L('वय', 'Age')}</span>
            <IL value={item.age} cls="vl-il-sm" />
            <span>{L('वर्ष', 'Yrs')}</span>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10.5, marginTop: 6 }}>
        {L('संचालक मंडळाने माझ्या या कर्ज मागणी अर्जाचा विचार करावा ही नम्र विनंती.', 'I humbly request the Board of Directors to consider my loan application.')}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4, flexDirection: "column", alignItems: "flex-end" }}>
        <div style={{ fontSize: 10 }}>{L('आपला/आपली विश्वासू,', 'Yours faithfully,')}</div>
        <div style={{ fontSize: 10, marginTop: 4 }}>{L('सही', 'Signature')}</div>
        <div style={{ borderTop: "1px solid #333", minWidth: 200, marginTop: 16, paddingTop: 2, textAlign: "center", fontSize: 10 }}>
          {data.arjdarNaav}<br />{L('अर्जदार (कर्जदार)', 'Applicant (Borrower)')}
        </div>
      </div>

      <Divider style={{ marginTop: 10 }} />

      <div style={{ display: "flex", gap: 16, fontSize: 10, marginBottom: 4 }}>
        <div style={{ flex: 1 }}>
          <div>{L('संचालक मंडळाचा शेरा', 'Board Remarks')}</div>
          {[1, 2, 3].map(i => <div key={i} style={{ borderBottom: "1px solid #333", marginTop: i === 1 ? 12 : 4, height: 18 }} />)}
        </div>
        <div style={{ flex: 1, textAlign: "right" }}>
          <div>{L('शिफारस करणाऱ्या संचालक/स्थानिक समिती सदस्याची सही', 'Recommending Director/Local Committee Member Signature')}</div>
          {[1, 2].map(i => <div key={i} style={{ borderBottom: "1px solid #333", marginTop: i === 1 ? 12 : 4, height: 18 }} />)}
        </div>
      </div>

      <Divider type="thin" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6, fontSize: 10, alignItems: "center", marginTop: 4 }}>
        <div>{L('संचालक मंडळाची सभा दि.', 'Board Meeting Date')} <IL cls="vl-il-sm" /> / <IL cls="vl-il-sm" /> / 20</div>
        <div>{L('सभा क्रमांक', 'Meeting No.')} <IL /></div>
        <div>{L('ठराव क्रमांक', 'Resolution No.')} <IL /></div>
        <div />
      </div>

      <div style={{ fontSize: 10, marginTop: 6 }}>
        {L('नुसार ₹ ___________ (अक्षरी ₹ ___________________________________________) कर्ज मंजूर करण्यात येत आहे.',
          'Loan of ₹ ___________ (Rupees ___________________________________________) is hereby approved.')}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        {[L('सरव्यवस्थापक', 'Manager'), L('उपाध्यक्ष', 'Vice Chairman'), L('अध्यक्ष', 'Chairman')].map(lbl => (
          <div key={lbl} style={{ textAlign: "center", borderTop: "1px solid #333", minWidth: 110, fontSize: 10, paddingTop: 2 }}>{lbl}</div>
        ))}
      </div>

      <PageNum n="१" />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   Reusable Person Page (Borrower / Guarantor)
   prefix: "b" | "g1" | "g2" | "exG_{id}"
══════════════════════════════════════════════════════════════════════════ */
function PersonPage({ title, pageNum, data = {}, prefix = "b", showDeclaration = false, lang }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const d = data;
  const p = prefix;
  return (
    <div className="vl-page">
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 4 }}>
        <div className="vl-photo-box" style={{ width: 70, height: 88 }}>
          {d[p + "Photo"] ? <img src={d[p + "Photo"]} alt="Photo" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (L('फोटो', 'Photo'))}
        </div>
        <div style={{ flex: 1 }}>
          <SectionPink style={{ textAlign: "center", marginBottom: 4 }}>{title}</SectionPink>
          <div style={{ fontSize: 10.5 }}>
            <FR>
              <span>१. {L('संपूर्ण नाव: श्री./श्रीमती', 'Full Name: Mr./Mrs.')}</span><FL value={d[p + "Naav"]} />
              <span>{L('वय', 'Age')}</span><FL value={d[p + "Vay"]} style={{ maxWidth: 40 }} /><span>{L('वर्ष', 'Yrs')}</span>
            </FR>
            <FR>
              <span>२. {L('सभासद क्रमांक:', 'Member No.:')}</span><FL value={d[p + "SabasadNo"]} style={{ maxWidth: 100 }} />
              <span>{L('धारण केलेले भाग (शेअर्स) संख्या', 'Shares Count')}</span><FL value={d[p + "Shares"]} style={{ maxWidth: 80 }} />
              <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "SharesRakkam"]} style={{ maxWidth: 70 }} />
            </FR>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 10.5 }}>
        <FR><span>३. {L('वडील/पतीचे संपूर्ण नाव: श्री.', 'Father/Husband Full Name: Mr.')}</span><FL value={d[p + "VadilNaav"]} /><span>{L('वय', 'Age')}</span><FL value={d[p + "VadilVay"]} style={{ maxWidth: 40 }} /><span>{L('वर्ष', 'Yrs')}</span></FR>
        <FR><span>४. {L('आईचे नाव: सौ./श्रीमती', 'Mother Name: Mrs.')}</span><FL value={d[p + "AaiNaav"]} /><span>{L('वय', 'Age')}</span><FL value={d[p + "AaiVay"]} style={{ maxWidth: 40 }} /><span>{L('वर्ष', 'Yrs')}</span></FR>
        <FR><span>५. {L('राहण्याचा पत्ता:', 'Residential Address:')}</span><FL value={d[p + "Patta"]} /></FR>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 5, marginTop: 3 }}>
          <span>{L('पिन कोड', 'Pin Code')} <IL value={d[p + "PinKod"]} cls="vl-il-sm" /></span>
          <span>{L('दूरध्वनी', 'Tel.')} <IL value={d[p + "Durdhvani"]} cls="vl-il-lg" /></span>
          <span>{L('मोबाईल', 'Mobile')} <IL value={d[p + "Mobile"]} cls="vl-il-lg" /></span>
          <span>{L('ई मेल:', 'Email:')} <IL value={d[p + "Email"]} cls="vl-il-lg" /></span>
        </div>

        <div style={{ marginBottom: 4 }}>
          ६. {L('राहण्याच्या जागेचे स्वरूप:', 'Property Type:')}
          {L('स्वःमालकीचे', 'Self-owned')} <CB checked={(d[p + "JageSwaarup"] || []).includes('स्वःमालकीचे')} />
          {L('वडिलोपार्जित', 'Ancestral')} <CB checked={(d[p + "JageSwaarup"] || []).includes('वडिलोपार्जित')} />
          {L('पागडीची', 'Pagadi')} <CB checked={(d[p + "JageSwaarup"] || []).includes('पागडीची')} />
          {L('भाडेतत्त्वावर', 'Rented')} <CB checked={(d[p + "JageSwaarup"] || []).includes('भाडेतत्त्वावर')} />
          {L('कंपनी क्वार्टर्स', 'Company Qtrs')} <CB checked={(d[p + "JageSwaarup"] || []).includes('कंपनी क्वार्टर्स')} />
        </div>

        <FR>
          <span>७. {L('सध्याच्या जागेत राहत असल्याचा कालावधी:', 'Residence Duration:')}</span>
          <FL value={d[p + "Kalavadhi_m"]} style={{ maxWidth: 50 }} /><span>{L('महिने', 'Months')}</span>
          <FL value={d[p + "Kalavadhi_v"]} style={{ maxWidth: 50 }} /><span>{L('वर्ष', 'Years')}</span>
        </FR>

        <div style={{ marginBottom: 4 }}>
          ८. {L('वैवाहिक स्थिती:', 'Marital Status:')} {L('विवाहित', 'Married')} <CB checked={d[p + "Vaivahik"] === "विवाहित"} /> {L('अविवाहित', 'Unmarried')} <CB checked={d[p + "Vaivahik"] === "अविवाहित"} />
          {L('अवलंबून असलेल्या कुटुंबातील व्यक्तींची संख्या:', 'Dependents:')} <IL value={d[p + "Avalambun"]} cls="vl-il-sm" />
        </div>

        <div style={{ fontWeight: 600, marginBottom: 2 }}>९. {L('नोकरी/व्यवसायाचा तपशील:', 'Job/Business Details:')}</div>
        <div style={{ marginLeft: 10 }}>
          <FR><span>अ) {L('कंपनीचे नाव', 'Company Name')}</span><FL value={d[p + "Company"]} /></FR>
          <FR><span>{L('पत्ता:', 'Address:')}</span><FL value={d[p + "CompanyPatta"]} /></FR>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
            <span>{L('पिन कोड', 'Pin')} <IL value={d[p + "CompanyPin"]} cls="vl-il-sm" /></span>
            <span>{L('दूरध्वनी', 'Tel')} <IL value={d[p + "CompanyTel"]} cls="vl-il-lg" /></span>
            <span>{L('मोबाईल', 'Mobile')} <IL value={d[p + "CompanyMobile"]} cls="vl-il-lg" /></span>
            <span>{L('ई मेल/वेबसाईट', 'Email/Website')} <IL value={d[p + "CompanyEmail"]} cls="vl-il-lg" /></span>
          </div>
          <FR>
            <span>ब) {L('विभाग (डिपार्टमेंट)', 'Department')}</span><FL value={d[p + "Vibhag"]} />
            <span>{L('हुद्दा', 'Designation')}</span><FL value={d[p + "Hudda"]} />
            <span>{L('कर्मचारी सांकेतिक क्र.', 'Emp. Code')}</span><FL value={d[p + "EmpCode"]} style={{ maxWidth: 80 }} />
          </FR>
          <FR>
            <span>क) {L('नोकरी/व्यवसायाचा कालावधी', 'Work Duration')}</span>
            <FL value={d[p + "Karj_m"]} style={{ maxWidth: 50 }} /><span>{L('महिने', 'Months')}</span>
            <FL value={d[p + "Karj_v"]} style={{ maxWidth: 50 }} /><span>{L('वर्ष', 'Years')}</span>
            <span>ड) {L('सेवानिवृत्ती दिनांक:', 'Retirement Date:')}</span>
            <IL value={d[p + "Seva"]} cls="vl-il-lg" />
          </FR>
        </div>

        <div style={{ fontWeight: 600, marginTop: 2, marginBottom: 2 }}>१०. {L('उत्पन्नाचा तपशील:', 'Income Details:')}</div>
        <div style={{ marginLeft: 10, fontSize: 10 }}>
          <FR>
            <span>अ) {L('नोकरदार असल्यास: एकूण मासिक वेतन ₹', 'If Salaried: Total Monthly Salary ₹')}</span><FL value={d[p + "MonthlyVetan"]} style={{ maxWidth: 80 }} />
            <span>{L('एकूण कपात ₹', 'Deductions ₹')}</span><FL value={d[p + "Kapat"]} style={{ maxWidth: 70 }} />
            <span>{L('निव्वळ वेतन ₹', 'Net Salary ₹')}</span><FL value={d[p + "Niwal"]} style={{ maxWidth: 70 }} />
          </FR>
          <FR>
            <span>ब) {L('व्यावसायिक असल्यास: वार्षिक उत्पन्न ₹', 'If Business: Annual Income ₹')}</span><FL value={d[p + "Vaarshik"]} style={{ maxWidth: 80 }} />
            <span>{L('सर्व खर्च (करासह) कपात ₹', 'Total Expenses ₹')}</span><FL value={d[p + "Kharcha"]} style={{ maxWidth: 70 }} />
            <span>{L('निव्वळ वार्षिक उत्पन्न ₹', 'Net Annual ₹')}</span><FL value={d[p + "NiwalVaarshik"]} style={{ maxWidth: 70 }} />
          </FR>
          <FR>
            <span>क) {L('संपूर्ण कुटुंबाचे एकूण निव्वळ उत्पन्न: ₹', 'Family Net Income: ₹')}</span><FL value={d[p + "Kutumb"]} style={{ maxWidth: 80 }} />
            <span>{L('मासिक', 'Monthly')} <CB checked={d[p + "KutumbType"] === "मासिक"} /> {L('वार्षिक', 'Yearly')} <CB checked={d[p + "KutumbType"] === "वार्षिक"} /></span>
          </FR>
        </div>

        <FR style={{ marginTop: 4 }}>
          <span>११. {L('घर/शेती ज्यांच्या नावावर आहे त्यांचे नाव:', 'Property Owner Name:')}</span><FL value={d[p + "ShetiNaav"]} />
          <span>{L('नाते', 'Relation')}</span><FL value={d[p + "ShetiNaate"]} style={{ maxWidth: 80 }} />
        </FR>

        <FR style={{ marginTop: 3 }}>
          <span>१२. {L('गावचा पत्ता: मुक्काम', 'Village Address: Mukkam')}</span><FL value={d[p + "GaavMukkam"]} />
          <span>{L('पोस्ट', 'Post')}</span><FL value={d[p + "GaavPost"]} />
          <span>{L('तालुका', 'Taluka')}</span><FL value={d[p + "GaavTaluka"]} />
          <span>{L('जिल्हा', 'District')}</span><FL value={d[p + "GaavJilha"]} />
        </FR>
        <div style={{ display: "flex", gap: 12, marginBottom: 4 }}>
          <span>{L('पिन कोड', 'Pin')} <IL value={d[p + "GaavPin"]} cls="vl-il-sm" /></span>
          <span>{L('दूरध्वनी', 'Tel')} <IL value={d[p + "GaavDurdhvani"]} cls="vl-il-lg" /></span>
          <span>{L('मोबाईल', 'Mobile')} <IL value={d[p + "GaavMobile"]} cls="vl-il-lg" /></span>
        </div>

        <FR style={{ marginTop: 3 }}>
          <span>९३. {L('संस्थेकडून या पूर्वी कर्ज:', 'Previous loan from institution:')} {L('कर्ज प्रकार', 'Loan Type')}</span><FL value={d[p + "PurvKarjPrakar"]} />
          <span>{L('खाते क्र.', 'A/C No.')}</span><FL value={d[p + "PurvKhate"]} style={{ maxWidth: 80 }} />
          <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "PurvRakkam"]} style={{ maxWidth: 70 }} />
        </FR>
        <div style={{ display: "flex", gap: 20, marginBottom: 4, marginLeft: 10 }}>
          <span>{L('कर्ज घेतल्याचा दिनांक:', 'Loan Date:')} <IL value={d[p + "PurvDin1"]} cls="vl-il-sm" /></span>
          <span>{L('कर्ज परत फेडीचा दिनांक:', 'Repayment Date:')} <IL value={d[p + "PurvDin2"]} cls="vl-il-sm" /></span>
        </div>

        <div style={{ fontWeight: 600, marginTop: 2, marginBottom: 2 }}>
          ९४. {L('जामिनदार असल्यास तपशील:', 'As guarantor details:')}
        </div>
        <div style={{ marginLeft: 10 }}>
          {[{ ltr: "a", mr: "अ" }, { ltr: "b", mr: "ब" }].map(item => (
            <div key={item.ltr}>
              <FR><span>{item.mr}) {L('कर्जदाराचे नाव:', 'Borrower Name:')}</span><FL value={d[p + "Jam94" + item.ltr + "KarjdarNaav"]} /></FR>
              <FR>
                <span>{L('कर्ज प्रकार:', 'Loan Type:')}</span><FL value={d[p + "Jam94" + item.ltr + "Prakar"]} />
                <span>{L('खाते क्रमांक', 'A/C No.')}</span><FL value={d[p + "Jam94" + item.ltr + "Khate"]} />
                <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "Jam94" + item.ltr + "Rakkam"]} style={{ maxWidth: 70 }} />
              </FR>
              <div style={{ display: "flex", gap: 20, marginBottom: 5 }}>
                <span>{L('कर्ज घेतल्याचा दिनांक:', 'Loan Date:')} <IL value={d[p + "Jam94" + item.ltr + "Din1"]} cls="vl-il-sm" /></span>
                <span>{L('कर्ज परत फेडीचा दिनांक:', 'Repayment Date:')} <IL value={d[p + "Jam94" + item.ltr + "Din2"]} cls="vl-il-sm" /></span>
              </div>
            </div>
          ))}
        </div>

        <FR style={{ marginTop: 3 }}>
          <span>९५. {L('कुटुंब सदस्यांनी घेतलेल्या कर्जाचा तपशील: नाव', 'Family member loans: Name')}</span><FL value={d[p + "Kutumb95Naav"]} />
        </FR>
        <FR style={{ marginLeft: 10 }}>
          <span>{L('कर्ज प्रकार:', 'Loan Type:')}</span><FL value={d[p + "Kutumb95Prakar"]} />
          <span>{L('खाते क्रमांक', 'A/C No.')}</span><FL value={d[p + "Kutumb95Khate"]} />
          <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "Kutumb95Rakkam"]} style={{ maxWidth: 70 }} />
        </FR>

        <FR style={{ marginTop: 3 }}>
          <span>९६. {L('इतर बँक/संस्थेकडून कर्ज: संस्था/बँकेचे नाव:', 'Other bank loans: Bank Name:')}</span><FL value={d[p + "Bank96Naav"]} />
          <span>{L('शाखा', 'Branch')}</span><FL value={d[p + "Bank96Shakha"]} style={{ maxWidth: 80 }} />
        </FR>
        <FR style={{ marginLeft: 10 }}>
          <span>{L('कर्ज प्रकार:', 'Loan Type:')}</span><FL value={d[p + "Bank96Prakar"]} />
          <span>{L('खाते क्रमांक', 'A/C No.')}</span><FL value={d[p + "Bank96Khate"]} />
          <span>{L('रक्कम ₹', 'Amount ₹')}</span><FL value={d[p + "Bank96Rakkam"]} style={{ maxWidth: 70 }} />
        </FR>
      </div>

      {showDeclaration && (
        <div style={{ fontSize: 10, marginTop: 6, fontStyle: "italic" }}>
          {L('वरील सर्व माहिती सत्य व योग्य असून मी जामिन राहण्यास स्व: खुशीने तयार आहे.',
            'I declare that all the above information is true and correct and I voluntarily agree to stand as guarantor.')}
        </div>
      )}

      <div style={{ textAlign: "right", fontSize: 10.5, marginTop: 4 }}>{L('सही', 'Signature')}</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, marginTop: 6, borderTop: "1px solid #333", paddingTop: 4 }}>
        <span>{L('ठिकाण:', 'Place:')} <IL value={d[p + "Thikan"]} cls="vl-il-lg" /></span>
        <span>{L('दिनांक', 'Date')} <IL value={d[p + "Dinank"]} cls="vl-il-sm" /></span>
        <span style={{ minWidth: 160 }}>{L('श्री./श्रीमती', 'Mr./Mrs.')} <IL value={d[p + "Naav"]} /></span>
      </div>
      <PageNum n={pageNum} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PAGE 5 — New Vehicle Details (नवीन वाहन खरेदी)
══════════════════════════════════════════════════════════════════════════ */
function Page5({ data = {}, lang, pageNum = "५" }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const d = data;
  return (
    <div className="vl-page">
      <SectionPink style={{ textAlign: "center", marginBottom: 8 }}>
        {L('अ) नवीन वाहन खरेदी करावयाचे असल्यास भरावयाची माहिती', 'A) Information for New Vehicle Purchase')}
      </SectionPink>

      <div style={{ fontSize: 10.5 }}>
        <div style={{ marginBottom: 5 }}>
          १. {L('वाहनाचा वापर:', 'Vehicle Usage:')}
          {L('वैयक्तिक', 'Personal')} <CB checked={d.newVahanaVapar === 'वैयक्तिक'} />
          {L('व्यावसायिक', 'Commercial')} <CB checked={d.newVahanaVapar === 'व्यावसायिक'} />
        </div>

        <FR><span>२. अ) {L('उत्पादक कंपनीचे नाव:', 'Manufacturer Company Name:')}</span><FL value={d.newCompanyNaav} /></FR>
        <FR><span style={{ marginLeft: 20 }}>ब) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.newVahanaPrakar} /></FR>
        <FR><span style={{ marginLeft: 20 }}>क) {L('निर्मिती वर्ष सन:', 'Manufacturing Year:')}</span><FL value={d.newNirmitVarsh} style={{ maxWidth: 80 }} /></FR>
        <FR><span style={{ marginLeft: 20 }}>ड) {L('मॉडेल नं.:', 'Model No.:')}</span><FL value={d.newModel} /></FR>

        <div style={{ marginBottom: 5 }}>
          {L('इ) इंधन प्रकार:', 'e) Fuel Type:')}
          {L('डिझेल', 'Diesel')} <CB checked={d.newFuelType === 'डिझेल'} />
          {L('पेट्रोल', 'Petrol')} <CB checked={d.newFuelType === 'पेट्रोल'} />
          {L('सी. एन. जी.', 'CNG')} <CB checked={d.newFuelType === 'सीएनजी'} />
          {L('इलेक्ट्रिक', 'Electric')} <CB checked={d.newFuelType === 'इलेक्ट्रिक'} />
        </div>

        <FR><span>३. {L('वाहन विकत देणाऱ्या एजन्सी/डिलर्सचे नाव:', 'Dealer/Agency Name:')}</span><FL value={d.newDealerNaav} /></FR>
        <FR><span style={{ marginLeft: 20 }}>{L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.newDealerPatta} /></FR>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 5 }}>
          <span>{L('मो. क्र.', 'Mobile')} <CharBox value={d.newDealerMobile} n={10} /></span>
          <span>{L('दूर. क्र.', 'Tel')} <CharBox value={d.newDealerTel} n={10} /></span>
          <span>{L('ई मेल आयडी:', 'Email ID:')} <IL value={d.newDealerEmail} cls="vl-il-lg" /></span>
        </div>

        <FR>
          <span>४. अ) {L('वाहनाची खरेदी किंमत ₹', 'Vehicle Purchase Price ₹')}</span><FL value={d.newKimat} style={{ maxWidth: 100 }} />
        </FR>
        <FR>
          <span style={{ marginLeft: 20 }}>ब) {L('बुकिंगसाठी भरणा केलेली रक्कम ₹', 'Booking Amount ₹')}</span><FL value={d.newBooking} style={{ maxWidth: 100 }} />
        </FR>
        <FR>
          <span style={{ marginLeft: 20 }}>क) {L('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹')}</span><FL value={d.newShillak} style={{ maxWidth: 100 }} />
        </FR>

        <FR style={{ marginTop: 4 }}>
          <span>५. {L('वाहनाच्या किंमतीच्या २५% रक्कम संस्थेमध्ये जमा केली आहे काय?', '25% of vehicle price deposited?')}</span>
          {L('होय', 'Yes')} <CB checked={d.newDepositYes === true} />
          {L('नाही', 'No')} <CB checked={d.newDepositYes === false} />
          {L('असल्यास ₹', 'Amount ₹')} <IL value={d.newDepositAmt} cls="vl-il-lg" />
        </FR>

        <FR style={{ marginTop: 4 }}>
          <span>६. {L('वाहन उभे करण्याचे ठिकाण:', 'Vehicle Parking Place:')}</span><FL value={d.newParkingThikan} />
        </FR>
        <FR>
          <span style={{ marginLeft: 20 }}>अ) {L('परमिट नं.:', 'Permit No.:')}</span><FL value={d.newPermitNo} style={{ maxWidth: 100 }} />
          <span>{L('नुतनीकरण दि.', 'Renewal Date')}</span><FL value={d.newPermitRenew} style={{ maxWidth: 100 }} />
        </FR>

        <FR style={{ marginTop: 4 }}>
          <span>७. {L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}</span>
          {L('होय', 'Yes')} <CB checked={d.newOtherVehicleYes === true} />
          {L('नाही', 'No')} <CB checked={d.newOtherVehicleYes === false} />
        </FR>
        {d.newOtherVehicleYes && (
          <div style={{ marginLeft: 20 }}>
            <FR><span>अ) {L('वाहन क्र.:', 'Vehicle No.:')}</span><FL value={d.newOtherVehicleNo} style={{ maxWidth: 100 }} /></FR>
            <FR><span>ब) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.newOtherVehicleType} style={{ maxWidth: 120 }} /></FR>
            <FR><span>क) {L('मॉडेल:', 'Model:')}</span><FL value={d.newOtherVehicleModel} style={{ maxWidth: 100 }} /></FR>
            <FR><span>ड) {L('निर्मिती वर्ष सन:', 'Mfg. Year:')}</span><FL value={d.newOtherVehicleYear} style={{ maxWidth: 80 }} /></FR>
          </div>
        )}
      </div>

      <SectionPink style={{ textAlign: "center", marginTop: 12, marginBottom: 8 }}>
        {L('ब) जुने वाहन तारण देऊन किंवा खरेदी करावयाचे असल्यास भरावयाची माहिती', 'B) Information for Old Vehicle (Pledge/Purchase)')}
      </SectionPink>

      <div style={{ fontSize: 10.5 }}>
        <div style={{ marginBottom: 5 }}>
          १. {L('वाहनाचा वापर:', 'Vehicle Usage:')}
          {L('वैयक्तिक', 'Personal')} <CB checked={d.oldVahanaVapar === 'वैयक्तिक'} />
          {L('व्यावसायिक', 'Commercial')} <CB checked={d.oldVahanaVapar === 'व्यावसायिक'} />
        </div>

        <FR><span>२. {L('वाहन विकत देणाऱ्या एजन्सी/डिलर्स/व्यक्तीचे नाव:', 'Seller/Dealer/Person Name:')}</span><FL value={d.oldDealerNaav} /></FR>
        <FR><span style={{ marginLeft: 20 }}>{L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.oldDealerPatta} /></FR>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 5 }}>
          <span>{L('मो. क्र.', 'Mobile')} <CharBox value={d.oldDealerMobile} n={10} /></span>
          <span>{L('दूर. क्र.', 'Tel')} <CharBox value={d.oldDealerTel} n={10} /></span>
          <span>{L('ई मेल आयडी:', 'Email ID:')} <IL value={d.oldDealerEmail} cls="vl-il-lg" /></span>
        </div>

        <FR><span>३. {L('उत्पादक कंपनीचे नाव:', 'Manufacturer Name:')}</span><FL value={d.oldCompanyNaav} /></FR>
        <FR><span style={{ marginLeft: 20 }}>अ) {L('वाहन क्र.:', 'Vehicle No.:')}</span><FL value={d.oldVehicleNo} /></FR>
        <FR><span style={{ marginLeft: 20 }}>ब) {L('आर. टि. ओ. कार्यालय:', 'RTO Office:')}</span><FL value={d.oldRTO} /></FR>
        <FR><span style={{ marginLeft: 20 }}>क) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.oldVahanaPrakar} /></FR>
        <FR><span style={{ marginLeft: 20 }}>ड) {L('निर्मिती वर्ष सन:', 'Mfg. Year:')}</span><FL value={d.oldNirmitVarsh} style={{ maxWidth: 80 }} /></FR>
        <FR><span style={{ marginLeft: 20 }}>इ) {L('इंजिन नं.:', 'Engine No.:')}</span><FL value={d.oldEngineNo} /></FR>
        <FR><span style={{ marginLeft: 20 }}>ई) {L('चेसीज नं.:', 'Chassis No.:')}</span><FL value={d.oldChassisNo} /></FR>
        <FR><span style={{ marginLeft: 20 }}>उ) {L('मॉडेल नं.:', 'Model No.:')}</span><FL value={d.oldModel} /></FR>

        <div style={{ marginBottom: 5, marginTop: 4 }}>
          ४. {L('इंधन प्रकार:', 'Fuel Type:')}
          {L('डिझेल', 'Diesel')} <CB checked={d.oldFuelType === 'डिझेल'} />
          {L('पेट्रोल', 'Petrol')} <CB checked={d.oldFuelType === 'पेट्रोल'} />
          {L('सी. एन. जी.', 'CNG')} <CB checked={d.oldFuelType === 'सीएनजी'} />
        </div>

        <FR>
          <span>५. {L('फिटनेस नंबर:', 'Fitness No.:')}</span><FL value={d.oldFitnessNo} style={{ maxWidth: 120 }} />
          <span>{L('नुतनीकरण दिनांक', 'Renewal Date')}</span><FL value={d.oldFitnessRenew} style={{ maxWidth: 100 }} />
        </FR>
        <FR>
          <span>{L('वाहन उभे करण्याचे ठिकाण:', 'Parking Place:')}</span><FL value={d.oldParkingThikan} />
        </FR>

        <div style={{ marginTop: 4 }}>
          ७. {L('परमिट तपशील:', 'Permit Details:')}
          <FR><span style={{ marginLeft: 20 }}>अ) {L('परमिट नंबर:', 'Permit No.:')}</span><FL value={d.oldPermitNo} style={{ maxWidth: 100 }} /></FR>
          <div style={{ display: "flex", gap: 12, marginBottom: 4, marginLeft: 20 }}>
            <span>ब) {L('परमिट कार्यक्षेत्र:', 'Permit Area:')} {L('स्थानिक', 'Local')} <CB checked={d.oldPermitArea === 'स्थानिक'} /> {L('राज्यस्तरीय', 'State')} <CB checked={d.oldPermitArea === 'राज्यस्तरीय'} /> {L('नॅशनल', 'National')} <CB checked={d.oldPermitArea === 'नॅशनल'} /></span>
          </div>
          <FR style={{ marginLeft: 20 }}>
            <span>{L('परमिट नुतनीकरण दिनांक:', 'Permit Renewal Date:')}</span><FL value={d.oldPermitRenewDate} style={{ maxWidth: 100 }} />
          </FR>
          <FR style={{ marginLeft: 20 }}>
            <span>{L('कालावधी दिनांक', 'Permit Period:')}</span><FL value={d.oldPermitFrom} style={{ maxWidth: 80 }} />
            <span>{L('पासून', 'from')}</span><FL value={d.oldPermitTo} style={{ maxWidth: 80 }} /><span>{L('पर्यंत', 'to')}</span>
          </FR>
        </div>

        <FR style={{ marginTop: 4 }}>
          <span>८. {L('रोड टॅक्स ₹', 'Road Tax ₹')}</span><FL value={d.oldRoadTax} style={{ maxWidth: 80 }} />
          <span>{L('कालावधी दिनांक', 'Valid Period:')}</span><FL value={d.oldRoadTaxPeriod} style={{ maxWidth: 100 }} />
        </FR>
      </div>

      <PageNum n={pageNum} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PAGE 6 — Old Vehicle Insurance + Valuation
══════════════════════════════════════════════════════════════════════════ */
function Page6({ data = {}, lang, pageNum = "६" }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const d = data;
  return (
    <div className="vl-page">
      <SectionPink style={{ textAlign: "center", marginBottom: 8 }}>
        {L('वाहन विमा व मूल्यांकन तपशील', 'Vehicle Insurance & Valuation Details')}
      </SectionPink>

      <div style={{ fontSize: 10.5 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>
          {L('९. विमा तपशील:', 'Insurance Details:')}
        </div>
        <div style={{ marginLeft: 10 }}>
          <FR><span>अ) {L('विमा कंपनीचे नाव:', 'Insurance Company Name:')}</span><FL value={d.insCompanyNaav} /></FR>
          <FR><span>ब) {L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.insAddress} /></FR>
          <FR><span>क) {L('पॉलिसी नं.:', 'Policy No.:')}</span><FL value={d.insPolicy} style={{ maxWidth: 120 }} /></FR>
          <FR>
            <span>ड) {L('विमा कालावधी:', 'Insurance Duration:')}</span>
            <IL value={d.insDurFrom} cls="vl-il-sm" /><span>{L('पासून', 'from')}</span>
            <IL value={d.insDurTo} cls="vl-il-sm" /><span>{L('पर्यंत', 'to')}</span>
          </FR>
          <FR>
            <span>ड) {L('विमा रक्कम ₹', 'Sum Assured ₹')}</span><FL value={d.insAmount} style={{ maxWidth: 100 }} /><span>/-</span>
            <span>{L('हप्ता रक्कम ₹', 'Premium ₹')}</span><FL value={d.insPremium} style={{ maxWidth: 100 }} /><span>/-</span>
          </FR>
        </div>

        <div style={{ fontWeight: 600, marginTop: 8, marginBottom: 4 }}>
          {L('१०. वाहन खरेदी किंमत व मूल्यांकन:', 'Vehicle Purchase Price & Valuation:')}
        </div>
        <div style={{ marginLeft: 10 }}>
          <FR><span>अ) {L('वाहन खरेदी किंमत ₹', 'Purchase Price ₹')}</span><FL value={d.oldKimat} style={{ maxWidth: 100 }} /></FR>
          <FR><span>ब) {L('अगाऊ (ॲडव्हान्स) दिलेली रक्कम ₹', 'Advance Amount ₹')}</span><FL value={d.oldAdvance} style={{ maxWidth: 100 }} /></FR>
          <FR><span>क) {L('शिल्लक देणे रक्कम ₹', 'Balance Amount ₹')}</span><FL value={d.oldShillak} style={{ maxWidth: 100 }} /></FR>
          <FR><span>ड) {L('व्हॅल्युएशन रिपोर्टनुसार किंमत ₹', 'Valuation Report Price ₹')}</span><FL value={d.oldValuationPrice} style={{ maxWidth: 100 }} /></FR>
        </div>

        <FR style={{ marginTop: 8 }}>
          <span>११. {L('वाहनाच्या किंमतीच्या ५०% रक्कम संस्थेमध्ये जमा केली आहे काय?', '50% of vehicle price deposited?')}</span>
          {L('होय', 'Yes')} <CB checked={d.oldDepositYes === true} />
          {L('नाही', 'No')} <CB checked={d.oldDepositYes === false} />
          {L('असल्यास ₹', 'Amount ₹')} <IL value={d.oldDepositAmt} cls="vl-il-lg" />
        </FR>

        <FR style={{ marginTop: 8 }}>
          <span>१२. {L('या व्यतिरिक्त इतर वाहन आपल्या मालकीचे आहे काय?', 'Any other vehicle owned?')}</span>
          {L('होय', 'Yes')} <CB checked={d.oldOtherVehicleYes === true} />
          {L('नाही', 'No')} <CB checked={d.oldOtherVehicleYes === false} />
        </FR>
        {d.oldOtherVehicleYes && (
          <div style={{ marginLeft: 20, marginTop: 4 }}>
            <FR><span>अ) {L('वाहन क्र.:', 'Vehicle No.:')}</span><FL value={d.oldOtherVehicleNo} style={{ maxWidth: 100 }} /></FR>
            <FR><span>ब) {L('वाहनाचा प्रकार:', 'Vehicle Type:')}</span><FL value={d.oldOtherVehicleType} style={{ maxWidth: 120 }} /></FR>
            <FR><span>क) {L('मॉडेल:', 'Model:')}</span><FL value={d.oldOtherVehicleModel} style={{ maxWidth: 100 }} /></FR>
            <FR><span>ड) {L('निर्मिती वर्ष सन:', 'Mfg. Year:')}</span><FL value={d.oldOtherVehicleYear} style={{ maxWidth: 80 }} /></FR>
          </div>
        )}

        <SectionPink style={{ marginTop: 12 }}>
          {L('अर्जदार व भागीदारांनी भरावयाची माहिती - जीवन विमा तपशील', 'Life Insurance Details (Applicant & Partners)')}
        </SectionPink>

        <div style={{ marginLeft: 10 }}>
          <FR><span>अ) {L('विमा कंपनीचे नाव:', 'Life Insurance Company:')}</span><FL value={d.lifeInsCompany} /></FR>
          <FR><span>ब) {L('संपूर्ण पत्ता:', 'Full Address:')}</span><FL value={d.lifeInsAddress} /></FR>
          <FR><span>क) {L('पॉलिसी नंबर', 'Policy No.')}</span><FL value={d.lifeInsPolicy} style={{ maxWidth: 120 }} /></FR>
          <FR>
            <span>ड) {L('विमा कालावधी', 'Policy Duration')}</span>
            <IL value={d.lifeInsDurFrom} cls="vl-il-sm" /><span>{L('पासून', 'from')}</span>
            <IL value={d.lifeInsDurTo} cls="vl-il-sm" /><span>{L('पर्यंत', 'to')}</span>
          </FR>
          <FR>
            <span>इ) {L('विमा रक्कम ₹', 'Sum Assured ₹')}</span><FL value={d.lifeInsAmount} style={{ maxWidth: 100 }} /><span>/-</span>
          </FR>
          <FR>
            <span>ई) {L('हप्ता रक्कम ₹', 'Premium ₹')}</span><FL value={d.lifeInsPremium} style={{ maxWidth: 100 }} /><span>/-</span>
          </FR>
          <div style={{ marginBottom: 5 }}>
            उ) {L('हप्ता भरण्याचा प्रकार:', 'Premium Payment Type:')}
            {[{ mr: 'मासिक', en: 'Monthly' }, { mr: 'त्रैमासिक', en: 'Quarterly' }, { mr: 'अर्ध वार्षिक', en: 'Half-yearly' }, { mr: 'वार्षिक', en: 'Yearly' }].map(o => (
              <span key={o.mr}> {L(o.mr, o.en)} <CB checked={d.lifeInsPremiumType === o.mr} /></span>
            ))}
          </div>
        </div>

        <div style={{ fontWeight: 600, marginBottom: 4, marginTop: 6 }}>
          {L('विम्याच्या पॉलिसी तारणावर कर्ज घेतलेले', 'Loan taken against life insurance policy')}
          {L('आहे', 'Yes')} <CB checked={d.lifeInsLoanYes === true} /> {L('नाही', 'No')} <CB checked={d.lifeInsLoanYes === false} />
        </div>
        <div style={{ marginLeft: 10 }}>
          <FR><span>अ) {L('बँक/संस्था/कंपनीचे नाव:', 'Bank/Institution Name:')}</span><FL value={d.lifeInsLoanBank} /></FR>
          <FR>
            <span>ब) {L('कर्ज रक्कम ₹', 'Loan Amount ₹')}</span><FL value={d.lifeInsLoanAmount} style={{ maxWidth: 100 }} />
            <span>{L('कर्ज दिनांक', 'Loan Date')}</span><FL value={d.lifeInsLoanDate} style={{ maxWidth: 100 }} />
          </FR>
          <FR><span>क) {L('आज रोजी शिल्लक कर्ज रक्कम ₹', 'Outstanding Balance ₹')}</span><FL value={d.lifeInsLoanBalance} style={{ maxWidth: 100 }} /></FR>
        </div>
      </div>

      <PageNum n={pageNum} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PAGE 7 — Loan Terms & Conditions + Signatures
══════════════════════════════════════════════════════════════════════════ */
function Page7({ data = {}, lang, pageNum = "७" }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const d = data;

  const rules_mr = [
    "कर्ज वितरणाच्या दिनांकापासून व्याज आकारणी सुरु करण्यात येईल. शिल्लक मुद्दल रक्कमेवर (Reducing Balance Amount) दिवसांप्रमाणे (Per Day Interest) व्याज आकारणी करण्यात येईल.",
    "कर्ज वितरणाच्या दिनांकापासून ३० दिवसांच्या आत पहिला कर्ज हप्ता (मुद्दल + व्याज) जमा करणे आवश्यक आहे. विलंब झाल्यास द.सा.द.शे. २% दंड व्याज आकारणी करण्यात येईल.",
    "कर्जदाराचा कर्ज हप्ता कंपनीमधून वेतन कपातीद्वारे धनादेशाने जमा होत असल्यास असा वेतन कपातीचा धनादेश संस्थेस प्राप्त झाल्याशिवाय कर्ज हप्ता जमा झाला आहे असे समजले जाणार नाही.",
    "वाहन कर्जाची परतफेड न झाल्यास संस्था वाहन जप्त करण्याचा अधिकार राखते. जप्त केलेले वाहन लिलावाद्वारे विकले जाऊ शकते.",
    "कर्जदाराने वाहनाची नोंदणी, विमा, फिटनेस, परमिट यांचे नुतनीकरण नियमितपणे करणे बंधनकारक आहे.",
    "वाहन संस्थेच्या परवानगीशिवाय विक्री, हस्तांतरण किंवा तारण देता येणार नाही.",
    "कर्ज खाते थकीत झाल्यास कर्जदार, जामिनदार यांचे निवास, नोकरी/व्यवसायाचे ठिकाणी प्रत्यक्ष भेट, नोटीस देण्यात येईल.",
    "प्रत्येक जामिनदार हा संपूर्ण कर्जास वैयक्तिक: जबाबदार असेल, हिस्सेदारीने नाही.",
    "कर्जाची थकबाकी असल्यास कर्जदार व जामिनदार यांच्या संस्थेकडे जमा असणाऱ्या ठेवी परत केल्या जाणार नाहीत.",
    "कर्ज मंजूरी नंतर निवास/नोकरी/व्यवसायाच्या पत्तामध्ये बदल झाल्यास तो कर्जदार व जामिनदार यांनी संस्थेस त्वरित कळविला पाहिजे.",
    "वाहनावर संस्थेचे hypothecation नोंदणी प्रमाणपत्रावर नोंद करणे बंधनकारक आहे.",
    "कर्ज वसूलीसाठी कर्जदार आणि जामिनदार यांचे विरुद्ध म. स. स. अ. नियम व इतर कायद्यानुसार दावा दाखल करण्याचा अधिकार संस्थेस आहे.",
  ];

  const rules_en = [
    "Interest will be charged from the date of loan disbursement on reducing balance amount on per day basis.",
    "The first installment (principal + interest) must be paid within 30 days of disbursement. Delay attracts 2% p.a. penal interest.",
    "If loan installment is recovered through salary deduction by cheque, it will not be considered paid until the cheque is received by the society.",
    "If vehicle loan is not repaid, the society reserves the right to seize the vehicle. Seized vehicle may be sold by auction.",
    "Borrower must regularly renew vehicle registration, insurance, fitness certificate, and permit.",
    "Vehicle cannot be sold, transferred, or pledged without society's permission.",
    "If loan account becomes overdue, visits to residence and workplace will be made and notices issued.",
    "Each guarantor is individually liable for the full loan amount, not proportionally.",
    "If loan is overdue, deposits of borrower and guarantors with the society will not be returned.",
    "Any change in residential/work address after loan approval must be immediately communicated to the society.",
    "Hypothecation of the society must be noted on the vehicle registration certificate.",
    "The society has the right to file a case against borrower and guarantors under applicable laws for loan recovery.",
  ];

  const rules = lang === 'mr' ? rules_mr : rules_en;

  // Build all signatories: applicant + g1 + g2 + extra guarantors
  const sigRows = [
    { label: L('अर्जदाराचे नाव', "Applicant's Name"), value: d.arjdarNaav },
    { label: L('जामिनदार क्र.१ चे नाव', 'Guarantor 1 Name'), value: d.g1Naav },
    { label: L('जामिनदार क्र.२ चे नाव', 'Guarantor 2 Name'), value: d.g2Naav },
    { label: L('जामिनदार क्र.३ चे नाव', 'Guarantor 3 Name'), value: d.jameen3Naav },
    ...(d.extraGuarantors || []).map((g, i) => ({
      label: `${L('जामिनदार क्र.', 'Guarantor No. ')}${i + 4} ${L('चे नाव', 'Name')}`,
      value: d[`exG_${g.id}Naav`] || '',
    })),
  ];

  return (
    <div className="vl-page">
      <SectionPink style={{ textAlign: "center" }}>
        {L('कर्ज विषयक नियम', 'Vehicle Loan Terms & Conditions')}
      </SectionPink>
      <div style={{ fontSize: 10, lineHeight: 1.7 }}>
        {rules.map((rule, i) => (
          <div key={i} className="vl-num-item">
            <span className="vl-num-label">{i + 1})</span>
            <span>{rule}</span>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10.5, marginTop: 8 }}>
        {L('आम्ही खालील सही करणाऱ्यांनी वरील वाहन कर्ज विषयक नियम वाचून व समजावून घेतलेले आहेत. उपरोक्त नमूद नियम आम्हाला मान्य असून, संस्थेचे प्रचलित असलेले व वेळोवेळी अमलात येणारे सर्व नियम आमच्यावर बंधनकारक असतील.',
          'We the undersigned have read and understood the above vehicle loan terms. We agree to all existing and future rules of the society and sign willingly.')}
      </div>

      <div style={{ fontSize: 10.5, marginTop: 8 }}>
        {sigRows.map(row => (
          <div key={row.label} style={{ display: "flex", gap: 10, alignItems: "baseline", marginBottom: 8 }}>
            <span style={{ minWidth: 160 }}>{row.label}</span>
            <span>{L('श्री./श्रीमती:', 'Mr./Mrs.:')}</span>
            <span style={{ flex: 1, borderBottom: "1px solid #333", height: 16, display: "inline-block" }}>{row.value}</span>
            <span>{L('सही', 'Sign')}</span>
            <span style={{ minWidth: 100, borderBottom: "1px solid #333", height: 16, display: "inline-block" }} />
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10.5, marginTop: 8, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div>{L('ठिकाण:', 'Place:')} <IL value={d.thikan} cls="vl-il-lg" /></div>
        <div>{L('दिनांक', 'Date')} <IL value={d.dinank} cls="vl-il-lg" /></div>
      </div>

      <hr className="vl-thin" style={{ marginTop: 12 }} />

      <SectionPink style={{ marginTop: 8 }}>
        {L('कार्यालयीन कामकाजासाठी', 'For Office Use Only')}
      </SectionPink>

      <div style={{ fontSize: 10.5, marginTop: 6 }}>
        <FR><span>{L('श्री./श्रीमती', 'Mr./Mrs.')}</span><FL value={d.arjdarNaav} /></FR>
        <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
          <span>{L('सभासद क्र.', 'Member No.')} <IL value={d.saCra} /></span>
          <span>{L('अर्ज क्र.', 'Application No.')} <IL value={d.saCra} /></span>
        </div>
        <FR style={{ marginTop: 4 }}>
          <span>{L('यांचेकडून वाहन तारण कर्ज मागणी अर्ज मिळाला.', 'Vehicle loan application received from the above applicant.')}</span>
        </FR>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 20 }}>
        <div style={{ fontSize: 10.5 }}>{L('दिनांक', 'Date')} <IL cls="vl-il-sm" /> / <IL cls="vl-il-sm" /> /</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ borderTop: "1px solid #333", minWidth: 160, paddingTop: 2, fontSize: 10.5 }}>
            {L('शाखाधिकारी/संबंधित लिपिक', 'Branch Officer/Clerk')}
          </div>
        </div>
      </div>
      <PageNum n={pageNum} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   ROOT EXPORT
   Page order: 1 (main), 2 (borrower), 3 (g1), 4 (g2), 5..N (extra Gs),
               N+1 (new+old vehicle), N+2 (insurance/valuation), N+3 (T&C)
══════════════════════════════════════════════════════════════════════════ */
export default function VehicleLoanPrint({ data = {}, clientInfo = {}, lang = 'mr' }) {
  const printRef = useRef(null);
  const extraGs = data.extraGuarantors || [];

  // Calculate page numbers dynamically
  // Page 1: main, Page 2: borrower, Page 3: g1, Page 4: g2
  // Page 5..4+extraGs.length: extra guarantors
  // Page 5+extraGs.length: vehicle (new+old)
  // Page 6+extraGs.length: insurance
  // Page 7+extraGs.length: T&C
  const vehiclePageNum = 5 + extraGs.length;
  const insPageNum = 6 + extraGs.length;
  const tcPageNum = 7 + extraGs.length;

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div ref={printRef} id="vl-print-area">
        {/* Page 1 — Main application */}
        <Page1 data={data} clientInfo={clientInfo} lang={lang} />

        {/* Page 2 — Borrower */}
        <PersonPage
          title={lang === 'mr' ? 'कर्जदाराची माहिती' : "Borrower's Information"}
          pageNum={toMarathi(2)} data={data} prefix="b" showDeclaration={false} lang={lang}
        />

        {/* Page 3 — Guarantor 1 */}
        <PersonPage
          title={lang === 'mr' ? 'जामिनदार क्रमांक १ ची माहिती' : 'Guarantor No. 1 Information'}
          pageNum={toMarathi(3)} data={data} prefix="g1" showDeclaration={true} lang={lang}
        />

        {/* Page 4 — Guarantor 2 */}
        <PersonPage
          title={lang === 'mr' ? 'जामिनदार क्रमांक २ ची माहिती' : 'Guarantor No. 2 Information'}
          pageNum={toMarathi(4)} data={data} prefix="g2" showDeclaration={true} lang={lang}
        />

        {/* Pages 5..N — Extra guarantors (full PersonPage form) */}
        {extraGs.map((g, idx) => {
          const num = idx + 3; // guarantor number (3, 4, 5...)
          const pageNumber = idx + 5; // page number (5, 6, 7...)
          const prefix = `exG_${g.id}`;
          const titleMr = `जामिनदार क्रमांक ${toMarathi(num)} ची माहिती`;
          const titleEn = `Guarantor No. ${num} Information`;
          return (
            <PersonPage
              key={g.id}
              title={lang === 'mr' ? titleMr : titleEn}
              pageNum={toMarathi(pageNumber)}
              data={data}
              prefix={prefix}
              showDeclaration={true}
              lang={lang}
            />
          );
        })}

        {/* Vehicle page */}
        <Page5 data={data} lang={lang} pageNum={toMarathi(vehiclePageNum)} />

        {/* Insurance & Valuation page */}
        <Page6 data={data} lang={lang} pageNum={toMarathi(insPageNum)} />

        {/* Terms & Conditions + Signatures */}
        <Page7 data={data} lang={lang} pageNum={toMarathi(tcPageNum)} />
      </div>
    </>
  );
}