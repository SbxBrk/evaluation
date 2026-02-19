
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int32Array, Reflect);
FuzzerInjectionPoint(2);
const v4 = { ...v3 };
FuzzerInjectionPoint(3);