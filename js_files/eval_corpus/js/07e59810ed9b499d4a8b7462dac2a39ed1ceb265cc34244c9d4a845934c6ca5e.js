
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
const v3 = new Proxy(v0, v1);
FuzzerInjectionPoint(4);
v3.flat(v3, v1, v3);
FuzzerInjectionPoint(5);