import React from 'react';
import { TI, TA, Radio, CheckGroup } from '../SharedComponents';
import { t, ts, tOpt, T } from '../HomeLoanTranslations';

// Marathi baseline options (for storage)
const MR = (key) => T.opts[key]?.mr || [];

export default function Step6({ data, setData, errors, lang = "mr" }) {
  const fi = (labelKey, name, type = 'text', extra = {}) => (
    <TI
      label={t(labelKey, lang)}
      name={name}
      data={data}
      setData={setData}
      type={type}
      error={errors[name]}
      required={name === 'busFirmNaav' || name === 'busSwaarup'}
      {...extra}
    />
  );

  return (
    <div>
      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('colProperty', lang)}</h3>
      </div>
      <div className="grid cols-1">
        {fi('colHousingNaav', 'colHousingNaav')}
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('colFlatNo', 'colFlatNo')}
        {fi('colManzala', 'colManzala')}
        {fi('colWing', 'colWing')}
        {fi('colPlotNo', 'colPlotNo')}
        {fi('colNagarSector', 'colNagarSector')}
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('colRastyaNaav', 'colRastyaNaav')}
        {fi('colUpnagar', 'colUpnagar')}
        {fi('colJilha', 'colJilha')}
        {fi('colPinKod', 'colPinKod')}
        {fi('colHousingRegi', 'colHousingRegi')}
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('colSabasadNo', 'colSabasadNo')}
        {fi('colSharesCert', 'colSharesCert')}
        {fi('colBhaagFrom', 'colBhaagFrom')}
        {fi('colBhaagTo', 'colBhaagTo')}
        {fi('colKshetrafal', 'colKshetrafal', 'number')}
        <div style={{ marginTop: 22 }}>
          <CheckGroup
            label={t('kshetraType', lang)}
            name="colKshetraType"
            options={tOpt('kshetraType', lang)}
            mrOptions={MR('kshetraType')}
            data={data}
            setData={setData}
          />
        </div>
        {fi('colBandhamVarsh', 'colBandhamVarsh')}
        {fi('colSurveNo', 'colSurveNo')}
        {fi('colHissaNo', 'colHissaNo')}
        {fi('colGatNo', 'colGatNo')}
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('colMunicipalNo', 'colMunicipalNo')}
        {fi('colShasaki', 'colShasaki', 'number')}
        {fi('colBazarBhav', 'colBazarBhav', 'number')}
      </div>

      <div className="grid cols-2" style={{ paddingTop: 0, gap: '20px' }}>
        <div className="grid cols-2" style={{ border: '1px solid #eee', padding: '10px', borderRadius: '4px' }}>
          <Radio label={t('colOcMilale', lang)} name="colOcMilale" options={tOpt('yesNo', lang)} mrOptions={MR('yesNo')} data={data} setData={setData} />
          {fi('colOcDin', 'colOcDin', 'date')}
        </div>
        <div className="grid cols-2" style={{ border: '1px solid #eee', padding: '10px', borderRadius: '4px' }}>
          <Radio label={t('colDeedZale', lang)} name="colDeedZale" options={tOpt('yesNo', lang)} mrOptions={MR('yesNo')} data={data} setData={setData} />
          {fi('colDeedDin', 'colDeedDin', 'date')}
        </div>
      </div>

      <div style={{ marginTop: 15, padding: '10px', background: '#f9f9f9', borderRadius: '4px' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#666' }}>{t('borders', lang)}</h4>
        <div className="grid cols-4">
          {fi('colPurvesi', 'colPurvesi')}
          {fi('colPashchimesi', 'colPashchimesi')}
          {fi('colDakshinesi', 'colDakshinesi')}
          {fi('colUttaresi', 'colUttaresi')}
        </div>
      </div>

      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('bizInfo', lang)}</h3>
      </div>
      <div className="grid cols-3">
        {fi('busSwaarup', 'busSwaarup')}
        {fi('busFirmNaav', 'busFirmNaav')}
        <Radio label={t('busParwane', lang)} name="busParwane" options={tOpt('busParwane', lang)} mrOptions={MR('busParwane')} data={data} setData={setData} />
        <Radio label={t('busNodani', lang)} name="busNodani" options={tOpt('busNodani', lang)} mrOptions={MR('busNodani')} data={data} setData={setData} />
        {fi('busSuruKelay', 'busSuruKelay', 'date')}
      </div>
      <div className="grid cols-1" style={{ paddingTop: 0 }}>
        <TA label={t('busPatta', lang)} name="busPatta" data={data} setData={setData} rows={1} />
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('busPin', 'busPin')}
        {fi('busTel', 'busTel')}
        {fi('busEmail', 'busEmail')}
        {fi('busPan', 'busPan')}
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('busGumasta', 'busGumasta')}
        {fi('busVikrikar', 'busVikrikar')}
        {fi('busVat', 'busVat')}
        {fi('busServiceTax', 'busServiceTax')}
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('busAnubhav', 'busAnubhav', 'number')}
        {fi('busEkunUtpanna', 'busEkunUtpanna', 'number')}
        {fi('busKharcha', 'busKharcha', 'number')}
        {fi('busNiwal', 'busNiwal', 'number')}
      </div>

      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('regularCustomers', lang)} / {ts('suppliers', lang)}</h3>
      </div>
      <div className="grid cols-2">
        {fi('customer1Naav', 'customer1Naav')}
        {fi('customer1Patta', 'customer1Patta')}
        {fi('customer2Naav', 'customer2Naav')}
        {fi('customer2Patta', 'customer2Patta')}
      </div>
      <div className="grid cols-2" style={{ paddingTop: 0 }}>
        {fi('supplier1Naav', 'supplier1Naav')}
        {fi('supplier1Patta', 'supplier1Patta')}
        {fi('supplier2Naav', 'supplier2Naav')}
        {fi('supplier2Patta', 'supplier2Patta')}
      </div>

      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('collateralInfo', lang)} / {ts('fixedAssets', lang)}</h3>
      </div>
      <div className="grid cols-1">
        <TA label={t('colTaranMahiti', lang)} name="colTaranMahiti" data={data} setData={setData} rows={1} />
      </div>
      {[1, 2, 3].map(n => (
        <div className="grid cols-3" key={n} style={{ borderBottom: '1px solid #f3f4f6', paddingTop: 0 }}>
          <TI label={`${n}) ${t('fixedAssetNaav', lang)}`} name={`fixedAsset${n}Naav`} data={data} setData={setData} />
          {fi('fixedAssetRakkam', `fixedAsset${n}Rakkam`, 'number')}
          {fi('fixedAssetBank', `fixedAsset${n}Bank`)}
          {fi('fixedAssetRemark', `fixedAsset${n}Remark`)}
        </div>
      ))}

      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('currentLoans', lang)}</h3>
      </div>
      {[1, 2].map(n => (
        <div key={n}>
          <div className="grid cols-3">
            <TI label={`${n}) ${t('loanBank', lang)}`} name={`loan${n}Bank`} data={data} setData={setData} />
            {fi('loanType', `loan${n}Type`)}
            {fi('loanLimit', `loan${n}Limit`, 'number')}
            {fi('loanBalance', `loan${n}Balance`, 'number')}
            {fi('loanEmi', `loan${n}Emi`, 'number')}
          </div>
          <div className="grid cols-1" style={{ paddingTop: 0, borderBottom: '1px solid #f3f4f6' }}>
            {fi('loanSecurity', `loan${n}Security`)}
          </div>
        </div>
      ))}
    </div>
  );
}
