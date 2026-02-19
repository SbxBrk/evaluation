
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(undefined);
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 71, { enumerable: true, value: undefined });
FuzzerInjectionPoint(3);
v2.indexOf();
FuzzerInjectionPoint(4);