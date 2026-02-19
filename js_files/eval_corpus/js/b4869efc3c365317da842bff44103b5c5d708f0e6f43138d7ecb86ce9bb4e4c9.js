
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(257, { maxByteLength: 65536 });

const v6 = new Float32Array(v4);

v6[10] = v6;

const t3 = this.Float16Array;

const v9 = new t3();

const t5 = v9.constructor;

new t5(v6);