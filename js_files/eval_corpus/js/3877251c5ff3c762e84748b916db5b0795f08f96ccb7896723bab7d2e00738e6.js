
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
String.fromCodePoint(4007).normalize();
FuzzerInjectionPoint(2);