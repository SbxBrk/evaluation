
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v4 in v3) {
FuzzerInjectionPoint(3);
    const v7 = ("63515").constructor.fromCodePoint(v4, 96);
FuzzerInjectionPoint(4);
    v7.replaceAll(v7, v7);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);