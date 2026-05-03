/**
 * ============================================================================
 * ARITHMETIC CODING — Modul Inti Algoritma
 * ============================================================================
 *
 * File ini berisi implementasi lengkap algoritma Arithmetic Coding,
 * sebuah teknik kompresi data lossless yang bekerja berdasarkan prinsip
 * Teori Informasi (Information Theory).
 *
 * KONSEP DASAR:
 *   Arithmetic Coding merepresentasikan seluruh string input sebagai satu
 *   bilangan pecahan (floating-point) dalam interval [0, 1). Setiap karakter
 *   dalam string mempersempit interval tersebut berdasarkan probabilitas
 *   kemunculannya. Semakin sering sebuah karakter muncul, semakin besar
 *   porsi interval yang dialokasikan untuknya, sehingga karakter yang sering
 *   muncul membutuhkan lebih sedikit bit untuk direpresentasikan.
 *
 * ALUR KERJA:
 *   1. Hitung frekuensi & probabilitas setiap karakter  → calculateProbabilities()
 *   2. Bangun distribusi kumulatif (CDF)                → calculateCumulativeDistribution()
 *   3. Lakukan proses encoding (penyempitan interval)   → performArithmeticCoding()
 *   4. Fungsi wrapper yang menggabungkan semua langkah  → arithmeticCode()
 *
 * CATATAN:
 *   Implementasi ini menggunakan floating-point standar JavaScript (IEEE 754),
 *   sehingga untuk string yang sangat panjang, presisi numerik bisa menjadi
 *   masalah. Untuk keperluan produksi, biasanya digunakan aritmetika integer
 *   atau arbitrary-precision arithmetic.
 *
 * @module arithmeticCoding
 * @author Ernando Febrian
 */

/**
 * Menghitung frekuensi dan probabilitas kemunculan setiap karakter
 * dari string input yang diberikan.
 *
 * Fungsi ini merupakan langkah pertama dalam proses Arithmetic Coding.
 * Ia menghitung berapa kali setiap karakter muncul (frekuensi), lalu
 * membagi frekuensi tersebut dengan total panjang string untuk mendapatkan
 * probabilitas masing-masing karakter.
 *
 * CONTOH:
 *   Input: "aab"
 *   → frequencies:    { a: 2, b: 1 }
 *   → probabilities:  { a: 0.6667, b: 0.3333 }
 *   → characters:     ['a', 'b']  (diurutkan alfabet)
 *   → totalLength:    3
 *
 * @param {string} input - String yang akan dianalisis frekuensi karakternya
 * @returns {Object} Objek berisi:
 *   @returns {Object.<string, number>} frequencies    - Peta frekuensi: karakter → jumlah kemunculan
 *   @returns {Object.<string, number>} probabilities  - Peta probabilitas: karakter → P(karakter)
 *   @returns {string[]}                characters     - Array karakter unik, diurutkan secara alfabet
 *   @returns {number}                  totalLength    - Total panjang string input
 */
export const calculateProbabilities = (input) => {
    if (!input || input.length === 0) {
        return {
            frequencies: {},
            probabilities: {},
            characters: [],
            totalLength: 0,
        };
    }

    const frequencies = {};
    const totalLength = input.length;

    // Iterasi setiap karakter dan hitung frekuensinya.
    // Jika karakter belum ada di objek, inisialisasi dengan 0, lalu tambah 1.
    for (const char of input) {
        frequencies[char] = (frequencies[char] || 0) + 1;
    }

    // Hitung probabilitas setiap karakter:
    // P(karakter) = frekuensi_karakter / total_panjang_string
    const probabilities = {};
    Object.entries(frequencies).forEach(([char, freq]) => {
        probabilities[char] = freq / totalLength;
    });

    // Urutkan karakter secara alfabet untuk memastikan konsistensi
    // distribusi kumulatif. Urutan ini penting karena mempengaruhi
    // bagaimana interval [0, 1) dibagi antar karakter.
    const characters = Object.keys(frequencies).sort();

    return {
        frequencies,
        probabilities,
        characters,
        totalLength,
    };
};

