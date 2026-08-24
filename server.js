console.log('web serverni boshlash');
const express = require("express");
const app = express();
const http = require("http")

// 1-bosqich:  Kirish code
//     expressdan kirib kelayotgan malumotlarga bogliq bolgan codelar yoziladi
app.use(express.static("public"));                 //  bu har qanday browserdan kirib kelayotgan requestlar uchun public folderi ochiq degani
app.use(express.json());                          //   kirib kelayotgan json formatdagi datani objectga ogirib beradi
app.use(express.urlencoded({extended: true}));   // html dan form request orqali post qilinsa express serveri qabul qilib oladi, bu siz ignore qilinadi

// 2-bosqich: sessions code

// 3-bosqich: views code
// express uchun BSSR (Backend Server Side Rendering): bakend da frontend yasab clientga yuboriladi.
// backend da htl view yasash uchun ejs dan foydalaniladi
app.set("views", "views");
app.set("view engine", "ejs");

// 4-bosqich: routing code
// for routers
app.post("/create-item", (req, res) => {
    console.log(req.body);
    res.json({test: "success"})
})


app.get('/', function (req, res) {
    res.render("harid");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function() {
    console.log(`server is running on ${PORT}`);
}) 
