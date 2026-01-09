
let biodata = document.getElementById("biodata");
const nama = "Arifin";
let umur = 20;

function generateBioData() {
    let generasi;
    if (umur > 10 && umur < 18) {
        generasi = "Remaja";
    }else if (umur >= 18 && umur < 30) {
        generasi = "Dewasa";
    }else if (umur >= 30) {
        generasi = "Tua";
    }else if (umur > 2 && umur <= 10) {
        generasi = "Anak-anak";
    }else {
        generasi = "Bayi";
    }
    return biodata.innerHTML = "<h3>Nama Lengkap : " + nama + "</h3><h3>Umur : " + umur + " Tahun</h3><h3>Generasi : " + generasi + "</h3>";
}

console.log(nama);
console.log(umur);

generateBioData();;