/**
 * Membangun distribusi probabilitas kumulatif (Cumulative Distribution Function / CDF)
 * dari probabilitas karakter yang sudah dihitung sebelumnya.
 *
 * CDF menentukan rentang (range) dalam interval [0, 1) untuk setiap karakter.
 * Rentang ini digunakan pada proses encoding untuk mempersempit interval
 * secara bertahap.
 *
 * CONTOH:
 *   Jika probabilitas: { a: 0.6667, b: 0.3333 }
 *   Maka CDF-nya:
 *     a → [0.0000, 0.6667)  (Range_low = 0, Range_high = 0.6667)
 *     b → [0.6667, 1.0000)  (Range_low = 0.6667, Range_high = 1.0)
 *
 * VISUALISASI INTERVAL:
 *   0.0 ──────── a ────────── 0.6667 ───── b ───── 1.0
 *   |<────── P(a) = 0.667 ──────>|<── P(b) = 0.333 ──>|
 *
 * @param {Object.<string, number>} probabilities - Objek probabilitas setiap karakter
 * @param {string[]} characters - Array karakter unik yang sudah diurutkan alfabet
 * @returns {Object.<string, Object>} Distribusi kumulatif, dimana setiap karakter memiliki:
 *   @returns {number} Range_low    - Batas bawah interval karakter dalam [0, 1)
 *   @returns {number} Range_high   - Batas atas interval karakter dalam [0, 1)
 *   @returns {number} probability  - Probabilitas karakter itu sendiri, P(karakter)
 */
export const calculateCumulativeDistribution = (probabilities, characters) => {
    const cumulativeDistribution = {};

    // Variabel akumulator untuk melacak posisi kumulatif saat ini.
    // Dimulai dari 0 dan bertambah seiring setiap karakter diproses.
    let cumulativeProb = 0;

    characters.forEach((char) => {
        const prob = probabilities[char];

        // Setiap karakter mendapat rentang:
        //   [cumulativeProb, cumulativeProb + prob)
        // Range_low  = posisi awal rentang (inklusif)
        // Range_high = posisi akhir rentang (eksklusif)
        cumulativeDistribution[char] = {
            Range_low: cumulativeProb,
            Range_high: cumulativeProb + prob,
            probability: prob,
        };

        // Geser akumulator ke posisi berikutnya
        cumulativeProb += prob;
    });

    return cumulativeDistribution;
};

/**
 * Melakukan proses inti encoding Arithmetic Coding pada string input.
 *
 * Fungsi ini memproses setiap karakter satu per satu dari kiri ke kanan.
 * Pada setiap langkah, interval [low, high) dipersempit berdasarkan
 * rentang kumulatif karakter yang sedang diproses.
 *
 * RUMUS PENYEMPITAN INTERVAL (pada setiap langkah):
 *   range   = high - low
 *   newLow  = low + range × Range_low(karakter)
 *   newHigh = low + range × Range_high(karakter)
 *
 * CONTOH LANGKAH DEMI LANGKAH untuk "ab" dengan P(a)=0.667, P(b)=0.333:
 *   Awal:   [0.0, 1.0)
 *   Step 1 (a): [0.0 + 1.0×0.0, 0.0 + 1.0×0.667) = [0.0, 0.667)
 *   Step 2 (b): [0.0 + 0.667×0.667, 0.0 + 0.667×1.0) = [0.4449, 0.667)
 *   Kode akhir: (0.4449 + 0.667) / 2 = 0.5559
 *
 * Setiap langkah dicatat dalam intervalLog untuk keperluan visualisasi dan debugging.
 *
 * @param {string} input - String yang akan di-encode
 * @param {Object.<string, Object>} cumulativeDistribution - Distribusi kumulatif
 *   dari fungsi calculateCumulativeDistribution()
 * @returns {Object} Objek hasil encoding:
 *   @returns {Array<Object>} intervalLog - Array log setiap langkah penyempitan interval.
 *     Setiap entri berisi: { step, character, low, high, range, Range_low, Range_high }
 *   @returns {number|null}  finalCode   - Kode akhir (titik tengah interval final)
 *   @returns {number}       finalLow    - Batas bawah interval final
 *   @returns {number}       finalHigh   - Batas atas interval final
 */
