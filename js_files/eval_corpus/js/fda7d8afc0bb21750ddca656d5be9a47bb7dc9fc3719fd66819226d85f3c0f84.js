
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(1790);
FuzzerInjectionPoint(2);
for (const v5 in "toTimeString") {
FuzzerInjectionPoint(3);
    for (const v6 of v3) {
FuzzerInjectionPoint(4);
        new Float64Array();
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);