
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(2, 2);

const v3 = v2.Float16Array;

const v5 = new SharedArrayBuffer(2);

const v6 = new v3(v5);

v6.reverse(v2, v3, v6, v2);