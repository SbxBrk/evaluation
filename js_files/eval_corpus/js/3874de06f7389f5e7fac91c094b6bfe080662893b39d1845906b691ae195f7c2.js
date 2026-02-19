
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(257);

const v5 = new Float32Array(v3, SharedArrayBuffer, 3);

const t2 = this.Float16Array;

const v8 = new t2();

const t4 = v8.constructor;

new t4(v5);