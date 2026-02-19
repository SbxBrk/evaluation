
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(1446, { maxByteLength: 1446 });

const v5 = new Uint32Array(v3);

const t2 = this.Float16Array;

const v9 = new t2(v5);

v9.lastIndexOf(3964);