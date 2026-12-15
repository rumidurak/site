var sepet = JSON.parse(localStorage.getItem("durakTatliSepet") || "[]");
var odemeYontemi = "kapida";

function sepetKaydet() {
    localStorage.setItem("durakTatliSepet", JSON.stringify(sepet));
}

function paraFormat(tutar) {
    return tutar.toLocaleString("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " ₺";
}

function bildirimGoster(mesaj) {
    var b = document.getElementById("bildirim");
    if (!b) return;
    b.textContent = mesaj;
    b.style.display = "block";
    clearTimeout(window._bildirimSure);
    window._bildirimSure = setTimeout(function () {
        b.style.display = "none";
    }, 2400);
}

function sepetGuncelle() {
    var sayac = document.getElementById("sepet-sayac");
    var liste = document.getElementById("sepet-liste");
    var toplamEl = document.getElementById("sepet-toplam");

    if (sayac) sayac.textContent = sepet.length;
    if (!liste || !toplamEl) return;

    if (sepet.length === 0) {
        liste.innerHTML = '<p style="text-align:center; color:#666; margin-top:30px;">Sepetinizde henüz ürün yok.</p>';
        toplamEl.textContent = "0,00 ₺";
        return;
    }

    var html = "";
    var genelToplam = 0;

    for (var i = 0; i < sepet.length; i++) {
        var item = sepet[i];
        genelToplam += item.tutar;
        html += '<div class="sepet-oge">' +
            '<div class="sepet-oge-bilgi">' +
                '<strong>' + item.ad + '</strong>' +
                '<small>' + item.gram + ' gr &times; ' + paraFormat(item.kgFiyat) + '/Kg = <b>' + paraFormat(item.tutar) + '</b></small>' +
            '</div>' +
            '<button type="button" class="sepet-sil" onclick="sepettenSil(' + i + ')">Sil</button>' +
        '</div>';
    }

    liste.innerHTML = html;
    toplamEl.textContent = paraFormat(genelToplam);
}

function sepeteEkle(ad, kgFiyat, inputId) {
    var inputEl = document.getElementById(inputId);
    var gram = parseFloat(inputEl.value);

    if (!gram || gram <= 0) {
        bildirimGoster("Lütfen geçerli bir gramaj girin!");
        inputEl.focus();
        return;
    }

    var tutar = (kgFiyat / 1000) * gram;
    sepet.push({
        ad: ad,
        gram: gram,
        kgFiyat: kgFiyat,
        tutar: tutar
    });

    sepetKaydet();
    sepetGuncelle();
    bildirimGoster(ad + " (" + gram + " gr) sepete eklendi!");
}

function sepettenSil(index) {
    sepet.splice(index, 1);
    sepetKaydet();
    sepetGuncelle();
}

function sepetiBosalt() {
    sepet = [];
    sepetKaydet();
    sepetGuncelle();
}

function sepetAc() {
    document.getElementById("sepet-arka").style.display = "block";
    document.getElementById("sepet-panel").style.display = "flex";
}

function sepetKapat() {
    document.getElementById("sepet-arka").style.display = "none";
    document.getElementById("sepet-panel").style.display = "none";
}

function odemeSec(tip) {
    odemeYontemi = tip;
    var btnKapida = document.getElementById("btn-kapida");
    var btnKart = document.getElementById("btn-kart");
    var formKapida = document.getElementById("form-kapida");
    var formKart = document.getElementById("form-kart");

    if (tip === "kapida") {
        btnKapida.classList.add("secili");
        btnKart.classList.remove("secili");
        formKapida.style.display = "block";
        formKart.style.display = "none";
    } else {
        btnKart.classList.add("secili");
        btnKapida.classList.remove("secili");
        formKart.style.display = "block";
        formKapida.style.display = "none";
    }
}

function kartNoFormat(input) {
    var rakamlar = input.value.replace(/\D/g, "").substring(0, 16);
    var gruplar = rakamlar.match(/.{1,4}/g);
    input.value = gruplar ? gruplar.join(" ") : "";
}

function siparisOnayla() {
    if (sepet.length === 0) {
        bildirimGoster("Sepetiniz boş!");
        return;
    }

    if (odemeYontemi === "kapida") {
        var ad = document.getElementById("kapida-ad").value.trim();
        var tel = document.getElementById("kapida-tel").value.trim();
        var adres = document.getElementById("kapida-adres").value.trim();

        if (!ad || !tel || !adres) {
            bildirimGoster("Ad soyad, telefon ve adres girin!");
            return;
        }

        alert("Kapıda Ödeme siparişiniz alındı!\nTeslimat Adresi: " + adres);
    } else {
        var kIsim = document.getElementById("kart-isim").value.trim();
        var kNo = document.getElementById("kart-no").value.replace(/\s+/g, "");
        var kSkt = document.getElementById("kart-skt").value.trim();
        var kCvv = document.getElementById("kart-cvv").value.trim();
        var kAdres = document.getElementById("kart-adres").value.trim();

        if (!kIsim || kNo.length < 16 || kSkt.length < 4 || kCvv.length < 3 || !kAdres) {
            bildirimGoster("Kart bilgileri ve teslimat adresini girin!");
            return;
        }

        alert("Kredi Kartı ödemeniz onaylandı!\nTeslimat Adresi: " + kAdres);
    }

    sepet = [];
    sepetKaydet();
    sepetGuncelle();
    sepetKapat();
}

document.addEventListener("DOMContentLoaded", sepetGuncelle);