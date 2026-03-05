import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-6 sm:p-10 gap-6 border-b-4 border-orange-400 bg-gradient-to-r from-blue-50 to-white">
          <img 
            src="https://i.postimg.cc/c4WTczxt/Logo_SKSA.png" 
            alt="Logo SKSA" 
            className="h-24 sm:h-32 object-contain drop-shadow-md mix-blend-multiply"
          />
          <h1 className="text-xl sm:text-2xl font-extrabold text-center text-blue-900 leading-tight flex-1 uppercase tracking-tight">
            BORANG TINJAUAN KESUDIAN PENYERTAAN<br />
            EDUQUEST 2026: KUIZ UNIT BERUNIFORM<br />
            PERINGKAT KEBANGSAAN<br />
            <span className="text-orange-600">ANJURAN SK SUNGAI ABONG</span>
          </h1>
          <img 
            src="https://i.postimg.cc/BvxBDPvw/Logo_Unit_Koku.png" 
            alt="Logo Unit Koku" 
            className="h-24 sm:h-32 object-contain drop-shadow-md mix-blend-multiply"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 flex flex-col items-center">
          <img 
            src="https://i.postimg.cc/jqQq9xDF/Logo_Edu_Quest_2026.jpg" 
            alt="Logo Eduquest 2026" 
            className="h-40 sm:h-56 object-contain mb-10 rounded-2xl shadow-lg border-2 border-blue-100 mix-blend-multiply"
          />
          
          <div className="max-w-none text-justify text-sm sm:text-base leading-relaxed text-slate-700 mb-10 space-y-6">
            <h2 className="font-bold underline text-center text-lg sm:text-2xl text-blue-800 mb-8 uppercase">
              MAKLUMAN TINJAUAN PENYERTAAN
            </h2>
            
            <p>
              BORANG TINJAUAN INI BERTUJUAN UNTUK MENDAPATKAN MAKLUMAT AWAL KESEDIAAN PIHAK SEKOLAH BAGI MENYERTAI EDUQUEST 2026: KUIZ BADAN BERUNIFORM PERINGKAT KEBANGSAAN ANJURAN SEKOLAH KEBANGSAAN SUNGAI ABONG.
            </p>

            <p>
              KUIZ INI AKAN DILAKSANAKAN SECARA DALAM TALIAN PADA 9 MEI 2026. PENDAFTARAN RASMI AKAN DIEDARKAN SELEPAS PIHAK PENGANJUR MEMPEROLEH SURAT KELULUSAN DARIPADA BAHAGIAN SUKAN, KOKURIKULUM DAN KESENIAN (BSKK), KEMENTERIAN PENDIDIKAN MALAYSIA.
            </p>

            <p>
              UNTUK MAKLUMAN AWAL, YURAN PENYERTAAN SEBANYAK RM10.00 AKAN DIKENAKAN BAGI SETIAP ORANG MURID YANG MENDAFTAR. PROSES PENDAFTARAN AKAN DIBUAT OLEH PIHAK SEKOLAH MELALUI SEORANG GURU PENGIRING YANG DILANTIK.
            </p>

            <p>
              MAKLUMAT YANG DIPEROLEH MELALUI TINJAUAN INI AMAT PENTING BAGI PIHAK PENGANJUR UNTUK TUJUAN PEMBENTANGAN KEPADA PEGAWAI YANG BERKENAAN, KHUSUSNYA BERKAITAN SENARAI SEKOLAH YANG BERMINAT UNTUK MENGAMBIL BAHAGIAN DALAM EDUQUEST 2026.
            </p>

            <p className="font-bold text-blue-900 border-l-4 border-orange-500 pl-4 py-2 bg-orange-50">
              LENGKAPKAN BORANG TINJAUAN INI SEBELUM 3 APRIL 2026.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <Link 
              to="/form" 
              className="flex-1 sm:flex-none text-center bg-blue-700 hover:bg-blue-800 text-white font-bold py-5 px-12 rounded-2xl transition-all shadow-lg hover:shadow-blue-200 hover:-translate-y-1 text-lg"
            >
              ISI TINJAUAN
            </Link>
            <Link 
              to="/keputusan" 
              className="flex-1 sm:flex-none text-center bg-white hover:bg-orange-50 text-orange-700 border-2 border-orange-400 font-bold py-5 px-12 rounded-2xl transition-all shadow-md hover:shadow-orange-100 hover:-translate-y-1 text-lg"
            >
              KEPUTUSAN TINJAUAN
            </Link>
          </div>
        </div>
      </div>
      
      <footer className="mt-8 text-center text-slate-400 text-xs space-y-1">
        <p>&copy; 2026 EduQuest</p>
        <p>HAK MILIK UNIT KOKURIKULUM SK SG ABONG. MODERATOR ACAP GARANG & BOBO KACAK</p>
      </footer>
    </div>
  );
}
