
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
Object.defineProperty(v0, "h", { writable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(3);
const v1 = {};
FuzzerInjectionPoint(4);
v1.constructor.assign(v1, v0);
FuzzerInjectionPoint(5);