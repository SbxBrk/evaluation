
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
d8.getExtrasBindingObject(5).trace(5, 5, 7, 5, 5);
FuzzerInjectionPoint(2);