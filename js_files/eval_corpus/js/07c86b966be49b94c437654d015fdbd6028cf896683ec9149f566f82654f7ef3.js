
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(4);

const t1 = this.Float16Array;

const v6 = new t1(v2);

v6.constructor = Uint8ClampedArray;

v6.slice(Uint8ClampedArray, 4, v2);