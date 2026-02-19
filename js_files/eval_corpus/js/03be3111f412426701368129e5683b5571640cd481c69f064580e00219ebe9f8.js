
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(111, { maxByteLength: 1073741824 });

const v6 = new Float64Array(v4);

const t2 = constructor().Float16Array;

new t2(v6);