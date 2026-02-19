
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { c: undefined };
FuzzerInjectionPoint(2);
Object.defineProperty(v2, "g", { configurable: true, enumerable: true, value: 4.0 });
FuzzerInjectionPoint(3);
const v3 = { ...v2 };
FuzzerInjectionPoint(4);