
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    v1.toExponential(61);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);