export const performArithmeticCoding = (input, cumulativeDistribution) => {
    // Penanganan kasus kosong: jika input tidak valid, kembalikan hasil default
    if (!input || input.length === 0) {
        return {
            intervalLog: [],
            finalCode: null,
            finalLow: 0,
            finalHigh: 1,
        };
    }

    // Inisialisasi interval awal [0.0, 1.0)
    // Seluruh rentang bilangan real antara 0 dan 1
    let low = 0.0;
    let high = 1.0;
    let range = 1.0;
    const intervalLog = [];

    // Catat kondisi awal sebelum karakter pertama diproses (step 0)
    intervalLog.push({
        step: 0,
        character: 'START',
        low: low.toFixed(10),
        high: high.toFixed(10),
        range: range.toFixed(10),
    });

    // Proses setiap karakter dalam string input secara berurutan
    for (let i = 0; i < input.length; i++) {
        const char = input[i];

        // Ambil batas bawah (Range_low) dan batas atas (Range_high)
        // dari distribusi kumulatif untuk karakter saat ini
        const { Range_low, Range_high } = cumulativeDistribution[char];

        // Terapkan rumus penyempitan interval:
        //   newLow  = low_lama + range_lama × Range_low(karakter)
        //   newHigh = low_lama + range_lama × Range_high(karakter)
        // Ini efektif "men-zoom" ke bagian interval yang merepresentasikan
        // karakter saat ini, secara proporsional terhadap probabilitasnya.
        const newLow = low + range * Range_low;
        const newHigh = low + range * Range_high;
        range = newHigh - newLow;

        low = newLow;
        high = newHigh;

        // Catat detail langkah ini ke dalam log.
        // Semua nilai diformat ke 10 desimal untuk konsistensi tampilan.
        intervalLog.push({
            step: i + 1,
            character: char,
            low: low.toFixed(10),
            high: high.toFixed(10),
            range: range.toFixed(10),
            Range_low: Range_low.toFixed(10),
            Range_high: Range_high.toFixed(10),
        });
    }

    // Hitung kode akhir sebagai titik tengah (midpoint) dari interval final.
    // Titik tengah dipilih karena memberikan jarak maksimal dari kedua batas,
    // sehingga meminimalkan risiko kesalahan pembulatan.
    const finalCode = (low + high) / 2;

    return {
        intervalLog,
        finalCode,
        finalLow: low,
        finalHigh: high,
    };
};

/**
 * Fungsi utama (wrapper) yang menjalankan seluruh alur kerja Arithmetic Coding
 * secara lengkap dari awal hingga akhir.
 *
 * Fungsi ini menggabungkan tiga langkah utama:
 *   1. Menghitung frekuensi dan probabilitas karakter
 *   2. Membangun distribusi kumulatif (CDF)
 *   3. Melakukan proses encoding (penyempitan interval)
 *
 * PENGGUNAAN:
 *   const hasil = arithmeticCode("hello");
 *   console.log(hasil.finalCode);          // Kode akhir (angka desimal)
 *   console.log(hasil.probabilities);       // Probabilitas tiap karakter
 *   console.log(hasil.intervalLog);         // Log langkah-langkah encoding
 *
 * @param {string} input - String yang akan di-encode menggunakan Arithmetic Coding
 * @returns {Object} Objek hasil lengkap yang berisi:
 *   @returns {Object.<string, number>}   frequencies              - Frekuensi setiap karakter
 *   @returns {Object.<string, number>}   probabilities            - Probabilitas setiap karakter
 *   @returns {string[]}                  characters               - Daftar karakter unik (terurut)
 *   @returns {number}                    totalLength              - Panjang total string input
 *   @returns {Object.<string, Object>}   cumulativeDistribution   - Distribusi kumulatif (CDF)
 *   @returns {Array<Object>}             intervalLog              - Log langkah penyempitan interval
 *   @returns {number|null}               finalCode                - Kode akhir (titik tengah interval)
 *   @returns {number}                    finalLow                 - Batas bawah interval akhir
 *   @returns {number}                    finalHigh                - Batas atas interval akhir
 */
export const arithmeticCode = (input) => {
    // Langkah 1: Hitung frekuensi dan probabilitas setiap karakter
    const { frequencies, probabilities, characters, totalLength } =
        calculateProbabilities(input);

    // Penanganan kasus khusus: jika tidak ada karakter (input kosong),
    // kembalikan objek hasil dengan nilai default
    if (characters.length === 0) {
        return {
            frequencies,
            probabilities,
            characters,
            totalLength,
            cumulativeDistribution: {},
            intervalLog: [],
            finalCode: null,
            finalLow: 0,
            finalHigh: 1,
        };
    }

    // Langkah 2: Bangun distribusi kumulatif dari probabilitas yang sudah dihitung
    const cumulativeDistribution = calculateCumulativeDistribution(
        probabilities,
        characters
    );

    // Langkah 3: Lakukan proses encoding (penyempitan interval berulang)
    const { intervalLog, finalCode, finalLow, finalHigh } =
        performArithmeticCoding(input, cumulativeDistribution);

    // Kembalikan seluruh data hasil proses arithmetic coding
    return {
        frequencies,
        probabilities,
        characters,
        totalLength,
        cumulativeDistribution,
        intervalLog,
        finalCode,
        finalLow,
        finalHigh,
    };
};
