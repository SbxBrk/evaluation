
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v2 = new Proxy(v0, v0);
FuzzerInjectionPoint(3);
v2.h = v2;
FuzzerInjectionPoint(4);
v2.f = v2;
FuzzerInjectionPoint(5);
Object.seal(v2);
FuzzerInjectionPoint(6);