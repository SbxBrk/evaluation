
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 255 });

const t1 = this.Float16Array;

const v8 = new t1(v4);

v8.constructor = Uint8ClampedArray;

v8.slice();