
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1790);
FuzzerInjectionPoint(2);
for (const v4 in "toTimeString") {
FuzzerInjectionPoint(3);
    for (let v5 of v2) {
FuzzerInjectionPoint(4);
        v5--;
FuzzerInjectionPoint(5);
        v5 << v5;
FuzzerInjectionPoint(6);
        v5 | v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);