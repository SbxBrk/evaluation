
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4, { maxByteLength: 4 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
v6.toSorted();
FuzzerInjectionPoint(4);