
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(65537);
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(2537);
FuzzerInjectionPoint(3);
v6.join(v6);
FuzzerInjectionPoint(4);
for (const v8 in v3) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);