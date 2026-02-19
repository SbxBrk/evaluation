
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
for (const v3 of v1.toUTCString()) {
FuzzerInjectionPoint(3);
    Date.parse(v3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);