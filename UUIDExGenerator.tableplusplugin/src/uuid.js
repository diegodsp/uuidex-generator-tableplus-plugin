'use strict';

// Hex aleatório de n dígitos.
// Usa crypto.getRandomValues quando o runtime oferece; senão cai no Math.random
// (o JavaScriptCore do TablePlus não garante a Web Crypto API).
var randomHex = function (n) {
    var out = '';
    var c = typeof crypto !== 'undefined' && crypto && typeof crypto.getRandomValues === 'function' ? crypto : null;

    if (c) {
        var bytes = new Uint8Array(Math.ceil(n / 2));
        c.getRandomValues(bytes);
        for (var i = 0; i < bytes.length; i++) {
            out += ('0' + bytes[i].toString(16)).slice(-2);
        }
        return out.slice(0, n);
    }

    for (var j = 0; j < n; j++) {
        out += (Math.random() * 16 | 0).toString(16);
    }
    return out;
};

// Nibble do variant RFC 9562 (bits 10xx): 8, 9, a ou b.
var variantNibble = function () {
    return (parseInt(randomHex(1), 16) & 0x3 | 0x8).toString(16);
};

// UUID v4: 122 bits aleatórios. Retorna 32 dígitos hex, sem hífens.
var uuidV4Hex = function () {
    return randomHex(12) + '4' + randomHex(3) + variantNibble() + randomHex(15);
};

// UUID v7: 48 bits de Unix epoch em ms + versão + 74 bits aleatórios.
// Os bits de tempo ficam na frente, então a ordem de bytes já é ordem cronológica.
// Date.now() passa de 32 bits, por isso nada de operador bitwise aqui: vai por toString(16).
var uuidV7Hex = function () {
    var ts = ('000000000000' + Date.now().toString(16)).slice(-12);
    return ts + '7' + randomHex(3) + variantNibble() + randomHex(15);
};

// Literal hex pra colunas binary(16) do MySQL, mantendo a ordem dos bytes.
var toBinaryLiteral = function (hex) {
    return "x'" + hex.toUpperCase() + "'";
};

// Formato canônico 8-4-4-4-12 pra coluna uuid do PostgreSQL.
var toCanonical = function (hex) {
    var h = hex.toLowerCase();
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
};

module.exports = {
    uuidV4Hex: uuidV4Hex,
    uuidV7Hex: uuidV7Hex,
    toBinaryLiteral: toBinaryLiteral,
    toCanonical: toCanonical
};
