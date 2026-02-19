
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(6, { maxByteLength: 6 });

const v6 = new Int8Array(v5);

const t2 = this.Float16Array;

new t2(v6);