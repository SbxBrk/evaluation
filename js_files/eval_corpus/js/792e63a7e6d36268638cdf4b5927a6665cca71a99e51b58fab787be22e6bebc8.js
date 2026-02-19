
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v4 in v3) {
FuzzerInjectionPoint(3);
    ("63515").constructor.fromCodePoint(1000000.0, v4).normalize();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);