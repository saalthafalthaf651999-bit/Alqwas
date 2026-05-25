/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import { 
  Settings, Save, RotateCcw, AlertOctagon, HelpCircle, 
  Trash2, FileJson, Check, Upload, ArrowUpRight 
} from 'lucide-react';

export const SettingsTax: React.FC = () => {
  const { settings, updateSettings, currentUser, triggerRestoreDatabase, getBackupPayload } = useERP();

  // Settings states
  const [vatPercent, setVatPercent] = useState<number>(settings.vatPercent);
  const [taxPercent, setTaxPercent] = useState<number>(settings.taxPercent);
  const [currencySymbol, setCurrencySymbol] = useState(settings.currencySymbol);

  // Layout properties
  const [shopName, setShopName] = useState(settings.shopName);
  const [shopPhone, setShopPhone] = useState(settings.shopPhone);
  const [shopTRN, setShopTRN] = useState(settings.shopTRN);
  const [shopAddress, setShopAddress] = useState(settings.shopAddress);
  const [shopEmail, setShopEmail] = useState(settings.shopEmail);
  const [warrantyNotice, setWarrantyNotice] = useState(settings.warrantyNotice);

  // Backup / Restore states
  const [backupSuccess, setBackupSuccess] = useState(false);
  const [restoreText, setRestoreText] = useState('');
  const [restoreError, setRestoreError] = useState<string | null>(null);
  const [restoreSuccess, setRestoreSuccess] = useState(false);

  // Handle Updates
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser?.role !== 'Admin') {
      alert('Security violation: Multi-system configuration edits are locked to CEO level.');
      return;
    }

    updateSettings({
      vatPercent,
      taxPercent,
      currencySymbol,
      shopName,
      shopPhone,
      shopTRN,
      shopAddress,
      shopEmail,
      warrantyNotice,
    });
    alert('Cyber-ERP System settings saved successfully.');
  };

  // Dump static database local payload to instant clipboard/file
  const handleDumpBackupJSON = () => {
    const payload = getBackupPayload();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Dubai_ERP_Backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);

    setBackupSuccess(true);
    setTimeout(() => setBackupSuccess(false), 3500);
  };

  // Restore database by parsing JSON text block
  const handleRestoreDatabase = (e: React.FormEvent) => {
    e.preventDefault();
    setRestoreError(null);
    setRestoreSuccess(false);

    if (currentUser?.role !== 'Admin') {
      alert('Bypassed: System database restoration requires administrator privileges.');
      return;
    }

    try {
      const parsed = JSON.parse(restoreText);
      const output = triggerRestoreDatabase(parsed);
      
      if (output) {
        setRestoreSuccess(true);
        setRestoreText('');
        alert('ERP Database recovered successfully from file backup payload.');
      } else {
        setRestoreError('Format alignment mismatch: Backup structures corrupt or missing keys.');
      }
    } catch (err: any) {
      setRestoreError(`Invalid JSON format: ${err.message}`);
    }
  };

  // Fast clear mockup database and reload mock defaults
  const handleFactoryResetDatabase = () => {
    if (currentUser?.role !== 'Admin') {
      alert('Unauthorized access: Full hard database factory wipeout restricted to CEOs.');
      return;
    }

    if (window.confirm("WARNING: Doing a hard warehouse restoration wipes OUT all sales receipts, IMEI inward stocks logbooks, custom customer profiles, and resets configurations. This process is permanent. Continue?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800/60 pb-5 font-sans">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Settings size={22} className="text-red-500" />
            <span>UAE REGULATORY SETTINGS & DATA RESTORE</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium">Bilingual VAT configurations, invoice headers & cryptographic backup protocols</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left configurations column options (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/40 p-5 md:p-8 rounded-2xl border border-slate-800 text-slate-300">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-6 border-b border-slate-800 pb-2">UAE Regional Trade tax & Shop details</h3>

          <form onSubmit={handleSaveSettings} className="space-y-5 text-xs font-medium">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Interactive Showroom Trading Title</label>
                <input
                  type="text"
                  required
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="e.g. AL QWAS AL ZAHABAI"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Dubai TRN Tax Account Code</label>
                <input
                  type="text"
                  required
                  value={shopTRN}
                  onChange={(e) => setShopTRN(e.target.value)}
                  placeholder="e.g. 100456123900003"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-white font-mono tracking-wider text-[#ef4444]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Customer Support Contact Number</label>
                <input
                  type="text"
                  required
                  value={shopPhone}
                  onChange={(e) => setShopPhone(e.target.value)}
                  placeholder="+971 4 333 4444"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Invoicing Email Coordinates</label>
                <input
                  type="email"
                  required
                  value={shopEmail}
                  onChange={(e) => setShopEmail(e.target.value)}
                  placeholder="info@alqwas.ae"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Physical Store Address Landmark</label>
              <input
                type="text"
                required
                value={shopAddress}
                onChange={(e) => setShopAddress(e.target.value)}
                placeholder="Showroom 12, Plaza De Mobile, Deera, Dubai, UAE"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-850">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Federal VAT (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={vatPercent}
                  onChange={(e) => setVatPercent(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-805 rounded-xl py-1.5 px-3 text-xs text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Local Customs Tax (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-805 rounded-xl py-1.5 px-3 text-xs text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Active currency</label>
                <input
                  type="text"
                  required
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-805 rounded-xl py-1.5 px-3 text-xs text-white font-bold"
                />
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Official Invoice Terms & Warranty Notice (English + Arabic)</label>
              <textarea
                rows={3}
                required
                value={warrantyNotice}
                onChange={(e) => setWarrantyNotice(e.target.value)}
                placeholder="Declare product checking limits / invoice returns terms..."
                className="w-full bg-slate-950 border border-slate-805 rounded-xl p-3 text-xs text-slate-300 focus:outline-none"
              />
            </div>

            <div className="pt-4 flex justify-between gap-4">
              {currentUser?.role === 'Admin' ? (
                <button
                  type="submit"
                  className="flex items-center justify-center gap-1.5 px-5 py-2.5 bg-red-650 hover:bg-red-600 text-white font-bold rounded-xl text-xs uppercase shadow-[0_0_15px_rgba(239,68,68,0.2)] tracking-wider cursor-pointer"
                >
                  <Save size={13} />
                  <span>Commit Regional configurations</span>
                </button>
              ) : (
                <span className="text-[11px] text-zinc-500 font-bold italic">Sales staff restricted from changing billing parameters.</span>
              )}
            </div>

          </form>
        </div>

        {/* Right Backup columns (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Widget 1: Direct JSON Database Backup */}
          <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <FileJson size={14} className="text-red-500" />
              <span>Data Security Backup</span>
            </h3>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">Export a single encryption JSON database files containing customer folders, stock lists, serial codes histories, and cash indices. Perfect for daily or offline backups.</p>
            
            <button
              onClick={handleDumpBackupJSON}
              className="w-full py-2 bg-slate-955 hover:bg-slate-800 border border-slate-800 text-white hover:text-red-400 rounded-xl text-xs font-bold uppercase transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Download ERP Backup JSON</span>
              <ArrowUpRight size={13} className="text-red-500" />
            </button>

            {backupSuccess && (
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-bold text-emerald-400 flex items-center justify-center gap-1 animate-pulse">
                <Check size={12} />
                <span>Backup downloaded successfully. Logged on storage ledger.</span>
              </div>
            )}
          </div>

          {/* Widget 2: Data Restore */}
          <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Upload size={14} className="text-yellow-500" />
              <span>Reconstruct DB Database</span>
            </h3>

            <form onSubmit={handleRestoreDatabase} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase block">Paste backup JSON payload block</label>
                <textarea
                  rows={4}
                  required
                  value={restoreText}
                  onChange={(e) => {
                    setRestoreError(null);
                    setRestoreSuccess(false);
                    setRestoreText(e.target.value);
                  }}
                  placeholder='{"branches":[], "products":[], "sales":[]}'
                  className="w-full bg-slate-950 border border-slate-805 rounded-xl p-2.5 text-[10px] font-mono text-slate-400 focus:outline-none placeholder-slate-800"
                />
              </div>

              {restoreError && (
                <div className="p-2.0 bg-red-500/5 border border-red-505/15 rounded text-[10px] text-red-400 font-bold leading-normal">
                  {restoreError}
                </div>
              )}

              {restoreSuccess && (
                <div className="p-2.0 bg-emerald-500/5 border border-emerald-505/15 rounded text-[10px] text-emerald-400 font-bold">
                  DATABASE OVERRIDE WORK COMPLETE. Systems synced.
                </div>
              )}

              <button
                type="submit"
                disabled={!restoreText || currentUser?.role !== 'Admin'}
                className="w-full py-2 bg-yellow-500/10 hover:bg-yellow-500/15 border border-yellow-505/20 text-yellow-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
              >
                Trigger Database override
              </button>
            </form>
          </div>

          {/* Widget 3: Dangerous Factory Wipes */}
          {currentUser?.role === 'Admin' && (
            <div className="bg-[#ef4444]/5 p-5 rounded-2xl border border-red-500/20 space-y-3">
              <div className="flex items-center gap-1 px-1 py-0.5 text-[#ef4444] text-xs font-extrabold uppercase tracking-widest">
                <AlertOctagon size={16} />
                <span>CRITICAL FACTORY RESTORE</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal font-sans font-medium">Instantly clears localStorage registries, resetting system state back to default mock catalogs. This process is immediate and irreversible.</p>
              
              <button
                type="button"
                onClick={handleFactoryResetDatabase}
                className="w-full py-2 bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs font-bold rounded-xl uppercase transition cursor-pointer"
              >
                FACTORY RESTORE WIPE
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
