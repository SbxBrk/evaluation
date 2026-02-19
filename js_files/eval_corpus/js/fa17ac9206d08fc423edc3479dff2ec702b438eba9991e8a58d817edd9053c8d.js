
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(3094);
FuzzerInjectionPoint(2);
for (const v3 in v2) {
FuzzerInjectionPoint(3);
    let v6 = v3 + Math.sinh(v3);
FuzzerInjectionPoint(4);
    --v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);