import React from 'react';
import { TI, TA, Radio, CheckGroup } from '../SharedComponents';
import { t, ts, tOpt, T } from '../HomeLoanTranslations';

// Marathi baseline options (for storage)
const MR = (key) => T.opts[key]?.mr || [];

export default function Step5({ data, setData, errors, lang = "mr" }) {
  const fi = (labelKey, name, type = 'text', extra = {}) => (
    <TI
      label={t(labelKey, lang)}
      name={name}
      data={data}
      setData={setData}
      type={type}
      error={errors[name]}
      required={name === 'vikretaNaav' || name === 'firmNaav'}
      {...extra}
    />
  );

  return (
    <div>
      <div className="hl-property-tabs">
        <button
          className={`hl-prop-tab ${data.propertyType === 'resale' ? 'active' : ''}`}
          onClick={() => setData(p => ({ ...p, propertyType: 'resale' }))}
        >
          {lang === 'en' ? 'A) Resale Purchase' : 'अ) रिसेल खरेदी'}
        </button>
        <button
          className={`hl-prop-tab ${data.propertyType === 'construction' ? 'active' : ''}`}
          onClick={() => setData(p => ({ ...p, propertyType: 'construction' }))}
        >
          {lang === 'en' ? 'B) Under Construction' : 'ब) बांधकाम सुरू'}
        </button>
      </div>

      {data.propertyType === 'resale' ? (
        <div>
          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('sellerProperty', lang)}</h3>
          </div>
          <div className="grid cols-3">
            {fi('vikretaNaav', 'vikretaNaav')}
            {fi('vikretaVay', 'vikretaVay', 'number')}
            {fi('housingNaav', 'housingNaav')}
          </div>
          <div className="grid cols-1" style={{ paddingTop: 0 }}>
            <TA label={t('milkatPatta', lang)} name="milkatPatta" data={data} setData={setData} rows={1} required />
          </div>
          
          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('propDesc', lang)}</h3>
          </div>
          <div className="grid cols-3">
            {fi('flatNo', 'flatNo')}
            {fi('manzala', 'manzala')}
            {fi('wing', 'wing')}
            {fi('plotNo', 'plotNo')}
            {fi('nagarSector', 'nagarSector')}
          </div>
          <div className="grid cols-3" style={{ paddingTop: 0 }}>
            {fi('rastyaNaav', 'rastyaNaav')}
            {fi('upnagar', 'upnagar')}
            {fi('jilha', 'jilha')}
            {fi('pinKodProp', 'pinKod')}
            {fi('housingRegi', 'housingRegi')}
          </div>
          <div className="grid cols-3" style={{ paddingTop: 0 }}>
            {fi('sabasadNo', 'sabasadNo')}
            {fi('sharesCert', 'sharesCert')}
            {fi('bhaagFrom', 'bhaagFrom')}
            {fi('bhaagTo', 'bhaagTo')}
            {fi('kshetrafal', 'kshetrafal', 'number')}
          </div>
          <div className="grid cols-1" style={{ paddingTop: 0 }}>
            <CheckGroup
              label={lang === 'en' ? 'Area Type' : 'क्षेत्रफळाचा प्रकार'}
              name="kshetraType"
              options={tOpt('kshetraType', lang)}
              mrOptions={MR('kshetraType')}
              data={data}
              setData={setData}
            />
          </div>

          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('borders', lang)}</h3>
          </div>
          <div className="grid cols-4">
            {fi('purvesi', 'purvesi')}
            {fi('pashchimesi', 'pashchimesi')}
            {fi('dakshinesi', 'dakshinesi')}
            {fi('uttaresi', 'uttaresi')}
          </div>

          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('buildingRec', lang)} / {ts('records&price', lang)}</h3>
          </div>
          <div className="grid cols-3">
            {fi('bandhamVarsh', 'bandhamVarsh')}
            {fi('surveNo', 'surveNo')}
            {fi('hissaNo', 'hissaNo')}
            {fi('gatNo', 'gatNo')}
            {fi('municipalNo', 'municipalNo')}
          </div>
          <div className="grid cols-4" style={{ paddingTop: 0 }}>
            <Radio label={t('ocMilale', lang)} name="ocMilale" options={tOpt('ocMilale', lang)} mrOptions={MR('ocMilale')} data={data} setData={setData} />
            {fi('ocDin', 'ocDin', 'date')}
            <Radio label={t('deedZale', lang)} name="deedZale" options={tOpt('deedZale', lang)} mrOptions={MR('deedZale')} data={data} setData={setData} />
            {fi('deedDin', 'deedDin', 'date')}
          </div>
          <div className="grid cols-3" style={{ paddingTop: 8 }}>
            {fi('ekunKharedi', 'ekunKharedi', 'number')}
            {fi('dilelRakkam', 'dilelRakkam', 'number')}
            {fi('deneBaki', 'deneBaki', 'number')}
            {fi('shasaki', 'shasaki', 'number')}
            {fi('bazarBhav', 'bazarBhav', 'number')}
          </div>
        </div>
      ) : (
        <div>
          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('constInfo', lang)}</h3>
          </div>
          <div className="grid cols-3">
            {fi('firmNaav', 'firmNaav')}
            <Radio label={lang === 'en' ? 'Plan Approved?' : 'प्लॅन मंजूर का?'} name="planManjur" options={tOpt('planManjur', lang)} mrOptions={MR('planManjur')} data={data} setData={setData} />
            {fi('bandhamSwaarup', 'bandhamSwaarup')}
            {fi('constKshetrafal', 'constKshetrafal', 'number')}
            <CheckGroup
              label={lang === 'en' ? 'Area Type' : 'क्षेत्रफळाचा प्रकार'}
              name="constKshetraType"
              options={tOpt('kshetraType', lang)}
              mrOptions={MR('kshetraType')}
              data={data}
              setData={setData}
            />
          </div>
          <div className="grid cols-1" style={{ paddingTop: 0 }}>
            <TA label={t('tarnPatta', lang)} name="tarnPatta" data={data} setData={setData} rows={1} />
          </div>

          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('constBorders', lang)}</h3>
          </div>
          <div className="grid cols-4">
            {fi('purvesi', 'constPurvesi')}
            {fi('pashchimesi', 'constPashchimesi')}
            {fi('dakshinesi', 'constDakshinesi')}
            {fi('uttaresi', 'constUttaresi')}
          </div>

          <div className="section-header">
            <div className="section-bar" />
            <h3>{ts('constRecords', lang)}</h3>
          </div>
          <div className="grid cols-3">
            {fi('constPlotNo', 'constPlotNo')}
            {fi('constSurveNo', 'constSurveNo')}
            {fi('constGatNo', 'constGatNo')}
            {fi('constHissaNo', 'constHissaNo')}
            {fi('constMunicipal', 'constMunicipalNo')}
          </div>
          <div className="grid cols-3" style={{ paddingTop: 0 }}>
            {fi('agreementDin', 'agreementDin', 'date')}
            {fi('stampDuty', 'stampDuty', 'number')}
            {fi('regRakkam', 'regRakkam', 'number')}
            {fi('constEkun', 'constEkunKharedi', 'number')}
            {fi('constDilel', 'constDilelRakkam', 'number')}
          </div>
          <div className="grid cols-1" style={{ paddingTop: 0 }}>
            {fi('constDene', 'constDeneBaki', 'number')}
          </div>
        </div>
      )}
    </div>
  );
}
