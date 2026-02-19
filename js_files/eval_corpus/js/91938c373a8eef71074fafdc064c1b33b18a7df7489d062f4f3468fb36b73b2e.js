
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
for (const v2 in v1) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);