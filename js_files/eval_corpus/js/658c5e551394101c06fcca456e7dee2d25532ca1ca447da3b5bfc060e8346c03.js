
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

v8.grow(128);

const v10 = new v3(v8);

const t4 = v10.constructor;

new t4(v10);