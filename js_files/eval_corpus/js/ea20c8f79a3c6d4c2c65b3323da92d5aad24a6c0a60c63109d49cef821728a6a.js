
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(746);
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array(v2, 746, 746);
FuzzerInjectionPoint(3);
for (const v4 in v2) {
FuzzerInjectionPoint(4);
    v4.padEnd(v4) in v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);