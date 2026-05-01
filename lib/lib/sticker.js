// lib/sticker.js
const fs = require('fs');
const crypto = require('crypto');
const ff = require('fluent-ffmpeg');
const webp = require('node-webpmux');
const path = require('path');

async function videoToWebp(buffer) {
    const tmpFileIn = path.join(__dirname, '../tmp/' + crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + '.mp4');
    const tmpFileOut = path.join(__dirname, '../tmp/' + crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + '.webp');
    
    fs.writeFileSync(tmpFileIn, buffer);
    
    await new Promise((resolve, reject) => {
        ff(tmpFileIn)
            .on('error', reject)
            .on('end', () => resolve(true))
            .addOutputOptions([
                '-vcodec', 'libwebp',
                '-vf', 'scale=512:512:force_original_aspect_ratio=increase,fps=15,crop=512:512',
                '-loop', '0',
                '-preset', 'default',
                '-an',
                '-vsync', '0',
                '-s', '512:512'
            ])
            .toFormat('webp')
            .save(tmpFileOut);
    });
    
    const buff = fs.readFileSync(tmpFileOut);
    fs.unlinkSync(tmpFileOut);
    fs.unlinkSync(tmpFileIn);
    
    return buff;
}

async function writeExif(buffer, options) {
    const img = new webp.Image();
    const json = {
        'sticker-pack-id': options.packId || 'com.wa.bot',
        'sticker-pack-name': options.packname || 'Bot Pack',
        'sticker-pack-publisher': options.author || 'Bot',
        'emojis': options.categories || ['🤔']
    };
    
    let exifAttr = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00]);
    let jsonBuffer = Buffer.from(JSON.stringify(json), 'utf8');
    let exif = Buffer.concat([exifAttr, jsonBuffer]);
    exif.writeUIntLE(jsonBuffer.length, 14, 4);
    
    await img.load(buffer);
    img.exif = exif;
    
    return await img.save(null);
}

async function writeExifVid(buffer, options) {
    const img = new webp.Image();
    const json = {
        'sticker-pack-id': options.packId || 'com.wa.bot',
        'sticker-pack-name': options.packname || 'Bot Pack',
        'sticker-pack-publisher': options.author || 'Bot',
        'emojis': options.categories || ['🤔']
    };
    
    let exifAttr = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00]);
    let jsonBuffer = Buffer.from(JSON.stringify(json), 'utf8');
    let exif = Buffer.concat([exifAttr, jsonBuffer]);
    exif.writeUIntLE(jsonBuffer.length, 14, 4);
    
    await img.load(buffer);
    img.exif = exif;
    
    return await img.save(null);
}

module.exports = {
    videoToWebp,
    writeExif,
    writeExifVid
};