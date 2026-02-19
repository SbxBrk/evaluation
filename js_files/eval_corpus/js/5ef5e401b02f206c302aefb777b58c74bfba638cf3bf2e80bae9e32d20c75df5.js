
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(207);
FuzzerInjectionPoint(2);
for (const v3 in v2) {
FuzzerInjectionPoint(3);
    const v6 = ("63515").constructor.fromCodePoint("63515", v3, v3);
FuzzerInjectionPoint(4);
    v6.replaceAll(v6, v6);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);