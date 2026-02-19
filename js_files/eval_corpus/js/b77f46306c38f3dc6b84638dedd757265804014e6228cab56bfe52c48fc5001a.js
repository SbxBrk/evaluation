
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    const v3 = constructor(v0, constructor, constructor).Intl;
FuzzerInjectionPoint(4);
    const t3 = v3.RelativeTimeFormat;
FuzzerInjectionPoint(5);
    t3.numberingSystem = v0;
FuzzerInjectionPoint(6);
    const v5 = v3.RelativeTimeFormat;
FuzzerInjectionPoint(7);
    new v5(v5, v5);
FuzzerInjectionPoint(8);
} catch(e7) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);