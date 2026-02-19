
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" }).then();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);