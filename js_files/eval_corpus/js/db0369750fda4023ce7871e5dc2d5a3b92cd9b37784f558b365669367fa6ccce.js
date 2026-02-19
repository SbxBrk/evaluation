
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(257, { maxByteLength: 257 });

const v6 = new Int32Array(v4);

const t2 = this.Float16Array;

new t2(v6);