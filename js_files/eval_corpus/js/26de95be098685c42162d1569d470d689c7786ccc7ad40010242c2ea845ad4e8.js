
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "536870887") {
FuzzerInjectionPoint(2);
    v1.split(v1);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);