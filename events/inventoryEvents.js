const EventEmitter = require('events');
const events = new EventEmitter();

events.on('purchaseOrderCreated', data => console.log('[EVENT] Order created', data));
events.on('stockReceived', data => console.log('[EVENT] Stock received', data));
events.on('stockTransferred', data => console.log('[EVENT] Stock transferred', data));
events.on('lowStockDetected', data => console.log('[EVENT] Low stock', data));

module.exports = events;
