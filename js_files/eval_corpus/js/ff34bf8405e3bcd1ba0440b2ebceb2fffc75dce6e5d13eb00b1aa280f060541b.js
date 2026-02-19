
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v5 in v4) {
FuzzerInjectionPoint(3);
    ("63515").constructor.fromCodePoint(16, v5).localeCompare("isConcatSpreadable");
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);