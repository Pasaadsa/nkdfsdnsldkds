const fs = require("fs");
const {
   indonesia
} = require("./language");
const nextCover = require('./lib/image');
 // sekarang benar‑benar 1→2→3→4→5→1...
global.APIs = {
   alfa: 'https://ndikz.my.id', //apabila link api eror, segera laporkan ke owner
} // gk usah  di ganti

global.APIKeys = {
   'https://ndikz.my.id': 'jembot ireng',
} // gk usah di ganti

//language 
global.language = indonesia //change indonesia to english if you don't understand the language used by the bot
global.domain = 'https://dzkahsisbs.my.id' // Isi Domain Lu jangan kasih tanda / di akhir link
global.linkpanel = 'https://www.mediafire.com/file/9as7td5lvtx8zqb/hiraXzV58.apk/file' // ganti link apk panel kalo ndak pkek apk panel ganti domain panel
global.apikey = 'ptla_Kqc5HjYD0haXr4madUM9YjyOm1Ed5SHl5tg' // Isi Apikey Plta Lu
global.capikey = 'ptlc_iVO0q8aWiqb6cixFj6rqbM8SKwffDZHJQ05Q7AT' // Isi Apikey Pltc Lu
global.eggsnya = '18' // id eggs yang dipakai
global.location3 = '1' // id location
global.nescid = '6'
global.mypp = 'https://files.catbox.moe/er1w71.jpg'
global.BOT_TOKEN = "8090602:AAE-9UKFU8EjM98m2ficpLRq-mhS_nhu4" //create bot here https://t.me/BotFather and get the bot token
global.BOT_NAME = "Nd-Mdོ" //your bot name
global.OWNER_NAME = "ᴹᴿ᭄ NdikzOneོ ×፝֟͜×" //your name
global.teleh = "https://t.me/DIKUZUONE" //your link telegram
global.OWNER_NUMBER = "6281325600199" //your telegram number
global.OWNER = ["https://t.me/DIKUZUONE", "https://t.me/DIKUZUONE"] // pastikan username sudah sesuai agar fitur khusus owner bisa di pakai
global.idown = '5585327044'
const covers = [
  './image/1.jpg',
  './image/2.jpg',
  './image/3.jpg',
  './image/4.jpg',
  './image/5.jpg'
];
const cita = covers[Math.floor(Math.random() * covers.length)];
global.THUMBNAIL = cita
global.DONASI = "./image/donasi.jpg" // foto donasi di folder image
global.lang = language //don't change
function pickRandom(list) {
    return list[Math.floor(list.length * Math.random())];
}
