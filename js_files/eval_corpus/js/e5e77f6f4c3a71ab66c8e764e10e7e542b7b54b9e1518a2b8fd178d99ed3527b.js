
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v5);
FuzzerInjectionPoint(3);
v6.slice();
FuzzerInjectionPoint(4);