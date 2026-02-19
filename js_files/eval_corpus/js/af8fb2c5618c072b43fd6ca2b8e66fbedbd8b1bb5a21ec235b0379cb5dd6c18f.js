
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(54929);
FuzzerInjectionPoint(2);
for (const v3 in v2) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);