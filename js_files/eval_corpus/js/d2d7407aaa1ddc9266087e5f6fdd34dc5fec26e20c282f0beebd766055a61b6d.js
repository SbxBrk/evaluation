
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(3406);
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5, Int8Array, 8);
FuzzerInjectionPoint(3);
v7.includes(3406);
FuzzerInjectionPoint(4);