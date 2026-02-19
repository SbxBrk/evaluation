
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v9 = new v3(v8);

v9.lastIndexOf(0.08269356192371002);