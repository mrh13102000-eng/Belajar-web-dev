// // // // let nilai = [70, 85, 60, 95, 75];

// // // // function nilaiUjian(nilai) {
// // // //   for (let i = 0; i < nilai.length; i++) {
// // // //     console.log(nilai[i]);
// // // //   }
// // // //   let tertinggi = nilai[0];
// // // //   for (let i = 0; i < nilai.length; i++) {
// // // //     if (nilai[i] > tertinggi) {
// // // //       tertinggi = nilai[i];
// // // //     }
// // // //   }
// // // //   console.log("Tertinggi:", tertinggi);
// // // //   terendah = nilai[0];
// // // //   for (let i = 0; i < nilai.length; i++) {
// // // //     if (nilai[i] < terendah) {
// // // //       terendah = nilai[i];
// // // //     }
// // // //   }
// // // //   console.log("Terendah:", terendah);
// // // // }

// // // // nilaiUjian(nilai);

// // // // let nilai = [70, 85, 60, 95, 75];
// // // // function nilaiUjian(nilai) {
// // // //   let tertinggi = nilai[0];
// // // //   let terendah = nilai[0];
// // // //   for (let i = 0; i < nilai.length; i++) {
// // // //     if (nilai[i] > tertinggi) {
// // // //       tertinggi = nilai[i];
// // // //     }
// // // //     if (nilai[i] < terendah) {
// // // //       terendah = nilai[i];
// // // //     }
// // // //     console.log(nilai[i]);
// // // //   }
// // // //   console.log("Tertinggi:", tertinggi);
// // // //   console.log("Terendah:", terendah);
// // // // }
// // // // nilaiUjian(nilai);

// // // // let mahasiswa = {
// // // //   nama: "Ridho",
// // // //   umur: 25,
// // // //   jurusan: "Teknik Kelistrikan"
// // // // }
// // // // console.log("Nama:", mahasiswa.nama);
// // // // console.log("Umur:", mahasiswa.umur);
// // // // console.log("Jurusan:", mahasiswa.jurusan);

// // // let mahasiswa = [
// // //   { nama: "Ridho", umur: 25, jurusan: "Teknik Kelistrikan" },
// // //   { nama: "Husen", umur: 22, jurusan: "Informatika" },
// // //   { nama: "Mamat", umur: 23, jurusan: "Elektro" },
// // // ];

// // // // Tampilkan semua nama pakai for loop!
// // // for (let i = 0; i < mahasiswa.length; i++) {
// // //   console.log("Nama:", mahasiswa[i].nama);
// // // }

// // let mahasiswa = [
// //   { nama: "Ridho", nilai: 85 },
// //   { nama: "Husen", nilai: 60 },
// //   { nama: "Mamat", nilai: 74 },
// //   { nama: "Siti", nilai: 55 },
// //   { nama: "Budi", nilai: 90 },
// // ];

// // function filterLulus(mahasiswa) {
// //   for (let i = 0; i < mahasiswa.length; i++) {
// //     if (mahasiswa[i].nilai >= 75) {
// //       console.log(mahasiswa[i].nama + " - Lulus");
// //     } else {
// //       console.log(mahasiswa[i].nama + " - Tidak Lulus");
// //     }
// //   }
// // }
// // filterLulus(mahasiswa);
// // // Expected output:
// // // Ridho - Lulus
// // // Mamat - Lulus
// // // Budi  - Lulus

// let mahasiswa = [
//   { nama: "Ridho", nilai: 85 },
//   { nama: "Husen", nilai: 60 },
//   { nama: "Mamat", nilai: 75 },
//   { nama: "Siti", nilai: 55 },
//   { nama: "Budi", nilai: 90 },
// ];

// function ringkasanKelas(mahasiswa) {
//   let totalMahasiswa = mahasiswa.length;
//   let jumlahLulus = 0;
//   let jumlahTidakLulus = 0;
//   let totalNilai = 0;

//   for (let i = 0; i < mahasiswa.length; i++) {
//     totalNilai += mahasiswa[i].nilai;
//     if (mahasiswa[i].nilai >= 75) {
//       jumlahLulus++;
//     } else {
//       jumlahTidakLulus++;
//     }
//   }

//   let rataRata = totalNilai / totalMahasiswa;

//   console.log("Total Mahasiswa: " + totalMahasiswa);
//   console.log("Lulus: " + jumlahLulus);
//   console.log("Tidak Lulus: " + jumlahTidakLulus);
//   console.log("Rata-rata: " + rataRata);
// }
// ringkasanKelas(mahasiswa);

// // Expected output:
// // Total Mahasiswa: 5
// // Lulus: 3
// // Tidak Lulus: 2
// // Rata-rata: 73

let mahasiswa = [
  { nama: "Ridho Pratama", nilai: 85 },
  { nama: "Husen Al", nilai: 60 },
  { nama: "Mamat Ridho", nilai: 75 },
  { nama: "Siti", nilai: 55 },
  { nama: "Budi", nilai: 90 },
];
function cariMahasiswa(mahasiswa, nama) {
  for (let i = 0; i < mahasiswa.length; i++) {
    if (mahasiswa[i].nama.toLowerCase().includes(nama.toLowerCase())) {
      console.log(
        "Ditemukan: " + mahasiswa[i].nama + " - Nilai: " + mahasiswa[i].nilai,
      );
    }
  }
}
cariMahasiswa(mahasiswa, "RiDhO");

// Expected output:
// Ditemukan: Ridho Pratama - Nilai: 85
// Ditemukan: Mamat Ridho - Nilai: 75
