var mongoose = require( 'mongoose' );
var dbURI = 'mongodb+srv://kutsalalican07:863Octopus158.@cluster0.avspcf0.mongodb.net/?appName=Cluster0';
mongoose.connect(dbURI);


mongoose.connection.on("connected", function () {
    console.log(dbURI + " adresindeki veritabanına bağlandı!\n");
});

mongoose.connection.on("error", function () {
    console.log("Bağlantı hatası\n");
});

mongoose.connection.on("disconnected", function () {
    console.log("Bağlantı kesildi!\n");
});


process.on("SIGINT", function () {
    mongoose.connection.close();
    console.log("Bağlantı kapatıldı");
    process.exit(0);
});


require("./venue");