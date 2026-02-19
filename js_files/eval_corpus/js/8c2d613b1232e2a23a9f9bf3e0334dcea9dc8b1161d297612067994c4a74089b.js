
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });

const v6 = new Int8Array(v4);

const t2 = constructor().Float16Array;

const v10 = new t2(v4);

v6.set(v10);