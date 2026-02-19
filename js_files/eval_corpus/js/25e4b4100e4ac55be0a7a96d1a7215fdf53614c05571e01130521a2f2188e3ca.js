
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Float64Array.from(Float64Array);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(3936);
FuzzerInjectionPoint(3);
const v6 = new Int32Array(v5);
FuzzerInjectionPoint(4);
v6.set(v1);
FuzzerInjectionPoint(5);