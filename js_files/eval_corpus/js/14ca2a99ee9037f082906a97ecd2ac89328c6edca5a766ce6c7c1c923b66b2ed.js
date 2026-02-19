
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    new Array(-4294967297, Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);