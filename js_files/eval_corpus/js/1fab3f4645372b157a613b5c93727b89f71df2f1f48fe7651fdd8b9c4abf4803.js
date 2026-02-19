
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Float16Array;

const v8 = new SharedArrayBuffer(9, { maxByteLength: 4012 });

const v9 = new v4(v8);

v9.lastIndexOf(255);