import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getResults, SurveyResponse } from '../services/api';

export default function Keputusan() {
  const [data, setData] = useState<SurveyResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterNegeri, setFilterNegeri] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getResults();
        setData(result);
      } catch (err: any) {
        setError(err.message || 'Gagal memuat turun data.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Calculate summary
  const summary = useMemo(() => {
    const stats: Record<string, { schools: Set<string>, students: number }> = {};
    let totalSchools = new Set<string>();
    let totalStudents = 0;

    data.forEach(row => {
      const negeri = row['Negeri'] || 'Lain-lain';
      const kod = row['Kod Sekolah'] || row['Nama Sekolah'];
      const murid = Number(row['Anggaran Murid']) || 0;

      if (!stats[negeri]) {
        stats[negeri] = { schools: new Set(), students: 0 };
      }
      
      stats[negeri].schools.add(kod);
      stats[negeri].students += murid;
      
      totalSchools.add(kod);
      totalStudents += murid;
    });

    const sortedStats = Object.entries(stats).map(([negeri, stat]) => ({
      negeri,
      bilSekolah: stat.schools.size,
      jumlahMurid: stat.students
    })).sort((a, b) => b.jumlahMurid - a.jumlahMurid);

    return {
      byState: sortedStats,
      totalSekolah: totalSchools.size,
      totalMurid: totalStudents
    };
  }, [data]);

  // Filtered data for table
  const filteredData = useMemo(() => {
    return data.filter(row => {
      const matchSearch = (row['Nama Sekolah']?.toLowerCase() || '').includes(searchQuery.toLowerCase()) || 
                          (row['Kod Sekolah']?.toLowerCase() || '').includes(searchQuery.toLowerCase());
      const matchNegeri = filterNegeri ? row['Negeri'] === filterNegeri : true;
      return matchSearch && matchNegeri;
    });
  }, [data, searchQuery, filterNegeri]);

  const uniqueNegeri = Array.from(new Set(data.map(d => d['Negeri']).filter(Boolean))).sort();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
          <span>&larr;</span> Kembali ke Utama
        </Link>
        <h1 className="text-2xl font-bold text-slate-800">Keputusan Tinjauan</h1>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-100 text-center">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-sm font-medium transition-colors">Cuba Lagi</button>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-sm">
              <p className="text-blue-100 text-sm font-medium uppercase tracking-wider mb-1">Total Keseluruhan Sekolah</p>
              <p className="text-4xl font-bold">{summary.totalSekolah}</p>
            </div>
            <div className="bg-emerald-600 text-white rounded-2xl p-6 shadow-sm">
              <p className="text-emerald-100 text-sm font-medium uppercase tracking-wider mb-1">Total Keseluruhan Murid</p>
              <p className="text-4xl font-bold">{summary.totalMurid}</p>
            </div>
          </div>

          {/* Summary by State */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h2 className="text-lg font-bold text-slate-800">Ringkasan Mengikut Negeri</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-medium">Negeri</th>
                    <th className="px-6 py-4 font-medium text-right">Bilangan Sekolah</th>
                    <th className="px-6 py-4 font-medium text-right">Jumlah Murid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {summary.byState.length === 0 ? (
                    <tr><td colSpan={3} className="px-6 py-8 text-center text-slate-500">Tiada data</td></tr>
                  ) : summary.byState.map((stat, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-700">{stat.negeri}</td>
                      <td className="px-6 py-4 text-right text-slate-600">{stat.bilSekolah}</td>
                      <td className="px-6 py-4 text-right text-slate-600">{stat.jumlahMurid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Full Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-lg font-bold text-slate-800">Senarai Penuh</h2>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <input 
                  type="text" 
                  placeholder="Cari sekolah / kod..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64"
                />
                <select 
                  value={filterNegeri}
                  onChange={e => setFilterNegeri(e.target.value)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white w-full sm:w-auto"
                >
                  <option value="">Semua Negeri</option>
                  {uniqueNegeri.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-medium">Tarikh/Masa</th>
                    <th className="px-6 py-4 font-medium">Nama Sekolah</th>
                    <th className="px-6 py-4 font-medium">Kod</th>
                    <th className="px-6 py-4 font-medium">PPD</th>
                    <th className="px-6 py-4 font-medium">Negeri</th>
                    <th className="px-6 py-4 font-medium text-right">Murid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredData.length === 0 ? (
                    <tr><td colSpan={6} className="px-6 py-8 text-center text-slate-500">Tiada rekod dijumpai</td></tr>
                  ) : filteredData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-slate-500">{row.Timestamp ? new Date(row.Timestamp).toLocaleString('ms-MY') : '-'}</td>
                      <td className="px-6 py-4 font-medium text-slate-700">{row['Nama Sekolah']}</td>
                      <td className="px-6 py-4 text-slate-600">{row['Kod Sekolah']}</td>
                      <td className="px-6 py-4 text-slate-600">{row['PPD']}</td>
                      <td className="px-6 py-4 text-slate-600">{row['Negeri']}</td>
                      <td className="px-6 py-4 text-right font-medium text-slate-700">{row['Anggaran Murid']}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
