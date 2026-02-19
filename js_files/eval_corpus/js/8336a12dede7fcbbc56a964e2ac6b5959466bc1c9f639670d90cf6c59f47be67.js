
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(257, { maxByteLength: 3545 });

const v6 = new Int16Array(v4);

const t2 = constructor().Float16Array;

new t2(v6);