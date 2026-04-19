let urunSayisi = Number(prompt("Toplam kaç farklı ürün gireceksiniz?"));
let sepetToplami = 0;

document.write("<h2>Alışveriş Sepeti</h2>");

for (let i = 1; i <= urunSayisi; i++) {
    let urunAdi = prompt(i + ". ürünün adını giriniz:");
    let urunFiyati = Number(prompt(i + ". ürünün fiyatını giriniz:"));
    let urunAdedi = Number(prompt(i + ". ürünün adedini giriniz:"));

    if (urunFiyati < 0) {
        alert("Ürün fiyatı 0'dan küçük olamaz!");
        i--;
        continue;
    }

    if (urunAdedi < 1) {
        alert("Ürün adedi 1'den küçük olamaz!");
        i--;
        continue;
    }

    let urunToplam = urunFiyati * urunAdedi;
    sepetToplami += urunToplam;

    document.write("Fiyatı " + urunFiyati + " TL olan " + urunAdi + "'dan " + urunAdedi + " adet alındı.<br>");
    document.write("Toplam bedel: " + urunToplam + " TL<br><br>");
}

document.write("<hr>");
document.write("Sepet Toplamı: " + sepetToplami + " TL<br>");

let indirimOrani = 0;

if (sepetToplami >= 1000) {
    indirimOrani = 10;
} else if (sepetToplami >= 500 && sepetToplami < 1000) {
    indirimOrani = 5;
} else {
    indirimOrani = 0;
}

let indirimTutari = sepetToplami * indirimOrani / 100;
let indirimliToplam = sepetToplami - indirimTutari;

document.write("İndirim Oranı: %" + indirimOrani + "<br>");
document.write("İndirim Tutarı: " + indirimTutari + " TL<br>");
document.write("<strong>İndirimli Sepet Toplamı: " + indirimliToplam + " TL</strong>");