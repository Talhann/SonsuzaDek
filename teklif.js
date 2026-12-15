
// ======================================
// SONSUZA DEK ❤️
// EVLENME TEKLİFİ UYGULAMASI
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const kutu = document.getElementById("yuzuk-kutusu");

    if (!kutu) return;

    kutu.addEventListener("click", () => {

        // Kutu daha önce açıldıysa tekrar işlem yapma
        if (kutu.classList.contains("aciliyor")) return;

        // Kutu kapağını aç
        kutu.classList.add("aciliyor");

    });

});
