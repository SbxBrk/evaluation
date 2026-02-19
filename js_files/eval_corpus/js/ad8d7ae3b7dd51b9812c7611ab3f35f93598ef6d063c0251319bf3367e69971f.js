
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.setPrototypeOf([8], Math);
FuzzerInjectionPoint(2);