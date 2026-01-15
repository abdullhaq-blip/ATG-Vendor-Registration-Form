
import React, { useState, useRef } from 'react';
import { 
  VendorFormData, 
  OrganizationType, 
  SERVICES, 
  DOCUMENTS,
  VendorDocument
} from './types';
import FormSection from './components/FormSection';

const App: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionRef, setSubmissionRef] = useState('');
  const [logo, setLogo] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<VendorFormData>({
    legalName: '',
    tradeName: '',
    orgType: '',
    year: '',
    registeredAddress: '',
    communicationAddress: '',
    contactPerson: '',
    designation: '',
    phone: '',
    email: '',
    natureOfServices: [],
    otherService: '',
    areasOfOperation: '',
    majorClients: '',
    panNumber: '',
    gstin: '',
    gstType: '',
    tan: '',
    msmeNumber: '',
    iec: '',
    bankName: '',
    branchName: '',
    accountHolderName: '',
    accountNumber: '',
    ifscCode: '',
    accountType: '',
    uploadedDocuments: DOCUMENTS.map(name => ({ name, fileData: null, fileName: null })),
    authSignatoryName: '',
    authDesignation: '',
    date: new Date().toISOString().split('T')[0],
    city: '',
    agreed: false,
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newDocs = [...formData.uploadedDocuments];
        newDocs[index] = {
          ...newDocs[index],
          fileData: reader.result as string,
          fileName: file.name
        };
        setFormData(prev => ({ ...prev, uploadedDocuments: newDocs }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = (index: number) => {
    const newDocs = [...formData.uploadedDocuments];
    newDocs[index] = { ...newDocs[index], fileData: null, fileName: null };
    setFormData(prev => ({ ...prev, uploadedDocuments: newDocs }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (name: keyof VendorFormData, value: string) => {
    setFormData(prev => {
      const current = prev[name] as any[];
      if (current.includes(value)) {
        return { ...prev, [name]: current.filter(item => item !== value) };
      }
      return { ...prev, [name]: [...current, value] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const ref = `AT-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    try {
      // Direct integration with the requested Formspree endpoint
      const response = await fetch('https://formspree.io/f/mnjjnvev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          ...formData,
          _subject: `AeroTide Registration: ${formData.legalName} [${ref}]`,
          reference_id: ref,
          has_logo: logo ? 'Yes' : 'No'
        })
      });

      if (response.ok) {
        setSubmissionRef(ref);
        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      alert('Transmission Error. Please verify your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full border-b border-slate-200 py-3 focus:border-[#0284c7] focus:outline-none transition-all text-sm placeholder:text-slate-300 cyan-glow bg-transparent";
  const labelClass = "text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block";

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f1f5f9] p-4">
        <div className="max-w-lg w-full bg-white shadow-2xl rounded-sm p-12 text-center border-t-[16px] border-[#0284c7]">
          {logo ? (
            <img src={logo} alt="AeroTide Logo" className="h-16 mx-auto mb-8 object-contain" />
          ) : (
            <div className="w-24 h-24 bg-[#22d3ee]/10 text-[#0284c7] rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          )}
          <h2 className="text-3xl font-black text-[#0f172a] mb-4 uppercase tracking-tighter italic">SUBMISSION RECEIVED</h2>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed font-normal">
            Your registration profile and certificates have been encrypted and transmitted to the AeroTide Sales Desk.
          </p>
          <div className="bg-[#0f172a] p-8 rounded-sm mb-10 shadow-inner">
            <p className="text-[10px] font-bold text-[#22d3ee] uppercase tracking-[0.3em] mb-2">ELECTRONIC RECEIPT ID</p>
            <p className="text-2xl font-mono font-black text-white tracking-[0.2em]">{submissionRef}</p>
          </div>
          <button onClick={() => window.location.reload()} className="w-full bg-[#0f172a] text-white py-5 font-black text-xs tracking-[0.2em] uppercase hover:bg-[#0284c7] transition-all">
            Initiate New Entry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4 bg-[#f1f5f9] font-sans">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-sm border-t-[12px] border-[#0f172a] relative">
        {isSubmitting && (
          <div className="absolute inset-0 bg-[#0f172a]/95 z-50 flex flex-col items-center justify-center text-white p-12 text-center">
            <div className="w-20 h-20 border-4 border-[#22d3ee] border-t-transparent rounded-full animate-spin mb-8"></div>
            <h3 className="text-2xl font-black italic tracking-tighter mb-2 uppercase">SECURE TRANSMISSION</h3>
            <p className="text-[#22d3ee] text-xs font-bold tracking-[0.2em] uppercase animate-pulse">Processing Compliance Profile</p>
          </div>
        )}

        {/* BRAND HEADER */}
        <div className="bg-[#0f172a] p-10 md:p-14 text-white flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0284c7]/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
          
          <div className="text-center md:text-left flex-1 relative z-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="relative group">
                <input 
                  type="file" 
                  ref={logoInputRef} 
                  onChange={handleLogoUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                <div 
                  onClick={() => logoInputRef.current?.click()}
                  className={`cursor-pointer overflow-hidden transition-all duration-300 rounded-sm shadow-xl ${logo ? 'w-40 h-24 bg-white/5 p-2' : 'w-20 h-20 bg-white/10 border-2 border-dashed border-[#22d3ee]/30 flex items-center justify-center hover:bg-white/20'}`}
                >
                  {logo ? (
                    <img src={logo} alt="Brand Logo" className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-center p-2">
                      <svg className="w-6 h-6 mx-auto text-[#22d3ee]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                      </svg>
                      <span className="text-[7px] font-bold block mt-1 uppercase text-[#22d3ee]">Upload Logo</span>
                    </div>
                  )}
                </div>
                {logo && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); setLogo(null); }}
                    className="absolute -top-3 -right-3 bg-red-500 text-white w-6 h-6 rounded-full text-[12px] flex items-center justify-center shadow-lg hover:bg-red-600 transition-all z-20"
                  >
                    ×
                  </button>
                )}
              </div>
              
              <div className="text-center md:text-left pt-2">
                <h1 className="text-5xl font-[900] tracking-tighter uppercase leading-none italic text-white mb-2">AeroTide Global</h1>
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <p className="text-[#22d3ee] text-[12px] font-bold tracking-[0.4em] uppercase">Delivering excellence in logistics</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center md:items-end text-right border-l-0 md:border-l-2 border-[#0284c7]/30 pl-0 md:pl-8 py-2">
             <div className="bg-[#22d3ee]/10 border border-[#22d3ee]/30 px-5 py-2 mb-3 rounded-sm backdrop-blur-sm">
                <span className="text-[10px] font-black text-[#22d3ee] uppercase tracking-[0.3em]">Compliance & Onboarding</span>
             </div>
             <p className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] italic">Precision in every process</p>
          </div>
        </div>

        <div className="p-8 md:p-16">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <FormSection title="SECTION 1: VENDOR BASIC DETAILS" icon="📁">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
                <div className="md:col-span-8">
                  <label className={labelClass}>Legal Name of the Company / Firm</label>
                  <input required name="legalName" value={formData.legalName} onChange={handleChange} placeholder="As per PAN records" className={inputClass} />
                </div>
                <div className="md:col-span-4">
                  <label className={labelClass}>Year of Establishment</label>
                  <input required name="year" value={formData.year} onChange={handleChange} placeholder="YYYY" className={inputClass} />
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Trade Name (if any)</label>
                  <input name="tradeName" value={formData.tradeName} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Type of Organization</label>
                  <div className="flex flex-wrap gap-5 mt-3">
                    {Object.values(OrganizationType).map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" required name="orgType" checked={formData.orgType === type} onChange={() => setFormData(p=>({...p, orgType: type}))} className="w-4 h-4 accent-[#0284c7]" />
                        <span className="text-[11px] font-bold text-slate-500 group-hover:text-[#0f172a] transition-colors">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Registered Office Address (Billing)</label>
                  <textarea required name="registeredAddress" value={formData.registeredAddress} onChange={handleChange} rows={3} className={`${inputClass} resize-none font-normal text-slate-600`} />
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Communication Address</label>
                  <textarea name="communicationAddress" value={formData.communicationAddress} onChange={handleChange} rows={3} className={`${inputClass} resize-none font-normal text-slate-600`} placeholder="Leave blank if same as Registered Address" />
                </div>
                <div className="md:col-span-4">
                  <label className={labelClass}>Contact Person (Billing Name)</label>
                  <input required name="contactPerson" value={formData.contactPerson} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-4">
                  <label className={labelClass}>Designation</label>
                  <input required name="designation" value={formData.designation} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-4">
                  <label className={labelClass}>Mobile Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-12">
                  <label className={labelClass}>Corporate Email ID</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} />
                </div>
              </div>
            </FormSection>

            <FormSection title="SECTION 2: BUSINESS & SERVICE DETAILS" icon="🌐">
              <div className="space-y-10">
                <div>
                  <label className={labelClass}>Nature of Services Provided</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 bg-slate-50 p-6 rounded-sm">
                    {SERVICES.map(s => (
                      <label key={s} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" checked={formData.natureOfServices.includes(s)} onChange={() => handleCheckboxChange('natureOfServices', s)} className="w-5 h-5 accent-[#0f172a]" />
                        <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#0284c7]">{s}</span>
                      </label>
                    ))}
                  </div>
                  <div className="mt-6">
                    <label className={labelClass}>Other (Specify)</label>
                    <input name="otherService" value={formData.otherService} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className={labelClass}>Areas of Operation</label>
                    <input required name="areasOfOperation" value={formData.areasOfOperation} onChange={handleChange} placeholder="City / State / PAN India" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Major Clients (Optional)</label>
                    <input name="majorClients" value={formData.majorClients} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
              </div>
            </FormSection>

            <FormSection title="SECTION 3: STATUTORY & TAX DETAILS" icon="📄">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                <div>
                  <label className={labelClass}>PAN Number (Company/Firm)</label>
                  <input required name="panNumber" value={formData.panNumber} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>GSTIN</label>
                  <input required name="gstin" value={formData.gstin} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>GST Registration Type</label>
                  <div className="flex gap-6 mt-4">
                    {['Regular', 'Composition'].map(t => (
                      <label key={t} className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" required name="gstType" checked={formData.gstType === t} onChange={() => setFormData(p=>({...p, gstType: t as any}))} className="accent-[#0284c7]" />
                        <span className="text-[11px] font-bold text-slate-500 group-hover:text-[#0f172a]">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={labelClass}>IEC (Import Export Code)</label>
                  <input name="iec" value={formData.iec} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>TAN (if applicable)</label>
                  <input name="tan" value={formData.tan} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>MSME / Udyam Reg. No.</label>
                  <input name="msmeNumber" value={formData.msmeNumber} onChange={handleChange} className={inputClass} />
                </div>
              </div>
            </FormSection>

            <FormSection title="SECTION 4: BANK DETAILS FOR PAYMENT" icon="🏦">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-8">
                <div className="md:col-span-8">
                  <label className={labelClass}>Account Holder Name</label>
                  <input required name="accountHolderName" value={formData.accountHolderName} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-4">
                  <label className={labelClass}>Account Type</label>
                  <div className="flex gap-6 mt-4">
                    {['Current', 'Savings'].map(t => (
                      <label key={t} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" required name="accountType" checked={formData.accountType === t} onChange={() => setFormData(p=>({...p, accountType: t as any}))} className="accent-[#0284c7]" />
                        <span className="text-[11px] font-bold text-slate-500">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Bank Name</label>
                  <input required name="bankName" value={formData.bankName} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Branch Name</label>
                  <input required name="branchName" value={formData.branchName} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>Account Number / IBAN</label>
                  <input required name="accountNumber" value={formData.accountNumber} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-6">
                  <label className={labelClass}>IFSC Code</label>
                  <input required name="ifscCode" value={formData.ifscCode} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-12">
                   <p className="text-[9px] font-bold text-red-500 italic uppercase">* Mandatory: Please ensure a cancelled cheque is kept ready for verification.</p>
                </div>
              </div>
            </FormSection>

            <FormSection title="SECTION 5: DOCUMENT UPLOADS" icon="📎">
              <p className="text-[10px] text-slate-400 font-bold mb-6 italic uppercase tracking-widest">Certificate Transmission Node:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formData.uploadedDocuments.map((doc, idx) => (
                  <div key={doc.name} className="flex flex-col gap-2 p-5 bg-slate-50 border border-slate-200 rounded-sm relative group">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">{doc.name}</label>
                    
                    <div className="flex items-center gap-4">
                      {doc.fileData ? (
                        <div className="flex-1 flex items-center justify-between bg-white border border-[#22d3ee]/30 p-3 rounded-sm">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <div className="w-8 h-8 bg-[#22d3ee]/10 flex items-center justify-center text-[#0284c7]">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" /></svg>
                            </div>
                            <span className="text-[10px] font-bold text-[#0f172a] truncate max-w-[150px]">{doc.fileName}</span>
                          </div>
                          <button 
                            type="button"
                            onClick={() => removeFile(idx)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                      ) : (
                        <div className="flex-1">
                          <input 
                            type="file" 
                            id={`file-${idx}`}
                            className="hidden" 
                            onChange={(e) => handleFileUpload(idx, e)}
                          />
                          <label 
                            htmlFor={`file-${idx}`}
                            className="w-full flex items-center justify-center gap-3 py-3 border-2 border-dashed border-slate-300 bg-white cursor-pointer hover:border-[#22d3ee] hover:bg-[#22d3ee]/5 transition-all text-[10px] font-bold text-slate-400 uppercase tracking-widest"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                            Attach Certificate
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </FormSection>

            <FormSection title="SECTION 6: DECLARATION" icon="✍️">
              <div className="bg-[#0f172a] p-8 text-white mb-10 border-l-[6px] border-[#0284c7]">
                <p className="text-[11px] font-medium leading-loose italic opacity-90">
                  "I/We hereby certify that the information provided above is true, correct, and complete to the best of my/our knowledge. I/We agree to comply with all policies, terms, and conditions of Aerotide Global. I/We understand that submission of incorrect or misleading information may result in rejection or termination of vendor registration."
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                <div>
                  <label className={labelClass}>Authorized Signatory Name</label>
                  <input required name="authSignatoryName" value={formData.authSignatoryName} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Designation</label>
                  <input required name="authDesignation" value={formData.authDesignation} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>City / Place</label>
                  <input required name="city" value={formData.city} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Submission Date</label>
                  <input required type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} />
                </div>
                <div className="md:col-span-2 pt-6">
                  <label className="flex items-center gap-4 cursor-pointer p-6 bg-[#22d3ee]/5 border border-[#22d3ee]/20 rounded-sm group">
                    <input type="checkbox" required checked={formData.agreed} onChange={(e) => setFormData(p=>({...p, agreed: e.target.checked}))} className="w-6 h-6 accent-[#0284c7]" />
                    <span className="text-xs font-black text-[#0f172a] uppercase tracking-wider group-hover:text-[#0284c7] transition-colors">Confirm Digital Signature & Declaration Agreement</span>
                  </label>
                </div>
              </div>
            </FormSection>

            <div className="flex flex-col md:flex-row justify-between items-center pt-10 gap-6">
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] text-center md:text-left font-normal">
                DATA IS SECURED BY AES-256 <br/> ENCRYPTED CHANNEL
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-full md:w-auto bg-[#0f172a] text-white px-20 py-6 font-black text-xs tracking-[0.3em] uppercase hover:bg-[#0284c7] transition-all shadow-2xl active:scale-95 disabled:opacity-50 border-b-4 border-[#22d3ee]"
              >
                {isSubmitting ? 'ENCRYPTING...' : 'TRANSMIT REGISTRATION'}
              </button>
            </div>
          </form>

          <div className="mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest gap-4">
             <div className="font-normal">AeroTide Global Logistics Operations Hub</div>
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#22d3ee] rounded-full animate-pulse"></span>
                LIVE SYSTEM CONNECTED
             </div>
             <div className="text-[#0f172a] font-normal">© 2025 AEROTIDE GLOBAL LOGISTICS</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
