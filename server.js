const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://inomadam3_db_user:SaFnhaWGEnlsM3Sn@cluster0.nv1a4ij.mongodb.net/Reja?authSource=admin"

mongodb.connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}, (err, client) => {
    if (err) {
        console.log("error to connection to mongo db", err)
    } else {
        console.log("====================================")
        console.log("mongodb connection succed");
        module.exports = client;

        const app = require("./app");
        const server = http.createServer(app);

        let PORT = 3000;

        server.listen(PORT, function() {
        console.log(`server is running on ${PORT}, http://localhost:${PORT}`);
        });     
    }
});