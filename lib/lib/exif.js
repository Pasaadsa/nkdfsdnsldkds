// lib/exif.js
const fs = require('fs');
const { tmpdir } = require('os');
const Crypto = require('crypto');
const ff = require('fluent-ffmpeg');
const webp = require('node-webpmux');
const path = require('path');

async function videoToWebp(buffer) {
    const tmpFileIn = path.join(tmpdir(), Crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + '.mp4');
    const tmpFileOut = path.join(tmpdir(), Crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + '.webp');
    
    fs.writeFileSync(tmpFileIn, buffer);
    
    await new Promise((resolve, reject) => {
        ff(tmpFileIn)
            .on('error', reject)
            .on('end', () => resolve(true))
            .addOutputOptions([
                '-vcodec', 'libwebp',
                '-vf', 'scale=\'min(320,iw)\':min\'(320,ih)\':force_original_aspect_ratio=decrease,fps=15,pad=320:320:-1:-1:color=white@0.0,split[a][b];[a]palettegen[p];[b][p]paletteuse',
                '-loop', '0',
                '-preset', 'default',
                '-an',
                '-vsync', '0',
                '-s', '512:512'
            ])
            .toFormat('webp')
            .save(tmpFileOut);
    });
    
    const webpBuffer = fs.readFileSync(tmpFileOut);
    fs.unlinkSync(tmpFileIn);
    fs.unlinkSync(tmpFileOut);
    
    return webpBuffer;
}

async function writeExif(buffer, options) {
    const img = new webp.Image();
    const json = {
        'sticker-pack-id': options.packId || 'com.ndika.sticker',
        'sticker-pack-name': options.packname || 'ndika',
        'sticker-pack-publisher': options.author || 'ndika',
        'emojis': options.categories || ['😍', '🔥', '👍']
    };
    
    const exifAttr = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00]);
    const jsonBuffer = Buffer.from(JSON.stringify(json), 'utf-8');
    const exif = Buffer.concat([exifAttr, jsonBuffer]);
    exif.writeUIntLE(jsonBuffer.length, 14, 4);
    
    await img.load(buffer);
    img.exif = exif;
    
    return await img.save(null);
}

async function writeExifVid(buffer, options) {
    const webpBuffer = await videoToWebp(buffer);
    return await writeExif(webpBuffer, options);
}

module.exports = { videoToWebp, writeExif, writeExifVid };
