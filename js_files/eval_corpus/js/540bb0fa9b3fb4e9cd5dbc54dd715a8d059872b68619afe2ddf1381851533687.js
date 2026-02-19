
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    v0.toExponential(Uint16Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);