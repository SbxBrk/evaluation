
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [7,64];
FuzzerInjectionPoint(2);
Reflect.apply(Date.UTC, 1, v5);
FuzzerInjectionPoint(3);