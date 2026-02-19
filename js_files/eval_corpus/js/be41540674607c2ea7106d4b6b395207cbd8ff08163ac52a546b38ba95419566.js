
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const v8 = new SharedArrayBuffer(257, { maxByteLength: 65537 });

const v9 = new v1(v8);

v9.set("-6250");

const v11 = new Uint8ClampedArray(v8);

v11.set(v9);