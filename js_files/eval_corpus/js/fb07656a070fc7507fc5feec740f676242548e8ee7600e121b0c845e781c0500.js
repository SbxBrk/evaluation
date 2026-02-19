
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v4 = new Proxy(v0, { defineProperty: eval });
FuzzerInjectionPoint(3);
Object.defineProperty(v4, 82, { set: eval });
FuzzerInjectionPoint(4);