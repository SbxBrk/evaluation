
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Proxy(Math, {});
FuzzerInjectionPoint(2);
v4 instanceof Int8Array;
FuzzerInjectionPoint(3);