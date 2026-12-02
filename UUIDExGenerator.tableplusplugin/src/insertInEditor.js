'use strict';

// Insere o valor na posição do cursor do editor SQL.
// Se tiver texto selecionado, substitui a seleção (útil pra trocar um UUID por outro).
var insertInEditor = function (context, value) {
    var editor = context.currentQueryEditor();
    if (editor == null) {
        context.alert('Error', 'No SQL Editor');
        return;
    }

    if (value == null) {
        context.alert('Error', 'Could not generate UUID');
        return;
    }

    var range = editor.currentSelectedRange();
    editor.replaceStringInRange(value, range);
};

module.exports = insertInEditor;
