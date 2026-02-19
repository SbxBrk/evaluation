
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 111;

v1++;

const v3 = new SharedArrayBuffer(v1);

const v5 = new Float64Array(v3);

const t4 = constructor().Float16Array;

new t4(v5);