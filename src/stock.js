function totalUnits(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

function lowtock(items, threshold = 5) {
  return items
  .filter((item) => item.quantity <= threshold
           .map((item) => item.name);
}

module.exports = { totalUnits, lowStock };
