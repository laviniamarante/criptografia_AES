const CryptoJS = require("crypto-js");

const mensagem = "Lavínia é uma linda";

const chave128 = CryptoJS.enc.Utf8.parse("1234567890123456"); // 16 bytes = 128 bits
const chave192 = CryptoJS.enc.Utf8.parse("123456789012345678901234"); // 24 bytes = 192 bits
const chave256 = CryptoJS.enc.Utf8.parse("12345678901234567890123456789012"); // 32 bytes = 256 bits

const iv = CryptoJS.enc.Utf8.parse("1234567890123456");


function criptografar(texto, chave) {
    return CryptoJS.AES.encrypt(texto, chave, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    }).toString();
}

function descriptografar(textoCriptografado, chave) {
    const bytes = CryptoJS.AES.decrypt(textoCriptografado, chave, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    });

    return bytes.toString(CryptoJS.enc.Utf8);
}

const cript128 = criptografar(mensagem, chave128);
const cript192 = criptografar(mensagem, chave192);
const cript256 = criptografar(mensagem, chave256);

console.log("=== AES-128 ===");
console.log("Criptografado:", cript128);
console.log("Descriptografado:", descriptografar(cript128, chave128));

console.log("\n=== AES-192 ===");
console.log("Criptografado:", cript192);
console.log("Descriptografado:", descriptografar(cript192, chave192));

console.log("\n=== AES-256 ===");
console.log("Criptografado:", cript256);
console.log("Descriptografado:", descriptografar(cript256, chave256));