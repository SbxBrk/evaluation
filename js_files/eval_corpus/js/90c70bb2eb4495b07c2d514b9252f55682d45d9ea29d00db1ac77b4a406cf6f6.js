
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "function") {
FuzzerInjectionPoint(2);
    ("function").split(v1);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);