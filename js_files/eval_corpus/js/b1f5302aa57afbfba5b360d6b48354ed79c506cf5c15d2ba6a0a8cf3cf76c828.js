
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(90);

const v5 = this.Float16Array;

const v9 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });

const v10 = new v5(v9);

v10.set(v2);