function totalUnits(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

function lowStock(items, threshold = 5) {
  const low = items.filter((item) => item.quantity <= threshold);
  return low.map((item) => item.name);
}

module.exports = { totalUnits, lowStock };
