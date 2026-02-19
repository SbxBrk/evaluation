
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(64);
FuzzerInjectionPoint(2);
v3.toSorted(v3.set(BigUint64Array));
FuzzerInjectionPoint(3);