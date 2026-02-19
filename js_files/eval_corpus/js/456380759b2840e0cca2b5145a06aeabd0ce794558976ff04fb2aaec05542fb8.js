
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 10 - 10;

v1--;

const v5 = constructor().Float16Array;

const v10 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v11 = new v5(v10);

v11.indexOf(v1);