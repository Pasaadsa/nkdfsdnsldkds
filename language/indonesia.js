var link = " "
exports.noToken = "Bot token tidak boleh kosong, silahkan buat bot melalui https://t.me/BotFather"

exports.first_chat = (botname, pushname) => {
    return `Halo ${pushname}! Nama saya ${botname} - Saya adalah Bot Telegram multi fungsi! Klik /menu untuk mengetahui lebih lanjut tentang cara menggunakan bot ini.

Kirim perintah /privacy untuk melihat syarat dan ketentuan penggunaan bot.
`
}
exports.snk = "Syarat & Ketentuan Bot\n\n1. isi sendiri"
exports.getStyle = (style, style2) => {
    return `**${style2} Yg Kamu Masukkan Salah**\n\n__Berikut List ${style2} Yg Benar, Total__ **${style}** __${style2}__\n\n`
}
exports.wait = "`⏳ Mohon tunggu sebentar`"
exports.ok = `Done ✅`
exports.menu = async (ndikz, thumbnail, pushname, OWNER_NAME, OWNER, prefix, hitall, latensii, os, simple, week, date, dateIslamic, username, isCreator, user_id) => {
const axios = require("axios")
const path = require("path")
const fs = require("fs")
const FILE_PATHDATABASE = path.join(__dirname, '../database.json');

// Ambil data dari file lokal
const fetchRPGData = async () => {
  try {
    const data = fs.readFileSync(FILE_PATHDATABASE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Gagal baca database.json:', err);
    return {};
  }
};
const db = await fetchRPGData()
    const user = db[user_id] = db[user_id] || {}
    var ini_anu = `
╭─❒ ૮₍｡• •｡₎ა 「 Bᴏᴛ Iɴꜰᴏ 」 
├ 🧑‍💻 Cʀᴇᴀᴛᴏʀ   : [@${OWNER_NAME}](${OWNER[0]})
├ 🤝 Sᴘᴏɴꜱᴏʀ    : [@BotFather](https://t.me/BotFather)
├ ✨ Pʀᴇꜰɪx      : ${prefix}
├ 📊 Tᴏᴛᴀʟ Hɪᴛꜱ : ${hitall}
├ ⚡ Sᴘᴇᴇᴅ      : ${latensii.toFixed(4)} sec
├ 💾 Rᴀᴍ        : ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)}MB / ${Math.round(require('os').totalmem / 1024 / 1024)}MB
├ 🖥️ Hᴏꜱᴛ      : ${os.hostname()}
├ ⚙️ Pʟᴀᴛꜰᴏʀᴍ  : ${os.platform()}
╰❒ ⏱️ Rᴜɴᴛɪᴍᴇ  : ${simple.runtime(process.uptime())}

╭─❒ ʕっ•ᴥ•ʔっ 「 Dᴀᴛᴇ Iɴꜰᴏ 」 
├ 📅 Mᴀꜱᴇʜɪ     : ${week}, ${date}
╰ 🕌 Hɪᴊʀɪᴀʜ     : ${dateIslamic}

╭─❒ (๑•́‿•̀๑) 「 Uꜱᴇʀ Iɴꜰᴏ 」 
├ 🧸 Nᴀᴍᴀ        : ${pushname}
├ 🪪 Uꜱᴇʀɴᴀᴍᴇ    : [@${pushname}](https://t.me/${username})
├ 🆔 Iᴅ          : ${ndikz.message.from.id}
├ ✨ Tᴇʀᴅᴀꜰᴛᴀʀ   : ${user.tanggaldaftar || '-'}
╰❒ 👑 Oᴡɴᴇʀ      : ${isCreator ? '✅ True' : '❌ False'}
`
    var button = [
        [{
                text: '🃏 Anime',
                callback_data: 'animecmd ' + user_id
            },
            {
                text: 'Panel ⚡',
                callback_data: 'panelcmd ' + user_id
            }
        ],
        [{
                text: '👧 Cecan',
                callback_data: 'cecancmd ' + user_id
            },
            {
                text: 'Tools️ 🛠',
                callback_data: 'toolscmd ' + user_id
            }
        ],
        [{
                text: '📥 Download',
                callback_data: 'downloadcmd ' + user_id
            },
            {
                text: 'AI 🤖',
                callback_data: 'aicmd ' + user_id
            },
        ],
        [{
                text: '👨‍💻Menu Owner',
                callback_data: 'ownercmd ' + user_id
            },
            {
                text: 'Islamic 🕌',
                callback_data: 'islamcmd ' + user_id
            },
        ],
        [{
                text: '🪵⛏️Menu Rpg',
                callback_data: 'menurpg1 ' + user_id
            },
            {
                text: 'Menu Game🎮',
                callback_data: 'menugame ' + user_id
            },
        ],
        [{
                text: '👙 Nsfw & Sfw',
                callback_data: 'nsfwcmd ' + user_id
            },
            {
                text: 'Menu Group🏢',
                callback_data: 'menugroup ' + user_id
            },            
        ],
        [{
                text: '😹Menu Fun',
                callback_data: 'menufun ' + user_id
            },
            {
                text: 'Menu Jasher📨',
                callback_data: 'menujasher ' + user_id
            },
            ],
            [
           {
                text: 'Menu Rekap💰',
                callback_data: 'menurekap ' + user_id
            },
            {
                text: 'Menu JadiBot🤖',
                callback_data: 'menujadibot ' + user_id
            },
            ],
        [{
            text: '⚘ Delete🚯 ⚘',
            callback_data: 'pepek ' + user_id
        }, ],
        [{
                                text: 'Script',
                                url: "https://youtube.com/@ndikuzuuone"
                            }]
    ]
    try {
        await ndikz.editMessageMedia({
            type: "photo",
            media: {
                source: thumbnail
            },
            caption: ini_anu,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true
        }, {
            reply_markup: {
                inline_keyboard: button
            }
        })
    } catch {
        await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: ini_anu,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
    }
}
exports.animecmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'menujasher ' + user_id
            },
            {
                text: 'panel ⚡',
                callback_data: 'panelcmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 ANIME 」 
» [/akame](${link})
» [/anna](${link})
» [/asuna-yuki](${link})
» [/ayuzawa](${link})
» [/chitoge](${link})
» [/emilia](${link})
» [/erza](${link})
» [/hinata](${link})
» [/inori](${link})
» [/kaga-kouko](${link})
» [/kaori-miyazono](${link})
» [/kotori-minami](${link})
» [/killua](${link})
» [/mikasa](${link})
» [/mio-akiyama](${link})
» [/mizore-sirayuki](${link})
» [/nakiri-alice](${link})
» [/naruto](${link})
» [/riyas-gremori](${link})
» [/sakura](${link})
» [/sento-isuzu](${link})
» [/shana](${link})
» [/shiina](${link})
» [/shinka](${link})
» [/winry](${link})
» [/yukino](${link})
» [/yuzuki](${link})
» [/mikosiba](${link})
» [/luffy](${link})
» [/zoro](${link})
» [/ussop](${link})
» [/sanji](${link})
» [/minato](${link})
» [/boruto](${link})
» [/sarada](${link})
» [/mitsuki](${link})
» [/orochimaru](${link})
» [/tsunade](${link})
» [/kakashi](${link})
» [/rimuru](${link})
» [/sagiri](${link})
» [/natsu](${link})
» [/tanjirou](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.panelcmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'animecmd ' + user_id
            },
            {
                text: 'Cecan 👧',
                callback_data: 'cecancmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 PANEL 」 
» [/1GB](${link})
» [/2GB](${link})
» [/3GB](${link})
» [/4GB](${link})
» [/5GB](${link})
» [/6GB](${link})
» [/7GB](${link})
» [/8GB](${link})
» [/9GB](${link})
» [/10GB](${link})
» [/addusr](${link})
» [/createadmin](${link})
» [/detusr](${link})
» [/listsrv](${link})
» [/listusr](${link})
» [/listadmin](${link})
» [/detusr](${link})
» [/delsrv](${link})
» [/delusr](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.cecancmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'panelcmd ' + user_id
            },
            {
                text: 'Tools️ 🛠',
                callback_data: 'toolscmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 CECAN 」 
» [/china](${link})
» [/indonesia](${link})
» [/thailand](${link})
» [/korea](${link})
» [/japan](${link})
» [/vietnam](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.toolscmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'cecancmd ' + user_id
            },
            {
                text: 'Download 📥 ',
                callback_data: 'downloadcmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 TOOLS 」 
» [/tourl <img>](${link})
» [/hd <img>](${link})
» [/toimg <sticker>](${link})
» [/toaudio <vid/vn>](${link})
» [/getpp](${link})
» [/enchard](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.downloadcmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'toolscmd ' + user_id
            },
            {
                text: 'Ai 🤖',
                callback_data: 'aicmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 DOWNLOAD 」 
» [/ytmp4](${link})
» [/ytmp3](${link})
» [/play](${link})
» [/ytsearch](${link})
» [/pinterest](${link})
» [/mediafire](${link})
» [/tiktok](${link})
» [/tiktokaudio](${link})
» [/xnxxsearch](${link})
» [/xnxx](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.aicmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'downloadcmd ' + user_id
            },
            {
                text: '👨‍💻 Menu Owner',
                callback_data: 'ownercmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 AI 」
» [/ai](${link})    
» [/llama](${link})
» [/metaai](${link})
» [/dukun](${link})
» [/gemini](${link})
» [/esia](${link})
» [/deepseek](${link})
» [/dbrx](${link})
» [/claude](${link})
» [/blackbox](${link})
» [/joko](${link})
» [/noushermes](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.ownercmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'aicmd ' + user_id
            },
            {
                text: 'Islamic 🕌',
                callback_data: 'islamcmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 Menu Owner 」 
» [/addprem](${link})
» [/addallprem](${link})
» [/delprem](${link})
» [/delspam](${link})
» [/addip](${link})
» [/delip](${link})
» [/restart](${link})
» [/addtoken](${link})
» [/deltoken](${link})
» [/backup](${link})
» [/ban](${link})
» [/unban](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.islamcmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'ownercmd ' + user_id
            },
            {
                text: '🪵⛏️Menu Rpg',
                callback_data: 'menurpg1 ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 ISLAMIC 」 
» [/asmaulhusna](${link})
» [/kisahnabi](${link})
» [/jadwalshalat](${link})
» [/alquran](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.nsfwcmd = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'menugame ' + user_id
            },
            {
                text: 'Menu Group🏢',
                callback_data: 'menugroup ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 NSFW & SFW 」 
» [/waifu](${link})
» [/neko](${link})
» [/shinobu](${link})
» [/megumin](${link})
» [/bully](${link})
» [/cuddle](${link})
» [/cry](${link})
» [/hug](${link})
» [/awoo](${link})
» [/kiss](${link})
» [/lick](${link})
» [/pat](${link})
» [/smug](${link})
» [/bonk](${link})
» [/yeet](${link})
» [/blush](${link})
» [/smile](${link})
» [/wave](${link})
» [/highfive](${link})
» [/handhold](${link})
» [/nom](${link})
» [/bite](${link})
» [/glomp](${link})
» [/slap](${link})
» [/kill](${link})
» [/happy](${link})
» [/wink](${link})
» [/poke](${link})
» [/dance](${link})
» [/cringe](${link})
╰────NSFW 🔞──────◇
» [/hentai](${link})
» [/hneko](${link})
» [/trap](${link})
» [/blowjob](${link})
╰──────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
// ==================== MENU RPG BAGIAN 1 ====================
exports.menurpg1 = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Menu Utama',
                callback_data: 'menu ' + user_id
            },
            {
                text: 'Menu Rpg 2➡️',
                callback_data: 'menurpg2 ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }]
    ]
    
    var caption = `╭─❒ 「 *🌟 RPG UTAMA* 」
│
│📝 *REGISTRASI*
│» [/daftar] - Daftar akun RPG
│» [/verifikasi] - Verifikasi OTP
│» [/unreg] - Hapus akun
│
│💼 *PEKERJAAN DASAR*
│» [/kerja] - Cari nafkah
│» [/money] - Cek saldo
│» [/bank] - Nabung di bank
│» [/transfer] - Transfer uang
│
│💰 *EKONOMI & DAGANG*
│» [/buy] - Beli barang
│» [/sell] - Jual barang
│» [/harga] - Cek harga pasar
│» [/historybeli] - Riwayat transaksi
│» [/loyalty] - Poin member
│
│🌾 *BERTAHAN HIDUP*
│» [/mancing] - Mancing ikan
│» [/berburu] - Berburu hewan
│» [/berkebon] - Berkebun
│» [/buah] - Kelola buah
│
│⚒️ *KERJA SAMPINGAN*
│» [/taxy] - Narik ojek
│» [/mulung] - Jadi pemulung
│
│🔨 *CRAFTING & PERBAIKAN*
│» [/crafting] - Bikin barang
│» [/repair] - Perbaiki alat
│» [/daftarresep] - Lihat resep
│» [/craftinglevel] - Level crafting
│
│🎁 *BONUS & CLAIM*
│» [/claim] - Bonus harian
│» [/streak] - Cek streak
│» [/membership] - Level member
│» [/tukartoken] - Tukar token
│
│❤️ *KESEHATAN*
│» [/heal] - Sembuhkan diri
│» [/istirahat] - Istirahat
│» [/level] - Cek level
│
╰──────────◇`

    await ndikz.replyWithPhoto({
        source: thumbnail
    }, {
        caption: caption,
        parse_mode: "MARKDOWN",
        disable_web_page_preview: true,
        reply_markup: {
            inline_keyboard: button
        }
    })
}

// ==================== MENU RPG BAGIAN 2 ====================
exports.menurpg2 = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Menu Rpg 1',
                callback_data: 'menurpg1 ' + user_id
            },
            {
                text: 'Menu Rpg 3➡️',
                callback_data: 'menurpg3 ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }]
    ]
    
    var caption = `╭─❒ 「 *⛏️ TAMBANG & SUMBER DAYA* 」
│
│💎 *PERTAMBANGAN*
│» [/mining] - Menambang
│» [/belipickaxe] - Beli alat tambang
│» [/repairpickaxe] - Perbaiki pickaxe
│» [/belidinamit] - Beli dinamit
│
│🐾 *PELIHARAAN TAMBANG*
│» [/belipeliharaan] - Beli pet
│» [/statistikmining] - Profil penambang
│» [/topminer] - Top penambang
│
│🪙 *INVESTASI*
│» [/invest] - Investasi saham
│» [/ceksaham] - Cek portofolio
│» [/carimoney] - Cara cari uang
│
│📊 *STATISTIK*
│» [/profilkerja] - Profil pekerjaan
│» [/leaderboardkerja] - Top pekerja
│» [/statistikjudi] - Statistik judi
│» [/topgambler] - Top penjudi
│
│🎣 *PERLENGKAPAN MANCING*
│» [/belipancing] - Beli pancing
│» [/beliumpan] - Beli umpan
│» [/servicepancing] - Service pancing
│» [/jualikan] - Jual ikan
│» [/statistikmancing] - Profil nelayan
│» [/topfisher] - Top nelayan
│
│🛠️ *PERALATAN TAMBAHAN*
│» [/belikendaraan] - Beli kendaraan
│» [/belisim] - Buat SIM
│» [/belibensin] - Isi bensin
│» [/servicekendaraan] - Service kendaraan
│» [/statistiktaxi] - Profil supir
│» [/topdriver] - Top supir
│
╰──────────◇`

    await ndikz.replyWithPhoto({
        source: thumbnail
    }, {
        caption: caption,
        parse_mode: "MARKDOWN",
        disable_web_page_preview: true,
        reply_markup: {
            inline_keyboard: button
        }
    })
}

// ==================== MENU RPG BAGIAN 3 ====================
exports.menurpg3 = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Menu Rpg 2',
                callback_data: 'menurpg2 ' + user_id
            },
            {
                text: 'Menu Rpg 4➡️',
                callback_data: 'menurpg4 ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }]
    ]
    
    var caption = `╭─❒ 「 *🔫 KRIMINAL & PERTARUNGAN* 」
│
│💀 *HITMAN & KRIMINAL*
│» [/bunuh] - Jadi hitman
│» [/belisenjatabunuh] - Beli senjata
│» [/belisilencer] - Beli silencer
│» [/statistikhitman] - Profil hitman
│» [/tophitman] - Top hitman
│
│💰 *KORUPSI & PERAMPOKAN*
│» [/bansos] - Korupsi
│» [/rob] - Merampok
│» [/kabur] - Kabur dari kejaran
│» [/profilkoruptor] - Profil koruptor
│» [/bersihkarma] - Bersihkan karma
│
│👮 *POLISI & HUKUM*
│» [/polisi] - Jadi polisi
│» [/beliperalatanpolisi] - Beli alat polisi
│» [/beliborgol] - Beli borgol
│» [/daftarpangkat] - Daftar pangkat
│» [/statistikpolisi] - Profil polisi
│» [/toppolisi] - Top polisi
│
│⛓️ *PENJARA*
│» [/bebas] - Keluar penjara
│» [/belikoneksi] - Beli koneksi
│» [/statistikpenjara] - Status penjara
│
│⚔️ *PERTARUNGAN*
│» [/fight] - Duel
│» [/pilihgaya] - Pilih gaya
│» [/beliarmor] - Beli armor
│» [/statistikfight] - Statistik fight
│» [/topfighter] - Top fighter
│
│🎲 *JUDI & GAME*
│» [/bet] - Casino
│» [/belichip] - Beli chip
│» [/jualchip] - Jual chip
│» [/bomb] - Game bom
│» [/math] - Game matematika
│
╰──────────◇`

    await ndikz.replyWithPhoto({
        source: thumbnail
    }, {
        caption: caption,
        parse_mode: "MARKDOWN",
        disable_web_page_preview: true,
        reply_markup: {
            inline_keyboard: button
        }
    })
}

// ==================== MENU RPG BAGIAN 4 ====================
exports.menurpg4 = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Menu Rpg 3',
                callback_data: 'menurpg3 ' + user_id
            },
            {
                text: 'Menu Game🎮',
                callback_data: 'menugame ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }]
    ]
    
    var caption = `╭─❒ 「 *🌾 FARMING & BERKEBUN* 」
│
│🌱 *BERKEBUN*
│» [/berkebon] - Berkebun
│» [/belibibit] - Beli bibit
│» [/belicangkul] - Beli cangkul
│» [/servicecangkul] - Service cangkul
│» [/belipupuk] - Beli pupuk
│
│📈 *UPGRADE KEBUN*
│» [/upgradelahan] - Perluas lahan
│» [/pasangirigasi] - Pasang irigasi
│» [/pasanggreenhouse] - Pasang greenhouse
│» [/statistikkebun] - Profil petani
│» [/topfarmer] - Top petani
│
│🗑️ *PEMULUNG*
│» [/mulung] - Mulung sampah
│» [/jualsampah] - Jual sampah
│» [/beliperalatan] - Beli alat mulung
│» [/statistikmulung] - Profil pemulung
│» [/topmulung] - Top pemulung
│
│📦 *INVENTORY*
│» [/buah] - Inventory buah
│» [/jualhewan] - Jual hewan buruan
│» [/jualikan] - Jual ikan
│» [/cekkondisi] - Cek kondisi alat
│
│📈 *UPGRADE & SKILL*
│» [/upgrade] - Upgrade alat
│» [/selectskill] - Pilih skill
│» [/gajian] - Ambil gaji
│» [/lamarkerja] - Lamar kerja
│» [/roket] - Misi roket
│
│🏆 *LEADERBOARD*
│» [/topstreak] - Top streak
│» [/topcrafter] - Top crafter
│» [/tophunter] - Top hunter
│
╰──────────◇`

    await ndikz.replyWithPhoto({
        source: thumbnail
    }, {
        caption: caption,
        parse_mode: "MARKDOWN",
        disable_web_page_preview: true,
        reply_markup: {
            inline_keyboard: button
        }
    })
}
exports.menugame = async (ndikz, thumbnail, user_id) => {
    var button = [
    [{
            text: '⬅️ Back',
            callback_data: 'menurpg1 ' + user_id
        },
        {
            text: '👙 Nsfw & Sfw',
            callback_data: 'nsfwcmd ' + user_id
        }
    ],
    [{
        text: '💰 Menu Rekap',
        callback_data: 'menurekap ' + user_id
    }],
    [{
        text: '⚘ Owner ⚘',
        callback_data: 'owner ' + user_id
    }]
]
    var caption = `╭─❒ 「 Menu Game 」
» [/asahotak](${link})
» [/caklontong](${link})
» [/family100](${link})
» [/bomb](${link})
» [/tebakanime](${link})
» [/lengkapikalimat](${link})
» [/math](${link})
» [/siapakahaku](${link})
» [/susunkata](${link})
» [/tebakbendera](${link})
» [/tebakgambar](${link})
» [/tebakgame](${link})
» [/tebakheroml](${link})
» [/tebakjkt48](${link})
» [/tebakkata](${link})
» [/tebakkimia](${link})
» [/tebaklagu](${link})
» [/tebaklirik](${link})
» [/tebaklogo](${link})
» [/tebaktebakan](${link})
» [/tekateki](${link})
» [/tictactoe](${link})
╰────────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.menugroup = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'nsfwcmd ' + user_id
            },
            {
                text: 'Anime 🃏',
                callback_data: 'animecmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 Menu Group 」
» [/kick](${link})
» [/add](${link})
» [/promote](${link})
» [/demote](${link})
» [/bukagc](${link})
» [/tutupgc](${link})
» [/pinchat](${link})
» [/unpin](${link})
» [/setbiogc](${link})
» [/setnamegc](${link})
» [/setppgc](${link})
» [/antilink](${link})
» [/welcome](${link})
» [/antispam](${link})
» [/antitoxic](${link})
╰────────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.menufun = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'menugroup ' + user_id
            },
            {
                text: 'Jasher 📨',
                callback_data: 'menujasher ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 Menu Fun 」
» [/cekkontol](${link})
» [/cekmemek](${link})
» [/wibucek](${link})
» [/artinama](${link})
» [/truth](${link})
╰────────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.menujasher = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'menufun ' + user_id
            },
            {
                text: 'Anime 🃏',
                callback_data: 'animecmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }, ]
    ]
    var caption = `╭─❒ 「 Menu Jasher 」
» [/addjasher](${link})
» [/listjasher](${link})
» [/deljasher](${link})
» [/setjasher](${link})
» [/jasher](${link})
╰────────────◇
`
    await ndikz.replyWithPhoto({
            source: thumbnail
        }, {
            caption: caption,
            parse_mode: "MARKDOWN",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: button
            }
        })
}
exports.menurekap = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'menugame ' + user_id
            },
            {
                text: 'jadibot 🤖',
                callback_data: 'menujadibot ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }]
    ]
    var caption = `╭─❒ 「 Menu Rekap 」 
» [/back](${link})
» [/bal](${link})
» [/balv](${link})
» [/rekap](${link})
» [/rekapk](${link})
» [/rekapb](${link})
» [/wk](${link})
» [/wb](${link})
» [/eds](${link})
» [/saldo](${link})
» [/backsaldo](${link})
» [/hapussaldo](${link})
» [/geser](${link})
» [/hapus](${link})
» [/hasil](${link})
» [/lw](${link})
» [/bwin](${link})
» [/kwin](${link})
» [/depo](${link})
» [/backdepo](${link})
» [/kurang](${link})
» [/backkurang](${link})
» [/reset](${link})
» [/resetg](${link})
» [/setlw](${link})
» [/setinfo](${link})
╰────────────◇
`
    await ndikz.replyWithPhoto({
        source: thumbnail
    }, {
        caption: caption,
        parse_mode: "MARKDOWN",
        disable_web_page_preview: true,
        reply_markup: {
            inline_keyboard: button
        }
    })
}
exports.menujadibot = async (ndikz, thumbnail, user_id) => {
    var button = [
        [{
                text: '⬅️ Back',
                callback_data: 'menurekap ' + user_id
            },
            {
                text: 'Anime 🃏',
                callback_data: 'animecmd ' + user_id
            }
        ],
        [{
            text: '⚘ Owner ⚘',
            callback_data: 'owner ' + user_id
        }]
    ]
    var caption = `╭─❒ 「 Menu JadiBot 」 
» [/jadibot](${link})
╰────────────◇
`
    await ndikz.replyWithPhoto({
        source: thumbnail
    }, {
        caption: caption,
        parse_mode: "MARKDOWN",
        disable_web_page_preview: true,
        reply_markup: {
            inline_keyboard: button
        }
    })
}
