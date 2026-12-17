
document.addEventListener("DOMContentLoaded", () => {

    const kutu = document.getElementById("yuzuk-kutusu");
    const dokunmaYazisi = document.getElementById("dokunma-yazisi");
    const baslangicEkrani = document.getElementById("baslangic-ekrani");
    const anilarEkrani = document.getElementById("anilar-ekrani");

    if (!kutu || !baslangicEkrani || !anilarEkrani) return;


    // =====================================
    // KUTUNUN AÇILMASI
    // =====================================

    kutu.addEventListener("click", () => {

        if (kutu.classList.contains("aciliyor")) return;

        kutu.classList.add("aciliyor");

        if (dokunmaYazisi) {
            dokunmaYazisi.textContent = "Sana küçük bir sürprizim var... ❤️";
        }

        setTimeout(() => {

            baslangicEkrani.style.display = "none";
            anilarEkrani.hidden = false;

            // Anılar açılınca efektleri başlat
            silgiEfektiniBaslat();

        }, 1200);

    });


    // =====================================
    // KAYDIRDIKÇA FOTOĞRAFLARIN SİLİNMESİ
    // =====================================

    function silgiEfektiniBaslat() {

        const kartlar = document.querySelectorAll(".ani-kart");

        if (!kartlar.length) return;

        function animasyonuGuncelle() {

            const ekranYuksekligi = window.innerHeight;

            kartlar.forEach((kart) => {

                const konum = kart.getBoundingClientRect();

                // Kartın ekranın üst kısmına yaklaşma oranı
                const baslangic = ekranYuksekligi * 0.30;
                const bitis = ekranYuksekligi * 0.02;

                let ilerleme = (baslangic - konum.top) /
                    (baslangic - bitis);

                ilerleme = Math.max(0, Math.min(1, ilerleme));

                
                // Silgi kenarını daha yumuşak ve organik hale getir
                const silmeOrani = ilerleme * 100;

                kart.style.setProperty(
                    "--silme",
                    silmeOrani + "%"
                );

                kart.style.setProperty(
                    "--silgi-yumusaklik",
                    (12 + ilerleme * 18) + "px"
                );

                kart.style.setProperty(
                    "--silme",
                    silmeOrani + "%"
                );

            });

        }

        window.addEventListener("scroll", animasyonuGuncelle, {
            passive: true
        });

        window.addEventListener("resize", animasyonuGuncelle);

        animasyonuGuncelle();

    }

});
