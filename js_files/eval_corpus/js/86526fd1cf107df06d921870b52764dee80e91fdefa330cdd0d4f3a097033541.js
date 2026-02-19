
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
if (false) {
FuzzerInjectionPoint(2);
} else {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);