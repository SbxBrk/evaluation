
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9007199254740991];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(4);
v4[v0];
FuzzerInjectionPoint(5);