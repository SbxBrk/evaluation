
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int8Array.of(Int8Array);
FuzzerInjectionPoint(2);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(3);
v4 instanceof Int8Array;
FuzzerInjectionPoint(4);