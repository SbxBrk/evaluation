
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in 10) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);