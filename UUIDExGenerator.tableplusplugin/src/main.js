'use strict';

var uuid = require('./uuid');
var applyToCell = require('./applyToCell');
var insertInEditor = require('./insertInEditor');

// Literais SQL pro editor. Na célula o texto vai sem aspas, porque o TablePlus faz o quoting.
var binaryLiteral = function (hex) { return uuid.toBinaryLiteral(hex); };
var textLiteral = function (hex) { return "'" + uuid.toCanonical(hex) + "'"; };

// MySQL/MariaDB guardam em binary(16); o resto (PostgreSQL e afins) recebe o texto canônico.
var isBinaryDriver = function (context) {
    var driver = context.driver();
    if (driver == null) {
        return false;
    }
    var d = String(driver).toLowerCase();
    return d === 'mysql' || d === 'mariadb';
};

// Célula (menu de contexto da grade de dados)
global.v4BinaryCell = function (context) {
    applyToCell(context, uuid.toBinaryLiteral(uuid.uuidV4Hex()));
};
global.v7BinaryCell = function (context) {
    applyToCell(context, uuid.toBinaryLiteral(uuid.uuidV7Hex()));
};
global.v7TextCell = function (context) {
    applyToCell(context, uuid.toCanonical(uuid.uuidV7Hex()));
};

// Editor SQL (menu Plugin)
global.v7Editor = function (context) {
    var hex = uuid.uuidV7Hex();
    insertInEditor(context, isBinaryDriver(context) ? binaryLiteral(hex) : textLiteral(hex));
};
global.v4BinaryEditor = function (context) {
    insertInEditor(context, binaryLiteral(uuid.uuidV4Hex()));
};
global.v7BinaryEditor = function (context) {
    insertInEditor(context, binaryLiteral(uuid.uuidV7Hex()));
};
global.v7TextEditor = function (context) {
    insertInEditor(context, textLiteral(uuid.uuidV7Hex()));
};
