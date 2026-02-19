
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v3 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(3);
    Object.defineProperty(v3, "localeMatcher", { configurable: true, enumerable: true, value: Symbol });
FuzzerInjectionPoint(4);
    new v3(v3, v3);
FuzzerInjectionPoint(5);
} catch(e5) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);