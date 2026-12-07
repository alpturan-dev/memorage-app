'use strict';
var Buffer = require('buffer').Buffer;
var crypto = require('crypto');

module.exports = bufferEq;

function bufferEq(a, b) {
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) return false;
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

var origBufEqual = Buffer.prototype.equal;
bufferEq.install = function () {
  Buffer.prototype.equal = function equal(that) { return bufferEq(this, that); };
};
bufferEq.restore = function () {
  Buffer.prototype.equal = origBufEqual;
};
