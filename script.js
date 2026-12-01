// Контактные данные (меняются здесь):
const ADDR="Московская область, Балашиха, микрорайон Дзержинского, 20, 143914";
const INFO={address:ADDR,phone:"+7 (963) 633-29-58",tg:"https://t.me/bodryachino",mapUrl:"https://yandex.ru/maps/?text="+encodeURIComponent("Бодрячино, "+ADDR)};
const tel="tel:"+INFO.phone.replace(/[^+\d]/g,"");
const rows=[["Адрес",INFO.address||"на карточке в Яндекс Картах"],["Телефон",`<a href="${tel}">${INFO.phone}</a>`],["Telegram",`<a href="${INFO.tg}" target="_blank" rel="noopener">@bodryachino</a>`],["Будни","07:30–21:00"],["Выходные","09:00–21:00"]];
document.getElementById("info").innerHTML=rows.map(r=>`<div class="row"><span>${r[0]}</span><b>${r[1]}</b></div>`).join("");
const L=[`<a class="btn gold" href="${tel}">Позвонить</a>`,`<a class="btn" href="${INFO.tg}" target="_blank" rel="noopener">Telegram</a>`];
if(INFO.mapUrl)L.push(`<a class="btn" href="${INFO.mapUrl}" target="_blank" rel="noopener">Маршрут</a>`);
document.getElementById("links").innerHTML=L.join("");
document.getElementById("pimg").style.backgroundImage='url("'+document.querySelector(".gal img").src+'")';
