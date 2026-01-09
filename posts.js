



const postGrid = document.getElementById("post-grid");

//  ID VE KONTROL 
const urlParams = new URLSearchParams(window.location.search);
let userId = urlParams.get('userId');

// ID yoksa sorsun
if (!userId) {
    userId = prompt("Lütfen 1 ile 10 arasında bir sayı girin:");
}

// Kontrol Aşamas
const idSayisi = parseInt(userId); 

// Hata Kontrolü: Sayı değilse VEYA 1-10  dışındaysa
if (isNaN(idSayisi) || idSayisi < 1 || idSayisi > 10) {
    alert("Hatalı giriş! Sadece 1 ile 10 arasında verimiz var. Ana sayfaya yönlendiriliyorsunuz.");
    window.location.href = "index.html"; // Hatalıysa ana sayfaya gitsin
    alert("Geçersiz ID girişi."); 
}

//  VERİLERİ ÇEKME 
async function postlariGetir() {
    try {
        //console.log(`API'ye istek atılıyor: userId=${idSayisi}`); 
        
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${idSayisi}`);
        const posts = await response.json();

        console.log("Gelen Veri:", posts); 

        //  liste boşsa kullanıcıyı uyar
        if (posts.length === 0) {
            postGrid.innerHTML = `<h3 class="text-white text-center">Bu kullanıcıya ait gönderi bulunamadı!</h3>`;
            return;
        }

        posts.forEach(post => {
            postKartiOlustur(post);
        });

    } catch (error) {
        //console.error("HATA OLUŞTU:", error);
        alert("Veriler çekilirken bir hata oldu.");
    }
}

//  KART OLUŞTURMA 
function postKartiOlustur(post) {
    const div = document.createElement("div");
    div.className = "col-md-6 col-lg-4";

    div.innerHTML = `
        <div class="custom-card" style="min-height: 250px; padding: 20px;">
            <div class="card-body">
                <h5 class="card-title text-info mb-3" style="font-weight:bold;">
                    ${post.title}
                </h5>
                <p class="card-text text-light">
                    ${post.body}
                </p>
            </div>
        </div>
    `;

    postGrid.appendChild(div);
}

postlariGetir();