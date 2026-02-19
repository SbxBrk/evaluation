
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.setPrototypeOf(Object, Object);
FuzzerInjectionPoint(2);