import React from 'react';
import { TI, TA, Radio, CheckGroup, PhotoUpload } from '../SharedComponents';

export function PersonBlock({ prefix, data, setData, title, errors = {}, lang = "mr" }) {
  const L = (mr, en) => lang === 'mr' ? mr : en;
  const ti = (mr, en, name, type = 'text', extra = {}) =>
    <TI 
      label={L(mr, en)} 
      name={prefix + name} 
      data={data} 
      setData={setData} 
      type={type} 
      error={errors[prefix + name]}
      {...extra} 
    />;

  const jageOpts = lang === 'mr' 
    ? ['स्वःमालकीचे', 'वडिलोपार्जित', 'पागडीची', 'कंपनी क्वार्टर्स', 'भाडेतत्त्वावर']
    : ['Self-owned', 'Ancestral', 'Pagadi', 'Company Qtrs', 'Rented'];
  
  const mrJageOpts = ['स्वःमालकीचे', 'वडिलोपार्जित', 'पागडीची', 'कंपनी क्वार्टर्स', 'भाडेतत्त्वावर'];

  const maritalOpts = lang === 'mr' ? ['विवाहित', 'अविवाहित'] : ['Married', 'Unmarried'];
  const mrMaritalOpts = ['विवाहित', 'अविवाहित'];

  const incomeOpts = lang === 'mr' ? ['मासिक', 'वार्षिक'] : ['Monthly', 'Yearly'];
  const mrIncomeOpts = ['मासिक', 'वार्षिक'];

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
          <TA label={L('राहण्याचा पत्ता', 'Residential Address')} name={prefix + 'Patta'} data={data} setData={setData} rows={1} required={prefix === 'b'} />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('पिन कोड', 'Pin Code', 'PinKod')}
          {ti('दूरध्वनी', 'Telephone', 'Durdhvani')}
          {ti('मोबाईल', 'Mobile', 'Mobile', 'text', { required: true })}
          {ti('ई मेल', 'Email', 'Email')}
          {ti('अवलंबून व्यक्ती', 'Dependents', 'Avalambun', 'number')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <CheckGroup
            label={L('राहण्याच्या जागेचे स्वरूप', 'Property Type')}
            name={prefix + 'JageSwaarup'}
            options={jageOpts}
            mrOptions={mrJageOpts}
            data={data} setData={setData}
          />
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 12 }}>
          {ti('कालावधी (महिने)', 'Duration (Months)', 'Kalavadhi_m', 'number')}
          {ti('कालावधी (वर्षे)', 'Duration (Years)', 'Kalavadhi_v', 'number')}
          <Radio 
            label={L('वैवाहिक स्थिती', 'Marital Status')} 
            name={prefix + 'Vaivahik'} 
            options={maritalOpts} 
            mrOptions={mrMaritalOpts}
            data={data} setData={setData} 
          />
        </div>
      </div>

      <div className="section">
        <div className="section-title"><span>■</span> {L('नोकरी/व्यवसायाचा तपशील', 'Job/Business Details')}</div>
        <div className="field-grid cols-3">
          <Radio 
            label={L("नोकरी प्रकार", "Job Type")}
            name={prefix + "JobType"}
            options={lang === 'mr' ? ["नोकरी", "व्यवसाय"] : ["Job", "Business"]}
            mrOptions={["नोकरी", "व्यवसाय"]}
            data={data} setData={setData}
          />
          {ti('कंपनीचे नाव', 'Company Name', 'Company')}
          {ti('विभाग', 'Department', 'Vibhag')}
          {ti('हुद्दा', 'Designation', 'Hudda')}
          {ti('कर्मचारी कोड', 'Employee Code', 'EmpCode')}
        </div>
        <div className="field-grid cols-1" style={{ marginTop: 12 }}>
          <TA label={L('कंपनीचा पत्ता', 'Company Address')} name={prefix + 'CompanyPatta'} data={data} setData={setData} rows={1} />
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
          <Radio 
            label={L('उत्पन्न कालावधी', 'Income Period')} 
            name={prefix + 'KutumbType'} 
            options={incomeOpts} 
            mrOptions={mrIncomeOpts}
            data={data} setData={setData} 
          />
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

export default function EntryBlock({ prefix, data, setData, title, errors, lang }) {
  return <PersonBlock prefix={prefix} data={data} setData={setData} title={title} errors={errors} lang={lang} />;
}
