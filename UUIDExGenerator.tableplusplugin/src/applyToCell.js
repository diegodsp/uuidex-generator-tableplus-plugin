'use strict';

// Grava o valor na célula clicada e manda pra fila de update do TablePlus.
var applyToCell = function (context, value) {
    var row = context.clickedRow();
    var col = context.clickedColumn();
    var item = context.currentItem();

    if (row == null || col == null || item == null) {
        context.alert('Error', 'No item cliked');
        return;
    }

    if (value == null) {
        context.alert('Error', 'Could not generate UUID');
        return;
    }

    // Make sure the constant is nil
    row.setConstant(col.name, '');

    // Update row value
    row.update(col.name, value);

    // Add to update queue
    item.addUpdate(row);

    // Notify the change
    context.update();
};

module.exports = applyToCell;
