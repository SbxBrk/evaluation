
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [Int32Array.of(),3685];
FuzzerInjectionPoint(2);
Reflect.apply(("m").localeCompare, "m", v5);
FuzzerInjectionPoint(3);