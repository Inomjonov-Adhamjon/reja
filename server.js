console.log('web serverni boshlash');
const express = require("express");
const res = require("express/lib/response");
const app = express();
const http = require("http");
const fs = require("fs");


let user;
fs.readFile("database/user.json", "utf-8", (err, data) => {
    if(err) {
        console.log("ERROR:", err);
    } else {
        user = JSON.parse(data);
    }
})

// 1-bosqich:  Kirish code

//     expressdan kirib kelayotgan malumotlarga bogliq bolgan codelar yoziladi
//  1, app.use() — middleware ulash methodi. Middleware request kelganda route’dan oldin ishlaydi.
//  2, express.urlencoded() — HTML <form> orqali kelgan ma’lumotlarni o‘qiydi va req.bodyga joylaydi.
//  3, extended: true — murakkabroq form ma’lumotlarini ham ishlashga ruxsat beradi. Odatda true ishlatiladi.
app.use(express.static("public"));                 //  bu har qanday browserdan kirib kelayotgan requestlar uchun public folderi ochiq degani
app.use(express.json());                          //   kirib kelayotgan json formatdagi datani objectga ogirib beradi va req.body ichiga joylaydi.
app.use(express.urlencoded({extended: true}));   // html dan form request orqali post qilinsa express serveri qabul qilib oladi, bu siz ignore qilinadi

// 2-bosqich: sessions code

// 3-bosqich: views code

// express uchun BSSR (Backend Server Side Rendering): bakend da frontend yasab clientga yuboriladi.
// backend da htl view yasash uchun ejs dan foydalaniladi
app.set("views", "views");      // app.set() — Express sozlamasini o‘rnatadi. EJS fayllari views papkasida ekanini aytadi:
app.set("view engine", "ejs");  // Bu Express’ga .ejs fayllarni template sifatida ishlatishni aytadi. EJS serverda HTML yaratishga yordam beradi.

// 4-bosqich: routing code, for routers

//   1, app.post() — POST requestlarni qabul qiladigan route methodi. 
//      Ko‘pincha form yuborish, ro‘yxatdan o‘tish yoki yangi ma’lumot yaratish uchun ishlatiladi.
//   2 "/create-item" — route URL
//   3 req — browser yoki client yuborgan request ma’lumotlari.
//   4 res — serverning clientga qaytaradigan javobi.
//   5 req.body — form yoki JSON orqali yuborilgan data.
//   6 res.json(...) — clientga JSON formatida javob yuboradi.
app.post("/create-item", (req, res) => {
    console.log(req.body);
    res.json({test: "success"})
})

//  7 app.get() — browser sahifani ochganda keladigan GET requestni qabul qiladi.
//  8 res.render("harid") — views/harid.ejs faylini HTMLga aylantirib browserga yuboradi. 
app.get('/', function (req, res) {
    res.render("harid");
});

// portfolio
app.get('/author', (req, res) => {
    res.render("author", { user: user });
});

// 9 server.listen() — serverni ishga tushiradi va belgilangan portda request kutadi.
const server = http.createServer(app);  //Node.js HTTP server yaratadi va barcha requestlarni Express appga topshiradi. Express’da soddaroq variant ham bor
let PORT = 3000;
server.listen(PORT, function() {
    console.log(`server is running on ${PORT}`);
}) 
