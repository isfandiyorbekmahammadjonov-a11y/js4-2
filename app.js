// 1. (5/10) Ismlar ro'yxatini tartibga solish
// Sizga foydalanuvchilar ismlari yozilgan massiv berilgan. Massivning oxiriga yangi ism qo'shing (push), birinchi ismni o'chiring (shift) va massivda "Ali" ismi bor-yo'qligini tekshiring (includes).
// Metodlar: push, shift, includes
let ism = ["Vali", "Ali", "G'aybulla", "Tursunxon", "Sarvar"];
ism.push("Isfandiyor");
ism.shift();
ism.includes("Ali");
console.log(ism);
// 2. (5/10) Telegram guruhidagi navbat
// Guruhga 3 ta yangi a'zo qo'shildi (unshift). Keyin oxirgi qo'shilgan a'zo guruhdan chiqib ketdi (pop). Qolgan a'zolarni vergul bilan ajratilgan bitta qator (string) ko'rinishida chiqaring.
// Metodlar: unshift, pop, join
let name = [];
name.unshift("Asilbek");
name.unshift("Abdulloh");
name.unshift("Sobir");
name.pop();
let str = name.join(",");
console.log(str);
// 3. (6/10) Qidiruv tizimi
// Mahsulotlar ro'yxati berilgan: ['Apple', 'Banana', 'Orange', 'Apple', 'Kiwi']. Foydalanuvchi "Apple" mahsulotini qidirmoqda. "Apple" birinchi va oxirgi marta nechanchi indeksda turganini aniqlang.
// Metodlar: indexOf, lastIndexOf
let mahsulot = ["Apple", "Banana", "Orange", "Apple", "Kiwi"];
console.log(mahsulot.indexOf("Apple"));
console.log(mahsulot.lastIndexOf("Apple"));
// 4. (6/10) Ma'lumotlarni qismlarga ajratish
// Sizda 10 ta elementdan iborat massiv bor. Undan faqat o'rtadagi 4 ta elementni ajratib olib, yangi massivga saqlang (asl massiv o'zgarmasin).
// Metodlar: slice
let fudbol = [
  "Valverde",
  "Ronaldo",
  "Guller",
  "Pedri",
  "Yamal",
  "Rafinha",
  "Messi",
  "Bale",
  "Mbappe",
  "Rudiger",
];
let yulduz = fudbol.slice(3, 7);
console.log(fudbol);
console.log(yulduz);
// 5. (7/10) URL manzillar bilan ishlash
// Foydalanuvchi kiritgan string: "toshkent-samarqand-buxoro". Ushbu stringni chiziqchalar bo'yicha bo'lib massivga o'giring. Massivning 2-elementini (at) konsolga chiqaring.
// Metodlar: split, at
let string = "toshkent-samarqand-buxoro";
let arr = string.split("-");
console.log(arr.at(1), arr.at(-1));
// 6. (7/10) Bazalarni birlashtirish
// Ikkita turli do'kondagi mahsulotlar massivini bitta massivga birlashtiring. Hosil bo'lgan massivda "Non" mahsuloti borligini tekshiring va uning indeksini toping.
// Metodlar: concat, includes, indexOf
let dokon1 = ["Pamidor", "Bodirin", "Qalampir", "Baqlajon"];
let dokon2 = ["Kreshki", "Qurut", "Muzqaymoq", "Non"];
let bigDokon = dokon1.concat(dokon2);
console.log(bigDokon.includes("Non"));
console.log(bigDokon.indexOf("Non"));
// 7. (8/10) "Trash" (Savat) tizimi
// Sizda mahsulotlar savatchasi bor. Foydalanuvchi 3-indeksdagi mahsulotni o'chirib, o'rniga "Monitor" va "Klaviatura" qo'shmoqchi. Bunda massivning tarkibi o'zgarishi kerak.
// Metodlar: splice
let savat = ["Olma", "Banan", "Gilos", "Pishloq", "Sut"];
savat.splice(3, 1, "Monitor", "Klaviatura");
console.log(savat);
// 8. (8/10) Stringni teskari tartibda yozish
// Foydalanuvchi bitta so'z kiritadi (masalan: "Javascript"). Siz ushbu so'zning harflarini teskari tartibda chiqarishingiz kerak (Buning uchun avval massivga bo'lib, keyin birlashtirish kerak bo'ladi).
// Metodlar: split, join
let soz = "Javascript";
let teskari = soz.split("").reverse().join("");
console.log(teskari);
// 9. (9/10) Foydalanuvchi ID boshqaruvi
// Sizda ID raqamlardan iborat massiv bor. Foydalanuvchi yangi ID kiritadi. Agar bu ID massivda bo'lsa, "Bu ID allaqachon mavjud" deb chiqaring, agar yo'q bo'lsa, uni massiv oxiriga qo'shing.
// Metodlar: includes, push
let id = [12256, 40421, 28350, 12021, 90873];
let input = +prompt("Id kiriting:");
if (id.includes(input)) {
  console.log("Bu ID allaqachon mavjud");
} else {
  id.push(input);
  console.log(id);
}
// 10. (10/10) Murakkab tahrirlash
// Sizda quyidagi massiv bor: ['Yanvar', 'Fevral', 'Mart', 'Aprel'].

// Massiv o'rtasiga "Bahor" so'zini qo'shing.

// Massivning boshidan 2 ta elementni qirqib oling va yangi massivga oling.

// Yangi massivni eskisi bilan birlashtiring.

// Oxirgi natijani string ko'rinishida chiqaring.
// Metodlar: splice, slice, concat, join
let oy = ["Yanvar", "Fevral", "Mart", "Aprel"];
let fasl = oy.splice(0, 2);
oy.unshift("Bahor");
let jami = fasl.concat(oy);
console.log(oy);
console.log(fasl);
console.log(jami);
