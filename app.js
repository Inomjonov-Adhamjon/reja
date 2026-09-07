console.log('web serverni boshlash');
const express = require("express");
const app = express();


//MongoDB connect
const db = require("./server").db();
const mongodb = require("mongodb");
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
    console.log("user entered /create-item")
    console.log(req.body);
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
        console.log(data.ops)
        res.json(data.ops[0]);
    });
});

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne({_id: new mongodb.ObjectId(id)}, function (err, data) {
        res.json({state: "succes"})
    });
});

app.post("/edit-item", (req, res) => {
    const data = req.body;
    console.log("edit:", data);
    db.collection("plans").findOneAndUpdate(
        {_id: new mongodb.ObjectId(data.id)}, 
        {$set: {reja: data.new_input}},
        function (err, data) {
            res.json({state: "succes"});
        }
    );
});

app.post("/delete-all", (req,res) => {
    if (req.body.delete_all) {
        db.collection("plans").deleteMany(function () {
            res.json({state: "all plans are deleted"})
        });
    };
});

//  7 app.get() — browser sahifani ochganda keladigan GET requestni qabul qiladi.
//  8 res.render("harid") — views/harid.ejs faylini HTMLga aylantirib browserga yuboradi. 
app.get('/', function (req, res) {
    console.log("user entered /")
    db.collection("plans")
    .find()
    .toArray((err, data) => {
        if (err) {
            console.log(err);
            res.end("something went wrong");
        } else {
            // console.log(data);
            res.render("rejalar", { items: data });
        }
    });
});

module.exports = app;

