import { useState, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { submitSurvey, SurveyData } from '../services/api';

const NEGERI_LIST = [
  'Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang',
  'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor',
  'Terengganu', 'W.P. Kuala Lumpur', 'W.P. Putrajaya', 'W.P. Labuan'
];

export default function FormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<SurveyData>({
    namaSekolah: '',
    kodSekolah: '',
    ppd: '',
    negeri: '',
    anggaranMurid: 0,
    namaGpk: '',
    noTelGpk: ''
  });

  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'anggaranMurid' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Honeypot check
    if (honeypot) {
      setError('Spam detected.');
      return;
    }

    // Validation
    if (!formData.namaSekolah || !formData.kodSekolah || !formData.ppd || !formData.negeri || !formData.namaGpk || !formData.noTelGpk) {
      setError('Sila lengkapkan semua ruang yang diwajibkan.');
      return;
    }

    if (formData.anggaranMurid < 0) {
      setError('Anggaran murid mestilah nombor positif.');
      return;
    }

    // Phone number validation: strip spaces, check if starts with +60 or 01
    const cleanPhone = formData.noTelGpk.replace(/\s+/g, '');
    if (!/^(\+?6?01|01)\d{7,9}$/.test(cleanPhone)) {
      setError('Sila masukkan nombor telefon yang sah (contoh: 0123456789 atau +60123456789).');
      return;
    }

    setLoading(true);
    try {
      // Convert all text fields to uppercase before submission
      const upperData: SurveyData = {
        namaSekolah: formData.namaSekolah.toUpperCase(),
        kodSekolah: formData.kodSekolah.toUpperCase(),
        ppd: formData.ppd.toUpperCase(),
        negeri: formData.negeri.toUpperCase(),
        anggaranMurid: formData.anggaranMurid,
        namaGpk: formData.namaGpk.toUpperCase(),
        noTelGpk: cleanPhone
      };

      await submitSurvey(upperData);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Ralat berlaku semasa menghantar borang. Sila cuba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-8 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Terima Kasih!</h2>
          <p className="text-slate-600 mb-8">Borang tinjauan anda telah berjaya dihantar.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors">
              Kembali ke Utama
            </Link>
            <Link to="/keputusan" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors">
              Lihat Keputusan
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
          <span>&larr;</span> Kembali ke Utama
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">Borang Tinjauan Penyertaan</h1>
          <p className="text-slate-500 mt-2 text-sm">Sila lengkapkan semua maklumat di bawah.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">
              {error}
            </div>
          )}

          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input type="text" id="website" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nama Sekolah <span className="text-red-500">*</span></label>
              <input required type="text" name="namaSekolah" value={formData.namaSekolah} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Contoh: SK Sungai Abong" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Kod Sekolah <span className="text-red-500">*</span></label>
                <input required type="text" name="kodSekolah" value={formData.kodSekolah} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Contoh: JBA1234" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">PPD <span className="text-red-500">*</span></label>
                <input required type="text" name="ppd" value={formData.ppd} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Contoh: Muar" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Negeri <span className="text-red-500">*</span></label>
              <select required name="negeri" value={formData.negeri} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white">
                <option value="" disabled>Pilih Negeri</option>
                {NEGERI_LIST.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Anggaran Bilangan Murid Yang Akan Menyertai <span className="text-red-500">*</span></label>
              <input required type="number" min="0" name="anggaranMurid" value={formData.anggaranMurid || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="0" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nama GPK Kokurikulum <span className="text-red-500">*</span></label>
              <input required type="text" name="namaGpk" value={formData.namaGpk} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Nama penuh GPK" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">No Telefon GPK Koku <span className="text-red-500">*</span></label>
              <input required type="tel" name="noTelGpk" value={formData.noTelGpk} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Contoh: 0123456789" />
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3.5 px-8 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Menghantar...
                </>
              ) : 'HANTAR TINJAUAN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
