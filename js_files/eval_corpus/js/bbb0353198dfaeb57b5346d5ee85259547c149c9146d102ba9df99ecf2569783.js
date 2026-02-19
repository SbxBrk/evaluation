
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v4 in v3) {
FuzzerInjectionPoint(3);
    const v6 = ("63515").constructor;
FuzzerInjectionPoint(4);
    v6.fromCodePoint(1000000.0, v4).toLowerCase(v6);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);