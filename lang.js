// همه متن‌های سایت اینجاست. هر متن را در هر سه زبان عوض کنید.
const TEXT = {
  en: { home:"Home", games:"Games", news:"News", studio:"Studio", contact:"Contact", store:"Store",
        gameName:"GAME NAME", tagline:"A NEW GAME FROM RS GAMES", soon:"COMING SOON",
        gamesText:"Describe your game here.", newsText:"Latest studio news goes here.",
        studioText:"Tell people who you are.", rights:"© 2026 RS Games. All rights reserved." },
  fa: { home:"خانه", games:"بازی‌ها", news:"اخبار", studio:"استودیو", contact:"تماس", store:"فروشگاه",
        gameName:"اسم بازی", tagline:"بازی جدیدی از RS Games", soon:"به‌زودی",
        gamesText:"بازی خود را اینجا معرفی کنید.", newsText:"تازه‌ترین خبرهای استودیو اینجا قرار می‌گیرد.",
        studioText:"خودتان را معرفی کنید.", rights:"© ۲۰۲۶ RS Games. همه حقوق محفوظ است." },
  az: { home:"Ana səhifə", games:"Oyunlar", news:"Xəbərlər", studio:"Studiya", contact:"Əlaqə", store:"Mağaza",
        gameName:"OYUNUN ADI", tagline:"RS GAMES-DƏN YENİ OYUN", soon:"TEZLİKLƏ",
        gamesText:"Oyununuzu burada təsvir edin.", newsText:"Studiyanın son xəbərləri burada olacaq.",
        studioText:"Özünüz haqqında danışın.", rights:"© 2026 RS Games. Bütün hüquqlar qorunur." }
};

function setLang(l) {
  if (!TEXT[l]) l = "en";
  document.documentElement.lang = l;
  document.documentElement.dir = l === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = TEXT[l][e.dataset.t]);
  document.getElementById("lang").value = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
}

document.getElementById("lang").onchange = e => setLang(e.target.value);
let saved = "en";
try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
setLang(saved);
