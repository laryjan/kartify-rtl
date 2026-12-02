/*=====================
    Template Settings Js
==========================*/
document.addEventListener("DOMContentLoaded", () => {
    /* پاک‌سازی کلید rtl قدیمی (اگر از نسخه قبلی باقی مانده باشد) */
    localStorage.removeItem("rtl");

    /* اطمینان از RTL دائمی */
    document.documentElement.setAttribute("dir", "rtl");

    /* ساخت سوییچ تنظیمات (فقط دارک مود) */
    const langSwitch = document.createElement("div");
    langSwitch.className = "lang-switch";
    langSwitch.innerHTML = `
      <button id="darkBtn">Dark <i class="ri-moon-fill"></i></button>
    `;
    document.body.prepend(langSwitch);

    const darkBtn = document.getElementById("darkBtn");

    /* بازگردانی حالت دارک */
    if (localStorage.getItem("template") === "dark") {
        document.body.classList.add("dark");
        darkBtn.classList.add("active");
        darkBtn.innerHTML = `Light <i class="ri-sun-fill"></i>`;
    }

    /* تغییر حالت دارک / لایت */
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("template", "dark");
            darkBtn.classList.add("active");
            darkBtn.innerHTML = `Light <i class="ri-sun-fill"></i>`;
        } else {
            localStorage.setItem("template", "light");
            darkBtn.classList.remove("active");
            darkBtn.innerHTML = `Dark <i class="ri-moon-fill"></i>`;
        }
    });
});