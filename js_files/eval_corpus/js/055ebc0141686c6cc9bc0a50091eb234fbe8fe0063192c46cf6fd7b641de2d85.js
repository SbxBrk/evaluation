
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.set(Array, "4", "4", "minor");
FuzzerInjectionPoint(2);