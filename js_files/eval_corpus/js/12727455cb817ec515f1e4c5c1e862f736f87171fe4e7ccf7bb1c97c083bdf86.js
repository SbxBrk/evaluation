
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(746);
FuzzerInjectionPoint(2);
for (const v3 in v2) {
FuzzerInjectionPoint(3);
    const v4 = v3.padEnd(v3, v3);
FuzzerInjectionPoint(4);
    v4.codePointAt(v4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);