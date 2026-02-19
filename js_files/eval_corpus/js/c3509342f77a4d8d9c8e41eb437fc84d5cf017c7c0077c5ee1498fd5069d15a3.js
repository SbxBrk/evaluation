
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });

const t1 = constructor().Float16Array;

const v9 = new t1(v5);

v9.indexOf(Infinity);