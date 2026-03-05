/// <reference types="vite/client" />
export const GAS_URL = import.meta.env.VITE_GAS_URL;

export interface SurveyData {
  namaSekolah: string;
  kodSekolah: string;
  ppd: string;
  negeri: string;
  anggaranMurid: number;
  namaGpk: string;
  noTelGpk: string;
}

export interface SurveyResponse extends SurveyData {
  Timestamp: string;
  'Nama Sekolah': string;
  'Kod Sekolah': string;
  PPD: string;
  Negeri: string;
  'Anggaran Murid': number;
  'Nama GPK Kokurikulum': string;
  'No Telefon GPK Koku': string;
}

export async function submitSurvey(data: SurveyData): Promise<void> {
  console.log("Memulakan penghantaran ke GAS...");
  
  if (!GAS_URL) {
    console.error("Ralat: VITE_GAS_URL tidak ditakrifkan!");
    throw new Error("Konfigurasi ralat: URL Google Apps Script (VITE_GAS_URL) tidak dijumpai dalam tetapan Secrets.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // Tingkatkan ke 30 saat

  try {
    // Gunakan URLSearchParams untuk penghantaran yang lebih stabil dengan GAS (CORS-friendly)
    // Walaupun GAS boleh terima JSON, form-urlencoded selalunya lebih stabil untuk cross-origin
    const body = new URLSearchParams();
    Object.entries(data).forEach(([key, value]) => {
      body.append(key, value.toString());
    });

    console.log("Menghantar ke:", GAS_URL);
    
    const response = await fetch(GAS_URL, {
      method: 'POST',
      mode: 'cors',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Ralat Pelayan (${response.status}): ${response.statusText}`);
    }

    const result = await response.json();
    console.log("Respon diterima:", result);

    if (result.status !== 'success') {
      throw new Error(result.message || 'Pelayan memulangkan status ralat.');
    }
  } catch (err: any) {
    clearTimeout(timeoutId);
    console.error("Kegagalan penuh fetch:", err);
    
    if (err.name === 'AbortError') {
      throw new Error('Masa tamat (30s). Google Script tidak membalas. Sila pastikan Script telah di-deploy sebagai "Web App" dan akses set kepada "Anyone".');
    }
    
    if (err.message === 'Failed to fetch') {
      throw new Error('Ralat Rangkaian (Failed to fetch). Ini biasanya disebabkan oleh isu CORS atau URL Script yang salah/tidak aktif.');
    }
    
    throw new Error(`Ralat: ${err.message}`);
  }
}

export async function getResults(): Promise<SurveyResponse[]> {
  if (!GAS_URL) throw new Error("VITE_GAS_URL is not defined in environment variables.");

  const response = await fetch(`${GAS_URL}?action=list`);
  const result = await response.json();
  
  if (result.status !== 'success') {
    throw new Error(result.message || 'Failed to fetch results');
  }
  
  return result.data;
}
