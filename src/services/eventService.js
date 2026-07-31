const EventEmitter = require("events");

class PharmacyEvent extends EventEmitter {}

const pharmacyEvent = new PharmacyEvent();

pharmacyEvent.on("lowStock", (medicine) => {
  console.log(
    `⚠️ Low Stock Alert: ${medicine.name} has only ${medicine.stock} items left.`
  );
});

module.exports = pharmacyEvent;