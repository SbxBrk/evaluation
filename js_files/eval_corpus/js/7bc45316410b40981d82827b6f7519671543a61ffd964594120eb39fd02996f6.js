
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(65537);
FuzzerInjectionPoint(2);
for (const v6 in ({}).constructor.freeze(v2)) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);