
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
Object.defineProperty(v1, "h", { writable: true, configurable: true, value: undefined });
FuzzerInjectionPoint(3);
const v2 = {};
FuzzerInjectionPoint(4);
v2.constructor.assign(v2, v1);
FuzzerInjectionPoint(5);