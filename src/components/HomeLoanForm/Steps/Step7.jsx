import React from 'react';
import { TI, TA, Radio } from '../SharedComponents';
import { t, ts, tOpt, T } from '../HomeLoanTranslations';

const MR = (key) => T.opts[key]?.mr || [];

export default function Step7({ data, setData, errors, lang = "mr" }) {
  const fi = (labelKey, name, type = 'text', extra = {}) => (
    <TI
      label={t(labelKey, lang)}
      name={name}
      data={data}
      setData={setData}
      type={type}
      error={errors[name]}
      required={name === 'vimaNaav'}
      {...extra}
    />
  );

  const updateTable = (field, index, key, value) => {
    const updated = [...(data[field] || [])];
    updated[index] = { ...updated[index], [key]: value };
    setData(p => ({ ...p, [field]: updated }));
  };

  const hasLoan = data.vimKarj === 'होय' || data.vimKarj === 'Yes';

  return (
    <div key={6}>
      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('lifeInsurance', lang)}</h3>
      </div>
      <div className="grid cols-3">
        {fi('vimaNaav', 'vimaNaav')}
        {fi('vimaPolicy', 'vimaPolicy')}
        {fi('vimaFrom', 'vimaFrom', 'date')}
        {fi('vimaTo', 'vimaTo', 'date')}
        {fi('vimaRakkam', 'vimaRakkam', 'number')}
      </div>
      <div className="grid cols-1" style={{ paddingTop: 0 }}>
        <TA label={t('vimaPatta', lang)} name="vimaPatta" data={data} setData={setData} rows={1} />
      </div>
      <div className="grid cols-3" style={{ paddingTop: 0 }}>
        {fi('vimaHapta', 'vimaHapta', 'number')}
        <Radio label={t('vimaHaptaType', lang)} name="vimaHaptaType" options={tOpt('vimaHaptaType', lang)} mrOptions={MR('vimaHaptaType')} data={data} setData={setData} />
        <Radio label={t('vimKarj', lang)} name="vimKarj" options={tOpt('yesNo', lang)} mrOptions={MR('yesNo')} data={data} setData={setData} />
        {hasLoan && fi('vimKarjBank', 'vimKarjBank')}
        {hasLoan && fi('vimKarjRakkam', 'vimKarjRakkam', 'number')}
      </div>
      {hasLoan && (
        <div className="grid cols-2" style={{ paddingTop: 0 }}>
          {fi('vimKarjDin', 'vimKarjDin', 'date')}
          {fi('vimShillak', 'vimShillak', 'number')}
        </div>
      )}

      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('incomeTax', lang)} / {ts('profTax', lang)}</h3>
      </div>
      <div className="grid cols-1">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div className="grid cols-2" style={{ padding: '0 0 12px 0' }}>
              {fi('panNo', 'panNo')}
              {fi('taxSuru', 'taxSuru')}
            </div>
            <table className="tax-table">
              <thead>
                <tr>
                  <th>{t('fyLabel', lang)}</th>
                  <th>{t('itAmtLabel', lang)}</th>
                  <th>{t('payDateLabel', lang)}</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2].map(i => {
                  const row = (data.taxRows || [])[i] || { varsha: '', rakkam: '', dinank: '' };
                  return (
                    <tr key={i}>
                      <td><input value={row.varsha} onChange={e => updateTable('taxRows', i, 'varsha', e.target.value)} placeholder="YYYY-YY" /></td>
                      <td><input type="number" value={row.rakkam} onChange={e => updateTable('taxRows', i, 'rakkam', e.target.value)} /></td>
                      <td><input type="date" value={row.dinank} onChange={e => updateTable('taxRows', i, 'dinank', e.target.value)} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div>
            <div className="grid cols-2" style={{ padding: '0 0 12px 0' }}>
              {fi('ptNo', 'ptNo')}
              {fi('ptSuru', 'ptSuru')}
            </div>
            <table className="tax-table">
              <thead>
                <tr>
                  <th>{t('fyLabel', lang)}</th>
                  <th>{t('ptAmtLabel', lang)}</th>
                  <th>{t('payDateLabel', lang)}</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2].map(i => {
                  const row = (data.ptRows || [])[i] || { varsha: '', rakkam: '', dinank: '' };
                  return (
                    <tr key={i}>
                      <td><input value={row.varsha} onChange={e => updateTable('ptRows', i, 'varsha', e.target.value)} placeholder="YYYY-YY" /></td>
                      <td><input type="number" value={row.rakkam} onChange={e => updateTable('ptRows', i, 'rakkam', e.target.value)} /></td>
                      <td><input type="date" value={row.dinank} onChange={e => updateTable('ptRows', i, 'dinank', e.target.value)} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="section-header">
        <div className="section-bar" />
        <h3>{ts('insuranceInfo', lang)} / {ts('otherInfo', lang)}</h3>
      </div>
      <div className="grid cols-2">
        <TA label={t('insuranceDetails', lang)} name="insuranceDetails" data={data} setData={setData} rows={2} />
        <TA label={t('otherDetails', lang)} name="otherDetails" data={data} setData={setData} rows={2} />
      </div>
    </div>
  );
}
